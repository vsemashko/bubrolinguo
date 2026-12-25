/**
 * Unit 1, the first half: words for agreeing on a time. The creatures and things that only live here
 * come first, word by word. Below, each picture starts with its idea in a sentence or two.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks and tongues its coral.
const [brown, blush] = ['#3a1a10', '#ff8f78'];
const both = (part) => part(-1) + part(1);
/** The width of somebody who turns round while u goes from 0 to 1. It never gets as thin as paper. */
const turning = (u) => (u < 0.5 ? 1 : -1) * Math.max(0.3, Math.abs(1 - 2 * u));

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down, `shut` closes the
 * lid, `joy` lets it laugh, `wide` opens it.
 */
function eye(k, x, y, r, { look = [0, 0], shut = 0, joy = 0, wide = 1 } = {}) {
  const lid = (side, bow) =>
    k.line(
      k.d`M${x - r} ${y + side * r}Q${x} ${y + bow * r} ${x + r} ${y + side * r}`,
      brown,
      0.42 * r
    );
  if (joy > 0.5) return lid(0.35, -1.05);
  const open = Math.max(0, 1 - Math.max(shut, 1.8 * joy));
  if (open < 0.2) return lid(-0.1, 0.95);
  const h = 1.15 * r * wide * open;
  const [ix, iy] = [x + 0.24 * r * look[0], y + 0.24 * r * look[1]];
  return (
    k.oval(x, y, r, h, '#fffaf0') +
    k.oval(ix, iy, 0.72 * r, Math.min(0.82 * r, h), brown) +
    k.oval(ix - 0.24 * r, iy - 0.3 * r, 0.24 * r, Math.min(0.26 * r, 0.4 * h), '#ffffff') +
    k.line(
      k.d`M${x - r} ${y - 0.25 * h}C${x - 0.8 * r} ${y - 1.25 * h} ${x + 0.8 * r} ${y - 1.25 * h} ${x + r} ${y - 0.25 * h}`,
      brown,
      0.26 * r
    )
  );
}

/** A thick line with its shade below and a paler ridge: arms and legs. */
const limb = (k, way, tone, deep, width) =>
  k.line(way, deep, width) + k.at(-0.09 * width, -0.1 * width, k.line(way, tone, 0.76 * width));

// ---- pasować: a cactus, a balloon and a hedgehog ----

/** Tufts of fur like flames along a part of an oval, in turns clockwise from the top. */
function tufts(k, [cx, cy, rx, ry], from, to, count, long) {
  const step = (to - from) / count;
  const p = (turn, far) => {
    const a = 2 * Math.PI * turn;
    return `${k.n(cx + far * rx * Math.sin(a))} ${k.n(cy - far * ry * Math.cos(a))}`;
  };
  const tuft = (_, i) => {
    const a = from + i * step;
    const tip = `Q${p(a + 0.3 * step, 1 + 0.75 * long)} ${p(a + 0.92 * step, 1 + long)}`;
    return `${tip}Q${p(a + 0.86 * step, 1 + 0.28 * long)} ${p(a + step, 1)}`;
  };
  const edge = Array.from({ length: count }, tuft).join('');
  return `M${p(from, 1)}${edge}Q${cx} ${cy} ${p(from, 1)}Z`;
}

const stem =
  'M-46 2C-60-52-62-118-52-156C-45-184-24-198 0-198C24-198 45-184 52-156C62-118 60-52 46 2Z';
const cactusArm = (k, way) =>
  limb(k, way, 'leaf', '#2f7a5c', 38) + k.at(-7, -8, k.line(way, '#93d696', 5, 0.8));
/** The other arm of the cactus, which lies on top of its guest. With `hug` 1 it goes around him. */
const hugArm = (k, hug) => {
  const way = k.d`M42 ${-98}Q${94 - 10 * hug} ${-90 - 80 * hug} ${98 + 24 * hug} ${-156 + 22 * hug}`;
  // It comes from behind the stem, so it is seen only to the right of it.
  const beside = 'M46 2C60-52 62-118 52-156C50-172 40-190 26-198H260V60H46Z';
  return k.at(0, -60, k.clip(beside, cactusArm(k, way)));
};

/** A cactus in its pot with its foot at 0 0. `rag` is what is left of a balloon. */
function cactus(k, { joy = 0, sad = 0, gasp = 0, look = [0, 0], flower = 0, rag = 0 }) {
  const spine = ([x, y]) => k.d`M${x} ${y}l-6-6M${x} ${y}l7-5M${x} ${y}v9`;
  const spines = [
    [-42, -60],
    [-2, -46],
    [38, -56],
    [-28, -30],
    [22, -27],
    [-20, -178],
    [30, -172],
    [-88, -118],
  ];
  const petal = (angle, i) =>
    k.at(0, 0, k.solid('M0 0C-17-8-15-33 0-36C15-33 17-8 0 0Z', i % 2 ? '#ff8fa3' : 'pink', 3), {
      angle,
    });
  const bloom = [-78, 78, -40, 40, 0].map(petal).join('') + k.oval(0, -6, 10, 8, 'gold');
  const torn =
    k.line('M0 4C-24 16-30 38-22 54C-16 66-28 74-22 86', '#fffaf0', 3.5) +
    k.solid(
      'M-4 0H6L9 9C20 18 22 34 17 47C14 53 9 51 8 43C6 57-1 62-5 53C-7 47-5 40-6 37C-9 49-17 50-18 40C-20 26-13 16-5 9Z',
      'blue',
      5
    ) +
    k.line('M-11 26Q-10 18-5 14', '#ffffff', 3.5, 0.7);
  const brow = (side, x) => {
    const [out, top, inner] = [3 * sad - 3 * gasp, -3 * sad - 3 * gasp, -5 * sad - 3 * gasp];
    return k.d`M${x + 12 * side} ${-148 + out}Q${x + side} ${-155 + top} ${x - 12 * side} ${-150 + inner}`;
  };
  const mouth =
    joy > 0.5
      ? k.path('M-14-102Q2-97 18-102Q15-80 2-80Q-11-80-14-102Z', '#7a2418') +
        k.path('M-6-87Q2-94 10-87Q7-81 2-81Q-3-81-6-87Z', blush)
      : gasp > 0.5
        ? k.oval(2, -91, 7, 9, '#7a2418')
        : k.line(k.d`M-10 ${-96 + 8 * sad}Q2 ${-86 - 16 * sad} 14 ${-96 + 8 * sad}`, brown, 5);
  const plant =
    k.at(0, -192, bloom, { scale: flower }) +
    cactusArm(k, 'M-44-88Q-94-82-96-146') +
    k.solid(stem, 'leaf', 10) +
    k.line(
      'M-27-8C-36-60-38-120-30-160M4-6V-34M4-60V-72M4-146V-186M31-8C40-60 42-120 34-160',
      '#2f7a5c',
      5,
      0.35
    ) +
    k.line(spines.map(spine).join(''), '#f6ffe0', 3.6, 0.95) +
    (rag ? k.at(-108, -128, torn, { angle: 8 }) : '') +
    both((side) => k.oval(2 + 37 * side, -104, 11, 8, '#ff9d90', 0.88)) +
    both((side) => eye(k, 2 + 21 * side, -127, 13.5, { look, joy, wide: 1 + 0.15 * gasp })) +
    k.line(brow(-1, -22) + brow(1, 26), '#1f5a44', 5.5) +
    mouth;
  return (
    k.at(0, -60, plant) +
    k.solid('M-54-64H54L42-6Q40 0 34 0H-34Q-40 0-42-6Z', 'cream', 8) +
    k.path('M-47.5-36H47.5L44-16H-44Z', 'teal') +
    k.path('M-51-52H51L49-42H-49Z', brown, 0.16) +
    k.solid(k.pill(0, -64, 128, 27, 10), 'cream', 6) +
    k.line('M-50-69H-22', '#ffffff', 5, 0.8)
  );
}

/** A hedgehog on its hind legs that looks to the left. `hug` stretches its arms, `step` is -1…1. */
function hedgehog(k, { joy = 0, hug = 0, step = 0, look = [0, 0] }) {
  const foot = (x, up, tone) =>
    k.at(x, -up, k.solid('M-24-2C-28-15-8-22 8-20C20-17 18-2 12 0H-18Q-23 0-24-2Z', tone, 4));
  const far = k.d`M-30-80Q-46 ${-66 - 12 * hug} ${-58 - 26 * hug} ${-76 - 12 * hug}`;
  const near = k.d`M-2-70Q${-24 - 16 * hug} ${-42 - 4 * hug} ${-46 - 38 * hug} ${-56 - 2 * hug}`;
  return (
    limb(k, far, '#d99c62', '#b87543', 19) +
    k.solid(tufts(k, [12, -90, 64, 78], -0.11, 0.43, 8, 0.36), 'quills', 6) +
    k.path(tufts(k, [8, -88, 54, 66], -0.08, 0.41, 7, 0.34), '#a86c3e') +
    k.path(tufts(k, [4, -88, 42, 54], -0.06, 0.39, 6, 0.36), '#cf9358') +
    foot(-22, 7 * Math.max(0, -step), '#b87543') +
    k.solid('M-30-92C-60-64-60-22-36-10C-12 0 24 0 40-12C56-30 50-76 22-98Z', 'cream', 8) +
    foot(16, 7 * Math.max(0, step), '#d99c62') +
    k.solid(
      'M4-160C-24-165-46-152-53-133C-60-125-68-122-75-114C-81-106-73-98-65-96C-56-86-44-79-30-77C-4-73 20-80 28-100C38-122 30-154 4-160Z',
      'snout',
      7
    ) +
    k.oval(-76, -111, 9, 8, brown) +
    k.oval(-79, -114, 3, 2.2, '#ffffff', 0.85) +
    k.oval(-12, -99, 12, 8.5, blush, 0.8) +
    (joy > 0.5 ? '' : eye(k, -50, -125, 9.5, { look, joy })) +
    eye(k, -23, -123, 13, { look, joy }) +
    k.line('M-37-147Q-26-154-13-147', '#7c4627', 5) +
    (joy > 0.5
      ? k.path('M-60-95Q-48-88-36-92Q-37-77-48-79Q-57-82-60-95Z', '#7a2418')
      : k.line('M-62-96Q-51-86-39-91', brown, 4.6)) +
    k.solid('M17-140C2-142 1-160 9-168C18-176 34-170 34-156C34-146 27-139 17-140Z', '#d99c62', 5) +
    k.oval(18.5, -156, 8.5, 9, '#ffb3a0', 0.9) +
    limb(k, near, '#ecb87e', '#c98a55', 21)
  );
}

