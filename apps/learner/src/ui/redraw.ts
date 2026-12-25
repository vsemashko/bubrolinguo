import { changes, parse, type Piece } from './changes';

const drawn = new WeakMap<Element, { pieces: Piece[]; first: Element | null }>();

/** Draws the next frame. Only what has moved is touched, so a still background costs nothing. */
export function redraw(stage: Element, markup: string) {
  const pieces = parse(markup);
  const last = drawn.get(stage);
  // React may have put another drawing on the stage meanwhile.
  if (last?.first && last.first === stage.firstElementChild)
    for (const change of changes(last.pieces, pieces)) {
      const target = change.at.reduce<Element>((element, i) => element.children[i], stage);
      if ('outer' in change) target.outerHTML = change.outer;
      else if ('inner' in change) target.innerHTML = change.inner;
      else
        for (const [name, value] of Object.entries(change.set)) {
          if (value === null) target.removeAttribute(name);
          else target.setAttribute(name, value);
        }
    }
  else stage.innerHTML = markup;
  drawn.set(stage, { pieces, first: stage.firstElementChild });
}
