import type { ImageSourcePropType } from 'react-native';
import type { Picture } from './schema';

/* eslint-disable @typescript-eslint/no-require-imports */
// Static paths allow Metro to bundle the same illustrations for native and web.
export const pictures: Record<Picture, ImageSourcePropType> = {
  train: require('../../../../content/dictionary/media/illustrations/batch-gh/pociag-266.png'),
  bus: require('../../../../content/dictionary/media/illustrations/batch-gh/autobus-264.png'),
  bike: require('../../../../content/dictionary/media/illustrations/batch-d/rower-v1.png'),
  bag: require('../../../../content/dictionary/media/illustrations/batch-gh/plecak-282.png'),
  chair: require('../../../../content/dictionary/media/illustrations/batch-d/krzeslo-v1.png'),
  window: require('../../../../content/dictionary/media/illustrations/batch-d/okno-v1.png'),
  door: require('../../../../content/dictionary/media/illustrations/batch-d/drzwi-v1.png'),
  book: require('../../../../content/dictionary/media/illustrations/batch-c/ksiazka.png'),
  phone: require('../../../../content/dictionary/media/illustrations/batch-c/telefon.png'),
  table: require('../../../../content/dictionary/media/illustrations/batch-c/stol.png'),
};
