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

/** The first performance of the ordinary lessons, by lesson. */
const files = {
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

export const debuts = Object.fromEntries(
  Object.entries(files).map(([name, { debut }]) => ['t01' + name, debut])
);
export const words: Words = Object.assign({}, ...Object.values(files).map((f) => f.words));
