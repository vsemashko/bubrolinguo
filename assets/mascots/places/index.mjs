import { place as bathroom } from './bathroom.mjs';
import { place as bociana } from './bociana.mjs';
import { place as cafe } from './cafe.mjs';
import { place as cellar } from './cellar.mjs';
import { place as dzejson } from './dzejson-kabanos.mjs';
import { place as flat } from './flat.mjs';
import { place as flood, still as puddle } from './flood.mjs';
import { place as rudek } from './pan-rudek.mjs';
import { place as profesor } from './profesor-zubrowski.mjs';
import { place as stairs } from './stairs.mjs';
import { place as szarlotka } from './szarlotka.mjs';
import { place as teodor } from './teodor-mostowski.mjs';
import { place as train } from './train.mjs';
import { place as karolina } from './wydra-karolina.mjs';

export const canvas = { square: '0 0 900 900', wide: '-210 260 1320 604' };

/**
 * The rooms where the characters live, by character, and the sets of the stories. Whatever is missing
 * gets a plain room.
 */
export const places = {
  'wydra-karolina': karolina,
  'teodor-mostowski': teodor,
  'pan-rudek': rudek,
  'dzejson-kabanos': dzejson,
  'profesor-zubrowski': profesor,
  szarlotka,
  bociana,
  stairs,
  cellar,
  bathroom,
  flood,
  puddle,
  cafe,
  train,
  flat,
};
