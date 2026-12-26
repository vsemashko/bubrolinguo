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
import * as decisions from './parts/decisions.ts';
import * as relations from './parts/relations.ts';
import * as essays from './parts/essays.ts';
import * as spoken from './parts/spoken.ts';
import * as idiomsPeople from './parts/idioms-people.ts';
import * as idiomsLife from './parts/idioms-life.ts';
import * as proverbs from './parts/proverbs.ts';
import * as issues from './parts/issues.ts';
import * as prefixes from './parts/prefixes.ts';
import * as falseFriends from './parts/false-friends.ts';
import * as dailyOffice from './parts/daily-office.ts';
import * as dailyClinic from './parts/daily-clinic.ts';
import * as dailyPost from './parts/daily-post.ts';
import * as dailyTransit from './parts/daily-transit.ts';
import * as dailyCheckout from './parts/daily-checkout.ts';
import * as dailyRent from './parts/daily-rent.ts';
import * as dailyBank from './parts/daily-bank.ts';
import * as chatReplies from './parts/chat-replies.ts';
import * as chatPlans from './parts/chat-plans.ts';
import * as chatFlow from './parts/chat-flow.ts';
import * as chatSupport from './parts/chat-support.ts';
import * as idiomsBusy from './parts/idioms-busy.ts';
import * as idiomsMood from './parts/idioms-mood.ts';
import * as idiomsTalk from './parts/idioms-talk.ts';
import * as textShort from './parts/text-short.ts';
import * as textSlang from './parts/text-slang.ts';
import * as textReact from './parts/text-react.ts';
import * as textDirect from './parts/text-direct.ts';
import * as textPlans from './parts/text-plans.ts';
import * as textGroup from './parts/text-group.ts';
import * as textMarket from './parts/text-market.ts';
import * as often01 from './parts/often-01.ts';
import * as often02 from './parts/often-02.ts';
import * as often03 from './parts/often-03.ts';
import * as often04 from './parts/often-04.ts';
import * as often05 from './parts/often-05.ts';
import * as often06 from './parts/often-06.ts';
import * as often07 from './parts/often-07.ts';
import * as often08 from './parts/often-08.ts';
import * as often09 from './parts/often-09.ts';
import * as often10 from './parts/often-10.ts';
import * as often11 from './parts/often-11.ts';
import * as often12 from './parts/often-12.ts';
import * as often13 from './parts/often-13.ts';
import * as often14 from './parts/often-14.ts';
import * as often15 from './parts/often-15.ts';
import * as often16 from './parts/often-16.ts';
import * as often17 from './parts/often-17.ts';
import * as often18 from './parts/often-18.ts';
import * as often19 from './parts/often-19.ts';
import * as often20 from './parts/often-20.ts';
import * as often21 from './parts/often-21.ts';
import * as often22 from './parts/often-22.ts';
import * as often23 from './parts/often-23.ts';
import * as often24 from './parts/often-24.ts';
import * as often25 from './parts/often-25.ts';
import * as often26 from './parts/often-26.ts';
import * as often27 from './parts/often-27.ts';
import * as often28 from './parts/often-28.ts';
import * as often29 from './parts/often-29.ts';
import * as often30 from './parts/often-30.ts';

/** What the themes bring themselves, and the most used words, a hundred at a time. */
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
  decisions,
  relations,
  essays,
  spoken,
  'idioms-people': idiomsPeople,
  'idioms-life': idiomsLife,
  proverbs,
  issues,
  prefixes,
  'false-friends': falseFriends,
  'daily-office': dailyOffice,
  'daily-clinic': dailyClinic,
  'daily-post': dailyPost,
  'daily-transit': dailyTransit,
  'daily-checkout': dailyCheckout,
  'daily-rent': dailyRent,
  'daily-bank': dailyBank,
  'chat-replies': chatReplies,
  'chat-plans': chatPlans,
  'chat-flow': chatFlow,
  'chat-support': chatSupport,
  'idioms-busy': idiomsBusy,
  'idioms-mood': idiomsMood,
  'idioms-talk': idiomsTalk,
  'text-short': textShort,
  'text-slang': textSlang,
  'text-react': textReact,
  'text-direct': textDirect,
  'text-plans': textPlans,
  'text-group': textGroup,
  'text-market': textMarket,
  'often-01': often01,
  'often-02': often02,
  'often-03': often03,
  'often-04': often04,
  'often-05': often05,
  'often-06': often06,
  'often-07': often07,
  'often-08': often08,
  'often-09': often09,
  'often-10': often10,
  'often-11': often11,
  'often-12': often12,
  'often-13': often13,
  'often-14': often14,
  'often-15': often15,
  'often-16': often16,
  'often-17': often17,
  'often-18': often18,
  'often-19': often19,
  'often-20': often20,
  'often-21': often21,
  'often-22': often22,
  'often-23': often23,
  'often-24': often24,
  'often-25': often25,
  'often-26': often26,
  'often-27': often27,
  'often-28': often28,
  'often-29': often29,
  'often-30': often30,
};
/** Words that no unit teaches yet. The script with the forms reads them here. */
export const vocabulary: Word[][] = Object.values(parts).map((part) => part.vocabulary);
