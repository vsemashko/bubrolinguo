import type { View } from 'react-native';

const colors = ['--gold', '--sound', '--fresh', '--main', '--wrongLine', '--rightLine'];

/** Pieces of paper that remove themselves. They are not part of the page a screen reader sees. */
function throwPaper(pieces: number, one: (i: number) => { x: number; y: number; fly: Keyframe[] }) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div');
  layer.ariaHidden = 'true';
  layer.style.cssText = 'position:fixed;inset:0;overflow:hidden;pointer-events:none;z-index:9';
  const flights = Array.from({ length: pieces }, (_, i) => {
    const { x, y, fly } = one(i);
    const piece = document.createElement('i');
    const round = i % 4 === 0;
    piece.style.cssText =
      `position:absolute;left:${x}px;top:${y}px;width:${round ? 9 : 7}px;height:${round ? 9 : 13}px;` +
      `border-radius:${round ? 9 : 2}px;background:var(${colors[i % colors.length]})`;
    layer.append(piece);
    return piece.animate(fly, {
      duration: 700 + Math.random() * 500,
      delay: Math.random() * 60,
      easing: 'cubic-bezier(0.12,0.7,0.4,1)',
      fill: 'both',
    }).finished;
  });
  document.body.append(layer);
  void Promise.allSettled(flights).then(() => layer.remove());
}

/** A handful of paper from a point of the screen. */
export function burst(from: View | null, pieces = 10) {
  const box = (from as unknown as HTMLElement | null)?.getBoundingClientRect();
  if (!box) return;
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  throwPaper(pieces, (i) => {
    const turn = ((i + Math.random()) / pieces) * Math.PI * 2;
    const far = 46 + Math.random() * (30 + pieces * 4);
    const dx = Math.cos(turn) * far;
    const dy = Math.sin(turn) * far - 34;
    const spin = Math.random() * 540 - 270;
    return {
      x,
      y,
      fly: [
        { transform: 'translate(-50%,-50%) scale(0.3)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${spin}deg)`, opacity: 1, offset: 0.55 },
        {
          transform: `translate(${dx * 1.15}px,${dy + 70}px) rotate(${spin * 1.6}deg)`,
          opacity: 0,
        },
      ],
    };
  });
}

/** Paper falls over the whole screen at the end of a lesson. */
export function rain() {
  const { innerWidth, innerHeight } = window;
  throwPaper(70, () => {
    const drift = Math.random() * 160 - 80;
    const spin = Math.random() * 1080 - 540;
    const late = Math.random() * innerHeight * 0.5;
    return {
      x: Math.random() * innerWidth,
      y: -20 - late,
      fly: [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${drift}px,${innerHeight * 0.8 + late}px) rotate(${spin}deg)`,
          opacity: 1,
          offset: 0.85,
        },
        {
          transform: `translate(${drift * 1.1}px,${innerHeight + late + 40}px) rotate(${spin * 1.2}deg)`,
          opacity: 0,
        },
      ],
    };
  });
}
