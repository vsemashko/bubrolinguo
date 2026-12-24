import { bi } from '../../concert/schema.ts';
import type { Topic } from '../course.ts';
import { unit1 } from './unit-1.ts';
import { unit2 } from './unit-2.ts';
import { unit3 } from './unit-3.ts';
import { unit4 } from './unit-4.ts';
import { unit5 } from './unit-5.ts';
import { vocabulary } from './vocabulary.ts';
import { words } from './words.ts';

export const topic01: Topic = {
  id: 't01',
  title: bi('Встречи и планы', 'Meetings and plans'),
  units: [unit1, unit2, unit3, unit4, unit5].map((unit, i) => ({
    ...unit,
    vocabulary: vocabulary[i],
  })),
  words,
};
