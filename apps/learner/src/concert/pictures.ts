import type { ImageSourcePropType } from 'react-native';
import type { Picture } from './schema';

/* eslint-disable @typescript-eslint/no-require-imports */
// Static paths allow Metro to bundle the same illustrations for native and web. They are small copies
// of those in content/dictionary/media/illustrations: a card shows them less than 200 points wide.
export const pictures: Record<Picture, ImageSourcePropType> = {
  train: require('./photos/train.jpg'),
  bus: require('./photos/bus.jpg'),
  bike: require('./photos/bike.jpg'),
  bag: require('./photos/bag.jpg'),
  chair: require('./photos/chair.jpg'),
  window: require('./photos/window.jpg'),
  door: require('./photos/door.jpg'),
  book: require('./photos/book.jpg'),
  phone: require('./photos/phone.jpg'),
  table: require('./photos/table.jpg'),
};
