import { bi } from '../../concert/schema.ts';
import type { Topic } from '../course.ts';
import { unit1 } from './unit-1.ts';

export const topic01: Topic = {
  id: 't01',
  title: bi('Встречи и планы', 'Meetings and plans'),
  units: [unit1],
};
