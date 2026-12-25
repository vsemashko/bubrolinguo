// The ground of the street: hills that lie in front of one another like the flats of a small stage,
// and the light on them. Their colours are those of the page, because texts stand on them.
import { shades } from './brush.mjs';
import { tileOf } from './roofs.mjs';

const round = (v) => Math.round(v * 10) / 10;
const range = (count) => Array.from({ length: count }, (_, i) => i);
/** From 0 to 1 and no further, with a soft start and a soft end. */
const ease = (t) => (1 - Math.cos(Math.PI * Math.max(0, Math.min(1, t)))) / 2;

/**
 * The line of a hill. Its top is at `x`, `y`, where something stands. From there it falls a little to
 * the near edge of the column, and more across the road. Beyond the column it goes on in waves.
 */
const lineOf =
  ({ x, y, side = 1, fall = 46 }, from, to) =>
  (at) => {
    const far = (at - x) * side;
    const wide = to - from;
    const down = far < 0 ? 12 * ease(-far / (wide * 0.3)) : fall * ease(far / (wide * 0.74));
    const out = Math.max(from - at, at - to, 0);
    return y + down - 0.5 * down * ease(out / 260) + 16 * ease(out / 120) * Math.sin(out / 88);
  };

/** The same line as a path from edge to edge. */
function ridge(line, width) {
  const count = Math.ceil(width / 60);
  const step = (width + 8) / count;
  const bend = (x) => ((line(x + 1) - line(x - 1)) * step) / 6;
  return range(count).reduce(
    (d, i) => {
      const [a, b] = [i * step - 4, (i + 1) * step - 4];
      const points = [a + step / 3, line(a) + bend(a), b - step / 3, line(b) - bend(b), b, line(b)];
      return `${d}C${points.map(round).join(' ')}`;
    },
    `M-4 ${round(line(-4))}`
  );
}

/**
 * The ground of a piece of the street. Every hill is light at its top and gets darker towards the
 * next one. The column goes from `from` to `to`, and the page is as wide as the drawing.
 */
export function land(scope, { width, height, from, to, hills, host, winter }) {
  const [top, slope, low] = winter
    ? ['snowTop', 'snow', 'snowLow']
    : ['grassTop', 'grass', 'grassLow'];
  const stop = (at, name) => `<stop offset="${at}" stop-color="var(--${name})"/>`;
  const lines = hills.map((hill) => ridge(lineOf(hill, from, to), width));
  const art = lines
    .map((d, i) => {
      const { y } = hills[i];
      const end = Math.min(y + 420, (hills[i + 1]?.y ?? Infinity) + 40);
      const id = `${scope}hill${i}`;
      // A hill throws a soft shade on the one behind it.
      const shade = [30, 18, 8]
        .map((w) => `<path d="${d}" fill="none" stroke="var(--hollow)" stroke-width="${w}"/>`)
        .join('');
      return (
        `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="0" y1="${round(y)}" y2="${round(end)}">` +
        stop(0, top) +
        stop(0.34, slope) +
        stop(1, low) +
        '</linearGradient>' +
        shade +
        `<path d="${d}V${height}H-4Z" fill="url(#${id})"/>` +
        `<path d="${d}" fill="none" stroke="var(--rim)" stroke-width="2.5"/>`
      );
    })
    .join('');
  // The house lends the grass a touch of its colour. Snow stays clean.
  const touch =
    host && !winter
      ? `<path d="${lines[0]}V${height}H-4Z" fill="${shades(tileOf(host))[1]}" opacity=".06"/>`
      : '';
  return art + touch;
}

/** The light of the stage falls on the current stone and on whoever waits there. */
export function pool(scope, { x, y, wide, high }) {
  return (
    `<radialGradient id="${scope}pool"><stop stop-color="var(--pool)" stop-opacity="var(--poolIn)"/><stop offset=".5" stop-color="var(--poolEdge)" stop-opacity="var(--poolOut)"/><stop offset="1" stop-color="var(--poolEdge)" stop-opacity="0"/></radialGradient>` +
    `<ellipse cx="${x}" cy="${y}" rx="${wide}" ry="${high}" fill="url(#${scope}pool)"/>`
  );
}

/** Light and shade on the ground. The page needs this once. */
export const css = `
:root{--rim:#ffffff;--hollow:rgba(38,72,88,.03);--pool:#fffaf0;--poolEdge:#fff6df;--poolIn:1;--poolOut:.75}
:root[data-theme=dark]{--rim:rgba(190,220,235,.2);--hollow:rgba(0,0,0,.09);--pool:#ffb066;--poolEdge:#e0733a;--poolIn:.32;--poolOut:.14}
`;