/**
 * A heart made of two pieces of a puzzle, around 0 0. `apart` goes from 1 to 0: then the knob of the
 * left piece sits in the hole of the right one.
 */
function puzzleHeart(k, apart) {
  const seam = 'V-6C-1-1 5-6 11-6C19-6 22 0 22 4C22 9 18 14 11 14C5 14-1 9 0 14V37Z';
  const left = k.solid(`M0 37C-17 25-42 6-42-13C-42-39-10-44 0-18${seam}`, 'coral', 5);
  const right = k.solid(`M0 37C17 25 42 6 42-13C42-39 10-44 0-18${seam}`, 'gold', 5);
  const gleam = k.line('M-30-17Q-30-28-20-31', '#fff6dc', 6, 0.8);
  const piece = (side, art) =>
    k.at(side * 19 * apart, -4 * apart, art, { angle: side * 16 * apart });
  return piece(1, right) + piece(-1, left + gleam);
}

/** A balloon in love, around 0 0. */
function balloon(k, t) {
  const wave = (shift) => 6 * k.swing(t, 3, shift);
  const string = k.d`M0 54C${10 + wave(0)} 72 ${-12 + wave(0.2)} 88 ${2 + wave(0.4)} 114`;
  return (
    k.line(string, '#fffaf0', 4) +
    k.solid('M-8 60L0 46L8 60Z', 'blue', 2) +
    k.solid(
      'M0-52C36-52 48-22 44 3C39 30 16 50 0 50C-16 50-39 30-44 3C-48-22-36-52 0-52Z',
      'blue',
      9
    ) +
    k.line('M-30-8C-31-22-25-34-16-39', '#ffffff', 7, 0.8) +
    both((side) => k.oval(6 + 24 * side, 14, 9, 6.5, '#ff9d8a', 0.9)) +
    both((side) => eye(k, 6.5 + 13.5 * side, -3, 10, { look: [0.8, 0] })) +
    k.path('M-3 14Q7 18 16 14Q14 27 7 27Q-1 27-3 14Z', '#1c2a66')
  );
}

// ---- dać radę: a mouse and a barbell ----

/** A barbell around the middle of its bar. `bend` lets its ends hang down. */
function barbell(k, bend) {
  const dip = (x) => bend * (x / 200) ** 2;
  const plate = (x, w, h, tone) =>
    k.at(
      x,
      dip(x),
      k.solid(k.pill(0, 0, w, h, 14), tone, 8) +
        k.line(k.d`M${9 - w / 2} ${-0.4 * h}V${-0.15 * h}`, '#fff6dc', 5, 0.55),
      { angle: (180 / Math.PI) * Math.atan((bend * x) / 20000) }
    );
  const bar = k.d`M-216 ${dip(216)}Q0 ${-dip(216)} 216 ${dip(216)}`;
  return (
    k.line(bar, '#6d7a90', 14) +
    k.at(-1, -2.5, k.line(bar, 'steel', 8)) +
    both(
      (side) =>
        plate(side * 197, 22, 86, 'gold') +
        plate(side * 172, 30, 146, 'coral') +
        plate(side * 136, 42, 200, 'navy') +
        plate(side * 108, 14, 44, 'steel')
    )
  );
}

/**
 * A small mouse with its feet at 0 0. It holds on to something `reach` above them. Gives back the mouse
 * and its paws, because the bar lies between the two. `effort` puffs up its cheeks, `kick` is -1…1.
 */
function mouse(k, t, { reach, down = 0, effort = 0, joy = 0, look = [0, 0], kick = 0 }) {
  const [grip, y] = [46, (v) => v + down];
  const arm = (side) => {
    const far = reach - 48 + down;
    const [out, sag] = [k.lerp(74, 60, k.span(far, 0, 100)), 30 * (1 - k.span(far, 0, 60))];
    const way = k.d`M${side * 22} ${y(-46)}C${side * out} ${y(-40) + sag} ${side * (out + 6)} ${-reach + 0.5 * far + sag} ${side * grip} ${-reach}`;
    return limb(k, way, '#9db0dc', '#6b7fae', 17);
  };
  const leg = (side) => {
    const [x, up] = [side * 26 + 9 * kick, 5 * Math.max(0, side * kick)];
    return (
      k.line(
        k.d`M${side * 14} ${y(-22)}Q${side * (24 + 0.7 * down)} ${0.8 * y(-14)} ${x - 6 * side} ${-10 - up}`,
        '#7d90c0',
        18
      ) + k.solid(k.pill(x, -6 - up, 32, 13, 6), '#ffc9bd', 3)
    );
  };
  const paw = (side) =>
    k.solid(k.pill(side * grip, -reach, 25, 22, 10), '#ffc9bd', 4) +
    k.line(
      k.d`M${side * grip - 4} ${2 - reach}v6M${side * grip + 4} ${2 - reach}v6`,
      '#e39a8d',
      2.4
    );
  const ear = (side) =>
    k.at(35 * side, -24, k.solid(k.disc(0, 0, 27), 'fur', 5) + k.oval(-1, 2, 17, 18, '#ffb3ad'), {
      angle: side * (8 + 10 * joy),
    });
  const cheek = 11 + 4 * effort;
  const mouth =
    joy > 0.5
      ? k.path('M-12 17Q0 21 12 17Q11 33 0 33Q-11 33-12 17Z', '#7a2418') +
        k.path('M-5 28Q0 24 6 28Q4 32 0 32Q-4 32-5 28Z', blush)
      : effort > 0.4
        ? k.solid(k.pill(0, 22, 24, 10, 4), '#ffffff', 1.5) +
          k.line('M-6 18v8M0 18v8M6 18v8', '#c9b3c0', 1.8)
        : k.line('M-8 18Q0 25 8 18', brown, 3.6);
  const head =
    both(ear) +
    k.solid(
      'M0-39C33-39 47-15 45 2C43 23 21 32 0 32C-21 32-43 23-45 2C-47-15-33-39 0-39Z',
      'fur',
      7
    ) +
    k.oval(0, 18, 22, 14, '#f3f0ff') +
    both((side) => k.oval(32 * side, 13, cheek, cheek - 3, '#ff7f72', 0.55 + 0.4 * effort)) +
    k.solid('M-44-17C-30-28 30-28 44-17L45-1C30-13-30-13-45-1Z', 'red', 3) +
    both((side) => eye(k, 17 * side, 0, 10, { look, joy })) +
    k.oval(0, 9, 7.5, 5.6, '#ff7f8a') +
    mouth;
  const tail = k.d`M22 ${y(-16)}C58-4 74-24 ${66 + 5 * k.swing(t, 3)} ${-44 + 4 * k.swing(t, 3, 0.25)}`;
  const body = k.d`M0 ${y(-70)}C28 ${y(-70)} 35 ${y(-40)} 33 ${y(-26)}C31 ${y(-4)}-31 ${y(-4)}-33 ${y(-26)}C-35 ${y(-40)}-28 ${y(-70)} 0 ${y(-70)}Z`;
  return [
    k.line(tail, '#ffa9a4', 7) +
      both(leg) +
      k.solid(body, 'fur', 6) +
      k.oval(-1, y(-29), 20, 19, '#f3f0ff', 0.9) +
      k.at(0, y(-78), head, { sx: 1 + 0.1 * effort, sy: 1 + 0.03 * effort }) +
      both(arm),
    both(paw),
  ];
}

// ---- zajęty: an octopus that has no arm left ----

/** A point on the curve through four points, 0 at its start and 1 at its end. */
const along = ([a, b, c, d], u) => {
  const v = 1 - u;
  return [0, 1].map(
    (i) => v ** 3 * a[i] + 3 * v * v * u * b[i] + 3 * v * u * u * c[i] + u ** 3 * d[i]
  );
};

/** An arm along a curve, thick at the head and thin at its tip, with suckers on one side (-1 or 1). */
function tentacle(k, curve, wide, side) {
  const steps = 7;
  const spine = Array.from({ length: steps + 1 }, (_, i) => {
    const u = i / steps;
    const [p, q] = [along(curve, Math.max(0, u - 0.01)), along(curve, Math.min(1, u + 0.01))];
    const far = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const w = 0.5 * wide * k.lerp(1, 0.4, u ** 0.8);
    const [x, y] = along(curve, u);
    return { x, y, wx: (-w * (q[1] - p[1])) / far, wy: (w * (q[0] - p[0])) / far, w };
  });
  // A smooth way through the points of one edge.
  const edge = (points) =>
    points.slice(1).map(([x, y], i) => {
      const [px, py] = points[i];
      const [ax, ay] = points[i - 1] ?? points[i];
      const [bx, by] = points[i + 2] ?? points[i + 1];
      return k.d`C${px + (x - ax) / 6} ${py + (y - ay) / 6} ${x - (bx - px) / 6} ${y - (by - py) / 6} ${x} ${y}`;
    });
  const out = spine.map((p) => [p.x + p.wx, p.y + p.wy]);
  const back = spine.map((p) => [p.x - p.wx, p.y - p.wy]).reverse();
  const { w } = spine[steps];
  const way =
    k.d`M${out[0][0]} ${out[0][1]}${edge(out).join('')}` +
    k.d`A${w} ${w} 0 0 0 ${back[0][0]} ${back[0][1]}${edge(back).join('')}Z`;
  const cups = [0.3, 0.42, 0.54, 0.65, 0.76, 0.86, 0.95].map((u) => {
    const i = Math.min(steps - 1, Math.floor(u * steps));
    const mix = (key) => k.lerp(spine[i][key], spine[i + 1][key], u * steps - i);
    return k.d`M${mix('x') + 0.5 * side * mix('wx')} ${mix('y') + 0.5 * side * mix('wy')}v.1`;
  });
  return k.solid(way, 'skin', 6) + k.line(cups.join(''), '#ffd3c0', 0.23 * wide, 0.95);
}

/** Where the pencil is in the notebook of the kit when this part of a page is written. */
function penAt(k, written) {
  const strokes = 26 * written;
  const row = Math.min(2, Math.floor(strokes / 10.5));
  const left = strokes - 10.5 * row;
  const back = k.ramp(left, 8, 10.5);
  return [k.lerp(-38 + 9.5 * Math.min(8, left), -38, back), -97 + 30 * (row + back)];
}

