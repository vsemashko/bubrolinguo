import {
  actors,
  bi,
  type Actor,
  type Label,
  type Lesson,
  type LessonKind,
} from '../../concert/schema.ts';
import type { Doing } from '../../mascots/show.ts';
import type { Paint } from '../../ui/palette.ts';
import { isActor } from '../../concert/tale.ts';
import type { Unit } from '../course.ts';

/** On the left or on the right. */
export type Side = -1 | 1;
export type Spot = { x: number; y: number };
/** A stone on the road. Its title stands on the other side, inside the bend. */
export type Stone = Spot & { side: Side; room: number };
/** A place beside the road, by the middle of the feet of what stands there. */
export type Stand = Spot & { side: Side; wide: number; high: number };
export type Way = {
  height: number;
  /** The road goes through these points. */
  line: Spot[];
  stones: Stone[];
  /** One in every bend. */
  stands: Stand[];
};

/** Pixels of a phone. */
export const STONE = 68;
/** The current stone. */
export const NOW = 88;
/** How wide the road is. */
export const ROAD = 46;
/** So many stones lie in a bend, and in the middle of it the road goes out furthest. */
const BEND = 3;
const BOW = 0.52;
export const bendOf = (i: number) => Math.floor(i / BEND);
/** From one stone to the next in the same bend, and over to the next bend. */
const NEAR = 84;
const FAR = 160;
const FIRST = 124;
const LAST = 98;
/** The current stone has a label over it, a ring around it and more text beside it. */
const MORE = 72;
const BELOW = 30;
/** Somebody waits in the bend of the current stone. At the door there is hardly any room for them. */
const WAITS = 26;
const AT_DOOR = 50;
/** From a stone to its title. The current one has a ring in between. */
export const gapAt = (current: boolean) => (current ? 26 : 12);
/** Half of a title of two lines, and half of a title with a goal. */
const TITLE = 24;
const GOAL = 70;

const between = (min: number, v: number, max: number) => Math.max(min, Math.min(max, v));

/**
 * The road of a unit, from the door of its host down to the next house. Three stones lie in a bend,
 * and each title has the inside of the bend beside its stone.
 */
export function roadWay(
  width: number,
  count: number,
  { start = 1, now = -1, lane = false }: { start?: Side; now?: number; lane?: boolean } = {}
): Way {
  const middle = width / 2;
  const large = width >= 480;
  const swing = between(58, width * 0.23, 118);
  const line: Spot[] = [{ x: middle, y: 0 }];
  const stones: Stone[] = [];
  const stands: Stand[] = [];
  let y = 0;
  for (let i = 0; i < count; i++) {
    const bend = bendOf(i);
    const begins = i % BEND === 0;
    const side = (bend % 2 ? -start : start) as Side;
    y += Math.round((i ? (begins ? FAR : NEAR) : FIRST) * (large ? 1.08 : 1));
    if (i === now) y += MORE;
    if (i && i === now + 1) y += BELOW;
    if (begins && now >= 0 && bend === bendOf(now)) y += i || i === now ? WAITS : AT_DOOR;
    // To the lessons beside it the road goes on outwards, without a turn at the last stone.
    const outside = i % BEND === 1 || (lane && i === count - 1);
    const out = swing * (outside ? 1 : BOW);
    const x = middle + side * out;
    const free = middle + out - (i === now ? NOW : STONE) / 2 - gapAt(i === now);
    stones.push({ x, y, side, room: Math.min(free, large ? 250 : 200) });
    line.push({ x, y });
  }
  // Back to the middle it needs more room than out to the edge.
  y += Math.round((lane ? LAST : LAST + 26) * (large ? 1.2 : 1));
  const last = stones.at(-1)?.side ?? 1;
  // Beside the last stretch stand the lessons that are not on the road.
  line.push({ x: lane ? laneAt(width, last) : middle, y });

  const roadAt = tracer(line);
  for (let i = 0; i < count; i += BEND) {
    const { side, y: next } = stones[i];
    const wide = Math.min(large ? 150 : 128, width * 0.36);
    const x = middle - side * Math.min(middle - wide / 2 - 2, swing + 72);
    const ground = next - (i === now ? GOAL : TITLE) - 12;
    // Snow lies at the foot of the house, and the name of the unit hangs down that far.
    const top = i ? 0 : 24;
    const stand = { x, y: ground, side: -side as Side, wide };
    // The road and the stones above may come as close as what stands there leaves them room.
    let high = 0;
    const most = large ? 160 : 140;
    while (high < most && ground - high - 2 >= top && isClear(stand, high + 2)) high += 2;
    stands.push({ ...stand, high });
  }
  return { height: y, line, stones, stands };

  /** Things are narrower at the top. */
  function isClear(stand: Omit<Stand, 'high'>, high: number) {
    for (let up = 0; up <= high; up += 2) {
      const half = (stand.wide / 2) * (up > high * 0.6 ? 0.7 : 0.94);
      const at = stand.y - up;
      if (Math.abs(roadAt(at) - stand.x) < ROAD / 2 + half - 2) return false;
      const near = stones.some((s, i) => {
        const aside = Math.max(0, Math.abs(s.x - stand.x) - half);
        return Math.hypot(aside, s.y + 3 - at) < (i === now ? NOW + 24 : STONE) / 2 + 4;
      });
      if (near) return false;
    }
    return true;
  }
}

