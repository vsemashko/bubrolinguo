import type { Entry } from '../../dictionary.ts';
import { entries as health } from './health.ts';
import { entries as body } from './body.ts';
import { entries as looks } from './looks.ts';
import { entries as travel } from './travel.ts';
import { entries as food } from './food.ts';
import { entries as cafe } from './cafe.ts';
import { entries as shopping } from './shopping.ts';
import { entries as home } from './home.ts';
import { entries as chores } from './chores.ts';
import { entries as repairs } from './repairs.ts';
import { entries as renting } from './renting.ts';
import { entries as neighbours } from './neighbours.ts';
import { entries as money } from './money.ts';
import { entries as work } from './work.ts';
import { entries as business } from './business.ts';
import { entries as study } from './study.ts';
import { entries as science } from './science.ts';
import { entries as office } from './office.ts';
import { entries as city } from './city.ts';
import { entries as tech } from './tech.ts';
import { entries as goals } from './goals.ts';
import { entries as family } from './family.ts';
import { entries as feelings } from './feelings.ts';
import { entries as behaviour } from './behaviour.ts';
import { entries as talk } from './talk.ts';
import { entries as holidays } from './holidays.ts';
import { entries as weather } from './weather.ts';
import { entries as animals } from './animals.ts';
import { entries as ecology } from './ecology.ts';
import { entries as safety } from './safety.ts';
import { entries as leisure } from './leisure.ts';
import { entries as sport } from './sport.ts';
import { entries as culture } from './culture.ts';
import { entries as media } from './media.ts';
import { entries as society } from './society.ts';
import { entries as time } from './time.ts';
import { entries as links } from './links.ts';
import { entries as mind } from './mind.ts';
import { entries as motion } from './motion.ts';
import { entries as hands } from './hands.ts';
import { entries as change } from './change.ts';
import { entries as places } from './places.ts';
import { entries as senses } from './senses.ts';
import { entries as qualities } from './qualities.ts';

/** The pages of the words that only the themes have. */
export const pages: Record<string, Entry> = {
  ...health,
  ...body,
  ...looks,
  ...travel,
  ...food,
  ...cafe,
  ...shopping,
  ...home,
  ...chores,
  ...repairs,
  ...renting,
  ...neighbours,
  ...money,
  ...work,
  ...business,
  ...study,
  ...science,
  ...office,
  ...city,
  ...tech,
  ...goals,
  ...family,
  ...feelings,
  ...behaviour,
  ...talk,
  ...holidays,
  ...weather,
  ...animals,
  ...ecology,
  ...safety,
  ...leisure,
  ...sport,
  ...culture,
  ...media,
  ...society,
  ...time,
  ...links,
  ...mind,
  ...motion,
  ...hands,
  ...change,
  ...places,
  ...senses,
  ...qualities,
};
