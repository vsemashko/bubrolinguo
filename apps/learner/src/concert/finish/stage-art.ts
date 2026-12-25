import type { Actor } from '../schema.ts';

// The little theatre: a velvet curtain, a ticket with its seal, the hall in front of the stage. Every
// drawing is the inside of an SVG. `scope` starts the ids of its paints, the light comes from above.
const velvet = ['#c65a50', '#9a2f35', '#6d1d2c', '#4b1423'];
const gold = ['#ffe9a6', '#f8c54c', '#cf8a26', '#8f5414'];
const dusk = ['#1d1519', '#0c1511'];

const n = (v: number) => Math.round(v * 100) / 100;
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
/** A gradient from left to right, or down. Its colours stand at equal distances. */
const paint = (id: string, colors: string[], down = false) =>
  `<linearGradient id="${id}" x1="0" y1="0" x2="${down ? 0 : 1}" y2="${down ? 1 : 0}">` +
  colors
    .map((color, i) => `<stop offset="${n(i / (colors.length - 1))}" stop-color="${color}"/>`)
    .join('') +
  '</linearGradient>';
const fold = [velvet[2], velvet[0], velvet[1], velvet[3]];
/** A cord of gold thread: a dark side and a bright one. */
const cord = (d: string, width: number) =>
  `<path d="${d}" fill="none" stroke="${gold[2]}" stroke-width="${width}"/>` +
  `<path d="${d}" fill="none" stroke="${gold[1]}" stroke-width="${n(width * 0.55)}"/>`;

/** The left half of an open curtain, held back by a cord: 100 × 600, stretched to the stage. */
export function drape(scope: string) {
  const folds = 5;
  const edge = (u: number) => [100 * u, 52 * u, 74 * u].map(n);
  const down = ([a, b, c]: number[]) =>
    `${a} 0C${a} 190 ${b} 210 ${b} 372C${b} 420 ${c} 440 ${c} 600`;
  const strips = range(folds).map((i) => {
    const left = edge(i / folds);
    const [a, b, c] = edge((i + 1) / folds);
    return `<path d="M${down(left)}H${c}C${c} 440 ${b} 420 ${b} 372C${b} 210 ${a} 190 ${a} 0Z" fill="url(#${scope}f)"/>`;
  });
  return (
    `<defs>${paint(scope + 'f', fold)}</defs>` +
    strips.join('') +
    cord('M' + down(edge(1)), 5) +
    `<path d="M0 366Q28 384 54 364V380Q28 400 0 382Z" fill="${gold[1]}"/>` +
    `<path d="M0 377Q28 395 54 376V380Q28 400 0 382Z" fill="${gold[2]}"/>`
  );
}

/** Half of the closed curtain. It hangs straight. */
export const panel = (scope: string) =>
  `<defs>${paint(scope + 'p', fold)}</defs>` +
  range(6)
    .map((i) => `<rect x="${n(i * 16.7)}" width="17" height="600" fill="url(#${scope}p)"/>`)
    .join('') +
  `<path d="M0 588H100" stroke="${gold[1]}" stroke-width="12"/>`;

/** The upper edge of the cloth above the stage. The bars of a phone browser take its colour. */
export const hem = velvet[3];
/** The cloth above the stage. One swag, 120 × 64, goes on to both sides. */
export function valance(scope: string) {
  const hang = (y: number, dip: number) => `M0 ${y}Q60 ${y + dip} 120 ${y}`;
  const creases = [30, 52, 72].map(
    (dip) =>
      `<path d="${hang(14, dip)}" fill="none" stroke="${velvet[2]}" stroke-width="5" opacity=".5"/>` +
      `<path d="${hang(10, dip)}" fill="none" stroke="#e08a78" stroke-width="2.5" opacity=".55"/>`
  );
  const tails = [0, 120].map(
    (x) =>
      `<path d="M${x - 13} 0H${x + 13}L${x + 9} 36Q${x} 44 ${x - 9} 36Z" fill="url(#${scope}t)"/>` +
      cord(`M${x - 9} 36Q${x} 44 ${x + 9} 36`, 5)
  );
  return (
    `<defs>${paint(scope + 's', [velvet[1], velvet[0], velvet[2]], true)}${paint(scope + 't', fold)}` +
    `<pattern id="${scope}v" patternUnits="userSpaceOnUse" x="50%" width="98" height="54" viewBox="0 0 120 66" preserveAspectRatio="none">` +
    `<path d="M0 0H120V12Q60 100 0 12Z" fill="url(#${scope}s)"/>${creases.join('')}` +
    cord(hang(12, 87), 6) +
    tails.join('') +
    `<rect width="120" height="9" fill="${hem}"/><rect y="8" width="120" height="2.5" fill="${gold[1]}"/>` +
    `</pattern></defs><rect width="100%" height="100%" fill="url(#${scope}v)"/>`
  );
}