/** The head of the octopus above its arms, with the line between them at 0 0. */
function octopus(k, { look, worry = 0, sweat = 0 }) {
  const brow = (side) =>
    k.d`M${1 + 47 * side} ${-102 - 3 * worry}Q${1 + 35 * side} ${-113 - 3 * worry} ${1 + 17 * side} ${-108 - 6 * worry}`;
  return (
    k.solid(
      'M0-172C64-172 92-124 86-76C82-40 66-22 62 8C44 16 34 0 20 8C8 16-8 16-20 8C-34 0-44 16-62 8C-66-22-82-40-86-76C-92-124-64-172 0-172Z',
      'skin',
      11
    ) +
    k.line('M-52-138Q-42-155-22-159', '#ffe0d0', 9, 0.8) +
    both((side) => k.oval(1 + 55 * side, -42, 14, 10, '#ffb8a4', 0.9)) +
    both((side) => eye(k, 1 + 26 * side, -70, 21, { look })) +
    k.line(brow(-1) + brow(1), brown, 7) +
    k.line('M-14-34Q-7-41 0-35T14-35', brown, 5.5) +
    k.at(
      66,
      -118,
      k.path('M0-15C10-2 11 10 0 10C-11 10-10-2 0-15Z', 'blue') +
        k.line('M-4 1Q-4 5-1 6', '#ffffff', 2.5, 0.8),
      {
        angle: 14,
        scale: sweat,
      }
    )
  );
}

/** A pan around the middle of its rim, its handle to the left. */
const pan = (k) =>
  limb(k, 'M-34 14L-84 27', '#a9673a', '#7a4a2a', 12) +
  k.solid('M-41 0H41C41 27 24 35 0 35C-24 35-41 27-41 0Z', 'navy', 6) +
  k.oval(0, 0, 41, 8.5, '#5a6088') +
  k.oval(0, 1.5, 34, 5.5, '#2b2f50');

// ---- najwcześniej: a rooster that has to wait for five o'clock ----

/** A clock radio that stands at x y. `glow` is the colour of its digits, `lit` 0…1 switches it on. */
function radio(k, x, y, high, { hour, tone, glow, lit }) {
  const middle = 33 - high;
  const off = '#4d5482';
  const digits = k.write(hour + ':00', 0, middle, 33, k.blend(off, glow, lit), 25);
  const shine = k.halo('lit' + hour, glow, 0.75) + k.oval(0, middle, 72, 48, 'lit' + hour, lit);
  const rows = Math.floor((high - 74) / 11);
  const holes = Array.from(
    { length: Math.max(0, rows) },
    (_, row) => k.d`M-32 ${middle + 41 + 11 * row}H32`
  );
  return (
    k.shadow(x, y, 74) +
    k.at(
      x,
      y,
      k.path(k.pill(-37, -4, 22, 12, 5) + k.pill(37, -4, 22, 12, 5), 'navy') +
        k.solid(k.pill(0, -3 - high / 2, 114, high - 6, 17), tone, 8) +
        k.line(k.d`M-42 ${8.5 - high}H-20`, '#fff6dc', 4.5, 0.6) +
        k.line(holes.join(''), k.ink(tone), 4.5, 0.55) +
        k.inset(k.pill(0, middle, 98, 46, 10), '#2b2f50', 5, shine + digits)
    )
  );
}

/**
 * A rooster with its feet at 0 0. `full` is how much of a cry it holds back, it swells up with it.
 * `cry` lets it out, `flap` 0…1 lifts its wing.
 */
function rooster(k, { full = 0, cry = 0, shake = 0, flap = 0, look = [0, 0] }) {
  const sickle = (angle, scale, tone) =>
    k.at(
      -56,
      -108,
      k.solid(
        'M22-6C-2-50-46-84-84-62C-110-46-110-10-98 14C-94-14-80-32-62-29C-38-24-10-4 4 14Z',
        tone,
        6
      ) + k.line('M-2-14C-24-44-54-62-82-48', '#fff6dc', 3, 0.3),
      { angle: angle - 5 * full, scale }
    );
  const swollen = 1 + 0.25 * full;
  const leg = (x) =>
    k.line(k.d`M${x} -34V-6M${x - 12} -3H${x + 17}M${x + 2} -3L${x + 13} -12`, '#e8862c', 8.5) +
    k.line(k.d`M${x - 1.5} -34V-8`, '#ffb867', 2.5);
  const ruff =
    'M-28-58C-50-34-60 14-66 34Q-50 26-44 20Q-44 40-34 54Q-22 42-18 30Q-12 50 4 60Q10 44 10 32Q20 48 36 50Q36 34 32 22Q44 30 54 26C50 0 46-34 30-58Z';
  const saddle =
    'M-34 6Q-36-2-28-5C-10-12 8-11 32-20C38-6 34 8 26 18Q20 12 16 4Q14 22 4 34Q-6 26-8 14Q-18 34-42 42Q-30 24-34 6Z';
  // Both halves of the beak turn on the hinge at its root.
  const bill = (way, y, angle) => k.at(28, y, k.solid(way, 'orange', 3), { angle: angle * cry });
  const throat = k.d`M30 ${2 - 7 * cry}L${30 + 42 * cry} ${2 - 22 * cry}Q${30 + 23 * cry} 2 ${30 + 41 * cry} ${2 + 22 * cry}L30 ${2 + 7 * cry}Z`;
  const beak =
    k.path(throat, '#7a2418') +
    k.at(30 + 19 * cry, 2 + 8 * cry, k.oval(0, 0, 14, 6.5, blush), { angle: 24, scale: cry }) +
    bill('M-1-7C16-9 36-4 48 4Q53 8 47 8C30 10 14 8 1 7C-5 4-6-3-1-7Z', 6, 29) +
    bill('M-1-9C18-13 40-4 53 7Q56 11 50 10C32 9 14 8-1 7C-7 3-7-5-1-9Z', -4, -31);
  const head =
    k.solid('M-24-24C-38-44-20-60-9-46C-10-70 14-72 15-49C24-66 44-56 35-37L27-18H-15Z', 'red', 6) +
    k.solid(
      'M-36 34C-42-10-26-38 6-38C36-38 46-12 42 10C38 38 18 46 0 46C-16 46-32 44-36 34Z',
      'plume',
      6
    ) +
    k.oval(4, 4, 44, 42, 'flush', Math.min(1, 0.8 * full)) +
    k.solid('M22 22C36 20 42 34 38 46C34 60 18 58 16 44C14 34 14 26 22 22Z', 'red', 5) +
    k.oval(2, 18, 12 + 10 * full, 9 + 10 * full, '#ff7f66', Math.min(1, 0.6 + 0.3 * full)) +
    beak +
    eye(k, 10, -8, 13.5, { look, joy: cry > 0.5 ? cry : 0, wide: 1 + 0.12 * full }) +
    k.line(cry > 0.5 ? 'M-4-28Q9-37 22-28' : 'M-6-24Q8-34 27-24', brown, 5.5);
  const wing =
    k.solid(
      'M34-14C38 14 18 40-10 38C-24 38-32 32-46 34C-42 26-50 20-58 18C-50 12-54 4-60-2C-40-6-6-30 34-14Z',
      'wing',
      6
    ) + k.line('M-34 22Q-14 24 6 12M-40 8Q-18 10 4 0', '#d9a56c', 4, 0.8);
  const tail = sickle(30, 0.94, 'teal') + sickle(4, 1, 'blue') + sickle(-22, 0.86, 'plum');
  return (
    k.at(-15 * full, -4 * full, tail) +
    leg(-10) +
    leg(20) +
    k.at(
      0,
      -34,
      k.solid(
        'M-76-84C-70-38-52 8-6 10C46 12 72-30 70-76C68-110 60-130 40-134C14-138 8-112-14-100C-36-90-60-92-76-84Z',
        'plume',
        10
      ) +
        k.at(
          -46,
          -86,
          k.path(saddle, '#e08a2e') + k.at(0, -1, k.path(saddle, '#ffcb5e'), { scale: 0.8 })
        ),
      { sx: swollen, sy: 1 + 0.09 * full }
    ) +
    k.at(
      38,
      -150,
      k.path(ruff, '#e08a2e') + k.at(1, -8, k.path(ruff, '#ffcb5e'), { scale: 0.86 }),
      { sx: 1 + 0.18 * full }
    ) +
    k.at(-14 * swollen, -94, wing, { angle: 40 * cry + 60 * flap + 6 * shake + 9 * full }) +
    k.at(40, -176 - 5 * full, head, { angle: -16 * cry + 2.5 * shake, scale: 1 + 0.08 * full })
  );
}
// ---- termin: a month and a rope ----

/** A twisted rope along a way. */
const rope = (k, way) =>
  k.at(1.5, 4, k.line(way, brown, 13, 0.16)) +
  k.line(way, '#a8292f', 13) +
  k.at(-0.8, -1.2, k.line(way, 'red', 10)) +
  `<path d="${way}" fill="none" stroke="#ff9d84" stroke-width="7.5" stroke-dasharray="5 10" stroke-linecap="round"/>`;

/** Where a day lies on the page. It starts on a Monday, and its left columns are outside the stage. */
const dayAt = (day) => [68 * ((day - 1) % 7) - 142, 131 + 66 * Math.floor((day - 1) / 7)];

/** A cowboy hat for a small head, with its brim at 0 0. */
const cowboyHat = (k) =>
  k.solid(
    'M-25-3C-27-27-21-42-11-41C-5-40-4-35 0-35C4-35 5-40 11-41C21-42 27-27 25-3Q0 6-25-3Z',
    'wood',
    5
  ) +
  k.line('M-24-7Q0 1 24-7', 'red', 8) +
  k.solid(
    'M-46-8C-52-10-56-2-48 4C-30 17 30 17 48 4C56-2 52-10 46-8C28 2-28 2-46-8Z',
    'wood',
    [3, 5]
  );

// ---- próba: a stage without an audience ----

/** A curtain that is gathered at the side. `side` is -1 or 1. */
function curtain(k, side) {
  const x = (v) => 240 + side * v;
  return (
    k.solid(
      k.d`M${x(260)} -20H${x(146)}C${x(156)} 60 ${x(182)} 128 ${x(216)} 196C${x(206)} 226 ${x(208)} 268 ${x(214)} 306H${x(260)}Z`,
      'red',
      8
    ) +
    k.line(
      k.d`M${x(174)} -10C${x(184)} 60 ${x(208)} 120 ${x(231)} 180M${x(206)} -10C${x(214)} 60 ${x(231)} 110 ${x(240)} 150M${x(227)} 214C${x(221)} 246 ${x(223)} 276 ${x(227)} 302`,
      '#7d1826',
      6,
      0.4
    ) +
    k.solid(k.pill(x(224), 200, 44, 13, 6), 'gold', 3)
  );
}

