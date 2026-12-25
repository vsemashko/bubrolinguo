/** One element of a drawing. Its markup shows at once whether anything in it has changed. */
export type Piece = {
  name: string;
  /** Its attributes as they are written. */
  own: string;
  markup: string;
  inner: string;
  children: Piece[];
};

/** `at` leads from the stage to the element, by its place among the children. */
export type Change = { at: number[] } & (
  | { set: Record<string, string | null> }
  | { inner: string }
  | { outer: string }
);

const tag = /<(\/?)([\w:-]+)((?:\s+[\w:-]+="[^"]*")*)\s*(\/?)>/g;

/** Our drawings are plain: every attribute has double quotes, and there are no comments. */
export function parse(markup: string): Piece[] {
  const found: Piece[] = [];
  const open: { piece: Piece; from: number; inside: number }[] = [];
  for (const m of markup.matchAll(tag)) {
    const [text, closing, name, own, empty] = m;
    const end = m.index + text.length;
    if (closing) {
      const { piece, from, inside } = open.pop()!;
      piece.inner = markup.slice(inside, m.index);
      piece.markup = markup.slice(from, end);
      continue;
    }
    const piece: Piece = { name, own, markup: text, inner: '', children: [] };
    (open.at(-1)?.piece.children ?? found).push(piece);
    if (!empty) open.push({ piece, from: m.index, inside: end });
  }
  return found;
}

export const attributes = (own: string) =>
  Object.fromEntries(
    [...own.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, name, value]) => [name, value])
  );

function differences(before: string, after: string) {
  const [last, next] = [attributes(before), attributes(after)];
  const set: Record<string, string | null> = {};
  for (const name in next) if (next[name] !== last[name]) set[name] = next[name];
  for (const name in last) if (!(name in next)) set[name] = null;
  return set;
}

/** What turns one frame into the next. */
export function changes(before: Piece[], after: Piece[], at: number[] = []): Change[] {
  if (before.length !== after.length)
    return [{ at, inner: after.map((piece) => piece.markup).join('') }];
  return after.flatMap((next, i): Change[] => {
    const last = before[i];
    if (last.markup === next.markup) return [];
    const place = [...at, i];
    if (last.name !== next.name) return [{ at: place, outer: next.markup }];
    const set: Change[] =
      last.own === next.own ? [] : [{ at: place, set: differences(last.own, next.own) }];
    if (last.inner === next.inner) return set;
    const written = next.name === 'text' || !next.children.length;
    return [
      ...set,
      ...(written
        ? [{ at: place, inner: next.inner }]
        : changes(last.children, next.children, place)),
    ];
  });
}
