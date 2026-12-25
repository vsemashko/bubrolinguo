import type { Entry } from '../../dictionary.ts';
import { entries as health } from './health.ts';
import { entries as office } from './office.ts';
import { entries as shopping } from './shopping.ts';
import { entries as travel } from './travel.ts';
import { entries as work } from './work.ts';

/** The pages of the words that only the themes have. */
export const pages: Record<string, Entry> = {
  ...health,
  ...travel,
  ...work,
  ...shopping,
  ...office,
};
