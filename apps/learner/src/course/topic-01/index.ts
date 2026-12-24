import { bi } from '../../concert/schema.ts';
import type { Topic } from '../course.ts';
import { unit1 } from './unit-1.ts';
import { unit2 } from './unit-2.ts';
import { words } from './words.ts';

export const topic01: Topic = {
  id: 't01',
  title: bi('Встречи и планы', 'Meetings and plans'),
  units: [unit1, unit2],
  words,
};
