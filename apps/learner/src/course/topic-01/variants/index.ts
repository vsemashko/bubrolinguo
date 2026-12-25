import { bi, type Lesson } from '../../../concert/schema.ts';
import type { Words } from '../../../concert/words.ts';
import * as u1l1 from './u1l1.ts';
import * as u1l3 from './u1l3.ts';
import * as u1l6 from './u1l6.ts';
import * as u2l1 from './u2l1.ts';
import * as u2l3 from './u2l3.ts';
import * as u2l6 from './u2l6.ts';
import * as u3l1 from './u3l1.ts';
import * as u3l3 from './u3l3.ts';
import * as u3l6 from './u3l6.ts';
import * as u4l1 from './u4l1.ts';
import * as u4l3 from './u4l3.ts';
import * as u4l6 from './u4l6.ts';
import * as u5l1 from './u5l1.ts';
import * as u5l3 from './u5l3.ts';
import * as u5l6 from './u5l6.ts';

/** More exercises for the ordinary lessons, by lesson. */
export const files = {
  u1l1,
  u1l3,
  u1l6,
  u2l1,
  u2l3,
  u2l6,
  u3l1,
  u3l3,
  u3l6,
  u4l1,
  u4l3,
  u4l6,
  u5l1,
  u5l3,
  u5l6,
};

export const stock = Object.fromEntries(
  Object.entries(files).map(([name, { variants }]) => ['t01' + name, variants])
);
export const words: Words = Object.assign(
  {},
  ...Object.values(files)
    .map((f) => f.words)
    .reverse()
);

/** Words that mean something else in one lesson than in the rest of the topic. */
export const glossaries: Record<string, Lesson['glossary']> = {
  t01u3l2: {
    'do profesora': bi('профессору', 'the professor'),
    'na jutro': bi('на завтра', 'for tomorrow'),
  },
  t01u3l3: { pies: bi('пёс', 'the dog'), projekt: bi('проект', 'the design') },
  t01u5l4: { 'na co': bi('на что', 'for what') },
};