/** The road of a unit, by its place on the whole street. Every unit begins on the other side. */
export const wayOf = ({ lessons, call, extra }: Unit, place: number, width: number, next = '') =>
  roadWay(width, lessons.length, {
    start: place % 2 ? -1 : 1,
    now: lessons.findIndex((l) => l.id === next),
    lane: !!(call || extra),
  });

/**
 * The light at the current stone: between it and whoever waits there. So it is weak at the small text
 * below them, which can be read at night too.
 */
export function lightAt({ stones, stands }: Way, now: number, width: number) {
  const [stone, stand] = [stones[now], stands[bendOf(now)]];
  return {
    x: (stone.x + stand.x) / 2,
    y: (stone.y + stand.y - stand.high / 2) / 2 - 12,
    wide: width * 0.56,
    high: 190,
  };
}

/** From one place to the next where the road is still being built, and to its ends. */
const PACE = 45;
const RUN = 66;
/** How far to the side each of them lies. */
const CHALK = [0.8, 0.98, 1, 1, 0.98, 0.8];
/**
 * The road of a unit that is planned. It runs along one side, with the places of its lessons drawn on
 * it, and in the `room` on the other side stands a sign.
 */
export function sketch(width: number, side: Side) {
  const middle = width / 2;
  const swing = Math.min(170, middle - ROAD / 2 - 14);
  const stones = CHALK.map(
    (out, i): Spot => ({
      x: middle + side * swing * out,
      y: RUN + i * PACE,
    })
  );
  const height = 2 * RUN + (CHALK.length - 1) * PACE;
  const line = [{ x: middle, y: 0 }, ...stones, { x: middle, y: height }];
  return { height, line, stones, room: middle + swing * CHALK[0] - ROAD / 2 - 14 };
}

/** Where the road runs straight down past the lessons beside it. */
export const laneAt = (width: number, side: Side) =>
  width / 2 + side * (width / 2 - Math.max(27, width * 0.06));
/** From there back to the middle. The last part of it is behind what stands on the next roof. */
export const tailWay = (width: number, side: Side): Spot[] => [
  { x: laneAt(width, side), y: 0 },
  { x: width / 2, y: 104 },
];

/** How far the road moves sideways on one pixel down. It starts and ends upright. */
const slope = (line: Spot[], i: number) => {
  const [a, b] = [line[i - 1], line[i + 1]];
  return a && b ? (b.x - a.x) / (b.y - a.y) : 0;
};

/** The road from one point to the next as a curve: its ends, and the two points that bend it. */
function curve(line: Spot[], i: number) {
  const [a, b] = [line[i], line[i + 1]];
  const high = b.y - a.y;
  // The further it goes to the side, the rounder its ends have to be.
  const reach = high * between(1 / 3, (0.56 * Math.abs(b.x - a.x)) / high, 0.86);
  return [
    a,
    { x: a.x + slope(line, i) * reach, y: a.y + reach },
    { x: b.x - slope(line, i + 1) * reach, y: b.y - reach },
    b,
  ];
}
const along = (points: Spot[], t: number, axis: 'x' | 'y') => {
  const [a, b, c, d] = points.map((p) => p[axis]);
  const s = 1 - t;
  return s ** 3 * a + 3 * s ** 2 * t * b + 3 * s * t ** 2 * c + t ** 3 * d;
};

