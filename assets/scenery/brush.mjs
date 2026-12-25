// The paint and the brushes for everything along the road. Things stand with their feet at 0,0, and
// up is negative. The light comes from the top left, so the shade of a thing lies at its right.

// Where the light falls, the colour itself, and where the light does not reach.
const tones = {
  leaf: ['#a9dd98', '#62b87a', '#3a8c68'],
  pine: ['#5da283', '#3a7a62', '#285a4c'],
  coral: ['#ff9d7c', '#f0694b', '#cf4638'],
  red: ['#f07a65', '#d8433b', '#a92c33'],
  gold: ['#ffe596', '#f8c54c', '#dc982c'],
  orange: ['#ffbd6b', '#f39235', '#d66f22'],
  teal: ['#8adccd', '#42b0a9', '#2a848b'],
  sky: ['#d6effd', '#9fd2f5', '#6cabe0'],
  blue: ['#8cbdf2', '#4f8cd6', '#3666b2'],
  plum: ['#bd9ddd', '#8c69bb', '#674898'],
  pink: ['#ffd3d2', '#f79fac', '#de708c'],
  cream: ['#fffaf0', '#ffeed0', '#eecb9b'],
  wood: ['#dfa268', '#b9763f', '#8a4f2b'],
  bark: ['#a97250', '#815036', '#5f3826'],
  steel: ['#f1f4f5', '#c6cfd8', '#929fb0'],
  iron: ['#8d97b8', '#626b90', '#474f73'],
  dove: ['#c3cede', '#93a3bd', '#6b7b99'],
  snow: ['#ffffff', '#f0f6fc', '#cddcec'],
  plaster: ['#fff3dc', '#f6d9b4', '#e3b98c'],
  brick: ['#f0aa88', '#e0906c', '#c77450'],
  // The tiles of the roofs: in the light, the tile, and the line under it.
  tealTile: ['#6cc9bd', '#43aca4', '#2f8a88'],
  brickTile: ['#f39a78', '#e27456', '#bf5440'],
  slateTile: ['#93a6cf', '#6f83b3', '#546795'],
  amberTile: ['#f7bd6d', '#e79a45', '#c27a30'],
  mossTile: ['#86c08e', '#5f9f72', '#44805b'],
  roseTile: ['#f6a9a8', '#e58087', '#c2606b'],
  plumTile: ['#b79bd8', '#9376bb', '#735a9b'],
};
const shade = '#4a1533';
const round = (v) => Math.round(v * 100) / 100;

/** What the moon leaves of a colour. Snow keeps more of it than anything else. */
const moonlit = { snow: ['#dce8f6', '#b7cae0', '#879fbd'] };
const dusk = (hex) =>
  '#' +
  [0.77, 0.75, 0.84]
    .map((part, i) => Math.round(parseInt(hex.slice(1 + 2 * i, 3 + 2 * i), 16) * part))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');
/** Every colour of the paint box by the name of its variable, by day or in the dark theme. */
export const paints = (dark) =>
  Object.entries(tones).flatMap(([tone, day]) =>
    (dark ? (moonlit[tone] ?? day.map(dusk)) : day).map((color, i) => [`--sc-${tone}${i}`, color])
  );
/** The three shades of a tone as they are on the page. */
export const shades = (tone) => [0, 1, 2].map((i) => `var(--sc-${tone}${i})`);
const block = (dark) =>
  paints(dark)
    .map((pair) => pair.join(':'))
    .join(';');
/**
 * In the evening all of the scenery is in another light, and `sc-away` marks a drawing that nobody
 * can see. The page needs this once.
 */
export const css = `
:root{${block(false)}}
:root[data-theme=dark]{${block(true)}}
.sc-away .sc-alive{animation-play-state:paused}
`;

/** A short name for a text, so that an outline has the same id wherever it is drawn. */
function named(text) {
  let hash = 7;
  for (let i = 0; i < text.length; i++) hash = (Math.imul(hash, 31) + text.charCodeAt(i)) | 0;
  return 'o' + (hash >>> 0).toString(36);
}

