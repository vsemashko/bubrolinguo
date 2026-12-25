import type { Entry } from '../../dictionary.ts';
import { entries as health } from './health.ts';
import { entries as travel } from './travel.ts';
import { entries as food } from './food.ts';
import { entries as shopping } from './shopping.ts';
import { entries as money } from './money.ts';
import { entries as work } from './work.ts';
import { entries as study } from './study.ts';
import { entries as office } from './office.ts';
import { entries as city } from './city.ts';
import { entries as tech } from './tech.ts';
import { entries as family } from './family.ts';
import { entries as feelings } from './feelings.ts';
import { entries as weather } from './weather.ts';

/** The pages of the words that only the themes have. */
export const pages: Record<string, Entry> = {
  ...health,
  ...travel,
  ...food,
  ...shopping,
  ...money,
  ...work,
  ...study,
  ...office,
  ...city,
  ...tech,
  ...family,
  ...feelings,
  ...weather,
};
