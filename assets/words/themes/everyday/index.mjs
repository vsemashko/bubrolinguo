import { pictures as produce } from './produce.mjs';
import { pictures as meat } from './meat.mjs';
import { pictures as cooking } from './cooking.mjs';
import { pictures as cafe } from './cafe.mjs';
import { pictures as home } from './home.mjs';
import { pictures as chores } from './chores.mjs';
import { pictures as repairs } from './repairs.mjs';
import { pictures as renting } from './renting.mjs';
import { pictures as looks } from './looks.mjs';
import { pictures as shopping } from './shopping.mjs';

import { pictures as seventh } from './07.mjs';
import { pictures as eighth } from './08.mjs';
import { pictures as ninth } from './09.mjs';
import { pictures as tenth } from './10.mjs';
import { pictures as eleventh } from './11.mjs';

/** Food, clothing, home, everyday errands and the seventh to eleventh hundreds. */
export const pictures = {
  ...produce,
  ...meat,
  ...cooking,
  ...cafe,
  ...home,
  ...chores,
  ...repairs,
  ...renting,
  ...looks,
  ...shopping,
  ...seventh,
  ...eighth,
  ...ninth,
  ...tenth,
  ...eleventh,
};
