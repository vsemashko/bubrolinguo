import test from 'node:test';
import assert from 'node:assert/strict';
import { castMembers, pose } from '../../../assets/mascots/pocket-pals/studio/vector/index.mjs';
import { attributes, changes, parse, type Change, type Piece } from '../src/ui/changes.ts';

const between = (a: string, b: string) => changes(parse(a), parse(b));

test('an unchanged frame changes nothing', () => {
  const frame = '<g fill="red"><path d="M0 0"/></g><circle r="3"/>';
  assert.deepEqual(between(frame, frame), []);
});

test('only the attributes that differ are set', () => {
  assert.deepEqual(
    between('<g><path d="M0 0" fill="red"/></g>', '<g><path d="M1 0" fill="red"/></g>'),
    [{ at: [0, 0], set: { d: 'M1 0' } }]
  );
  assert.deepEqual(between('<g opacity="0"/>', '<g transform="scale(2)"/>'), [
    { at: [0], set: { transform: 'scale(2)', opacity: null } },
  ]);
});

test('another kind of element is replaced, and another number of them redraws the parent', () => {
  assert.deepEqual(between('<g/><path d="M0 0"/>', '<g/><circle r="1"/>'), [
    { at: [1], outer: '<circle r="1"/>' },
  ]);
  assert.deepEqual(between('<g id="a"><g/></g>', '<g id="b"><g/><g/></g>'), [
    { at: [0], set: { id: 'b' } },
    { at: [0], inner: '<g/><g/>' },
  ]);
  assert.deepEqual(between('<g/>', '<g/><g/>'), [{ at: [], inner: '<g/><g/>' }]);
});

test('words on a picture change with it', () => {
  assert.deepEqual(between('<text x="1">7:00</text>', '<text x="1">7:01</text>'), [
    { at: [0], inner: '7:01' },
  ]);
});

/** The page after the changes, made without a browser. */
function applied(markup: string, list: Change[]): string {
  const root: Piece = { name: 'svg', own: '', markup, inner: markup, children: parse(markup) };
  const write = (p: Piece): string =>
    `<${p.name}${p.own}>${p.children.length ? p.children.map(write).join('') : p.inner}</${p.name}>`;
  for (const change of list) {
    const above = change.at.slice(0, -1).reduce((p, i) => p.children[i], root);
    const piece = change.at.reduce((p, i) => p.children[i], root);
    if ('outer' in change) above.children[change.at.at(-1)!] = parse(change.outer)[0];
    else if ('inner' in change) {
      piece.inner = change.inner;
      piece.children = parse(change.inner);
    } else {
      const own: Record<string, string | null> = { ...attributes(piece.own), ...change.set };
      piece.own = Object.entries(own)
        .filter(([, value]) => value !== null)
        .map(([name, value]) => ` ${name}="${value}"`)
        .join('');
    }
  }
  return root.children.map(write).join('');
}
const whole = (markup: string) => applied(markup, []);
// The order of attributes means nothing.
const sorted = (markup: string) =>
  markup.replace(
    /<([\w:-]+)((?: [\w:-]+="[^"]*")*)>/g,
    (_, name, own: string) => `<${name} ${(own.match(/[\w:-]+="[^"]*"/g) ?? []).sort().join(' ')}>`
  );

test('a character arrives at every next frame, and most of it stays', () => {
  for (const member of castMembers)
    for (const act of ['rest', 'talk', 'read', 'correct', 'lesson_complete']) {
      let last = pose(member, act, 0, { scope: 'x' });
      for (const t of [0.05, 0.11, 0.3, 0.52, 0.77, 1]) {
        const next = pose(member, act, t, { scope: 'x' });
        const list = between(last, next);
        assert.equal(
          sorted(applied(last, list)),
          sorted(whole(next)),
          member.id + ' ' + act + ' ' + t
        );
        last = next;
      }
    }
});
