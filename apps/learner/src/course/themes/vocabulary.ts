import type { Word } from '../vocabulary.ts';
import * as health from './parts/health.ts';
import * as travel from './parts/travel.ts';
import * as food from './parts/food.ts';
import * as shopping from './parts/shopping.ts';
import * as money from './parts/money.ts';
import * as work from './parts/work.ts';
import * as study from './parts/study.ts';
import * as office from './parts/office.ts';
import * as city from './parts/city.ts';
import * as tech from './parts/tech.ts';
import * as family from './parts/family.ts';
import * as feelings from './parts/feelings.ts';
import * as weather from './parts/weather.ts';

/** What the themes bring themselves, theme by theme. */
export const parts = {
  health,
  travel,
  food,
  shopping,
  money,
  work,
  study,
  office,
  city,
  tech,
  family,
  feelings,
  weather,
};
/** Words that no unit teaches yet. The script with the forms reads them here. */
export const vocabulary: Word[][] = Object.values(parts).map((part) => part.vocabulary);