/** The ticket of the evening: a header, `band` high, and gold paper that can be torn at `tears`. */
export function ticket(width: number, height: number, band: number, tears: number[]) {
  const [corner, bite] = [13, 6];
  // Every corner and every tear is a bite out of the edge.
  const arc = (r: number, x: number, y: number) => `A${r} ${r} 0 0 0 ${n(x)} ${n(y)}`;
  const low = [...tears]
    .reverse()
    .map((x) => `H${n(x + bite)}${arc(bite, x - bite, height)}`)
    .join('');
  const foot =
    `V${height - corner}${arc(corner, width - corner, height)}${low}` +
    `H${corner}${arc(corner, 0, height - corner)}`;
  const paper =
    `M${corner} 0H${width - corner}${arc(corner, width, corner)}${foot}` +
    `V${corner}${arc(corner, corner, 0)}Z`;
  const dots = (d: string, color: string) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-dasharray="0 7"/>`;
  return (
    `<path d="${paper}" fill="var(--goldLip)" transform="translate(0 4)"/>` +
    `<path d="${paper}" fill="var(--gold)"/>` +
    `<path d="M${corner} 0H${width - corner}${arc(corner, width, corner)}V${band}H0V${corner}${arc(corner, corner, 0)}Z" fill="var(--goldLip)" opacity=".5"/>` +
    tears.map((x) => dots(`M${n(x)} ${band + 10}V${height - 11}`, 'var(--goldLip)')).join('')
  );
}

/** A disc with a wavy edge. */
function scallop(x: number, y: number, r: number, count: number) {
  const point = (i: number) => {
    const turn = (2 * Math.PI * i) / count;
    return n(x + r * Math.sin(turn)) + ' ' + n(y - r * Math.cos(turn));
  };
  const bow = n(1.12 * r * Math.sin(Math.PI / count));
  const waves = range(count).map((i) => `A${bow} ${bow} 0 0 1 ${point(i + 1)}`);
  return `M${point(0)}${waves.join('')}Z`;
}
/** The seal for a lesson without a mistake: 120 × 140. The words on it are text of the page. */
export const seal = (scope: string) =>
  `<defs>${paint(scope + 'g', gold.slice(0, 3))}${paint(scope + 'r', [velvet[2], velvet[0]], true)}</defs>` +
  `<path d="M38 88L26 136L42 127L52 139L62 96Z" fill="url(#${scope}r)"/>` +
  `<path d="M82 88L94 136L78 127L68 139L58 96Z" fill="url(#${scope}r)"/>` +
  `<path d="${scallop(60, 63, 50, 18)}" fill="${gold[3]}" opacity=".4"/>` +
  `<path d="${scallop(60, 60, 50, 18)}" fill="url(#${scope}g)" transform="rotate(45 60 60)"/>` +
  `<circle cx="60" cy="60" r="42" fill="url(#${scope}g)" transform="rotate(225 60 60)"/>` +
  `<circle cx="60" cy="60" r="38.5" fill="url(#${scope}g)" transform="rotate(45 60 60)"/>` +
  `<circle cx="60" cy="60" r="40" fill="none" stroke="${gold[0]}" stroke-width="1.5" opacity=".8"/>` +
  `<path d="M60 25l3.5 7.1 7.900 1.100-5.700 5.500 1.300 7.800-7-3.700-7 3.700 1.300-7.800-5.700-5.500 7.900-1.100Z" fill="#fffbe9"/>`;

const disc = (x: number, y: number, r: number) =>
  `M${x - r} ${y}A${r} ${r} 0 1 1 ${x + r} ${y}A${r} ${r} 0 1 1 ${x - r} ${y}Z`;
const shoulders = 'M14 132C14 102 32 90 60 90C88 90 106 102 106 132Z';
/** A pattern, like stripes and dots, has no edge that could catch the light. */
type Shape = readonly [color: string, path: string, pattern?: true];
/** The seven from behind, 120 × 130, in the dim colours of a dark hall. What comes later is in front. */
const heads: Record<Actor, Shape[]> = {
  teodor: [
    ['#6d4a2a', shoulders],
    ['#7c4420', disc(27, 53, 9) + disc(93, 53, 9)],
    ['#8a4a20', disc(60, 63, 34)],
    ['#262329', 'M20 38C17 17 46 6 70 8C97 10 108 27 97 37C80 48 34 50 20 38Z'],
    ['#262329', 'M58 9C55 0 65-2 66 8Z'],
  ],
  rudek: [
    ['#5a1f24', shoulders],
    ['#a4531d', 'M27 58L20 15C20 9 26 7 30 12L58 36Z' + 'M93 58L100 15C100 9 94 7 90 12L62 36Z'],
    ['#a4531d', disc(60, 63, 35)],
    ['#6f3311', 'M55 28H65L62 56H58ZM39 35L47 31L50 51H46ZM81 35L73 31L70 51H74Z', true],
  ],
  karolina: [
    ['#7b6b56', shoulders],
    ['#4b2a18', disc(27, 57, 9) + disc(93, 57, 9)],
    ['#5b321c', disc(60, 64, 33)],
    ['#8e2b26', 'M26 62C24 36 42 27 60 27C78 27 96 36 94 62C80 72 40 72 26 62Z'],
    ['#c9b397', [42, 60, 78].map((x) => disc(x, x === 60 ? 47 : 51, 3)).join(''), true],
    ['#a2322b', 'M57 33C44 40 24 35 22 21C21 7 34 3 45 10C53 15 58 24 57 33Z'],
    ['#a2322b', 'M63 33C76 40 96 35 98 21C99 7 86 3 75 10C67 15 62 24 63 33Z'],
    ['#8e2b26', disc(60, 30, 8)],
  ],
  dzejson: [
    ['#29304a', shoulders],
    [
      '#6b3a24',
      'M31 54L10 31C8 25 13 21 19 24L47 38Z' + 'M89 54L110 31C112 25 107 21 101 24L73 38Z',
    ],
    ['#5a2f1d', disc(60, 63, 35)],
    [
      '#33190f',
      'M36 60L30 22L42 28L47 10L55 23L62 6L69 22L79 12L80 28L91 23L84 60C76 78 44 78 36 60Z',
    ],
  ],
  professor: [
    ['#22382a', shoulders],
    ['#b0976a', 'M25 48C5 46-3 31 5 14C8 8 15 9 15 16C15 26 21 31 34 32Z'],
    ['#b0976a', 'M95 48C115 46 123 31 115 14C112 8 105 9 105 16C105 26 99 31 86 32Z'],
    ['#5b2f18', scallop(60, 66, 41, 11)],
    ['#7a4020', scallop(60, 42, 23, 8)],
  ],
  szarlotka: [
    ['#8f3e24', shoulders],
    ['#8a4a20', disc(60, 54, 32)],
    ['#e6d3b4', 'M53 23H67L64 64H56Z', true],
    ['#6f3817', 'M42 28C26 24 15 36 18 49C6 52 4 64 11 72C2 79 3 95 14 101C30 106 46 92 47 70Z'],
    [
      '#6f3817',
      'M78 28C94 24 105 36 102 49C114 52 116 64 109 72C118 79 117 95 106 101C90 106 74 92 73 70Z',
    ],
  ],
  bociana: [
    ['#fbeed6', 'M17 132C17 98 34 84 60 84C86 84 103 98 103 132Z'],
    ['#fbeed6', 'M49 72C54 62 53 52 49 44H69C66 52 67 62 73 72Z'],
    ['#a8332c', 'M37 63C45 56 77 56 85 63C90 68 88 79 81 82C68 88 54 88 41 82C34 79 32 68 37 63Z'],
    ['#6b1c1e', 'M39 70C53 77 69 77 84 70L83 74C69 81 53 81 40 74Z', true],
    ['#d9622f', 'M74 25L120 40L75 45Z'],
    ['#fbeed6', disc(59, 34, 20)],
    [
      '#fbeed6',
      'M42 27C32 27 25 20 26 10C33 13 39 13 43 11C43 5 47 1 54 0C55 6 58 9 62 9C68 12 72 17 74 24Z',
    ],
  ],
};
/** Somebody who watches. The light of the stage lies on everything that points up. */
export const head = (actor: Actor) => (scope: string) =>
  `<defs><linearGradient id="${scope}d" gradientUnits="userSpaceOnUse" x1="0" y1="10" x2="0" y2="112">` +
  `<stop stop-color="${dusk[1]}" stop-opacity=".08"/><stop offset="1" stop-color="${dusk[1]}" stop-opacity=".8"/>` +
  '</linearGradient></defs>' +
  heads[actor]
    .map(([color, d, pattern]) => {
      const low = pattern ? '' : ' transform="translate(0 2.200)"';
      const lit = pattern ? '' : `<path d="${d}" fill="#ffdfa8"/>`;
      return `${lit}<path d="${d}" fill="${color}"${low}/><path d="${d}" fill="url(#${scope}d)"${low}/>`;
    })
    .join('');

/** How far one seat is from the next. */
export const SEAT = 97;
/** Where they sit: from the middle of the row to its sides, so that nobody sits half outside. */
export const seated = (count: number, width: number) =>
  range(count).map((i) => width / 2 + (i % 2 ? SEAT : -SEAT) * Math.ceil(i / 2));
/** The backs of the seats in front of them, 60 px high. */
export function seats(scope: string, width: number) {
  const half = Math.ceil(width / SEAT / 2);
  const back = (x: number) =>
    `<rect x="${n(x - 46)}" y="2" width="92" height="80" rx="22" fill="url(#${scope}c)"/>` +
    `<path d="M${n(x - 27)} 3.500H${n(x + 27)}" stroke="#e08a78" stroke-width="3" stroke-linecap="round" opacity=".75"/>` +
    `<rect x="${n(x - 34)}" y="15" width="68" height="60" rx="14" fill="${velvet[2]}" opacity=".35"/>` +
    `<circle cx="${n(x)}" cy="28" r="3.500" fill="${gold[2]}" opacity=".8"/>`;
  return (
    `<defs>${paint(scope + 'c', [velvet[1], velvet[3], '#1c0d13'], true)}</defs>` +
    `<rect y="26" width="${width}" height="60" fill="${dusk[1]}"/>` +
    range(2 * half + 1)
      .map((i) => back(width / 2 + (i - half) * SEAT))
      .join('')
  );
}

/** What the two in the back stand on, 120 × 90: a drum of the theatre. */
export const drum = (scope: string) =>
  `<defs>${paint(scope + 'b', [velvet[2], velvet[0], velvet[1], velvet[3]])}</defs>` +
  `<path d="M4 14L12 80C30 91 90 91 108 80L116 14Z" fill="url(#${scope}b)"/>` +
  range(5)
    .map((i) => {
      const x = 23 + 18.5 * i;
      return `<path d="M${x} 38L${n(x + 7)} 52L${x} 66L${n(x - 7)} 52Z" fill="${gold[1]}" opacity="${[0.6, 0.9, 1, 0.85, 0.5][i]}"/>`;
    })
    .join('') +
  cord('M11.500 76C30 88 90 88 108.500 76', 6) +
  `<ellipse cx="60" cy="16" rx="57" ry="13" fill="${gold[2]}"/>` +
  `<ellipse cx="60" cy="13.500" rx="57" ry="12.500" fill="${gold[1]}"/>` +
  `<ellipse cx="60" cy="13.500" rx="50" ry="9.500" fill="${velvet[0]}"/>`;
/** In the studio it is an amplifier. */
export const amplifier = (scope: string) =>
  `<defs>${paint(scope + 'b', ['#48617a', '#2f4256', '#1d2a37'], true)}${paint(scope + 'g', ['#8c7a5c', '#5f523f'], true)}</defs>` +
  `<rect x="4" y="3" width="112" height="86" rx="12" fill="url(#${scope}b)"/>` +
  `<path d="M16 5.500H104" stroke="#a9c0d6" stroke-width="3" stroke-linecap="round" opacity=".65"/>` +
  `<rect x="12" y="12" width="96" height="16" rx="6" fill="${gold[1]}"/>` +
  [24, 39, 54]
    .map(
      (x) =>
        `<circle cx="${x}" cy="20" r="4.500" fill="#1d2a37"/><path d="M${x} 20V16.500" stroke="#fff3d1" stroke-width="1.500"/>`
    )
    .join('') +
  `<circle cx="96" cy="20" r="3.500" fill="#ff6a4d"/>` +
  `<rect x="12" y="34" width="96" height="48" rx="8" fill="#f2e3c2"/>` +
  `<rect x="15.500" y="37.500" width="89" height="41" rx="6" fill="url(#${scope}g)"/>` +
  range(10)
    .map(
      (i) =>
        `<path d="M${n(21 + 8.7 * i)} 39V77" stroke="#3d3427" stroke-width="1.500" opacity=".45"/>`
    )
    .join('');

/** The sign over a studio, 200 × 90: it hangs on two rods and lights up during a broadcast. */
export const sign = (scope: string) =>
  `<defs>${paint(scope + 'm', ['#4a5560', '#2a323a'], true)}</defs>` +
  `<path d="M58 0V30M142 0V30" stroke="#39434c" stroke-width="5"/>` +
  `<rect x="14" y="24" width="172" height="58" rx="17" fill="#1a2126"/>` +
  `<rect x="14" y="22" width="172" height="56" rx="17" fill="url(#${scope}m)"/>` +
  `<rect x="22" y="30" width="156" height="40" rx="11" fill="#5c1a1c"/>`;
/** Its light. */
export const glow = (scope: string) =>
  `<defs><radialGradient id="${scope}g"><stop stop-color="#ff6a4d" stop-opacity=".55"/>` +
  `<stop offset="1" stop-color="#ff6a4d" stop-opacity="0"/></radialGradient>` +
  `${paint(scope + 'l', ['#ff7a5c', '#e23b2e'], true)}</defs>` +
  `<ellipse cx="100" cy="50" rx="170" ry="96" fill="url(#${scope}g)"/>` +
  `<rect x="22" y="30" width="156" height="40" rx="11" fill="url(#${scope}l)"/>` +
  `<path d="M34 35H166" stroke="#ffd2c2" stroke-width="2.5" stroke-linecap="round" opacity=".6"/>`;

/** The colour of a voice on the display of the desk. */
export const beam = '#6db7f2';
const knobs = ['#ffcb52', '#f2efe4', '#ff7a5c', '#f2efe4'];
/** The mixing desk in front of a studio. The middle is free for the waves of the sound. */
export function desk(scope: string, width: number) {
  const half = width / 2;
  const fader = (x: number, i: number) => {
    const y = 84 + ((i * 7) % 4) * 6;
    return (
      `<path d="M${x} 80V118" stroke="#0a1017" stroke-width="5" stroke-linecap="round"/>` +
      `<rect x="${x - 9}" y="${y}" width="18" height="11" rx="4" fill="${knobs[i % 4]}"/>` +
      `<path d="M${x - 5} ${y + 5.5}H${x + 5}" stroke="#0a1017" stroke-width="1.5" opacity=".5"/>`
    );
  };
  const count = Math.floor((half - 96) / 28);
  const faders = range(Math.max(0, count)).map(
    (i) => fader(n(half - 104 - 28 * i), i) + fader(n(half + 104 + 28 * i), i + 2)
  );
  return (
    `<defs>${paint(scope + 'd', ['#3c4a59', '#1d2833', '#0f1a17'], true)}</defs>` +
    `<path d="M0 70Q${half} 44 ${width} 70V140H0Z" fill="url(#${scope}d)"/>` +
    `<path d="M0 71Q${half} 45 ${width} 71" fill="none" stroke="#7d90a5" stroke-width="3" opacity=".8"/>` +
    `<rect x="${half - 82}" y="68" width="164" height="52" rx="14" fill="#0a1218"/>` +
    faders.join('')
  );
}

/** The back of a card: 120 × 90, light on the colour of the card. */
export const back = () =>
  range(5)
    .map((row) =>
      range(6)
        .map((i) => {
          const [x, y] = [row % 2 ? 24 * i : 24 * i + 12, 22.5 * row];
          return `<path d="M${x} ${y - 7}L${x + 7} ${y}L${x} ${y + 7}L${x - 7} ${y}Z" fill="#ffffff" opacity=".2"/>`;
        })
        .join('')
    )
    .join('') + '<circle cx="60" cy="45" r="17" fill="#ffffff" opacity=".9"/>';