/** A music stand with its foot at x y. */
const stand = (k, x, y) =>
  k.shadow(x, y, 26) +
  k.line(k.d`M${x} ${y - 2}V${y - 106}M${x - 18} ${y}H${x + 18}`, 'navy', 7) +
  k.at(
    x,
    y - 120,
    k.solid(
      'M-26-27C-29-27-31-25-31-22L-34 14Q-34 18-30 19L24 25Q28 25 28 21L32-17Q32-21 28-21Z',
      'navy',
      5
    ) +
      k.path('M-26-31L1-27L-2 13L-29 10Z', 'paper') +
      k.path('M3-27L29-24L25 17L0 14Z', '#fff1d6') +
      k.line('M-22-19l18 2M-23-10l18 2M-24-1l18 2M7-16l16 2M6-7l16 2M5 2l16 2', '#cbb08a', 2.6)
  );

/** Three steps for a choir. */
const risers = [
  [22, 260],
  [113, 260],
  [113, 280],
  [193, 280],
  [193, 300],
  [276, 300],
  [276, 332],
  [22, 332],
];

/** A note around its head at 0 0. `limp` lets it wilt like a flower. */
function limpNote(k, limp) {
  const p = (from, to) =>
    `${k.n(k.lerp(from[0], to[0], limp))} ${k.n(k.lerp(from[1], to[1], limp))}`;
  const tip = p([15, -78], [58, -40]);
  const neck = `M14 0C14-44 ${p([14, -60], [22, -84])} ${tip}`;
  const flag = `M${tip}C${p([20, -60], [66, -26])} ${p([44, -58], [48, -18])} ${p([37, -32], [56, 0])}`;
  return (
    k.line(neck + flag, 'red', 8.5) +
    k.at(0, 0, k.oval(0, 0, 20, 14.5, k.colors.red) + k.oval(-7, -4, 6, 3, '#ffffff', 0.5), {
      angle: -22,
    })
  );
}

// ---- zebranie: five penguins with ties ----

/** What all penguins have in common, once for the whole picture. 0 0 is between their feet. */
const penguinSuit = (k) =>
  `<defs><g id="${k.id('suit')}">${
    k.solid(
      'M0-158C32-158 50-136 50-106C50-92 46-84 52-62C58-38 56-14 48 6H-48C-56-14-58-38-52-62C-46-84-50-92-50-106C-50-136-32-158 0-158Z',
      'navy',
      8
    ) +
    k.line('M-34-128C-32-140-24-147-14-149', '#fff6dc', 5, 0.35) +
    k.path(
      'M0-122C10-141 41-137 41-108C41-88 25-82 29-62C37-44 39-20 33 6H-33C-39-20-37-44-29-62C-25-82-41-88-41-108C-41-137-10-141 0-122Z',
      '#fffaf0'
    ) +
    both((side) => k.oval(30 * side, -93, 7.5, 5.5, blush, 0.85))
  }</g></defs>`;

/**
 * A penguin behind the table. `votes` 0…1 lifts the flipper on the side `hand`, which can hold a
 * thing. `talks` opens its beak, `sleeps` shuts its eyes, `look` goes from -1 to 1, right and down.
 */
function penguin(
  k,
  tie,
  { hand = -1, votes = 0, talks = 0, sleeps = 0, look = [0, 0], holds = '' }
) {
  const flipper = (side, angle, thing = '') =>
    k.at(
      45 * side,
      -84,
      k.solid(
        'M0-8C13-8 18 8 17 28C16 52 9 72 0 79C-11 72-15 50-14 28C-14 8-11-8 0-8Z',
        'navy',
        5
      ) + k.at(0, 72, thing),
      { angle }
    );
  const beak =
    (talks > 0.15
      ? k.path(
          k.d`M-9-92H9Q6 ${-82 + 12 * talks} 0 ${-81 + 13 * talks}Q-6 ${-82 + 12 * talks}-9-92Z`,
          '#7a2418'
        )
      : '') + k.solid('M-13-95Q0-106 13-95Q8-84 0-82Q-8-84-13-95Z', 'orange', 3);
  const looks = (side) =>
    sleeps > 0.5
      ? k.line(`M${18 * side - 7}-109Q${18 * side}-102 ${18 * side + 7}-109`, brown, 4)
      : k.oval(18 * side + 2.5 * look[0], -109 + 2 * look[1], 6.4, 7, brown) +
        k.oval(18 * side + 2.5 * look[0] - 2.2, -111.5 + 2 * look[1], 2.3, 2.3, '#ffffff');
  return (
    flipper(-hand, 13 * hand) +
    flipper(hand, -hand * k.lerp(13, 160, votes), holds) +
    `<use href="#${k.id('suit')}"/>` +
    both(looks) +
    beak +
    k.solid('M-5-60H5L12-28L0-12L-12-28Z', tie, 4) +
    k.solid('M-8-71H8L6-58H-6Z', tie, 2)
  );
}

/** A small fish around 0 0 that looks to the left. */
const smallFish = (k, tone) =>
  k.solid('M12 0C20-10 28-14 33-13C30-5 30 5 33 13C28 14 20 10 12 0Z', tone, 3) +
  k.solid('M-26 0C-18-16 4-18 18-1C4 18-18 16-26 0Z', tone, 4) +
  k.oval(-13, -3, 3.4, 3.8, brown);

// ---- przeszkadzać: a lion with a sleep mask and a trumpeter ----

/** Tufts all around an oval of rx, ry. `wind` blows their tips to the left. */
function mane(rx, ry, long, count, wind) {
  const p = (turn, far, blown) => {
    const a = 2 * Math.PI * turn;
    const push = wind * blown * (0.65 + 0.35 * Math.sin(a));
    return `${Math.round(10 * (far * rx * Math.sin(a) - push)) / 10} ${Math.round(-10 * far * ry * Math.cos(a)) / 10}`;
  };
  const tuft = (_, i) => {
    const at = (u) => (i + u) / count;
    const tip = 1 + long * (i % 2 ? 1 : 0.78);
    return `Q${p(at(0.12), 1 + 0.7 * long, 0.5)} ${p(at(0.62), tip, 1)}Q${p(at(0.85), 1 + 0.35 * long, 0.4)} ${p(at(1), 1, 0)}`;
  };
  return `M${p(0, 1, 0)}${Array.from({ length: count }, tuft).join('')}Z`;
}

/** A soft mask for the eyes with its own shut eyes on it, around 0 0. */
const sleepMask = (k) =>
  k.solid(
    'M-52-22C-30-30 30-30 52-22C64-18 62 12 50 20C34 28 14 22 8 12Q0 4-8 12C-14 22-34 28-50 20C-62 12-64-18-52-22Z',
    'plum',
    5
  ) +
  both((side) => k.line(`M${30 * side - 13}-4Q${30 * side} 9 ${30 * side + 13}-4`, '#fff6dc', 4.5));

/**
 * The head of a lion around 0 0. `mask` is how far the mask has slid up from its eyes, 0…1. `cross`
 * draws its brows together and narrows one eye, `gasp` opens its mouth, `wind` blows its mane away.
 */
function lionHead(k, { mask, cross, gasp, wind, look, breath }) {
  const ear = (side) =>
    k.at(
      74 * side,
      -76,
      k.solid(k.disc(0, 0, 25), 'lion', 5) + k.oval(-1, 3, 14, 15, '#c9683f', 0.75),
      { angle: side > 0 ? -0.5 * wind : 0, scale: 1 - (side > 0 ? 0.004 * wind : 0) }
    );
  const brow = (side) => {
    const [inner, outer] = [-37 + 11 * cross - 6 * gasp, -39 - 7 * cross - 6 * gasp];
    return k.d`M${46 * side} ${outer}Q${30 * side} ${outer - 5} ${13 * side} ${inner}`;
  };
  return (
    k.at(0, 0, k.path(mane(104, 98, 0.32, 17, wind), '#7d3318'), { scale: 1 + 0.012 * breath }) +
    k.solid(mane(90, 85, 0.28, 15, 0.85 * wind), 'mane', 6) +
    both(ear) +
    k.path(mane(70, 68, 0.24, 13, 0.6 * wind), '#cf6f33') +
    k.solid(
      'M0-64C34-64 61-46 64-12C67 24 45 60 0 62C-45 60-67 24-64-12C-61-46-34-64 0-64Z',
      'lion',
      8
    ) +
    k.solid('M-20 46C-20 72 20 72 20 46Z', '#f0c98e', 4) +
    (gasp > 0.3
      ? k.oval(0, 48, 15, 13 * gasp, '#7a2418') + k.oval(0, 55, 9, 5 * gasp, blush)
      : '') +
    both((side) => k.solid(k.pill(19 * side, 27, 44, 33, 16), '#fff1d6', 4)) +
    k.line('M-28 24v.1M-22 33v.1M-33 33v.1M28 24v.1M22 33v.1M33 33v.1', '#c79a62', 4) +
    k.line(
      gasp > 0.3
        ? 'M0 14V24'
        : mask < 0.4
          ? 'M0 14V32M-21 34Q-12 45 0 34Q12 45 21 34'
          : 'M0 14V28M-22 47Q-12 34 0 38Q12 34 22 47',
      brown,
      5
    ) +
    k.solid('M-17-3Q0-12 17-3Q17 9 0 17Q-17 9-17-3Z', '#8a3b28', 4) +
    k.line('M-8-1Q-3-4 2-3', '#ffffff', 3.5, 0.6) +
    both((side) =>
      eye(k, 29 * side, -17, 13.5, {
        look,
        // One eye is open. The other one still hopes.
        shut: side < 0 ? 0.5 * cross : 0.12 * cross,
        wide: 1 + 0.16 * gasp,
      })
    ) +
    k.line(brow(-1) + brow(1), '#7d3318', 8) +
    k.at(3 * mask, k.lerp(-24, -62, mask), sleepMask(k), {
      angle: -9 * mask,
      sy: 1 - 0.12 * mask,
    })
  );
}

/** A trumpet with its mouthpiece at 0 0. Its bell is on the left. */
const trumpet = (k) =>
  k.line('M0 0H-62M-12 0Q-4 20-20 21H-44Q-56 20-52 2', '#c98526', 9) +
  k.at(-1, -1.5, k.line('M0 0H-62M-12 0Q-4 20-20 21H-44Q-56 20-52 2', 'gold', 5.5)) +
  k.line('M-22-4V-13M-31-4V-13M-40-4V-13', '#8d99ab', 5) +
  k.solid('M-54-5C-68-7-76-14-81-24Q-86-26-87-20V20Q-86 26-81 24C-76 14-68 7-54 5Z', 'gold', 5) +
  k.oval(-86, 0, 4.5, 21, '#a9661c');