/** The middle of the road at a height. */
export function xAt(line: Spot[], y: number) {
  const last = line.length - 2;
  const points = curve(
    line,
    between(
      0,
      line.findLastIndex((p) => p.y <= y),
      last
    )
  );
  // It only ever goes down, so halving finds the place.
  let [from, to] = [0, 1];
  for (let i = 0; i < 24; i++) {
    const t = (from + to) / 2;
    if (along(points, t, 'y') < y) from = t;
    else to = t;
  }
  return along(points, to, 'x');
}

/** The same for many heights, each of which is asked for more than once. */
function tracer(line: Spot[]) {
  const known = new Map<number, number>();
  return (y: number) => {
    const x = known.get(y) ?? xAt(line, y);
    known.set(y, x);
    return x;
  };
}

/** How big it is: on a laptop there is more room. */
export const grown = (width: number) => (width >= 480 ? 1.35 : 1);
type Box = { left: number; right: number; top: number; bottom: number };
const touch = (a: Box, b: Box) =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
/** What has to be seen: the titles, the label over the current stone, and what stands in the bends. */
const seen = ({ stones, stands }: Way, now: number): Box[] => [
  ...stones.map(({ x, y, side, room }, i) => {
    const edge = x - side * ((i === now ? NOW : STONE) / 2 + gapAt(i === now));
    const high = i === now ? GOAL : TITLE;
    const [left, right] = side > 0 ? [edge - room, edge] : [edge, edge + room];
    return { left, right, top: y - high, bottom: y + high };
  }),
  ...stones
    .slice(now, now < 0 ? 0 : now + 1)
    .map(({ x, y }) => ({ left: x - 75, right: x + 75, top: y - 113, bottom: y - 60 })),
  ...stands.map(({ x, y, wide, high }) => ({
    left: x - wide / 2,
    right: x + wide / 2,
    top: y - high,
    bottom: y,
  })),
];

/**
 * Where something small grows: in the middle of what is free between the road and the edge of the
 * column, and only where it hides nothing. It is 48 wide and 36 high.
 */
export function grass(way: Way, width: number, now = -1): Spot[] {
  const { line, stones, height } = way;
  const size = grown(width);
  const taken = seen(way, now);
  const roadAt = tracer(line);
  const found: (Spot & { side: Side })[] = [];
  for (let y = 58; y < height - 60; y += 6)
    for (const side of [1, -1] as const) {
      const edge = roadAt(y) + (side * ROAD) / 2;
      const spot = { x: Math.round((edge + (side > 0 ? width : 0)) / 2), y, side };
      if (found.every((f) => f.side !== side || y - f.y >= APART) && isFree(spot)) found.push(spot);
    }
  return found.map(({ x, y }) => ({ x, y }));

  function isFree({ x, y }: Spot) {
    const box = { left: x - 24 * size, right: x + 24 * size, top: y - 36 * size, bottom: y + 4 };
    if (box.left < 0 || box.right > width || taken.some((b) => touch(b, box))) return false;
    for (let up = 0; up <= 36 * size; up += 4) {
      if (Math.abs(roadAt(y - up) - x) < ROAD / 2 + 14 * size) return false;
      // It is narrower at the top, and a stone is round.
      const half = (up > 10 ? 15 : 24) * size;
      const near = stones.some(
        (s, i) =>
          Math.hypot(Math.max(0, Math.abs(s.x - x) - half), s.y + 3 - y + up) <
          (i === now ? NOW + 24 : STONE) / 2 + 8
      );
      if (near) return false;
    }
    return true;
  }
}
/** From one of them down to the next on the same side. */
const APART = 190;

/**
 * What stands further away, up to 94 wide. The same thing comes back after four others, and the tower
 * and the pond only after eight.
 */