// Outlines, as path data.
export const disc = (x, y, r, ry = r) =>
  `M${round(x - r)} ${round(y)}a${r} ${ry} 0 1 1 ${2 * r} 0a${r} ${ry} 0 1 1 ${-2 * r} 0Z`;
/** A box by its left, its top, its width and its height. */
export const box = (x, y, w, h, r = 4) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}` +
  `h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

/** `scope` starts every id, so that several drawings live on one page. */
export function brush(scope) {
  const used = new Set();
  const flat = (tone) => (tone in tones ? shades(tone)[1] : tone);
  function paint(tone) {
    if (!(tone in tones)) return tone;
    used.add(tone);
    return `url(#${scope}${tone})`;
  }
  const faint = (opacity) => (opacity < 1 ? ` opacity="${opacity}"` : '');
  const fill = (d, tone, opacity = 1) => `<path d="${d}" fill="${paint(tone)}"${faint(opacity)}/>`;
  const line = (d, tone, width = 4, opacity = 1) =>
    `<path d="${d}" fill="none" stroke="${flat(tone)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${faint(opacity)}/>`;
  const at = (x, y, art, { angle = 0, scale = 1, flip = false } = {}) =>
    `<g transform="translate(${x} ${y})${angle ? ` rotate(${angle})` : ''}${scale !== 1 || flip ? ` scale(${flip ? -scale : scale} ${scale})` : ''}">${art}</g>`;
  /** What is painted only inside an outline. */
  function inside(d, art) {
    const id = scope + named(d);
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
  }
  /** A chubby thing: its own colour, and a crescent of shade along the far edge. */
  function solid(d, tone, deep = 5) {
    const id = scope + named(d);
    const use = (more) => `<use href="#${id}p" ${more}/>`;
    return (
      `<clipPath id="${id}"><path id="${id}p" d="${d}"/></clipPath><g clip-path="url(#${id})">` +
      use(`fill="${paint(tone)}"`) +
      use(`fill="${shade}" fill-opacity=".18"`) +
      use(`x="${-deep}" y="${round(-0.8 * deep)}" fill="${paint(tone)}"`) +
      '</g>'
    );
  }
  /** The ground under a thing. Its colour comes from the theme. */
  const ground = (half, x = 0) =>
    `<ellipse class="sc-ground" cx="${x}" cy="1" rx="${half}" ry="${round(5 + half * 0.07)}" fill="#e6ecdf"/>` +
    `<ellipse cx="${x + 2}" cy="1.5" rx="${round(half * 0.72)}" ry="${round(3 + half * 0.045)}" fill="#22382d" opacity=".13"/>`;
  /** Moves by itself. `name` is a movement from the style sheet, and it turns around x, y. */
  const alive = (name, x, y, art) =>
    `<g class="sc-alive sc-${name}" style="transform-origin:${x}px ${y}px">${art}</g>`;
  /** Seen only in the dark theme: a lamp that is on. */
  const lit = (art) => `<g class="sc-lit">${art}</g>`;
  const glow = (x, y, r, color = '#ffd98a', strength = 0.75) => {
    const id = scope + 'glow' + named(color + x + y);
    return (
      `<radialGradient id="${id}"><stop stop-color="${color}" stop-opacity="${strength}"/><stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>` +
      `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#${id})"/>`
    );
  };
  const defs = () =>
    '<defs>' +
    [...used]
      .map(
        (tone) =>
          `<linearGradient id="${scope}${tone}" x2=".5" y2="1">` +
          shades(tone)
            .map((color, i) => `<stop offset="${i / 2}" stop-color="${color}"/>`)
            .join('') +
          '</linearGradient>'
      )
      .join('') +
    '</defs>';
  return { fill, line, at, inside, solid, ground, alive, lit, glow, defs };
}
