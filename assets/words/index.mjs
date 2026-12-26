import { pictures as course } from './course.mjs';
import { pictures as animals } from './themes/animals.mjs';
import { pictures as daily } from './themes/daily.mjs';
import { pictures as food } from './themes/food.mjs';
import { pictures as city } from './themes/city/index.mjs';
import { pictures as everyday } from './themes/everyday/index.mjs';
import { pictures as first } from './themes/first/index.mjs';
import { pictures as language } from './themes/language/index.mjs';
import { pictures as people } from './themes/people/index.mjs';
import { pictures as phrases } from './themes/phrases/index.mjs';
import { pictures as world } from './themes/world/index.mjs';

/** One living picture for each dictionary headword, even when several themes share it. */
export const pictures = {
  ...course,
  ...animals,
  ...daily,
  ...food,
  ...city,
  ...everyday,
  ...first,
  ...language,
  ...people,
  ...phrases,
  ...world,
};
