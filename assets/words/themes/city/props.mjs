import { friends } from './friends.mjs';
import { funds } from './cash.mjs';
import { papers } from './paper.mjs';
import { things } from './things.mjs';
import { tools } from './tools.mjs';
import { lab } from './lab.mjs';
import { post } from './post.mjs';
import { utilities } from './utilities.mjs';
import { devices } from './devices.mjs';
import { law } from './law.mjs';
import { vehicles } from './vehicles.mjs';

export const props = {
  ...friends,
  ...funds,
  ...papers,
  ...things,
  ...tools,
  ...lab,
  ...post,
  ...utilities,
  ...devices,
  ...law,
  ...vehicles,
};
