export type Theme = 'light' | 'dark';
type Pair = readonly [light: string, dark: string];

/**
 * Every colour has one job. Green is for the main button and the way on, blue for sound, plum for
 * new words, gold for what is done, mint and peach for right and wrong.
 */
export const palette = {
  page: ['#FBF9F2', '#121D18'],
  card: ['#FFFFFF', '#1C2B24'],
  /** Quiet surfaces: a track, an empty slot, a key that waits. */
  soft: ['#EDF2E9', '#26382F'],
  ink: ['#22382D', '#F0F6F1'],
  muted: ['#5A6F64', '#A3B8AC'],
  /** Lines that divide. The edge of a key is stronger, because a key wants to be found. */
  outline: ['#D5DFD5', '#3A5045'],
  edge: ['#BCCBC0', '#547061'],
  /** The side of a key. It disappears when the key is pressed. */
  lip: ['#A9BAAE', '#3A5145'],
  /** Under words that can be tapped. */
  dots: ['#A9B8AE', '#5C7266'],
  main: ['#23835B', '#62CB98'],
  mainInk: ['#FFFFFF', '#0C1912'],
  mainLip: ['#1A6446', '#3E9A6E'],
  right: ['#D8F3E2', '#1A3A2B'],
  rightInk: ['#156B45', '#84E3B3'],
  rightLine: ['#7CCB9F', '#3F8F69'],
  wrong: ['#FFE8DA', '#44271B'],
  wrongInk: ['#A3401A', '#FFB48F'],
  wrongLine: ['#EFA583', '#A35C3B'],
  wrongLip: ['#7B2E10', '#D58259'],
  sound: ['#2876BA', '#6DB7F2'],
  soundInk: ['#FFFFFF', '#0B1A26'],
  soundLip: ['#1C5A92', '#3F86BF'],
  soundSoft: ['#E1EFFB', '#1B3345'],
  soundText: ['#1E68A8', '#93CAF7'],
  fresh: ['#74469B', '#D8B2F7'],
  freshSoft: ['#F2E7FA', '#352748'],
  gold: ['#FFCB52', '#FFCB52'],
  goldInk: ['#573A00', '#3D2900'],
  goldLip: ['#E0A32A', '#C48A1C'],
  goldSoft: ['#FFF1CC', '#3A301A'],
  goldText: ['#8A5A00', '#FFD679'],
  /** What a lesson on the road is about: a story, grammar, new expressions, a review. */
  tale: ['#A8365F', '#F7A6C0'],
  taleSoft: ['#FBE0E8', '#4A2633'],
  rule: ['#0E6B74', '#7ED3DA'],
  ruleSoft: ['#D6EEF0', '#173D43'],
  talk: ['#4A55AE', '#B4BEFB'],
  talkSoft: ['#E3E7FB', '#2C335A'],
  again: ['#7A5531', '#E4C49C'],
  againSoft: ['#F4E5CF', '#40311F'],
  /** The hills under the road: their tops, their slopes and the hollows, in winter and in summer. */
  snowTop: ['#FFFFFF', '#2B424B'],
  snow: ['#EFF6FA', '#1F323A'],
  snowLow: ['#D9E8F1', '#17262D'],
  grassTop: ['#F4F8E4', '#2B4634'],
  grass: ['#E4F0D0', '#1F3628'],
  grassLow: ['#D3E4BB', '#17291E'],
  /** The night over a picture that is still asleep. */
  night: ['#C3CDEB', '#232C54'],
  /** Quiet texts that stand on them. */
  trail: ['#475C51', '#B6C8BD'],
  /** The signs of the streets, as they hang in Polish towns. */
  enamel: ['#2F4DA0', '#2B458C'],
  enamelInk: ['#FFFFFF', '#EFF3FF'],
  /** A video call: words and keys on the picture, the open line, and the end of it. */
  bright: ['#FFFFFF', '#FFFFFF'],
  brightInk: ['#1A6446', '#1A6446'],
  brightLip: ['#B3C7BB', '#B3C7BB'],
  live: ['#62CB98', '#62CB98'],
  liveInk: ['#0C1912', '#0C1912'],
  liveLip: ['#3E9A6E', '#3E9A6E'],
  hang: ['#D23C2B', '#D23C2B'],
  hangLip: ['#992619', '#992619'],
} as const satisfies Record<string, Pair>;
export type Paint = keyof typeof palette;

const names = Object.keys(palette) as Paint[];
const block = (theme: 0 | 1) =>
  `color-scheme:${theme ? 'dark' : 'light'};` +
  names.map((name) => `--${name}:${palette[name][theme]}`).join(';');

/** The colours as variables of the page. The system chooses the theme until the learner does. */
export const themeCss = () =>
  [
    `:root{${block(0)}}`,
    `@media (prefers-color-scheme:dark){:root:not([data-theme=light]){${block(1)}}}`,
    `:root[data-theme=dark]{${block(1)}}`,
  ].join('\n');

export const other = (theme: Theme): Theme => (theme === 'dark' ? 'light' : 'dark');
/** What to remember after a switch. Back at the theme of the system, the app follows it again. */
export const choice = (theme: Theme, system: Theme): Theme | undefined =>
  theme === system ? undefined : theme;
