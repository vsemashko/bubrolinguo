// The beginning of the street: the sky over the roofs of the town, and the two posts of the sign with
// the name of a topic. By day it is misty, in the dark theme the windows are lit.
import { box, brush, disc } from './brush.mjs';

const range = (count) => Array.from({ length: count }, (_, i) => i);
/** Always the same number between 0 and 1 for the same place. */
const luck = (seed) => {
  const v = Math.sin(seed * 12.9898 + 4.1414) * 43758.5453;
  return v - Math.floor(v);
};

/** Gables of old houses, from the left edge to the right one, `h` high. */
const gables = [
  (w, h) => `l${w / 2} ${-h}l${w / 2} ${h}`,
  // In steps, as in Gdańsk.
  (w, h) =>
    `v${-h * 0.34}h${w * 0.18}v${-h * 0.33}h${w * 0.18}v${-h * 0.33}h${w * 0.28}v${h * 0.33}h${w * 0.18}v${h * 0.33}h${w * 0.18}v${h * 0.34}`,
  // Rounded, with a shoulder.
  (w, h) =>
    `q${w * 0.02} ${-h * 0.42} ${w * 0.24} ${-h * 0.46}q${w * 0.02} ${-h * 0.54} ${w * 0.24} ${-h * 0.54}t${w * 0.24} ${h * 0.54}q${w * 0.24} ${h * 0.04} ${w * 0.26} ${h * 0.46}`,
  (w, h) => `v${-h * 0.5}h${w}v${h * 0.5}`,
];

/** A row of houses on the line at y = 0, from the left edge to the right one. */
function row(width, { seed, least, most }) {
  const houses = [];
  for (let x = -10, i = 0; x < width + 10; i++) {
    const w = 30 + Math.round(luck(seed + i) * 26);
    const h = least + Math.round(luck(seed + i + 50) * (most - least));
    houses.push({ x, w, h, gable: Math.floor(luck(seed + i + 90) * gables.length) });
    x += w - 1;
  }
  return houses;
}
const outline = (houses) =>
  houses
    .map(({ x, w, h, gable }) => `M${x} 30V${-h}${gables[gable](w, w * 0.62)}V30Z`)
    .join('')
    .replace(/\d+\.\d+/g, (v) => String(Math.round(v * 10) / 10));
const windows = (houses, seed, share) =>
  houses
    .flatMap(({ x, w, h }, n) =>
      range(Math.floor(h / 17)).flatMap((floor) =>
        range(Math.floor((w - 8) / 11))
          .filter((i) => luck(seed + n * 31 + floor * 7 + i) < share)
          .map((i) => box(x + 7 + i * 11, 8 - h + floor * 17, 5, 8, 1.6))
      )
    )
    .join('');

/** Two towers of a church. The left one is higher and wears a crown. */
const church =
  'M-34 30V-92L-29-98L-27-116L-23-142L-19-116L-17-98L-12-92V30ZM10 30V-74Q21-84 32-74V30ZM12-78Q21-96 30-78ZM19.6-88H22.4V-104H19.6ZM-14 30V-44L-1-66L12-44V30Z';

