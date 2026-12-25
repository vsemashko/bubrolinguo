type Box = { width: number; height: number };

/** A small phone, or one with the bars of a browser. Letters and keys are smaller there. */
export const isShort = ({ height }: Box) => height < 640;
/** A phone that lies on its side. */
export const isFlat = ({ width, height }: Box) => height < 480 && width > height * 1.4;
/**
 * There is no room for a face, a field and three large keys: the keyboard of the phone is open, or
 * the window is very low.
 */
export const isTight = (box: Box) => box.height < (isFlat(box) ? 300 : 520);
/** How much of a lying phone belongs to the character. */
export const BESIDE = 0.42;

/** Where the thought beside a character's head ends in its drawing, from 0 to 1. */
const THOUGHT = 0.985;
const CHIN = 0.56;
/** How much smaller it is when it leans back. A paw in the air needs more room than a thought. */
const LEAN = { thinks: 0.88, reaches: 0.82 };
const EDGE = 8;

/**
 * The character fills the picture and is cut off at the hips, as in a real call. Its paws and its
 * thoughts go beyond the edge of a narrow screen, so there it leans back while it thinks, waves or
 * holds something to its ear.
 */
export function framed(box: Box, act?: keyof typeof LEAN) {
  const { width, height } = box;
  const size = Math.round(Math.min(width * 1.5, height * 0.92));
  const left = Math.round((width * (isFlat(box) ? BESIDE : 1) - size) / 2);
  const top = Math.round((height - size) * 0.3);
  if (!act || left + size <= width) return { size, left, top, shift: 0, scale: 1 };
  const scale = LEAN[act];
  const shift =
    act === 'reaches'
      ? (size * (1 - scale)) / 2
      : Math.min(0, width - EDGE - left - size * THOUGHT * scale);
  return { size, left, top, shift: Math.round(shift), scale };
}

/** Where a character stands in the square picture of its home, and where its feet are in its own. */
const FLOOR = 0.88;
const FEET = 0.935;
/**
 * How far it steps down when the keys have gone and one can see where it stands. In a wide window
 * the floor is out of sight, and the face must not get there.
 */
export function toFloor(box: Box) {
  if (isFlat(box)) return 0;
  const { top, size } = framed(box);
  const side = Math.max(box.width, box.height);
  const floor = (box.height - side) / 2 + side * FLOOR;
  return Math.round(Math.max(0, Math.min(floor - top - size * FEET, box.height * 0.12)));
}

/** How wide the subtitles get. */
export const COLUMN = 560;
/** The height of a row and the width of a letter. */
const usual = { row: 26, letter: 9.4 };
const small = { row: 23, letter: 8.4 };
/** Under the bar with the name. */
const HEAD = 76;

/**
 * How many rows of subtitles fit between the chin and the keys, and how long a row is. Where not
 * even a bubble with one row fits under the name, there is no room at all.
 */
export function room(box: Box, keys: number) {
  const { top, size } = framed(box);
  const flat = isFlat(box);
  const { row, letter } = isShort(box) ? small : usual;
  const free = box.height - keys - HEAD;
  if (free < 2 * row) return undefined;
  const rows = Math.floor((flat ? free : box.height - keys - top - size * CHIN) / row);
  const width = (Math.min(COLUMN, box.width * (flat ? 1 - BESIDE : 1)) - 32) * 0.92 - 45;
  return { rows: Math.max(0, rows), chars: Math.floor(width / letter) };
}