const far = ['grove', 'houses', 'birches', 'tower', 'grove', 'houses', 'birches', 'pond'] as const;
export type Far = Spot & { name: (typeof far)[number]; size: number };
/** A strip beside the column, from its left edge to its right one. */
export type Strip = [from: number, to: number];
/**
 * What stands beside the column, where the page is wide enough for it: one thing or more at every
 * bend in every strip, and nothing looks out of its strip. `row` is the number of the first row on
 * the whole street.
 */
export function margins(bends: Pick<Spot, 'y'>[], strips: Strip[], row: number) {
  return strips.flatMap(([from, to], strip) => {
    const room = to - from;
    const count = Math.min(3, Math.floor((room + 70) / 160));
    const wide = room / count;
    const size = Math.min(1, wide / 104);
    return bends.flatMap(({ y }, bend) =>
      Array.from({ length: count }, (_, i): Far => {
        // Neighbours are never alike, and nothing stands in a line.
        const lot = (row + bend) * 5 + strip * 2 + i;
        const aside = (((lot * 61) % 100) / 100 - 0.5) * (wide - 96 * size);
        return {
          x: Math.round(from + (i + 0.5) * wide + aside),
          y: Math.round(y + 26 + ((lot * 37) % 120)),
          name: far[lot % far.length],
          size,
        };
      })
    );
  });
}

const round = (v: number) => Math.round(v * 10) / 10;

/** The road as a line for a drawing, down to one of its points. */
export function outline(line: Spot[], until = line.length - 1) {
  const curves = line.slice(1, until + 1).map((end, i) => {
    const [, b, c] = curve(line, i);
    return `C${[b.x, b.y, c.x, c.y].map(round).join(' ')} ${end.x} ${end.y}`;
  });
  return `M${line[0].x} ${line[0].y}` + curves.join('');
}

/** From one footprint to the next. */
export const STEP = 19;
/** Footprints on the way down to a height, left and right in turn. */
export function prints(line: Spot[], until: number) {
  const found: (Spot & { angle: number })[] = [];
  let walked = 8;
  let last = line[0];
  for (let i = 0; i < line.length - 1; i++) {
    const points = curve(line, i);
    for (let t = 1 / 80; t <= 1; t += 1 / 80) {
      const here = { x: along(points, t, 'x'), y: along(points, t, 'y') };
      if (here.y > until) return found;
      const [dx, dy] = [here.x - last.x, here.y - last.y];
      const far = Math.hypot(dx, dy);
      last = here;
      walked += far;
      if (walked < STEP) continue;
      walked = 0;
      const foot = (found.length % 2 ? 7 : -7) / far;
      found.push({
        x: round(here.x + dy * foot),
        y: round(here.y - dx * foot),
        angle: round((Math.atan2(-dx, dy) * 180) / Math.PI),
      });
    }
  }
  return found;
}

export type StoneState = 'done' | 'now' | 'open' | 'ahead';
/** `open`: it was passed over, because the learner could not listen, or can be done already. */
export function stateOf(
  id: string,
  { completed, next }: { completed: string[]; next?: string },
  canOpen: boolean
): StoneState {
  if (id === next) return 'now';
  if (completed.includes(id)) return 'done';
  return canOpen ? 'open' : 'ahead';
}

const actions: Record<StoneState, Label> = {
  done: bi('Повторить', 'Review'),
  now: bi('Начать', 'Start'),
  open: bi('Пройти', 'Play'),
  ahead: bi('Посмотреть', 'Preview'),
};
/** What a press on a lesson does. A look at one that is still ahead does not begin it. */
export const actionOf = (state: StoneState, session?: { preview?: boolean }): Label =>
  session && !session.preview ? bi('Продолжить', 'Continue') : actions[state];

