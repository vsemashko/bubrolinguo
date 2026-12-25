import type { Entry } from '../../dictionary.ts';
import { entries as unit1 } from './unit-1.ts';
import { entries as unit2 } from './unit-2.ts';
import { entries as unit3 } from './unit-3.ts';
import { entries as unit4 } from './unit-4.ts';
import { entries as unit5 } from './unit-5.ts';

/** The dictionary pages of the topic, by the basic form of the word. */
export const pages: Record<string, Entry> = { ...unit1, ...unit2, ...unit3, ...unit4, ...unit5 };
