import { place as bociana } from './bociana.mjs';
import { place as dzejson } from './dzejson-kabanos.mjs';
import { place as rudek } from './pan-rudek.mjs';
import { place as profesor } from './profesor-zubrowski.mjs';
import { place as szarlotka } from './szarlotka.mjs';
import { place as teodor } from './teodor-mostowski.mjs';
import { place as karolina } from './wydra-karolina.mjs';

export const canvas = { square: '0 0 900 900', wide: '-210 260 1320 604' };

/** The rooms where the characters live, by character. Whoever is missing gets a plain room. */
export const places = {
  'wydra-karolina': karolina,
  'teodor-mostowski': teodor,
  'pan-rudek': rudek,
  'dzejson-kabanos': dzejson,
  'profesor-zubrowski': profesor,
  szarlotka,
  bociana,
};
