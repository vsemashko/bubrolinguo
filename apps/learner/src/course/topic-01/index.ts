import { bi } from '../../concert/schema.ts';
import { vary } from '../author.ts';
import type { Topic } from '../course.ts';
import { withRadioGuest } from '../radio-guests.ts';
import { calls, words as callWords } from './calls.ts';
import { debuts, words as debutWords } from './debut/index.ts';
import { pages } from './dictionary/index.ts';
import { forms } from './forms.ts';
import { gaps, words as gapWords } from './gaps.ts';
import { guestWords } from './guest-words.ts';
import { unit1 } from './unit-1.ts';
import { unit2 } from './unit-2.ts';
import { unit3 } from './unit-3.ts';
import { unit4 } from './unit-4.ts';
import { unit5 } from './unit-5.ts';
import { glossaries, stock, words as moreWords } from './variants/index.ts';
import { vocabulary } from './vocabulary.ts';
import { words } from './words.ts';

export const topic01: Topic = {
  id: 't01',
  title: bi('Встречи и планы', 'Meetings and plans'),
  units: [unit1, unit2, unit3, unit4, unit5].map((unit, i) => ({
    ...vary(withRadioGuest(unit), stock, glossaries, debuts),
    vocabulary: vocabulary[i].map((w) => ({ ...w, gap: gaps[w.pl] })),
    call: calls[unit.id],
  })),
  words: { ...debutWords, ...moreWords, ...words, ...callWords, ...gapWords, ...guestWords },
  pages,
  forms,
};
