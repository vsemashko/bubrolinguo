export type Box = { x: number; y: number; width: number; height: number };

/** Where a tile dragged to this point goes among the others, which may stand in several rows. */
export function dropIndex(boxes: Box[], x: number, y: number) {
  if (boxes.length && y < boxes[0].y) return 0;
  const after = boxes.findIndex((b) => y < b.y || (y <= b.y + b.height && x < b.x + b.width / 2));
  return after < 0 ? boxes.length : after;
}

/** The same list when the item is already there. */
export function moveTo(list: number[], item: number, to: number) {
  const rest = list.filter((x) => x !== item);
  const next = [...rest.slice(0, to), item, ...rest.slice(to)];
  return next.every((x, i) => x === list[i]) ? list : next;
}
