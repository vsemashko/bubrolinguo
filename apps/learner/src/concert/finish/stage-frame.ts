export type Box = { width: number; height: number };
export type Spot = {
  /** The height of the drawing, and where its lower left corner is. */
  size: number;
  left: number;
  bottom: number;
  /** They are drawn looking to the right, so those on the right turn round. */
  turned: boolean;
  /** How high the drum under the feet is. Without one somebody stands on the floor. */
  lift: number;
};

/** A laptop, or a phone that lies on its side: there is room for something beside the stage. */
export const isWide = ({ width, height }: Box) => width > height * 1.2;
/** So low that nobody may stand under the stage, or everybody on it would be small. */
export const isLow = (box: Box) => box.height < 780 && isWide(box);
/** What the stage takes of the window when something is beside it, and what it leaves for the words. */
export const SHOW = { part: 0.58, leaves: 320 };
/** How wide it is then. */
export const across = ({ width }: Box) => Math.min(width * SHOW.part, width - SHOW.leaves);

/** The square room behind a stage is wider and higher than it. */
export const ROOM = { over: 1.12, high: 1.16 };
/** The floor begins this high in a room, and the feet are this high in a drawing. */
const FLOOR = 140 / 900;
export const FEET = 35 / 540;
/** Half of a body in its drawing, and half of it with an arm that reaches over the edge. */
const BODY = 0.24;
const HALF = 0.3;
/** A drawing is a little narrower than it is high. */
const middle = (size: number) => (size * 250) / 540;

/**
 * Who stands where, from left to right. The first one is in the middle, or beside it. `sizes` and
 * `reach`, the way from the middle to the outer ones, are parts of the first one, `part` is how much
 * of the width that one may take. Three have room to throw up their arms.
 */
const groups = [
  { row: [0], sizes: [1], reach: 0, part: 0.8 },
  { row: [0, 1], sizes: [1, 0.97], reach: 0.31, part: 0.72 },
  { row: [1, 0, 2], sizes: [1, 0.86, 0.86], reach: 0.68, part: 0.47 },
  { row: [2, 0, 1, 3], sizes: [1, 0.92, 0.8, 0.8], reach: 0.88, part: 0.47 },
];
/** Three on a narrow stage are bigger, up to this size: there an elbow may be cut off. */
const CLOSER = { part: 0.61, size: 350 };
/** Side by side four would be small on a phone: two of them step onto drums behind the others. */
const pyramid = { sizes: [1, 0.96, 0.82, 0.82], near: 0.27, lift: 0.4, part: 0.6 };

const sideOf = ({ width, height }: Box) => Math.max(width * ROOM.over, height * ROOM.high);
/**
 * How far the room goes on below the edge of the stage. In a wide one there would be a dance floor in
 * front of everybody. `covered` is how much of the lower edge lies behind something else.
 */
export const sunken = (box: Box, covered: number) =>
  Math.round(Math.max(0, sideOf(box) * (FLOOR - 0.035) - covered - 26));

/** The middles of bodies in a line, up to `far` on both sides, with the same gap between any two. */
function spread(sizes: number[], far: number) {
  const ways = sizes.slice(1).map((size, i) => (size + sizes[i]) * BODY);
  const gap = (2 * far - ways.reduce((sum, way) => sum + way, 0)) / ways.length;
  let at = -far;
  return [at, ...ways.map((way) => (at += way + gap))];
}

/**
 * A group photo: the first one in front, the others at its sides. `above` is how much of the upper
 * edge lies behind something else.
 */
export function standing(
  { width, height }: Box,
  count: number,
  { covered = 0, above = 34 }: { covered?: number; above?: number } = {}
): Spot[] {
  const { row, sizes, reach, part } = groups[count - 1];
  const box = { width, height };
  const floor = Math.max(covered + 10, sideOf(box) * (FLOOR - 0.035) - sunken(box, covered));
  const room = height - floor - above;
  const tall = 1 - FEET;
  const closer = count === 3 ? Math.min(width * CLOSER.part, CLOSER.size) : 0;
  const inLine = Math.min(room / tall, Math.max(width * part, closer));
  const onDrums =
    count === 4
      ? Math.min(room / (pyramid.lift + pyramid.sizes[2] * tall), width * pyramid.part)
      : 0;
  const drums = onDrums > inLine;
  const first = Math.max(onDrums, inLine);
  const scales = drums ? pyramid.sizes : sizes;
  const edge = width / 2 - first * scales[row[0]] * HALF;
  const middles = drums
    ? [-edge, -first * pyramid.near, first * pyramid.near, edge]
    : spread(
        row.map((i) => first * scales[i]),
        Math.min(first * reach, edge)
      );
  return scales.map((scale, i) => {
    const size = first * scale;
    const lift = drums && i > 1 ? first * pyramid.lift : 0;
    const place = row.indexOf(i);
    return {
      size: Math.round(size),
      left: Math.round(width / 2 + middles[place] - middle(size)),
      // Those behind stand a little higher.
      bottom: Math.round(floor + (lift || (1 - scale) * first * 0.12) - size * FEET),
      turned: place > (count - 1) / 2,
      lift: Math.round(lift),
    };
  });
}
