import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { css as ground } from '../../../assets/scenery/land.mjs';
import { gapAt, lightAt, NOW, roadWay } from '../src/course/road/road.ts';
import { choice, other, palette, themeCss, type Paint } from '../src/ui/palette.ts';

const page = readFileSync(new URL('../public/index.html', import.meta.url), 'utf8');

const light = (channel: number) => {
  const v = channel / 255;
  return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
};
function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  return 0.2126 * light(n >> 16) + 0.7152 * light((n >> 8) & 255) + 0.0722 * light(n & 255);
}
function contrast(a: string, b: string) {
  const [low, high] = [luminance(a), luminance(b)].sort((x, y) => x - y);
  return (high + 0.05) / (low + 0.05);
}

/** What is written on what. */
const texts: [Paint, Paint[]][] = [
  ['ink', ['page', 'card', 'soft', 'right', 'wrong']],
  ['muted', ['page', 'card', 'soft', 'right', 'wrong']],
  ['mainInk', ['main']],
  ['rightInk', ['right', 'card']],
  ['wrongInk', ['wrong', 'card', 'page']],
  ['soundInk', ['sound']],
  ['soundText', ['soundSoft', 'card', 'page']],
  ['fresh', ['freshSoft', 'card', 'page']],
  ['goldInk', ['gold']],
  ['goldText', ['goldSoft', 'card', 'page']],
  ['tale', ['taleSoft', 'card', 'page']],
  ['rule', ['ruleSoft', 'card', 'page']],
  ['talk', ['talkSoft', 'card', 'page']],
  ['again', ['againSoft', 'card', 'page']],
  ['ink', ['snowTop', 'snow', 'snowLow', 'grassTop', 'grass', 'grassLow']],
  ['enamelInk', ['enamel']],
  ['ink', ['night', 'goldSoft', 'freshSoft']],
  ['trail', ['snowTop', 'snow', 'snowLow', 'grassTop', 'grass', 'grassLow']],
  ['bright', ['hang']],
  ['brightInk', ['bright']],
  ['liveInk', ['live']],
];

test('every text can be read on its background in both themes', () => {
  for (const [text, grounds] of texts)
    for (const ground of grounds)
      for (const theme of [0, 1]) {
        const ratio = contrast(palette[text][theme], palette[ground][theme]);
        const where = `${text} on ${ground}, ${theme ? 'dark' : 'light'}: ${ratio.toFixed(2)}`;
        assert(ratio >= 4.5, where);
      }
});

const mix = (a: string, b: string, part: number) =>
  '#' +
  [1, 3, 5]
    .map((i) => [a, b].map((hex) => parseInt(hex.slice(i, i + 2), 16)))
    .map(([x, y]) => Math.round(x + (y - x) * part))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');

test('the small text at the current stone can be read in the light that falls there', () => {
  for (const theme of [0, 1]) {
    const styles = ground.match(theme ? /=dark\]\{([^}]*)\}/ : /:root\{([^}]*)\}/)![1];
    const [pool, edge, strong, weak] = ['pool', 'poolEdge', 'poolIn', 'poolOut'].map(
      (name) => styles.match(`--${name}:([^;]+)`)![1]
    );
    /** The ground so far from the middle of the light, as its gradient mixes it. */
    const lit = (hill: string, far: number) => {
      const [t, out] = [Math.min(1, far * 2), Math.max(0, Math.min(1, far * 2 - 1))];
      return mix(hill, mix(pool, edge, t), (+strong + (+weak - +strong) * t) * (1 - out));
    };
    for (const width of [288, 358, 600])
      for (let now = 0; now < 6; now++) {
        const way = roadWay(width, 6, { now });
        const { x, y, wide, high } = lightAt(way, now, width);
        const stone = way.stones[now];
        for (let at = NOW / 2 + gapAt(true); at < stone.room; at += 10) {
          // The first line of a goal of three lines, under a title of one.
          const far = Math.hypot((stone.x - stone.side * at - x) / wide, (stone.y - 19 - y) / high);
          for (const hill of [palette.snowTop, palette.grassTop]) {
            const ratio = contrast(palette.trail[theme], lit(hill[theme], far));
            assert(ratio >= 4.5, `stone ${now} of ${width}, theme ${theme}: ${ratio.toFixed(2)}`);
          }
        }
      }
  }
});

test('the edge of a key stands out from the page, above all in the dark', () => {
  const [day, night] = [0, 1].map((t) => contrast(palette.edge[t], palette.page[t]));
  assert(day >= 1.5, day.toFixed(2));
  assert(night >= 3, night.toFixed(2));
});

test('a call looks the same by day and by night, because its picture is dark at the edges', () => {
  const call = Object.keys(palette).filter((name) => /^(bright|live|hang)/.test(name)) as Paint[];
  assert.equal(call.length, 8);
  for (const name of call) assert.equal(palette[name][0], palette[name][1], name);
});

test('the dark theme follows the system until the learner chooses', () => {
  const css = themeCss();
  const [day, night, chosen] = css.split('\n');
  assert.match(day, /^:root\{.*--page:/);
  assert.match(night, /^@media \(prefers-color-scheme:dark\)\{:root:not\(\[data-theme=light\]\)\{/);
  assert.match(chosen, /^:root\[data-theme=dark\]\{/);
  for (const name of Object.keys(palette))
    for (const block of [day, night, chosen]) assert(block.includes(`--${name}:`), name);
});

test('a switch back to the theme of the system follows the system again', () => {
  assert.equal(choice(other('light'), 'light'), 'dark');
  assert.equal(choice(other('dark'), 'light'), undefined);
});

test('the page has its colour before the app starts, by day and by night', () => {
  const colors = [...page.matchAll(/background: (#\w{6})/g)].map((m) => m[1]);
  assert.deepEqual(colors, [...palette.page]);
  const bars = [...page.matchAll(/name="theme-color"[^>]*content="(#\w{6})"/g)].map((m) => m[1]);
  assert.deepEqual(bars, [...palette.page]);
});

test('one typeface covers Polish, Russian and English', () => {
  const faces = [...page.matchAll(/@font-face \{[^}]*\}/g)].map(([face]) => ({
    file: face.match(/url\((\/fonts\/[^)]+)\)/)![1],
    ranges: face
      .match(/unicode-range: ([^;]+);/)![1]
      .split(/,\s*/)
      .map((r) => r.replace('U+', '').split('-'))
      .map(([from, to = from]) => [parseInt(from, 16), parseInt(to, 16)]),
  }));
  for (const { file } of faces)
    assert(existsSync(new URL('../public' + file, import.meta.url)), file);
  for (const letter of 'Aaz0ąćęłńóśźżĄĆĘŁŃÓŚŹŻАяёЁ„”—…«»')
    assert(
      faces.some(({ ranges }) =>
        ranges.some(([from, to]) => letter.codePointAt(0)! >= from && letter.codePointAt(0)! <= to)
      ),
      letter
    );
});
