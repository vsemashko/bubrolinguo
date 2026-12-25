import type { Word } from '../vocabulary.ts';
import * as health from './parts/health.ts';
import * as body from './parts/body.ts';
import * as looks from './parts/looks.ts';
import * as travel from './parts/travel.ts';
import * as food from './parts/food.ts';
import * as cafe from './parts/cafe.ts';
import * as shopping from './parts/shopping.ts';
import * as home from './parts/home.ts';
import * as chores from './parts/chores.ts';
import * as repairs from './parts/repairs.ts';
import * as renting from './parts/renting.ts';
import * as neighbours from './parts/neighbours.ts';
import * as money from './parts/money.ts';
import * as work from './parts/work.ts';
import * as business from './parts/business.ts';
import * as study from './parts/study.ts';
import * as science from './parts/science.ts';
import * as office from './parts/office.ts';
import * as city from './parts/city.ts';
import * as tech from './parts/tech.ts';
import * as goals from './parts/goals.ts';
import * as family from './parts/family.ts';
import * as feelings from './parts/feelings.ts';
import * as behaviour from './parts/behaviour.ts';
import * as talk from './parts/talk.ts';
import * as holidays from './parts/holidays.ts';
import * as weather from './parts/weather.ts';
import * as animals from './parts/animals.ts';
import * as ecology from './parts/ecology.ts';
import * as safety from './parts/safety.ts';
import * as leisure from './parts/leisure.ts';
import * as sport from './parts/sport.ts';
import * as culture from './parts/culture.ts';
import * as media from './parts/media.ts';
import * as society from './parts/society.ts';
import * as time from './parts/time.ts';
import * as links from './parts/links.ts';
import * as mind from './parts/mind.ts';
import * as motion from './parts/motion.ts';
import * as hands from './parts/hands.ts';
import * as change from './parts/change.ts';
import * as places from './parts/places.ts';
import * as senses from './parts/senses.ts';
import * as qualities from './parts/qualities.ts';

/** What the themes bring themselves, theme by theme. */
export const parts = {
  health,
  body,
  looks,
  travel,
  food,
  cafe,
  shopping,
  home,
  chores,
  repairs,
  renting,
  neighbours,
  money,
  work,
  business,
  study,
  science,
  office,
  city,
  tech,
  goals,
  family,
  feelings,
  behaviour,
  talk,
  holidays,
  weather,
  animals,
  ecology,
  safety,
  leisure,
  sport,
  culture,
  media,
  society,
  time,
  links,
  mind,
  motion,
  hands,
  change,
  places,
  senses,
  qualities,
};
/** Words that no unit teaches yet. The script with the forms reads them here. */
export const vocabulary: Word[][] = Object.values(parts).map((part) => part.vocabulary);
