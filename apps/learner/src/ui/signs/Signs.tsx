import createIconSet from '@expo/vector-icons/createIconSet';
import { glyphs } from './glyphs';
import font from './signs.ttf';

/** The signs that Ionicons does not have. */
export const Signs = createIconSet(glyphs, 'bubrolinguo-signs', font);

export const isOwn = (name: string): name is keyof typeof glyphs => Object.hasOwn(glyphs, name);