/** The sky and the town on `width` × 170. The ground begins at 150 and hides the feet of the houses. */
export function town(scope, width, { winter } = {}) {
  const line = 158;
  const far = row(width, { seed: 3, least: 34, most: 62 });
  const near = row(width, { seed: 8, least: 14, most: 34 });
  const at = (x, y, art) => `<g transform="translate(${x} ${y})">${art}</g>`;
  const fill = (d, color, more = '') => `<path d="${d}" fill="${color}" ${more}/>`;
  const stars = range(Math.round(width / 20)).map((i) =>
    disc(
      Math.round(luck(i + 1) * width),
      Math.round(4 + luck(i + 40) * 74),
      0.7 + Math.round(luck(i + 70) * 9) / 10
    )
  );
  const moon = Math.round(width * 0.78);
  /** Snow looks out from behind every edge that points up. */
  const snowy = (houses, much) =>
    winter ? at(0, line - 3, fill(outline(houses), 'var(--sc-snow1)', `opacity="${much}"`)) : '';
  return (
    `<linearGradient id="${scope}sky" x2="0" y2="1"><stop stop-color="var(--page)"/><stop offset=".42" stop-color="var(--sky)"/><stop offset=".72" stop-color="var(--dawn)"/></linearGradient>` +
    `<radialGradient id="${scope}sun"><stop stop-color="var(--sun)" stop-opacity=".6"/><stop offset="1" stop-color="var(--sun)" stop-opacity="0"/></radialGradient>` +
    fill(`M0 0H${width}V200H0Z`, `url(#${scope}sky)`) +
    `<g class="sc-lit">${fill(stars.join(''), '#e9f1ff', 'opacity=".75"')}</g>` +
    `<circle cx="${moon}" cy="54" r="48" fill="url(#${scope}sun)"/>` +
    `<g class="sc-noon">${fill(disc(moon, 54, 14), 'var(--sun)')}</g>` +
    `<g class="sc-lit">${at(moon, 54, fill('M4-14A14.5 14.5 0 1 0 14 6A12 12 0 0 1 4-14Z', 'var(--sun)'))}</g>` +
    at(Math.round(width * 0.27), line, fill(church, 'var(--mist)')) +
    snowy(far, 0.55) +
    at(0, line, fill(outline(far), 'var(--mist)')) +
    at(
      0,
      line,
      `<g class="sc-lit">${fill(windows(far, 11, 0.34), '#ffd98a', 'opacity=".6"')}</g>`
    ) +
    snowy(near, 1) +
    at(0, line, fill(outline(near), 'var(--roofs)')) +
    at(0, line, `<g class="sc-lit">${fill(windows(near, 23, 0.5), '#ffcf75')}</g>`)
  );
}

/** One post of the sign over the road, 96 high. Its foot is at 14,96. */
export function post(scope, { winter } = {}) {
  const b = brush(scope);
  const art =
    b.at(14, 96, b.ground(16)) +
    b.solid(box(10.5, 6, 7, 90, 2.5), 'iron', 2.5) +
    b.solid(box(7, 84, 14, 13, 3), 'iron', 3) +
    b.solid(disc(14, 7, 6), 'gold', 2) +
    (winter ? b.fill('M3 97C4 89 9 90 14 88S25 90 26 97Q14 100 3 97Z', 'snow') : '');
  return b.defs() + art;
}

/** Snow that lies on the upper edge of a sign, on 200 × 14, to be stretched. */
export const cap =
  '<path d="M1 14C1 5 5 3 13 3C40 0 60 4 90 2S150 0 186 3C195 3 199 6 199 14Q188 10 176 13T150 11T118 13T84 11T52 13T24 11T1 14Z" fill="var(--sc-snow1)"/>';

/** The air over the town. The page needs this once. */
export const css = `
:root{--sky:#e3eff8;--dawn:#fcebdc;--mist:#ccdce8;--roofs:#b3c8d8;--sun:#fff3cf}
:root[data-theme=dark]{--sky:#1c2c46;--dawn:#41405f;--mist:#22344a;--roofs:#182736;--sun:#f6e7bf}
.sc-sky{position:sticky;top:0;height:0;pointer-events:none}
.sc-sky div{position:absolute;top:0;height:100vh;overflow:hidden}
.sc-sky i{position:absolute;top:-10px;border-radius:50%;background:var(--flake);box-shadow:0 0 2px .5px var(--flakeEdge);animation:sc-fall linear infinite;will-change:transform}
:root{--flake:#fff;--flakeEdge:rgba(110,150,178,.5);--halo:transparent}
:root[data-theme=dark]{--flake:radial-gradient(closest-side,rgba(214,228,244,.75),transparent);--flakeEdge:transparent;--halo:rgba(24,38,46,.7)}
@keyframes sc-fall{from{transform:none}35%{transform:translate3d(16px,35vh,0)}70%{transform:translate3d(-10px,72vh,0)}to{transform:translate3d(8px,105vh,0)}}
@media (prefers-reduced-motion:reduce){.sc-sky{display:none}}
`;