/** A paw of the lion on the ground, its middle at 0 0. */
const lionPaw = (k) =>
  k.solid('M-40 22C-48-10-28-26 0-26C28-26 48-10 40 22Q38 28 30 28H-30Q-38 28-40 22Z', 'lion', 7) +
  k.line('M-13 8V24M13 8V24', '#b8742a', 4.5, 0.8);

export const pictures = {
  // Who can hug a cactus? The balloon goes bang. The hedgehog feels nothing: they fit together like
  // two pieces of a puzzle.
  pasować: {
    ms: 6500,
    still: 0.74,
    draw(t, k) {
      const [pops, meets, leaves] = [0.19, 0.52, 0.86];
      const paints =
        k.gradient('quills', ['#8a5230', '#6b3a21', '#4a2415']) +
        k.gradient('snout', ['#fff3dc', '#ffe3ba', '#f3c08a']);
      const joy = k.ramp(t, meets, meets + 0.03);
      const mood = {
        gasp: k.hold(t, pops - 0.01, pops + 0.01, 0.25, 0.28),
        sad: k.hold(t, 0.26, 0.31, 0.4, 0.44),
        look:
          t < pops
            ? [-0.9, -0.1]
            : [0.8 * k.ramp(t, 0.4, 0.44), 0.7 * k.hold(t, 0.27, 0.31, 0.38, 0.42)],
      };
      const walk = k.ramp(t, 0.33, meets);
      const hug = k.ramp(t, meets - 0.04, meets + 0.02);
      const press = k.beat(t, meets, meets + 0.05) - 0.5 * k.beat(t, meets + 0.04, meets + 0.1);
      const sway = 1.6 * k.swing(t, 6) * k.hold(t, 0.6, 0.66, 0.82, leaves);
      // At the end the hedgehog carries its cactus home, and the next one drops in.
      const off = k.ramp(t, leaves, 0.97);
      const waddle = off > 0 && off < 1 ? k.swing(off, 4) : 0;
      const step = waddle + (walk > 0 && walk < 1 ? k.swing(walk, 4) : 0);
      const [x, y] = [186, 322];
      const guest = k.lerp(580, 322, walk);
      const lifted = 10 * Math.min(1, 6 * off) + 4 * Math.abs(waddle);
      const breath = 0.006 * k.swing(t, 4);
      const hold = {
        angle: sway + 2 * waddle - 2.5 * press,
        sx: 1 - 0.03 * press - breath,
        sy: 1 + breath,
      };
      const flower = k.pop(t, meets + 0.07, meets + 0.18);
      const pair =
        off < 1 &&
        k.shadow(x, y, 76) +
          k.shadow(guest + 8, y, 66) +
          k.at(x, y - lifted, cactus(k, { ...mood, joy, flower, rag: t > pops }), hold) +
          k.at(guest, y, hedgehog(k, { joy, hug, step, look: [-0.7, -0.35] }), {
            scale: 1.13,
            sx: 1 - 0.05 * press,
            sy: 1 - breath,
            angle: sway,
          }) +
          k.at(x, y - lifted, hugArm(k, hug), hold);
      const drop = 1 - k.ramp(t, 0.935, 0.975);
      const land = k.beat(t, 0.97, 1);
      const next =
        k.shadow(x, y, 76 * (1 - 0.5 * drop), 1 - drop) +
        k.at(x, y - 380 * drop, cactus(k, { look: [-0.9, -0.1] }) + hugArm(k, 0), {
          sx: 1 + 0.05 * land - breath,
          sy: 1 - 0.06 * land + breath,
        });
      const u = k.span(t, pops, pops + 0.13);
      const shred = (turn, i) =>
        k.at(
          74 + 80 * u ** 0.6 * Math.cos(turn),
          122 + 70 * u ** 0.6 * Math.sin(turn) + 120 * u * u,
          k.solid('M-10-4C-4-12 8-10 11-2C6 0 4 8-4 8C-6 2-12 2-10-4Z', 'blue', 2),
          { angle: 60 * i + 200 * u, opacity: 1 - k.ramp(u, 0.7, 1) }
        );
      // Each of them brings half a heart, and the halves click together.
      const click = 0.625;
      const heart = k.pop(t, meets + 0.02, meets + 0.08) * (1 - k.ramp(t, 0.84, 0.88));
      const throb = 0.16 * k.beat(t, click, click + 0.05) + 0.03 * k.swing(t, 6);
      return (
        k.backdrop('peach') +
        paints +
        (pair ? k.at(440 * off, 0, pair) : '') +
        (t > 0.935 ? next : '') +
        (t < pops
          ? k.at(k.lerp(-60, 58, k.ramp(t, 0.01, pops)), 124 + 5 * k.swing(t, 5), balloon(k, t))
          : '') +
        k.burst(70, 122, 44, k.span(t, pops - 0.005, pops + 0.08), {
          count: 9,
          tone: '#fffaf0',
          width: 9,
        }) +
        (u > 0 && u < 1 ? [3.5, 4.2, 4.9, 5.8, 2.7, 0.4].map(shred).join('') : '') +
        k.burst(298, 58, 47, k.span(t, click - 0.005, click + 0.09), {
          count: 7,
          from: -0.3,
          to: 0.3,
          width: 8,
        }) +
        k.at(298, 58, puzzleHeart(k, 1 - k.ramp(t, click - 0.035, click)), {
          scale: heart * (1 + throb),
        })
      );
    },
  },
  // Nobody would have thought it. The first time it only pulls itself up, then it does it.
  'dać radę': {
    ms: 6000,
    still: 0.68,
    draw(t, k) {
      const [up, falls, lands] = [0.5, 0.87, 0.905];
      const paints = k.gradient('fur', ['#c3d0ef', '#96a9d6', '#7186b8']);
      const floor = 318;
      const hangs = k.hold(t, 0.09, 0.15, 0.22, 0.27);
      const crouch = k.hold(t, 0.28, 0.34, 0.37, up);
      const thud = k.beat(t, lands, 0.95);
      const lift = 58 * k.pop(t, 0.37, up + 0.04) * (1 - k.span(t, falls, lands) ** 2);
      const effort = Math.max(
        k.hold(t, 0.09, 0.12, 0.22, 0.25),
        k.hold(t, 0.3, 0.36, up, up + 0.05)
      );
      const tremble = (hangs + k.hold(t, 0.37, 0.4, 0.8, falls)) * k.swing(t, 42);
      const joy = k.hold(t, up + 0.03, up + 0.06, falls - 0.02, falls);
      const bar = floor - 100 - lift + 1.2 * tremble + 3 * k.shake(t, lands, 0.99, 3);
      const [body, paws] = mouse(k, t, {
        reach: floor - 57 * hangs - bar,
        effort,
        joy,
        kick: hangs * k.swing(t, 14),
        down: 12 * crouch + 9 * thud + 0.7 * k.swing(t, 5),
        look: [0, -0.7 * k.hold(t, 0.01, 0.06, 0.26, 0.3) - 0.5 * thud],
      });
      const sweat = both((side) =>
        [0, 1]
          .map((i) => {
            const u = k.after(6 * t + i / 2, 0.25 * side);
            const drop = k.path('M0-10C7-1 7 7 0 7C-7 7-7-1 0-10Z', 'blue');
            return k.at(240 + side * (72 + 30 * u), 222 - 30 * u + 60 * u * u - 26 * i, drop, {
              angle: 24 * side,
              opacity: effort * (1 - u),
            });
          })
          .join('')
      );
      const shine = 0.4 + 0.06 * k.swing(t, 5);
      return (
        k.backdrop('butter') +
        paints +
        k.at(
          240,
          bar + 6,
          k.burst(0, 0, 84, shine, { count: 7, from: -0.17, to: 0.17, width: 11, tone: 'coral' }),
          { scale: k.pop(t, up, up + 0.1) * joy }
        ) +
        both((side) => k.shadow(240 + 136 * side, floor, 62)) +
        k.shadow(240, floor, 42) +
        k.at(240, floor - 57 * hangs, body) +
        k.at(240, bar, barbell(k, 3 + 0.3 * lift)) +
        k.at(240, floor - 57 * hangs, paws) +
        sweat +
        both((side) => k.puff(240 + 136 * side, 314, 32, k.span(t, lands, 0.99)))
      );
    },
  },
  // Eight arms, and all of them are full. So the rest of the work lands on its head.
  zajęty: {
    ms: 6000,
    still: 0.7,
    draw(t, k) {
      const paints = k.gradient('skin', ['#ff9f86', '#f26f58', '#cf4a44']);
      const swing = (turns, shift) => k.swing(t, turns, shift);
      const work = [
        { at: 0.18, tone: 'plum', w: 108, angle: -4, dx: 2 },
        { at: 0.33, tone: 'gold', w: 96, angle: 5, dx: -4 },
        { at: 0.48, tone: 'leaf', w: 104, angle: -3, dx: 3 },
      ];
      const thud = work.reduce((sum, { at }) => sum + k.beat(t, at, at + 0.07), 0);
      const load = k.hold(t, 0.48, 0.54, 0.86, 0.9);
      const throws = k.span(t, 0.89, 0.98);
      const bob = 8 + 6 * thud + 4 * load - 12 * k.beat(t, 0.86, 0.95) + 1.5 * swing(2);
      // The roots of the arms go up and down with the head, their tips stay with their work.
      const arm = (points, side, wide = 36, dy = 0) =>
        tentacle(
          k,
          points.map(([x, y], i) => [x, y + [1, 0.6, 0, 0][i] * bob + [0, 0, 0.7, 1][i] * dy]),
          wide,
          side
        );
      // It fills one page after the other. The pencil goes along the lines of the notebook.
      const page = (2 * t + 0.2) % 1;
      const written = k.span(page, 0.02, 0.84);
      const start = penAt(k, 0);
      const [px, py] = penAt(k, written).map((v, i) => k.lerp(v, start[i], k.ramp(page, 0.86, 1)));
      const nib = [60 + 0.656 * px + 0.069 * py, 274 - 0.069 * px + 0.656 * py];
      // One pancake after the other: a jerk, a turn in the air, and back into the pan.
      const cake = (5 * t) % 1;
      const flies = k.span(cake, 0.18, 0.86);
      const jerk = k.beat(cake, 0.02, 0.34) - 0.6 * k.beat(cake, 0.82, 1);
      const pancake = k.at(
        422,
        136 - 12 * jerk * (flies === 0 ? 1 : 0) - 100 * Math.sin(Math.PI * flies),
        k.solid('M-31 0C-31-11 31-11 31 0C31 9-31 9-31 0Z', 'gold', 4),
        { angle: 360 * flies }
      );
      const book = ({ at, tone, w, angle, dx }, i) => {
        const u = k.span(t, at - 0.08, at) ** 2;
        if (!u || throws === 1) return '';
        const cover = (y) => k.solid(k.pill(0, y, w, 7, 3), tone, 2);
        return k.at(
          243 + dx - (330 + 40 * i) * throws,
          k.lerp(-30, 58 - 20 * i, u) + bob - 150 * throws + 260 * throws ** 2,
          k.path(k.pill(0, 0.5, w - 9, 14, 2), 'paper') +
            k.line(
              k.d`M${10 - w / 2} -1.5H${w / 2 - 12}M${14 - w / 2} 3H${w / 2 - 20}`,
              '#d9bd92',
              1.8
            ) +
            cover(-8) +
            cover(8),
          { angle: angle - 130 * throws }
        );
      };
      const up = Math.max(k.hold(t, 0.1, 0.14, 0.5, 0.56), k.hold(t, 0.86, 0.89, 0.95, 0.99));
      const look = [k.lerp(0.8 * swing(3), 0.1, up), k.lerp(0.5, -0.9, up)];
      return (
        k.backdrop('sky') +
        paints +
        k.shadow(240, 337, 124) +
        arm(
          [
            [228, 238],
            [222, 300],
            [206, 342],
            [156, 334],
          ],
          1,
          38
        ) +
        arm(
          [
            [254, 238],
            [262, 300],
            [276, 342],
            [324, 336],
          ],
          -1,
          38
        ) +
        k.at(60, 274, k.prop('notebook', [written, k.span(page, 0.88, 0.99)], 'teal'), {
          scale: 0.66,
          angle: -6,
        }) +
        arm(
          [
            [216, 236],
            [186, 316],
            [120, 340],
            [66, 274],
          ],
          1
        ) +
        k.at(418, 312 + 3 * swing(6), k.letter(0, 0, 80), { angle: 8 }) +
        arm(
          [
            [266, 236],
            [296, 324],
            [350, 338],
            [392, 318],
          ],
          -1,
          36,
          3 * swing(6)
        ) +
        k.at(
          414,
          252 + 3 * swing(3),
          // The cup hangs in the air, so its shadow is cut off along its foot.
          k.clip(
            'M-40-120H60V-7H21.5Q19.5-1.5 12 .2H-12Q-19.5-1.5-21.5-7H-40Z',
            k.cup(0, 0, 46, { band: 'teal', steam: t })
          )
        ) +
        arm(
          [
            [276, 226],
            [330, 286],
            [396, 292],
            [412, 252],
          ],
          -1,
          34,
          3 * swing(3)
        ) +
        k.at(422, 148 - 12 * jerk, pan(k), { angle: -10 - 12 * jerk }) +
        pancake +
        arm(
          [
            [286, 214],
            [342, 258],
            [386, 226],
            [354, 166],
          ],
          1,
          34,
          -6 * jerk
        ) +
        arm(
          [
            [194, 214],
            [122, 250],
            [100, 168],
            [146, 176],
          ],
          -1,
          34,
          bob
        ) +
        arm(
          [
            [206, 226],
            [160, 282],
            [112, 268],
            [nib[0] + 15, nib[1] - 28],
          ],
          1,
          34
        ) +
        k.at(...nib, k.prop('pencil'), { scale: 0.66, angle: 26 }) +
        k.at(
          240,
          240 + bob,
          octopus(k, {
            look,
            worry: thud + load,
            sweat: k.pop(t, 0.54, 0.62) * (1 - k.ramp(t, 0.86, 0.9)),
          }),
          {
            sx: 1 + 0.03 * thud,
            sy: 1 - 0.05 * thud,
          }
        ) +
        work.map(book).join('') +
        k.at(158, 176 + bob, k.phone(0, 0, 80), { angle: 12 }) +
        k.line(k.d`M136 ${184 + bob}Q152 ${196 + bob} 171 ${190 + bob}`, '#f26f58', 15)
      );
    },
  },
  // Not at three, and not at four either. The cry grows and grows in it, and at five it may.
  najwcześniej: {
    ms: 6500,
    still: 0.7,
    draw(t, k) {
      const paints =
        k.gradient('plume', ['#fffdf6', '#fff1dc', '#f0d2ac']) +
        k.gradient('wing', ['#ffffff', '#fbe3c0', '#e6bb88']) +
        k.halo('flush', '#ff4f34', 0.95);
      const floor = 326;
      const [five, night] = [0.55, 0.86];
      // Three steps. On the first two a cross shuts its beak, and later it stands there instead.
      const steps = [
        { x: 122, high: 62, hour: 3, tries: 0.1, leaves: 0.19 },
        { x: 241, high: 92, hour: 4, tries: 0.33, leaves: 0.42 },
        { x: 360, high: 122, hour: 5 },
      ];
      const hops = [
        [0, 1, 0.19, 0.26, 36],
        [1, 2, 0.42, 0.5, 18],
        [2, 0, night + 0.01, 0.955, 20],
      ];
      const place = { x: steps[0].x, y: floor - steps[0].high };
      let [air, squash] = [0, 0];
      for (const [from, to, a, b, high] of hops) {
        if (t < a - 0.03) continue;
        const u = k.span(t, a, b);
        const way = [from, to].map((i) => [steps[i].x, floor - steps[i].high]);
        place.x = k.lerp(way[0][0], way[1][0], k.lerp(u, k.ramp(u, 0, 1), 0.4));
        place.y = k.lerp(way[0][1], way[1][1], u) - 4 * high * u * (1 - u);
        air = Math.sin(Math.PI * u);
        squash = k.beat(t, a - 0.03, a + 0.01) + k.beat(t, b - 0.005, b + 0.045);
      }
      const dawn = k.ramp(t, five, five + 0.1) * (1 - k.ramp(t, night, 0.96));
      const cry = k.hold(t, five, five + 0.018, 0.81, 0.85);
      const loud = cry * (0.86 + 0.14 * k.swing(t, 14));
      const early = steps.slice(0, 2);
      const tried = early.reduce(
        (sum, { tries: at }) => sum + 0.42 * k.hold(t, at - 0.045, at - 0.004, at, at + 0.012),
        0
      );
      const full =
        (0.5 * k.ramp(t, 0.045, 0.1) +
          0.45 * k.ramp(t, 0.275, 0.33) +
          0.5 * k.ramp(t, 0.49, five)) *
        (1 - k.ramp(t, five, five + 0.02));
      const gulp = early.reduce((sum, { tries: at }) => sum + k.shake(t, at, at + 0.09, 5), 0);
      const shake = 1.4 * gulp + k.hold(t, 0.5, 0.54, five, five + 0.01) * k.swing(t, 48);
      const back = k.hold(t, night, night + 0.02, 0.95, 0.975);

      // The cross hits the beak, and when the rooster has gone it falls on the clock.
      const crosses = early.map(({ x, high, tries, leaves }) => {
        const top = floor - high;
        const down = k.span(t, leaves + 0.012, leaves + 0.05) ** 2;
        const art = k.at(
          k.lerp(x + 80, x, down),
          k.lerp(top - 122, top - 27, down) - 7 * k.beat(t, leaves + 0.05, leaves + 0.085),
          k.cross(0, 0, k.lerp(28, 25, down)),
          {
            scale: k.pop(t, tries - 0.004, tries + 0.05) * (1 - k.ramp(t, night - 0.03, night)),
            angle: 9 * k.shake(t, tries, tries + 0.09, 3),
          }
        );
        return { art, falls: down > 0 };
      });
      const layer = (falls) => crosses.map((cross) => (cross.falls === falls ? cross.art : ''));
      // A line that points away from x y, an angle from the top and two distances.
      const away = (x, y, angle, near, far) => {
        const [dx, dy] = [Math.sin((angle * Math.PI) / 180), -Math.cos((angle * Math.PI) / 180)];
        return k.d`M${x + near * dx} ${y + near * dy}L${x + far * dx} ${y + far * dy}`;
      };
      const up = k.pop(t, five, five + 0.13) * (1 - k.ramp(t, night, 0.95));
      // The sun leaves out its rays where the tail is, and where the voice goes.
      const rays = [-30, -3, 94, 124].map((angle) =>
        away(0, 0, angle + 3 * k.swing(t, 2), 93 + 4 * loud, 107 + 6 * loud)
      );
      const sun = k.at(
        360,
        440 - 302 * up,
        k.line(rays.join(''), 'gold', 13) +
          k.solid(k.disc(0, 0, 76), 'gold', 10) +
          k.line('M-54-22Q-46-46-22-55', '#fff6dc', 9, 0.8)
      );
      const voice = [30, 56, 82].map((angle, i) =>
        away(place.x + 58, place.y - 142, angle, 20 + 4 * loud, 47 + 8 * loud - 5 * Math.abs(i - 1))
      );
      const breath = 0.008 * k.swing(t, 4);
      const scale = 0.72;
      return (
        k.backdrop('night', { to: 'dusk', by: dawn }) +
        paints +
        k.clip('M0 0H480V298Q240 276 0 298Z', sun) +
        steps
          .map(({ x, high, hour, tries = five }, i) =>
            radio(k, x, floor, high, {
              hour,
              tone: i < 2 ? 'blue' : 'teal',
              glow: i < 2 ? '#ff6a52' : '#7df0a0',
              lit: k.ramp(t, tries - 0.01, tries) * (1 - k.ramp(t, night, night + 0.05)),
            })
          )
          .join('') +
        layer(true).join('') +
        k.at(
          place.x,
          place.y,
          rooster(k, {
            full,
            cry: Math.max(loud, tried),
            shake,
            flap: air * (0.6 + 0.4 * k.swing(t, 30)),
            look: [0.9 - 1.6 * back, -0.3 + 0.8 * back],
          }),
          {
            angle: 1.2 * shake - 4 * loud,
            sx: scale * (1 + 0.1 * squash - 0.04 * air - breath) * turning(back),
            sy: scale * (1 - 0.13 * squash + 0.05 * air + breath),
          }
        ) +
        layer(false).join('') +
        (cry > 0.02 ? k.line(voice.join(''), '#fffaf0', 9, cry) : '')
      );
    },
  },
  // A date is a wild animal. The cowboy waits for the right moment, throws the lasso, and is dragged
  // over the ground. But the twelfth is caught, and here comes the hour.
  termin: {
    ms: 6000,
    still: 0.66,
    draw(t, k) {
      const [free, catches, lets] = [12, 0.36, 0.87];
      const [dx, dy] = dayAt(free);
      const spin = 2 * Math.PI * 6 * t;
      const tight = k.ramp(t, catches - 0.01, catches + 0.05) * (1 - k.ramp(t, lets, lets + 0.05));
      const caught = k.pop(t, catches + 0.03, catches + 0.14) * (1 - k.ramp(t, lets, lets + 0.06));
      // The day bucks, the cowboy slides after it and then leans back with all his weight.
      const bucks = k.shake(t, catches + 0.03, catches + 0.26, 6);
      const slides = 34 * k.hold(t, catches + 0.03, catches + 0.09, catches + 0.13, catches + 0.22);
      const pulls = k.hold(t, catches + 0.1, catches + 0.18, lets - 0.03, lets + 0.02);
      const strain = pulls * (1 - k.ramp(t, 0.6, 0.66));
      const x = 367 - slides + 6 * pulls + 2 * strain * k.swing(t, 14);
      const [lean, size] = [
        -7 * k.hold(t, 0.2, 0.26, 0.3, 0.36) + 4 * bucks * tight + 13 * pulls,
        1.17,
      ];
      const turn = (Math.PI / 180) * lean;
      const [bx, by] = [-57 * size, -64 * size];
      const beak = [
        x + bx * Math.cos(turn) - by * Math.sin(turn),
        326 + bx * Math.sin(turn) + by * Math.cos(turn),
      ];
      // The noose circles over his hat, flies to the day and closes around it.
      const flies = k.ramp(t, 0.24, catches);
      const back = k.ramp(t, lets + 0.02, 1);
      const thrown = flies * (1 - back);
      const nx = k.lerp(330 + 22 * Math.cos(spin), dx, thrown);
      const ny =
        k.lerp(74 + 6 * Math.sin(spin), dy, thrown) - 34 * Math.sin(Math.PI * thrown) * (1 - back);
      const [rx, ry] = [k.lerp(76, 66, tight), k.lerp(25, 62, tight)];
      const tilt = k.lerp(9 * Math.cos(spin), -6, tight) + 4 * bucks * tight;
      const noose = k.d`M${rx} 0A${rx} ${ry} 0 1 1 ${-rx} 0A${rx} ${ry} 0 1 1 ${rx} 0Z`;
      const a = (Math.PI / 180) * tilt;
      const [ex, ey] = [0.8 * rx, 0.6 * ry];
      const knot = [
        nx + ex * Math.cos(a) - ey * Math.sin(a),
        ny + ex * Math.sin(a) + ey * Math.cos(a),
      ];
      const slack = 5 + 34 * (1 - tight);
      const lead = k.d`M${knot[0]} ${knot[1]}Q${(knot[0] + beak[0]) / 2} ${(knot[1] + beak[1]) / 2 + slack} ${beak[0]} ${beak[1]}`;
      // The other days duck when the rope comes near.
      const afraid = k.hold(t, 0.24, 0.3, catches, catches + 0.05);
      const days = Array.from({ length: 28 }, (_, i) => i + 1)
        .filter((day) => (day - 1) % 7 > 1)
        .map((day) => {
          const at = dayAt(day);
          const near = afraid * k.span(Math.hypot(at[0] - nx, at[1] - ny), 130, 30);
          const [paper, ink] = (day - 1) % 7 > 4 ? ['#fcdccf', '#dd9480'] : ['#f5e6cc', '#bfa27a'];
          return k.at(
            at[0],
            at[1] + 5 * near,
            k.path(k.pill(0, 0, 58, 56, 14), paper) + k.write(day, 0, 0, 25, ink, 20),
            { scale: 1 - 0.2 * near }
          );
        });
      const prey =
        k.path(k.pill(4, 6, 58, 56, 14), brown, 0.2) +
        k.solid(k.pill(0, 0, 58, 56, 14), 'coral', 3) +
        k.write(free, 0, 0, 31, '#fff8ea', 24);
      const clock = k.clock(0, 0, 32, { hour: 5, minute: 0, tone: 'gold' });
      const cowboy =
        k.bird(0, 0, 100, {
          tone: 'teal',
          wing: 0.75 * strain + 0.5 * k.beat(t, 0.62, 0.8),
          blink: k.beat(t, 0.1, 0.13) + k.beat(t, 0.74, 0.77),
        }) + k.at(7, -93, cowboyHat(k), { angle: 5 });
      return (
        k.backdrop('rose') +
        k.path('M0 46H292A28 28 0 0 1 320 74V360H0Z', brown, 0.13) +
        k.solid('M-40 36H282A26 26 0 0 1 308 62V400H-40Z', 'paper', 7) +
        k.solid('M-40 36H282A26 26 0 0 1 308 62V91H-40Z', 'blue', 6) +
        k.line('M62 20V52M214 20V52', '#7f8b9c', 13) +
        k.line('M59 22V47M211 22V47', '#eef2f4', 4.5) +
        days.join('') +
        k.at(dx + 4 * bucks * tight, dy, prey, {
          scale: 1 + 0.75 * caught,
          angle: 9 * bucks * tight,
          opacity: Math.min(1, 5 * caught),
        }) +
        k.shadow(x, 327, 52) +
        k.at(nx, ny, rope(k, noose), { angle: tilt }) +
        k.at(x, 326, cowboy, { angle: lean, sx: -size, sy: size }) +
        k.puff(x - 26, 324, 20, k.span(t, catches + 0.04, catches + 0.2)) +
        k.puff(x + 34, 326, 16, k.span(t, catches + 0.1, catches + 0.26)) +
        rope(k, lead) +
        k.solid(k.disc(...knot, 11), 'red', 4) +
        k.at(dx + 50, dy - 50, clock, {
          scale: k.pop(t, catches + 0.2, catches + 0.29) * (1 - k.ramp(t, lets - 0.03, lets)),
        })
      );
    },
  },
  // The smallest voice goes wrong, and its note wilts. Never mind: once more, please, all together.
  próba: {
    ms: 6500,
    still: 0.4,
    draw(t, k) {
      const [wilts, again] = [0.26, 0.6];
      const sings = Math.max(
        k.hold(t, 0.05, 0.08, wilts - 0.02, wilts + 0.01),
        k.hold(t, again + 0.05, again + 0.08, 0.89, 0.93)
      );
      const breath = k.beat(t, 0, 0.06) + k.beat(t, again, again + 0.06);
      const shame = k.hold(t, wilts + 0.02, wilts + 0.08, again - 0.05, again);
      const singer = (x, y, h, tone, beat, guilt = 0) => {
        const voice = sings * (0.6 + 0.4 * k.swing(t, 13, beat));
        return (
          k.shadow(x, y, 0.36 * h, 0.8) +
          k.bird(x, y, h, {
            tone,
            open: 1.7 * voice,
            blink: sings > 0.1 ? 1 : 0,
            angle: 4 * breath - 7 * sings + 16 * guilt,
            sx: 1 - 0.04 * breath,
            sy: 1 + 0.07 * breath + 0.03 * voice - 0.08 * guilt,
          })
        );
      };
      // Notes rise from a beak at x y. The last ones before the silence hang in the air for a while.
      const rising = (from, x, y, size, tone, double, high = 112) => {
        const u = k.span(t, from, from + 0.26);
        const turn = Math.sin(8 * u + x);
        return k.at(
          x + 22 * u + 5 * turn,
          y - high * (1 - (1 - u) ** 2),
          k.note(0, 0, size, tone, double),
          {
            scale: k.hold(u, 0, 0.2, 0.85, 1),
            angle: 9 * turn,
          }
        );
      };
      // The second note stays lower than the first one, and next to it. The smallest bird gets it right
      // at last, and leaves the air above to the lady.
      const chorus = [0.06, 0.17, again + 0.04, again + 0.12].map((from, i) => {
        const [aside, high] = i % 2 ? [-18, 58] : [6, 112];
        return (
          rising(from, 118 + aside, 170, 25, 'plum', i % 2 === 0, high) +
          rising(from + 0.03, 186 + aside, 192, 24, 'teal', i % 2 === 1, high + 4) +
          (i === 2 ? rising(from + 0.05, 222, 212, 27, 'orange', true, 54) : '')
        );
      });
      const up = k.ramp(t, 0.09, wilts);
      const limp = k.pop(t, wilts, wilts + 0.1);
      // It falls past the beak of the smallest one.
      const past = k.span(t, 0.45, 0.51);
      const fall = past ** 2;
      const splat = k.beat(t, 0.5, 0.55);
      const wrong = k.at(
        k.lerp(262, 240, up) + 50 * past,
        k.lerp(252, 132, up) + 182 * fall - 16 * k.beat(t, 0.52, 0.56),
        limpNote(k, limp),
        {
          scale: 0.15 + 0.95 * up - 0.2 * fall,
          angle: 12 * k.shake(t, wilts, 0.42, 2) + 24 * fall,
          sx: 1 + 0.2 * splat,
          sy: 1 - 0.3 * splat,
          opacity: k.hold(t, 0.09, 0.11, again - 0.05, again),
        }
      );
      const lady =
        t < wilts
          ? ['correct', 0.126 * k.ramp(t, 0, 0.05) * (1 - k.ramp(t, wilts - 0.05, wilts))]
          : t < again
            ? ['try_again', 0.42 * k.span(t, wilts, 0.4) * (1 - k.ramp(t, again - 0.08, again))]
            : ['signature', k.span(t, again, 1)];
      return (
        k.backdrop('lilac') +
        both((side) => curtain(k, side)) +
        k.shadow(152, 331, 142) +
        // The big ones stand at the back, so that nobody covers a beak.
        k.solid(k.soft(risers, 7), 'wood', 8) +
        k.line('M36 268H92M126 288H170M202 308H238', '#fff6dc', 4, 0.5) +
        k.line('M112 292V322M192 312V322', '#7d4320', 4, 0.35) +
        chorus.join('') +
        singer(74, 261, 100, 'plum', 0) +
        singer(153, 281, 86, 'teal', 0.3) +
        singer(230, 301, 64, 'gold', 0.6, shame) +
        stand(k, 316, 332) +
        k.actor('bociana', ...lady, { x: 396, y: 329, height: 250, flip: true }) +
        wrong
      );
    },
  },

  // More fish for everybody: who is in favour? All of them, and all at once. The smallest one has
  // slept through the meeting and is the most enthusiastic of all.
  zebranie: {
    ms: 6500,
    still: 0.68,
    draw(t, k) {
      const [asks, wakes, ends] = [0.34, 0.5, 0.86];
      const talks =
        k.hold(t, 0.03, 0.05, asks - 0.04, asks - 0.02) * (0.55 + 0.45 * k.swing(t, 17));
      const vote = (at) => k.pop(t, at, at + 0.08) * (1 - k.ramp(t, ends, ends + 0.07));
      // The line on the board climbs while he talks. At the end the page is turned, the next is new.
      const turns = k.ramp(t, 0.87, 0.95);
      const grows = k.ramp(t, 0.06, asks - 0.04) * (t < 0.95 ? 1 : 0);
      const agreed = k.pop(t, 0.6, 0.68) * (t < 0.95 ? 1 : 0);
      const taps = k.beat(t, 0.08, 0.13) + k.beat(t, 0.17, 0.22);
      const sleepy = 1 - k.span(t, wakes, wakes + 0.005) + k.ramp(t, 0.945, 0.985);
      const jump = 22 * k.beat(t, wakes, wakes + 0.09) + 9 * k.beat(t, 0.6, 0.67);
      const guests = [
        [71, 0.82, 'coral', -1, asks + 0.02],
        [143, 0.87, 'teal', -1, asks + 0.05],
        [324, 0.87, 'plum', 1, asks + 0.08],
      ].map(([x, size, tie, hand, at], i) => {
        const sees = k.hold(t, 0.44, 0.48, 0.58, 0.64);
        const look = [k.lerp(x < 240 ? 0.8 : -0.8, 1, sees), k.lerp(-0.8, 0.5, sees)];
        return k.at(
          x,
          268 - 5 * k.beat(t, at, at + 0.07),
          penguin(k, tie, { hand, votes: vote(at), look }),
          { sx: size, sy: size * (1 + 0.012 * k.swing(t, 4, i / 3)) }
        );
      });
      const nods = sleepy * (9 + 3 * k.swing(t, 4));
      const small = k.at(
        400,
        268 - jump,
        penguin(k, 'gold', {
          hand: 1,
          votes: vote(wakes + 0.03),
          sleeps: sleepy,
          look: [-0.6, -0.6],
          talks: 0.9 * k.hold(t, wakes, wakes + 0.03, 0.8, 0.86),
          holds: vote(wakes + 0.03) > 0.1 ? k.at(0, 8, smallFish(k, 'orange'), { angle: 172 }) : '',
        }),
        { angle: nods, sx: 0.68, sy: 0.68 + 0.02 * k.swing(t, 4) }
      );
      const stick = k.line('M0 6V-46', '#c57f46', 6) + k.solid(k.disc(0, -48, 6), 'red', 2);
      const boss = k.at(
        230,
        268,
        penguin(k, 'red', {
          votes: 0.97 - 0.05 * taps + 0.03 * vote(asks),
          talks: Math.max(0, talks),
          look: [0, 0.3],
          holds: k.at(0, 0, stick, { angle: 184 }),
        }),
        { scale: 1.02 }
      );
      const fresh =
        k.path(k.pill(0, 0, 206, 116, 12), 'paper') +
        k.at(-66, -24, smallFish(k, 'sky'), { scale: 0.95 });
      const page =
        fresh +
        k.arrow(-80, 38, 82, -36, { bend: 14, width: 12, grow: grows }) +
        k.at(68, 22, k.check(0, 0, 24, 'leaf'), { scale: agreed });
      const cup = (x, y, tone) => k.cup(x, y, 24, { tone, band: '' });
      return (
        k.backdrop('butter') +
        penguinSuit(k) +
        k.path(k.pill(236, 83, 230, 140, 20), brown, 0.12) +
        k.solid(k.pill(230, 76, 230, 140, 20), 'teal', 7) +
        k.at(230, 76, fresh) +
        k.clip(k.pill(230, 76, 206, 116, 12), k.at(230, 76 - 130 * (t < 0.95 ? turns : 0), page)) +
        k.shadow(240, 334, 224) +
        guests.join('') +
        boss +
        small +
        k.solid(
          'M66 232H414Q424 232 430 238L466 288Q470 300 458 300H22Q10 300 14 288L50 238Q56 232 66 232Z',
          'wood',
          4
        ) +
        k.path(
          'M66 232H414Q424 232 430 238L466 288Q469 296 462 296H18Q11 296 14 288L50 238Q56 232 66 232Z',
          '#fff6dc',
          0.22
        ) +
        k.path('M66 312H112L104 336H76ZM368 312H414L404 336H376Z', '#7d4320') +
        k.solid('M12 290H468V304Q468 316 454 316H26Q12 316 12 304Z', 'wood', 6) +
        k.at(108, 268, k.solid('M-26-9H22L28 9H-30Z', 'paper', 3)) +
        k.at(372, 270, k.solid('M-22-9H26L30 9H-28Z', 'paper', 3)) +
        k.at(
          240,
          268,
          k.solid('M-32-10H32L38 10H-38Z', 'paper', 3) + k.line('M-20-3H18M-22 4H8', '#cbb08a', 3)
        ) +
        cup(168, 276, 'coral') +
        cup(312, 278, 'sky')
      );
    },
  },

  // He sleeps so well under his mask. Then somebody blows a trumpet into his ear. Who, me? And as
  // soon as he sleeps again…
  przeszkadzać: {
    ms: 6500,
    still: 0.41,
    draw(t, k) {
      const [first, second] = [k.hold(t, 0.2, 0.21, 0.28, 0.3), k.hold(t, 0.34, 0.35, 0.48, 0.5)];
      const blast = first + second;
      const breathes = k.beat(t, 0.13, 0.2) + k.beat(t, 0.3, 0.345);
      const tremble = blast * k.swing(t, 61);
      const awake = k.hold(t, 0.2, 0.225, 0.78, 0.84);
      const gasp = k.hold(t, 0.21, 0.23, 0.3, 0.33);
      const cross = k.hold(t, 0.31, 0.35, 0.72, 0.78);
      const asleep = 1 - k.hold(t, 0.19, 0.2, 0.84, 0.88);
      // The trumpet goes down behind the branch, and its owner whistles a little song.
      const innocent = k.hold(t, 0.51, 0.55, 0.84, 0.9);
      const aims = 1 - k.hold(t, 0.5, 0.54, 0.88, 0.96);
      const head = {
        mask: awake,
        cross,
        gasp,
        wind: 34 * blast + 5 * tremble,
        look: [0.95, -0.5 + 0.2 * innocent],
        breath: k.swing(t, 3),
      };
      const tail = 14 * k.swing(t, 2) + 16 * cross * k.swing(t, 9);
      const [bx, by] = [412, 190];
      const bird = k.bird(0, 0, 96, {
        tone: 'blue',
        open: 0.2 * innocent * (1 + k.swing(t, 12)),
        blink: k.beat(t, 0.06, 0.09) + k.beat(t, 0.64, 0.67),
        wing: 0.5 * breathes + 0.35 * blast,
      });
      const waves = [0, 1, 2].map((i) => {
        const u = (t * 14 + i / 3) % 1;
        const r = 16 + 40 * u;
        return k.at(
          288,
          118,
          k.line(
            k.d`M${-0.75 * r} ${-0.66 * r}A${r} ${r} 0 0 0 ${-0.75 * r} ${0.66 * r}`,
            'coral',
            8
          ),
          { opacity: blast * (1 - k.ramp(u, 0.6, 1)), angle: -4 }
        );
      });
      const song = [0.56, 0.68].map((from, i) => {
        const u = k.span(t, from, from + 0.17);
        return k.at(
          352 - 10 * u + 5 * Math.sin(9 * u),
          112 - 52 * u,
          k.note(0, 0, 15, i ? 'coral' : 'navy', i === 1),
          { scale: k.hold(u, 0, 0.2, 0.7, 1) }
        );
      });
      return (
        k.backdrop('mint') +
        k.gradient('lion', ['#ffd98a', '#f4b14c', '#dc8c30']) +
        k.gradient('mane', ['#c2612e', '#a54a22', '#83361a']) +
        k.shadow(196, 330, 176) +
        k.line(k.d`M70 306C22 300 24 ${246 + 0.3 * tail} ${48 + 0.7 * tail} 214`, '#c97b2b', 13) +
        k.at(
          48 + 0.7 * tail,
          212,
          k.solid('M-11 14C-20-4-10-24 6-34C6-22 18-16 14 0C12 12 0 18-11 14Z', 'mane', 4),
          {
            angle: tail,
          }
        ) +
        k.solid(
          'M40 322C28 262 66 222 134 226C230 232 304 256 306 320Q306 328 298 328H50Q42 328 40 322Z',
          'lion',
          10
        ) +
        k.at(206 - 7 * blast + 1.6 * tremble, 184 + 3 * asleep, lionHead(k, head), {
          angle: -4 - 5 * blast + 3 * cross,
          scale: 0.94 + 0.008 * k.swing(t, 3),
        }) +
        k.at(150, 300, lionPaw(k)) +
        k.at(258, 302, lionPaw(k)) +
        k.solid(
          'M500 186C462 178 420 182 384 188Q340 196 338 190Q338 184 372 176C410 166 462 162 500 166Z',
          'wood',
          6
        ) +
        k.at(352, 184, k.solid('M0 0C-8-16-26-20-36-14C-32-2-14 6 0 0Z', 'leaf', 3), {
          angle: -10,
        }) +
        k.at(452, 170, k.solid('M0 0C4-18 20-26 32-22C32-8 16 4 0 0Z', 'leaf', 3)) +
        waves.join('') +
        k.at(bx, by, bird, {
          sx: -(1 + 0.1 * breathes - 0.05 * blast),
          sy: 1 + 0.05 * breathes,
          angle: -3 * blast + 5 * innocent,
        }) +
        k.at(bx - 50, by - 62, trumpet(k), {
          angle: -58 * (1 - aims) + 1.5 * tremble,
          scale: 0.9,
        }) +
        song.join('') +
        (asleep > 0.02
          ? k.at(0, 0, k.zzz(120, 92, 2 * t, { size: 24, side: -1 }), { opacity: asleep })
          : '')
      );
    },
  },
};
