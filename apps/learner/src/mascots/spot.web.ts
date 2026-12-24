import type { Spot } from './show';

let spot: Spot | undefined;
const point = (x: number, y: number) => (spot = { x, y, at: performance.now() });

if (typeof window !== 'undefined') {
  const pointer = (e: PointerEvent) => point(e.clientX, e.clientY);
  window.addEventListener('pointermove', pointer, { passive: true });
  window.addEventListener('pointerdown', pointer, { passive: true });
  // While the learner types, a character watches the field instead of the forgotten cursor.
  window.addEventListener(
    'input',
    (e) => {
      if (!(e.target instanceof HTMLElement)) return;
      const box = e.target.getBoundingClientRect();
      point(box.x + box.width / 2, box.y + box.height / 2);
    },
    { passive: true }
  );
}

export const lastSpot = () => spot;