type Look = { sign: string; ink: Paint; ground: Paint; doing: Doing };
const looks: Partial<Record<LessonKind, Look>> = {
  mixed: { sign: 'mixed', ink: 'talk', ground: 'talkSoft', doing: 'chat' },
  story: { sign: 'story', ink: 'tale', ground: 'taleSoft', doing: 'read' },
  grammar: { sign: 'grammar', ink: 'rule', ground: 'ruleSoft', doing: 'write' },
  words: { sign: 'words', ink: 'fresh', ground: 'freshSoft', doing: 'card' },
  radio: { sign: 'radio', ink: 'soundText', ground: 'soundSoft', doing: 'listen' },
  review: { sign: 'review', ink: 'again', ground: 'againSoft', doing: 'search' },
  speaking: { sign: 'speaking', ink: 'soundText', ground: 'soundSoft', doing: 'mic' },
  writing: { sign: 'writing', ink: 'tale', ground: 'taleSoft', doing: 'write' },
  roleplay: { sign: 'roleplay', ink: 'talk', ground: 'talkSoft', doing: 'chat' },
  call: { sign: 'call', ink: 'rightInk', ground: 'right', doing: 'chat' },
  listen: { sign: 'listen', ink: 'soundText', ground: 'soundSoft', doing: 'listen' },
};
/** Its sign, its colours, and what somebody who waits for it does. The last one of a unit is a cup. */
export const look = (kind: LessonKind, last = false): Look => ({
  ...(looks[kind] ?? { sign: 'star', ink: 'talk', ground: 'talkSoft', doing: 'chat' }),
  ...(last && ({ sign: 'cup', ink: 'goldText', ground: 'goldSoft' } as const)),
});

const everybody = Object.keys(actors) as Actor[];
/** Whose house a unit begins with: the one who calls after it. */
export const hostOf = ({ call, lessons }: Pick<Unit, 'call' | 'lessons'>): Actor =>
  (call ?? lessons[0]).actor;

/** Who waits at the stone of a lesson: its actor, or somebody else in it if that one is at home. */
export function waitingFor({ actor, tasks }: Lesson, host: Actor): Actor {
  const talking = tasks.flatMap((t) => t.lines ?? []).flatMap(([who]) => (isActor(who) ? who : []));
  return [actor, ...talking, ...everybody].find((who) => who !== host)!;
}

/** Who looks in today. `busy` are those who are on the road already. */
export function visitor(day: number, busy: Actor[]): Actor {
  const free = everybody.filter((who) => !busy.includes(who));
  return free[day % free.length];
}

/** What stands beside the road of each unit. Some of it belongs to the stories of the unit. */
const streets = [
  ['letterbox', 'lime', 'bicycle'],
  ['stop', 'bakery', 'pigeons'],
  ['lamp', 'bench', 'lime'],
  ['posters', 'maluch', 'nest'],
  ['cart', 'bicycle', 'lamp'],
];
const winter: Record<string, string> = { lime: 'spruce', bicycle: 'snowman' };
export const isWinter = (month: number) => month === 11 || month < 2;
/** Three things for the bends of a unit. In winter some of them are others. */
export const thingsFor = (unit: number, month: number) =>
  streets[unit % streets.length].map((name) => (isWinter(month) && winter[name]) || name);

/**
 * How far down the page opens, when so much of it is seen at once. The current stone is a little
 * above the middle, so that the next ones are in sight. It is lower, but not at the lower edge, if
 * this brings something on the screen that belongs to it: whoever waits there, the house of the unit,
 * or the stone that has just been done. A call that rings is always in sight, because the way goes on
 * below it. Everything is given by its upper edge. `before` are the house and the stones behind the
 * learner: how far down the page is when one can just be seen as a whole, and when it is just gone.
 * Nothing in between, or it would be cut.
 */
export function opening(
  stone: number,
  above: (number | undefined)[],
  height: number,
  {
    call = Infinity,
    before = [],
  }: { call?: number; before?: { seen: number; gone: number }[] } = {}
) {
  const fits = (top?: number): top is number =>
    top !== undefined && stone - top <= Math.min(height * 0.77, height - NOW / 2 - 28);
  const lowest = Math.min(call, ...above.filter(fits));
  const best = Math.min(stone - height * 0.45, lowest);
  const cut = before.find(({ seen, gone }) => best > seen && best < gone);
  if (!cut) return Math.max(0, best);
  const { seen, gone } = cut;
  // Whoever waits has air over the head, so a few pixels more do no harm.
  return Math.max(0, gone <= lowest + 8 && gone - best < best - seen ? gone : seen);
}

/** When all is done: the end of the road with the last bend above it, and always its key. */
export const closing = (end: { y: number; height: number }, height: number) =>
  Math.max(end.y - 72, end.y + end.height + 16 - height);
