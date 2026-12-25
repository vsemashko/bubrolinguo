/**
 * Unit 4, second half: what happens around plans that change. First come the brushes that several
 * pictures share, then word by word the creatures and things that only live here, and at the end the
 * pictures. Each one starts with its idea in a sentence or two. A picture mixes its own paints before
 * it draws with them, because the shade of a thing takes its colour from its paint. Every round
 * closes. Where the end is another drawing that only looks like the beginning, 1 counts as 0.
 */

// Eyes, mouths and brows have the dark brown of the cast, cheeks its coral.
const [brown, blush, throat] = ['#3a1a10', '#ff8f78', '#7a2418'];
const both = (part) => part(-1) + part(1);
const clamp = (v) => Math.max(0, Math.min(1, v));

/** x y turned around 0 0. */
function turned(x, y, angle) {
  const a = (Math.PI / 180) * angle;
  return [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
}

/**
 * An eye around x y like those of the cast. `look` goes from -1 to 1, right and down. `lid` 0…1 lowers
 * the upper lid until the eye is shut, `joy` lets it laugh, `wide` opens it more.
 */
function eye(k, x, y, r, { look = [0, 0], lid = 0, joy = 0, wide = 1, color = brown } = {}) {
  const closed = (from, bow) =>
    k.line(
      k.d`M${x - r} ${y + from * r}Q${x} ${y + bow * r} ${x + r} ${y + from * r}`,
      color,
      0.4 * r
    );
  if (joy > 0.5) return closed(0.4, -1.1);
  if (lid > 0.85) return closed(0, 1);
  const h = 1.16 * r * wide;
  const [ix, iy] = [x + 0.27 * r * look[0], y + 0.27 * r * look[1]];
  const ball =
    k.oval(x, y, r, h, '#fff6e6') +
    k.oval(ix, iy, 0.72 * r, 0.8 * r * wide, color) +
    k.oval(ix + 0.18 * r, iy + 0.34 * r, 0.3 * r, 0.26 * r, '#8a4a2c', 0.55) +
    k.oval(ix - 0.2 * r, iy - (0.26 - 0.4 * lid) * r, 0.25 * r, 0.27 * r, '#ffffff');
  // The edge of the upper lid turns from a bow over the eye into a chord across it.
  const top = -h * (1 - 1.55 * lid);
  const a = r * Math.sqrt(Math.max(0, 1 - (top / h) ** 2));
  const mix = (open, low) => open + (low - open) * Math.min(1, lid / 0.3);
  const [ex, ey] = [mix(0.98 * r, a + 0.12 * r), y + mix(-0.42 * h, top + 0.12 * r)];
  const [cx, cy] = [mix(0.7 * r, 0.35 * a), y + mix(-1.18 * h, top - 0.11 * r)];
  const lash = k.d`M${x - ex} ${ey}C${x - cx} ${cy} ${x + cx} ${cy} ${x + ex} ${ey}`;
  // Only what is under the lid shows.
  const shown = k.d`M${x - a} ${y + top}A${r} ${h} 0 ${top < 0 ? 1 : 0} 0 ${x + a} ${y + top}Z`;
  return (lid > 0.02 ? k.clip(shown, ball) : ball) + k.line(lash, color, 0.24 * r);
}

/** A brow from one point over a second to a third, thickest in the middle. */
function brow(k, [x1, y1], [mx, my], [x2, y2], color = brown, thick = 6) {
  const shape = k.d`M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}Q${mx} ${my + 2 * thick} ${x1} ${y1}Z`;
  const spine = k.d`M${x1} ${y1}Q${mx} ${my + 0.55 * thick} ${x2} ${y2}`;
  return k.path(shape, color) + k.line(spine, color, 0.45 * thick);
}

/** A drop of sweat, a tear or rain, its middle at 0 0. */
function drop(k, r, tone = '#6fc0f5') {
  const [a, b] = [0.85 * r, 0.45 * r];
  const shape = k.d`M0 ${-1.25 * r}C${b} ${-b} ${a} ${-0.1 * r} ${a} ${0.35 * r}A${a} ${0.8 * r} 0 0 1 ${-a} ${0.35 * r}C${-a} ${-0.1 * r} ${-b} ${-b} 0 ${-1.25 * r}Z`;
  return (
    k.solid(shape, tone, 0.18 * r) + k.oval(-0.32 * r, 0.3 * r, 0.18 * r, 0.3 * r, '#fff', 0.9)
  );
}

/** A smooth closed way through points. */
function loop(k, points) {
  const p = (i) => points[(i + points.length) % points.length];
  const step = (_, i) => {
    const [a, b, c, d] = [p(i - 1), p(i), p(i + 1), p(i + 2)];
    return k.d`C${b[0] + (c[0] - a[0]) / 6} ${b[1] + (c[1] - a[1]) / 6} ${c[0] - (d[0] - b[0]) / 6} ${c[1] - (d[1] - b[1]) / 6} ${c[0]} ${c[1]}`;
  };
  return k.d`M${points[0][0]} ${points[0][1]}${points.map(step).join('')}Z`;
}

/** Art that a picture shows many times: written once with `once`, then called by its name. */
const once = (k, name, art) => `<defs><g id="${k.id(name)}">${art}</g></defs>`;
const again = (k, name) => `<use href="#${k.id(name)}"/>`;

// ---- zasłaniać: a peacock ----

/** A long feather of the fan that points up from 0 0. */
const plume = (k, tone) =>
  k.solid('M-4 0C-8-70-27-128-25-172C-23-206 23-206 25-172C27-128 8-70 4 0Z', tone, 5) +
  k.line('M0-20V-146', '#fff6dc', 2.6, 0.35) +
  k.oval(0, -170, 17.5, 21, 'gold') +
  k.oval(0, -168, 13, 16, 'teal') +
  k.oval(0, -165, 8.4, 10.4, 'navy') +
  k.oval(-3, -169, 2.6, 3.2, '#ffffff', 0.85);

/** A peacock with its feet at 0 0. `fan` 0…1 opens its tail, `sway` leans it, `vain` shuts its eyes. */
function peacock(k, t, { fan, sway, vain, look }) {
  const ring = (count, wide, long, shift) =>
    Array.from({ length: count }, (_, i) => {
      const side = i / (count - 1) - 0.5;
      const angle = 2 * wide * side * fan + sway + 1.6 * fan * k.swing(t, 4, 0.09 * i + shift);
      const scale = long * k.lerp(0.5, 1, Math.min(1.1, fan));
      const feather = again(k, (i + shift) % 2 ? 'plume-b' : 'plume-a');
      return { side, art: k.at(0, -34, feather, { angle, scale }) };
    })
      // The feather in the middle lies on top.
      .sort((a, b) => Math.abs(b.side) - Math.abs(a.side))
      .map(({ art }) => art)
      .join('');
  const pin =
    k.line('M0-14V-33', 'navy', 3) +
    k.oval(0, -38, 5.8, 7, 'teal') +
    k.oval(0, -37.5, 2.8, 3.6, 'gold');
  const crest = [-46, -23, 0, 23, 46].map((angle) =>
    k.at(0, -158, pin, { angle: angle * k.lerp(0.75, 1, fan) })
  );
  return (
    (fan > 0.02 ? ring(13, 88, 1.08, 0) + ring(9, 68, 0.77, 1) : '') +
    crest.join('') +
    k.solid(
      'M0-184C20-184 32-170 32-152C32-137 21-128 20-112C19-92 50-80 54-42C57-6 30 10 0 10C-30 10-57-6-54-42C-50-80-19-92-20-112C-21-128-32-137-32-152C-32-170-20-184 0-184Z',
      'peacock',
      9
    ) +
    k.line(
      'M-26-54q8 8 16 0M10-54q8 8 16 0M-8-72q8 8 16 0M-8-36q8 8 16 0M-40-34q8 8 14 1M26-33q7 7 14-1',
      '#8fd8ea',
      3.4,
      0.55
    ) +
    k.line('M-19-166Q-15-174-7-176', '#ffffff', 4.4, 0.55) +
    both((side) => k.oval(14 * side, -150, 12.5, 11, '#fffaf0')) +
    both((side) => eye(k, 14 * side, -150, 7.5, { look: [look, 0.1], lid: vain })) +
    both((side) => k.oval(23 * side, -134, 7, 5, blush, 0.85)) +
    k.solid('M-9-145Q0-152 9-145Q7-129 0-124Q-7-129-9-145Z', 'orange', 2.5)
  );
}

// ---- wizyta: a crocodile and its dentist ----

// The teeth along its jaws: how far from the joint, half as wide as they are, and how high.
const upperTeeth = [
  [214, 11, 21],
  [184, 9, 15],
  [154, 11, 22],
  [124, 9, 15],
  [96, 10, 18],
  [70, 8, 13],
];
const lowerTeeth = [
  [210, 11, 22],
  [182, 9, 15],
  [152, 10, 18],
  [92, 9, 15],
  [64, 8, 13],
];
const tooth = (k, w, h, tone) =>
  k.solid(
    k.d`M${-w} 5Q${-w} ${-0.5 * h} ${-0.28 * w} ${-h}Q0 ${-1.14 * h} ${0.28 * w} ${-h}Q${w} ${-0.5 * h} ${w} 5Z`,
    tone,
    2.4
  );

/**
 * The head of a crocodile that looks to the right. 0 0 is the joint of its jaws, `low` and `high` are
 * their angles. Gives back what lies behind the dentist and what lies before him.
 */
function crocodile(k, { low, high, look, fear, joy, lid }) {
  const upper =
    'M-36 10C-50-20-38-54-8-64C2-68 12-70 20-72C30-98 70-100 82-70C88-58 104-50 134-46C160-43 176-46 190-51C206-60 230-52 240-34C250-16 247 2 232 6C200 12 150-2 110 3C70 8 30 6 0 14Z';
  const lower =
    'M-34-6C-34 34 14 52 70 51C122 50 184 42 220 27C240 17 241-6 226-11C204-16 176-4 140-3C90-1 40-6 0-8Z';
  const warts = [
    [118, -30, 6],
    [142, -27, 4.5],
    [96, -36, 4.5],
    [168, -30, 4],
    [-8, -40, 6],
    [-20, -22, 4.5],
  ];
  const near = (teeth) => teeth.map(([x, w, h]) => k.at(x, -5, tooth(k, w, h, 'paper'))).join('');
  const far = (teeth) =>
    teeth.map(([x, w, h]) => k.at(x + 9, -10, tooth(k, 0.8 * w, 0.8 * h, '#ead8c0'))).join('');
  const [ax, ay] = turned(176, 10, high);
  const [bx, by] = turned(176, -4, low);
  const [ex, ey] = turned(46, -72, high);
  return {
    back:
      k.path(k.d`M-24 0L${ax} ${ay}Q62 ${(ay + by) / 2} ${bx} ${by}L-24 6Z`, 'gullet') +
      k.at(
        0,
        0,
        k.path('M-10 8C40 6 90 12 150 6C190 2 215 10 230 4L224 17C180 27 60 31-6 25Z', '#d4596a') +
          k.at(0, 0, far(upperTeeth), { sy: -1 }),
        { angle: high }
      ) +
      k.at(
        0,
        0,
        far(lowerTeeth) +
          k.solid('M20-4C60-32 120-30 165-24C192-20 202-6 186 6L40 14Z', 'pink', 5) +
          k.line('M66-16Q120-22 160-14', '#c9566f', 4, 0.5),
        { angle: low }
      ),
    front:
      k.at(
        0,
        0,
        k.solid(lower, 'leaf', 7) +
          k.clip(lower, k.path('M-40 62V42C20 40 130 34 250 2V62Z', '#dceba8', 0.9)) +
          near(lowerTeeth),
        { angle: low }
      ) +
      k.at(
        0,
        0,
        k.at(0, 0, near(upperTeeth), { sy: -1 }) +
          k.solid(upper, 'leaf', 8) +
          k.line('M-24-44C-16-54-4-58 8-60M150-37Q176-39 196-45', '#d6f3cf', 5, 0.55) +
          k.oval(222, -36, 6, 4.5, k.ink('leaf'), 0.75) +
          k.path(warts.map((wart) => k.disc(...wart)).join(''), k.ink('leaf'), 0.28),
        { angle: high }
      ) +
      eye(k, ex, ey, 19, { look, joy, lid, wide: 1 + 0.08 * fear }) +
      brow(
        k,
        [ex - 21, ey - 23 - 3 * fear],
        [ex, ey - 40 - 3 * fear],
        [ex + 21, ey - 25 - 10 * fear],
        '#2a6348'
      ),
  };
}

const croc = 'M16 372C2 300 28 232 84 208C130 190 190 198 210 238C228 276 228 330 224 372Z';
const bib = 'M110 252Q166 272 216 244C226 268 231 290 232 312Q174 332 114 318Q108 286 110 252Z';
/** What of the patient does not tremble: a round back in a deep chair, a bib with a tooth on it. */
const seated = (k) =>
  k.solid(k.pill(30, 250, 112, 340, 46), 'plum', 9) +
  k.line('M6 112Q12 98 30 96', '#ffffff', 7, 0.3) +
  k.solid(croc, 'leaf', 9) +
  k.clip(croc, k.path('M156 380C140 330 146 262 184 206H240V380Z', '#dceba8')) +
  // The bib hangs on its little chain.
  k.line('M112 252C98 240 90 226 94 208M214 244C222 232 222 218 214 208', '#8d99ab', 4.5) +
  k.at(4, 6, k.path(bib, '#1f4d3f', 0.3)) +
  k.solid(bib, 'paper', 6) +
  k.clip(bib, k.line('M108 258Q166 278 220 250', 'sky', 7)) +
  k.path(
    'M156 275C161 270 165 274 168 275C171 274 175 270 180 275C184 281 179 288 177 294C175 298 172 297 171 292C170 289 166 289 165 292C164 297 161 298 159 294C157 288 152 281 156 275Z',
    'blue'
  ) +
  k.solid(k.pill(113, 254, 13, 18, 5), 'steel', 2) +
  k.solid(k.pill(214, 246, 13, 18, 5), 'steel', 2);

/** His arm on the arm of the chair. `grip` 0…1 digs the claws into it. */
function clinging(k, grip) {
  const way =
    'M44 274C50 240 106 236 116 268C120 284 112 292 122 297C140 303 180 299 216 299C232 299 240 292 252 296C268 302 270 320 260 328C250 336 220 334 190 336C150 340 110 344 78 342C36 340 26 308 44 274Z';
  const finger = (x, turn) =>
    k.at(
      x,
      304,
      k.path('M-6 32L0 45L6 32Z', '#fff6e4') + k.solid(k.pill(0, 16, 17, 40, 8.5), 'arm', 3.4),
      { angle: turn - 6 * grip }
    );
  return (
    k.solid(k.pill(186, 342, 250, 28, 14), 'plum', 6) +
    k.at(4, 7, k.path(way, '#1f4d3f', 0.32)) +
    k.solid(way, 'arm', 7) +
    k.line('M62 268Q72 252 90 254', '#e4f7dc', 6, 0.5) +
    finger(238, 4) +
    finger(255, -3) +
    finger(271, -12)
  );
}

/** The dentist: a bird in a white coat, with its feet at 0 0. It looks to the left. */
function dentist(k) {
  const coat =
    k.solid('M-41-50C-20-40 22-40 43-54C42-28 26-7 0-7C-25-7-41-24-41-50Z', 'paper', 6) +
    k.solid('M-12-62C-30-64-48-52-51-36C-34-30-12-34-6-50Q-6-60-12-62Z', 'paper', 4) +
    k.line('M31-47Q24-34 27-12', k.ink('paper'), 2.6, 0.5) +
    k.line('M8-34V-18M0-26H16', 'red', 6);
  const cap =
    k.solid('M-27 6C-33-19-17-31 0-31C19-31 32-19 26 6Q0-5-27 6Z', 'paper', 4) +
    k.line('M0-25V-8M-8.5-16.5H8.5', 'red', 6.5);
  const mirror =
    k.line('M0 0L38 16', '#8d99ab', 6.5) +
    k.line('M0-1L37 14.5', 'steel', 3.6) +
    k.solid(k.disc(48, 20, 14), '#9aa6b7', 3) +
    k.path(k.disc(48, 20, 9.5), '#e9f7ff') +
    k.line('M43 18Q44 14 48 13', '#ffffff', 3);
  const art =
    k.bird(0, 0, 100, { tone: 'sky' }) +
    coat +
    k.at(7, -97, cap, { angle: 4 }) +
    k.at(55, -62, mirror);
  return k.at(0, 0, art, { sx: -0.84, sy: 0.84 });
}

/** The lamp over the chair. `on` 0…1 is its light. */
const dentalLamp = (k, on) =>
  k.path('M394 60L430 124L346 216L120 210L150 150Z', 'beam', 0.62 * on) +
  k.line('M490 22L450 36L426 88', '#8d99ab', 13) +
  k.line('M489 20L449 34L425 87', 'steel', 8) +
  k.solid(k.disc(450, 36, 10), 'steel', 3) +
  k.at(
    414,
    92,
    k.solid('M-40 0C-40-34-18-46 0-46C18-46 40-34 40 0Z', 'steel', 6) +
      k.line('M-26-14Q-22-30-8-35', '#ffffff', 5, 0.8) +
      k.oval(0, 0, 40, 9, k.blend('#e8dcc0', '#fff6cf', clamp(on))),
    { angle: 58 }
  );

// ---- oferta: a fox and what he has to sell ----

/** A price tag that hangs from 0 0. */
const priceTag = (k) =>
  k.line('M0 0Q-4 6 0 12', '#fff6dc', 2.8) +
  k.solid('M-14 21L0 8L14 21V46Q14 52 8 52H-8Q-14 52-14 46Z', 'paper', 3.4) +
  k.path(k.disc(0, 19, 3.4), 'coral') +
  k.line('M-7 31H7M-7 41H3', 'coral', 4.4);

/** His goods, each with its middle at 0 0. */
const goods = {
  watch: (k) => k.watch(0, 0, 20.5, { time: 10.15, strap: 'coral' }),
  gem: (k) =>
    k.solid('M-32-10L-17-31H17L32-10L0 34Z', 'teal', 6) +
    k.path('M-32-10H32L0 34Z', '#ffffff', 0.18) +
    k.path('M-11-10H11L0 34Z', '#ffffff', 0.35) +
    k.path('M-17-31L-11-10H11L17-31Z', '#ffffff', 0.45) +
    k.sparkle(-20, -22, 11),
  duck: (k) =>
    k.solid(
      'M-35 9C-40-3-33-10-25-5C-14 4 3 4 8-5C0-16 3-35 18-35C35-35 40-18 34-9C43 7 35 30 8 30H-10C-27 30-35 21-35 9Z',
      'gold',
      5
    ) +
    k.solid('M34-26Q51-27 51-18Q49-10 32-14Z', 'orange', 2.5) +
    k.oval(23, -23, 4.2, 4.7, brown) +
    k.oval(21.6, -24.8, 1.4, 1.5, '#ffffff') +
    k.line('M-15 10Q-2 20 12 8', '#c98a24', 4.4, 0.8),
  // It hangs head down, by its tail.
  fish: (k) =>
    k.solid('M0-17C-6-32-16-42-24-46C-10-52 10-52 24-46C16-42 6-32 0-17Z', 'blue', 4) +
    k.solid('M0 48C-27 32-25-6 0-27C25-6 27 32 0 48Z', 'sky', [6, 4]) +
    k.path('M0 48C-16 39-21 25-20 12Q0 22 20 12C21 25 16 39 0 48Z', 'blue', 0.55) +
    k.line('M-13-1Q-6 5 0-1Q6 5 13-1M-9-12Q-4-7 0-12Q4-7 9-12', '#ffffff', 3.2, 0.75) +
    k.oval(-8, 28, 5.4, 5.8, '#ffffff') +
    k.oval(8, 28, 5.4, 5.8, '#ffffff') +
    k.oval(-7, 29, 3.4, 3.8, brown) +
    k.oval(9, 29, 3.4, 3.8, brown),
};
// What hangs in each half of the coat: how far from the seam, how far down, where its tag is, and
// how big it is.
const leftHalf = [
  ['watch', 108, 44, -8, 32],
  ['gem', 45, 64, 12, 14],
];
const rightHalf = [
  ['fish', 115, 42, 6, 36, 0.92],
  ['duck', 40, 66, -14, 20, 0.92],
];

/** The head of a fox around 0 0. `sly` 0…1 is the face for customers, `glint` a flash on its tooth. */
function foxHead(k, { look, sly, wink, wag, glint }) {
  const ear = (side) =>
    k.at(
      37 * side,
      -42,
      k.solid('M-24 18C-28-12-18-40-2-54C16-40 28-10 23 18Z', 'fox', 5) +
        k.path('M-14.5-41C-10-48-6-52-2-54C4-50 9-45 13-38C6-31-8-32-14.5-41Z', 'sock') +
        k.path('M-12 16C-14-6-9-22-1-30C8-22 14-6 12 16Z', '#ffe0bd'),
      { angle: 15 * side }
    );
  const cheek = k.path(
    'M0 14C-8 2-24-4-40 0C-54 3-62 8-69 14C-60 26-46 32-32 41C-22 52-10 58 0 58H1V14Z',
    '#fff6e4'
  );
  const grin =
    k.path('M-22 33Q4 43 32 26Q28 50 5 51Q-15 49-22 33Z', throat) +
    k.path('M-19 34.5Q5 43 30 28.5L28 36Q5 48-15 41Z', '#fffdf4') +
    k.path(k.pill(16, 37, 9, 9.5, 2), 'gold') +
    k.sparkle(18, 36, 22 * glint);
  const up = 9 * sly + 5 * wag;
  return (
    both(ear) +
    k.solid(
      'M0-48C28-50 50-40 60-17C70-7 76 4 71 14C62 26 46 32 32 41C22 52 10 58 0 58C-10 58-22 52-32 41C-46 32-62 26-71 14C-76 4-70-7-60-17C-50-40-28-50 0-48Z',
      'fox',
      8
    ) +
    both((side) => k.at(0, 0, cheek, { sx: side })) +
    k.path('M0-48C9-36 9-14 0 14C-9-14-9-36 0-48Z', '#c9531f', 0.35) +
    both((side) => k.oval(45 * side, 17, 10, 7, blush, 0.8)) +
    eye(k, -26, -7, 13, { look, lid: 0.3 * sly }) +
    eye(k, 26, -7, 13, { look, lid: Math.max(0.3 * sly, wink) }) +
    brow(k, [-43, -23 + 2 * sly], [-28, -35 + 3 * sly], [-13, -24 + 3 * sly], '#6b2c12') +
    brow(k, [13, -25 - up], [30, -38 - 1.3 * up], [44, -23 - up], '#6b2c12') +
    (sly > 0.4 ? grin : k.line('M-14 37Q0 44 14 37', brown, 4)) +
    k.solid('M-12 16Q0 9 12 16Q11 28 0 31Q-11 28-12 16Z', 'sock', 2.5) +
    k.oval(-4, 17, 3.6, 2.2, '#ffffff', 0.8)
  );
}

/** A sleeve that gets thinner along a curve through four points, with a paw at its end. */
function sleeve(k, curve) {
  const at = (u) =>
    [0, 1].map((i) => {
      const [a, b, c, d] = curve.map((point) => point[i]);
      const v = 1 - u;
      return v ** 3 * a + 3 * v * v * u * b + 3 * v * u * u * c + u ** 3 * d;
    });
  const direction = (u) => {
    const [[ax, ay], [bx, by]] = [at(u - 0.02), at(u + 0.02)];
    return Math.atan2(by - ay, bx - ax);
  };
  const steps = [0, 1, 2, 3, 4, 5, 6].map((i) => 0.03 + 0.15 * i);
  const edge = (side) =>
    steps.map((u) => {
      const [[x, y], a, w] = [at(u), direction(u), side * k.lerp(21, 14.5, u)];
      return [x - w * Math.sin(a), y + w * Math.cos(a)];
    });
  const angle = (180 / Math.PI) * direction(0.9);
  const paw =
    k.solid(
      'M-16 2C-18-12-8-17 2-17C14-17 19-8 18 2C17 14 8 18 0 18C-10 18-15 12-16 2Z',
      'sock',
      4
    ) + k.line('M5-5H15M5 4H15', '#8a5638', 2.6, 0.8);
  return (
    k.solid(loop(k, [...edge(-1), ...edge(1).reverse()]), 'coat', 5) +
    k.at(...at(0.9), k.solid(k.pill(0, 0, 13, 36, 6), 'coat', 3), { angle }) +
    k.at(...at(1), paw, { angle })
  );
}

// ---- zapisać się: a list ----

/** The print of a dog's paw around 0 0, 104 wide. */
const pawPrint = (k) =>
  k.path(
    'M0-6C20-6 34 14 36 28C38 44 24 48 12 44C4 41-4 41-12 44C-24 48-38 44-36 28C-34 14-20-6 0-6Z',
    'print'
  ) +
  [
    [-40, -12, -28],
    [-17, -34, -10],
    [17, -34, 10],
    [40, -12, 28],
  ]
    .map(([x, y, angle]) => k.at(x, y, k.oval(0, 0, 12.5, 18, 'print'), { angle }))
    .join('');
/** Paint on the pads of an open paw that the kit has drawn, in hundredths of its size. */
const paintedPads = (k) =>
  k.path(
    'M2 60C18 60 26 70 25 81C24 91 13 94 2 94C-10 94-21 91-22 81C-23 70-13 60 2 60Z',
    'print'
  ) +
  [
    [-40, 62, -58, 8, 8.6, 7.2],
    [-24, 34, -24, 8.6, 10, 8.6],
    [26, 34, 24, 8.6, 10, 8.6],
    [1, 25, 0, 9, 11, 9.4],
  ]
    .map(([x, y, angle, rx, ry, up]) => k.at(x, y, k.oval(0, -up, rx, ry, 'print'), { angle }))
    .join('');

const medal = 'M0-22A22 22 0 1 1 0 22A22 22 0 1 1 0-22Z';
/** Who is on the list, each in a circle around 0 0. `mood` is for their eyes. */
const members = {
  bird: (k, mood) =>
    k.path(medal, '#d9f0fb') +
    k.clip(
      medal,
      k.path('M2-6L-6-20L5-15L8-23L12-8Z', 'sky') + k.solid(k.disc(0, 9, 18), 'sky', 4)
    ) +
    both((side) => eye(k, 1 + 8 * side, 3, 5.4, mood)) +
    k.solid('M-5 9Q1 6 7 9Q6 15 1 18Q-4 15-5 9Z', 'orange', 1.5),
  frog: (k, mood) =>
    k.path(medal, '#fff0bd') +
    k.clip(
      medal,
      k.solid(
        'M-20 12C-20 0-19-14-10-15C-5-15-3-11 0-11C3-11 5-15 10-15C19-14 20 0 20 12C20 26-20 26-20 12Z',
        'leaf',
        4
      )
    ) +
    both((side) => eye(k, 10 * side, -7, 6, mood)) +
    k.line('M-10 9Q0 17 10 9', brown, 2.8),
  mouse: (k, mood) =>
    k.path(medal, '#e6e0fa') +
    k.clip(
      medal,
      both(
        (side) =>
          k.solid(k.disc(13 * side, -9, 10), '#9db0dc', 2) +
          k.path(k.disc(13 * side, -8, 5.6), '#ffb3ad')
      ) +
        k.solid(
          'M-16 5C-16-8-7-12 0-12C7-12 16-8 16 5C16 18 8 24 0 24C-8 24-16 18-16 5Z',
          '#a9bbe3',
          4
        )
    ) +
    both((side) => eye(k, 6.5 * side, 3, 5, mood)) +
    k.oval(0, 11, 3.8, 3, '#ff7f8a'),
  dog: (k, mood) =>
    k.path(medal, '#ffe2b8') +
    k.clip(
      medal,
      both((side) =>
        k.solid(
          k.d`M${7 * side}-13C${20 * side}-16 ${25 * side} 0 ${21 * side} 16C${16 * side} 22 ${11 * side} 12 ${10 * side} 2Z`,
          '#a34e1c',
          3
        )
      ) +
        k.solid(
          'M-14 2C-14-12-7-16 0-16C7-16 14-12 14 2C14 16 7 22 0 22C-7 22-14 16-14 2Z',
          '#c9662a',
          3
        ) +
        k.path('M0-16C5-10 3 0 6 5C10 9 9 20 0 21C-9 20-10 9-6 5C-3 0-5-10 0-16Z', '#fff3e0')
    ) +
    both((side) => eye(k, 7 * side, -2, 4.8, mood)) +
    k.oval(0, 7, 4, 3, brown) +
    k.path('M-5 12Q0 14 5 12Q4 19 0 19Q-4 19-5 12Z', throat) +
    k.oval(0, 17, 2.4, 2, blush),
};
/** How they have signed: everybody with their own feet, from 0 0 to the right. */
const signatures = {
  bird: (k) =>
    [0, 38, 76, 114]
      .map((x, i) => {
        const y = i % 2 ? 7 : -7;
        return k.line(k.d`M${x - 7} ${y}h22M${x} ${y}l14-10M${x} ${y}l14 10`, 'blue', 4.6);
      })
      .join(''),
  frog: (k) => {
    const toes = [
      [15, -12],
      [20, -2],
      [17, 9],
      [7, 15],
    ];
    const foot =
      k.line(toes.map(([x, y]) => `M0 0L${x} ${y}`).join(''), '#368163', 4.4) +
      k.path(toes.map(([x, y]) => k.disc(x, y, 4)).join(''), '#368163');
    return [0, 44, 88].map((x, i) => k.at(x, i % 2 ? 4 : -4, foot)).join('');
  },
  mouse: (k) =>
    [0, 25, 50, 75, 100, 125]
      .map((x, i) => {
        const y = i % 2 ? 6 : -6;
        const toes = [-4.5, 0, 4.5].map((dy) => k.disc(x + (dy ? 7 : 8.6), y + dy, 2.2));
        return k.path(k.disc(x, y, 4.8) + toes.join(''), 'plum');
      })
      .join(''),
};

/**
 * The page of the swimming club, 236 wide and 292 high around 0 0. `jump` tells how high the member in
 * a row jumps, `joined` 0…1 is the face of the new one, `signed` is her signature.
 */
function memberList(k, { mood, jump = () => 0, joined = 0, signed = false }) {
  const row = (i) => -72 + 56 * i;
  const quarter = (from) => {
    const p = (r, angle) => turned(0, -r, angle).map(k.n).join(' ');
    return `M${p(19, from)}A19 19 0 0 1 ${p(19, from + 45)}L${p(8.5, from + 45)}A8.5 8.5 0 0 0 ${p(8.5, from)}Z`;
  };
  const lifebuoy =
    k.solid(k.disc(0, 0, 19) + 'M-8.5 0A8.5 8.5 0 1 0 8.5 0A8.5 8.5 0 1 0-8.5 0Z', 'coral', 3) +
    k.path([22, 112, 202, 292].map(quarter).join(''), '#fffaf0');
  return (
    k.solid(k.pill(0, 0, 236, 292, 8), 'paper', 5) +
    k.path('M-118-140Q-118-146-112-146H112Q118-146 118-140V-104H-118Z', 'sky') +
    k.line('M-104-122q8-9 16 0t16 0t16 0M56-122q8-9 16 0t16 0t16 0', '#ffffff', 4.6, 0.95) +
    k.at(0, -121, lifebuoy) +
    k.line([0, 1, 2].map((i) => k.d`M-104 ${row(i) + 28}H104`).join(''), '#e0cba6', 3) +
    ['bird', 'frog', 'mouse']
      .map(
        (name, i) =>
          k.at(-92, row(i) - jump(i), members[name](k, mood)) +
          k.at(-46, row(i), signatures[name](k))
      )
      .join('') +
    // The free place waits with a plus.
    k.at(-92, 98, k.path(medal, '#f3e2c6') + k.write('+', 0, 0, 26, '#cbb088', 20), {
      opacity: 1 - clamp(4 * joined),
    }) +
    k.at(-92, 98 - jump(3), members.dog(k, { joy: 1 }), { scale: joined }) +
    (signed ? k.at(26, 86, pawPrint(k), { scale: 1.18, angle: -9 }) : '')
  );
}

// ---- kwadrans: a pizza ----

/** Where a time lies on a clock face around 0 0. */
const onClock = (hour, r) => turned(0, -r, 30 * hour);
/** The part of a clock face between two hours. */
function sector(k, r, from, to) {
  const [[ax, ay], [bx, by]] = [onClock(from, r), onClock(to, r)];
  return k.d`M0 0L${ax} ${ay}A${r} ${r} 0 ${to - from > 6 ? 1 : 0} 1 ${bx} ${by}Z`;
}
/** A pizza that is a clock face: salami at the quarters, olives at the other hours. */
function pizza(k, r) {
  const cheese = Array.from({ length: 30 }, (_, i) =>
    onClock(i / 2.5, r * (0.81 + 0.035 * Math.sin(2.1 * i) + 0.02 * Math.sin(5.3 * i)))
  );
  const salami = (hour) => {
    const [x, y] = onClock(hour, 0.67 * r);
    const fat = [
      [-4, -3, 2],
      [5, 1, 1.8],
      [-1, 6, 1.7],
      [3, -7, 1.4],
    ].map(([dx, dy, size]) => k.disc(x + dx, y + dy, size));
    return k.solid(k.disc(x, y, 0.155 * r), 'salami', 3) + k.path(fat.join(''), '#ffbda2', 0.9);
  };
  const olive = (hour) => {
    const [x, y] = onClock(hour, 0.68 * r);
    return k.path(k.disc(x, y, 0.075 * r), 'navy') + k.path(k.disc(x, y, 0.029 * r), '#ffe08a');
  };
  const basil =
    k.solid('M-10 0C-5-8 5-8 11 0C5 8-5 8-10 0Z', 'leaf', 2) +
    k.line('M-6 0H7', '#368163', 1.6, 0.7);
  const spots = [0.4, 1.5, 4.4, 7.6, 10.5].map((hour) => {
    const [x, y] = onClock(hour, 0.94 * r);
    return k.d`M${x} ${y}v.1`;
  });
  return (
    k.solid(k.disc(0, 0, r), 'crust', 5) +
    k.path(k.disc(0, 0, 0.875 * r), '#d5442c') +
    k.path(loop(k, cheese), 'cheese') +
    k.line(spots.join(''), '#a85f26', 6, 0.35) +
    k.at(-30, 26, basil, { angle: -30 }) +
    k.at(22, 34, basil, { angle: 40 }) +
    k.at(-24, -30, basil, { angle: 15 }) +
    [12, 3, 6, 9].map(salami).join('') +
    [1, 2, 4, 5, 7, 8, 10, 11].map(olive).join('')
  );
}
/** A string of cheese from one cut edge to the other. nx ny is half its root, along the edge. */
function cheeseString(k, [ax, ay], [bx, by], [nx, ny], sag) {
  const [mx, my] = [(ax + bx) / 2 + 0.35 * sag, (ay + by) / 2 + sag];
  return k.path(
    k.d`M${ax - nx} ${ay - ny}Q${mx - 0.2 * nx} ${my - 0.2 * ny} ${bx - nx} ${by - ny}L${bx + nx} ${by + ny}Q${mx + 0.3 * nx} ${my + 0.3 * ny} ${ax + nx} ${ay + ny}Z`,
    'cheese'
  );
}

// ---- szachy: two pieces ----

/** The turned foot that every piece stands on. */
const pieceFoot = (k, tone, wide, gleam) =>
  k.solid(k.pill(0, -10, wide, 22, 10), tone, 5) +
  k.solid(k.pill(0, -27, 0.78 * wide, 18, 9), tone, 5) +
  k.solid(k.pill(0, -42, 0.62 * wide, 15, 7), tone, 4) +
  k.line(k.d`M${-0.4 * wide} -14H${-0.18 * wide}`, '#ffffff', 4, gleam);

/** The white knight with its foot at 0 0. It is a horse after all: it grins and tosses its head. */
function knight(k, { grin, joy, look, toss }) {
  const wood = '#b07a45';
  const mouth =
    grin > 0.4
      ? k.solid('M42-104Q56-96 76-104Q76-86 60-83Q46-84 42-104Z', throat, 1) +
        k.path('M44-103Q58-96 75-103L74-96Q59-89 46-96Z', '#fffdf4') +
        k.line('M52-99V-93M59-98V-92M66-99V-93', '#d9c9b0', 1.8)
      : k.line('M46-99Q56-95 68-98', wood, 4);
  const head =
    k.solid(
      'M10-190C-6-200-20-192-20-180C-36-186-50-174-46-160C-60-158-66-142-57-131C-69-124-68-107-57-101C-66-90-60-74-48-72C-48-60-38-50-26-52L8-120Z',
      'mane',
      5
    ) +
    k.line(
      'M-24-176Q-28-166-22-156M-46-154Q-44-144-34-140M-56-126Q-50-118-40-118M-55-98Q-48-92-40-94',
      '#a86f38',
      3,
      0.4
    ) +
    k.solid(
      'M-34-46C-37-78-47-100-39-132C-33-160-13-178 9-182L11-206C25-201 34-189 34-176C52-166 64-148 74-128C84-110 80-94 66-90C55-87 46-91 38-97C28-95 20-93 12-91C24-78 34-62 34-46Z',
      'ivory',
      9
    ) +
    k.path('M16-198C22-194 26-187 26-179L15-182Z', '#f2a99b') +
    k.solid('M8-188C-6-186-8-172 2-164C8-172 18-176 24-180Z', 'mane', 3) +
    k.line('M-25-60C-27-84-35-104-29-128', '#ffffff', 5, 0.8) +
    k.oval(35, -121, 8.5, 6, blush, 0.7) +
    eye(k, 27, -147, 12, { look, joy }) +
    brow(k, [14, -162 - 3 * grin], [27, -174 - 4 * grin], [39, -161 - 3 * grin], wood, 5) +
    k.oval(68, -114, 3.8, 5, wood) +
    mouth;
  return pieceFoot(k, 'ivory', 104, 0.9) + k.at(0, -46, k.at(0, 46, head), { angle: toss });
}

/** The black king with his foot at 0 0. `fear` 0…1 opens his eyes, `flag` 0…1 is what he does then. */
function king(k, t, { fear, flag, look, lid }) {
  const cloth = k.d`M0 0Q17 ${-9 + 4 * k.swing(t, 8)} 34 0T68 ${2 * k.swing(t, 8, 0.2)}L66 43Q50 ${51 + 3 * k.swing(t, 8, 0.4)} 33 43T0 45Z`;
  const gives =
    k.line('M0 4V-96', '#c98a4a', 5) +
    k.at(5, -88, k.path(cloth, '#a8583a', 0.22)) +
    k.at(1, -94, k.solid(cloth, '#ffffff', 5, '#d08a62'));
  const pale = '#aab2e0';
  return (
    (flag > 0.02
      ? k.at(26, -108, k.at(0, 70 * (1 - flag), gives), { angle: 14 + 9 * flag * k.swing(t, 8) })
      : '') +
    pieceFoot(k, 'ebony', 108, 0.35) +
    k.solid('M-31-46C-21-72-19-96-25-120H25C19-96 21-72 31-46Z', 'ebony', 8) +
    k.line('M-15-60Q-9-86-13-112', '#ffffff', 5, 0.25) +
    k.solid('M-29-130C-42-150-48-172-44-190Q0-208 44-190C48-172 42-150 29-130Z', 'ebony', 8) +
    k.path('M-44-190Q0-208 44-190Q0-174-44-190Z', '#6d75a8', 0.8) +
    // His cross takes off for a moment.
    k.at(
      0,
      -10 * k.beat(fear, 0.05, 0.95),
      k.solid('M-5-188V-209H-14V-219H-5V-229H5V-219H14V-209H5V-188Q0-185-5-188Z', 'gold', 2.5)
    ) +
    k.solid(k.pill(0, -125, 76, 15, 7), 'gold', 4) +
    both((side) =>
      eye(k, 15.5 * side - 3, -162, 12, { look, lid, wide: 1 + 0.12 * fear, color: '#14162e' })
    ) +
    brow(k, [-33, -177 + 4 * fear], [-20, -188 - 3 * fear], [-9, -180 - 5 * fear], pale, 4) +
    brow(k, [3, -180 - 5 * fear], [14, -188 - 3 * fear], [27, -177 + 4 * fear], pale, 4) +
    k.line(fear > 0.4 ? 'M-12-140q4-5 8 0t8 0' : 'M-11-143Q-3-138 5-143', pale, 4)
  );
}

// ---- wyschnąć: a teddy ----

/**
 * Fur around an oval: smooth when `fluff` is 0, soft tufts that stand off on both sides when it is 1.
 * `count` is how many tufts a side has.
 */
function fur(k, x, y, rx, ry, fluff, count) {
  const tufts = Array.from({ length: count }, (_, i) => {
    const long = fluff * (0.17 + 0.05 * Math.sin(3.7 * i + rx));
    const p = (u, far) => {
      const a = (Math.PI / count) * (i + u);
      const reach = 1 + far * long;
      return [reach * rx * Math.sin(a), k.n(y - reach * ry * Math.cos(a))];
    };
    return [p(0, 0), p(0.35, 0.95), p(0.78, 1), p(0.98, 0.98), p(0.95, 0.72), p(0.9, 0.2), p(1, 0)];
  });
  const written =
    (side) =>
    ([out, down]) =>
      k.n(x + side * out) + ' ' + down;
  const right = tufts.map((tuft) => {
    const [, a, b, tip, c, d, end] = tuft.map(written(1));
    return `Q${a} ${b}Q${tip} ${c}Q${d} ${end}`;
  });
  const left = tufts.reverse().map((tuft) => {
    const [start, a, b, tip, c, d] = tuft.map(written(-1));
    return `Q${d} ${c}Q${tip} ${b}Q${a} ${start}`;
  });
  return k.d`M${x} ${y - ry}${right.join('')}${left.join('')}Z`;
}

/**
 * A teddy whose ears end at y 0. It sits on whatever is at 0 236. `dry` goes from 0, thin and dark, to
 * 1 and a little further: light and round. `glee` -1…1 swings its paws,
 * `held` 0…1 pulls its left ear up.
 */
function teddy(k, { dry, look, joy, lid, glee, held = 0 }) {
  const u = clamp(dry);
  const mix = (wet, fine) => k.lerp(wet, fine, dry);
  const pale = '#fbe3b8';
  const shade = k.blend('#2f1509', '#99501f', u);
  const plush = (way, deep) => k.solid(way, 'bear', deep, shade);
  // Wet ears hang down, only the one that somebody holds does not.
  const ear = (side) =>
    k.at(
      side * mix(37, 45),
      mix(50, 51),
      plush(fur(k, 0, -20, mix(17, 24), mix(25, 24), dry, 5), 5) +
        k.oval(0, mix(-18, -17), mix(9, 13), mix(15, 14), '#f0ae98', 0.95),
      { angle: side * 118 * (1 - u) * (side < 0 ? 1 - held : 1) }
    );
  const arm = (side) =>
    k.at(
      side * mix(34, 47),
      mix(152, 158),
      plush(fur(k, 0, 32, mix(14, 20), mix(37, 38), dry, 6), 5) +
        k.oval(0, mix(57, 56), mix(8, 10), mix(8, 9), pale, 0.9),
      { angle: side * (mix(-3, -50) + 12 * glee) }
    );
  const leg = (side) =>
    k.at(
      side * mix(20, 30),
      mix(218, 226),
      plush(fur(k, 0, 22, mix(18, 25), mix(28, 29), dry, 6), 6) +
        k.oval(0, mix(34, 28), mix(11, 14), mix(9, 13), pale, 0.95),
      { angle: side * (mix(-1, -20) - 9 * glee) }
    );
  const seam = [mix(164, 170), mix(213, 222)];
  const stitches = [0.2, 0.5, 0.8].map((v) => k.d`M-5 ${k.lerp(...seam, v)}H5`);
  const cy = mix(88, 91);
  const browTo = (side) =>
    brow(
      k,
      [side * mix(34, 40), cy - mix(23, 26)],
      [side * mix(24, 29), cy - mix(35, 37)],
      [side * mix(13, 18), cy - mix(31, 27)],
      '#7a4424',
      5
    );
  const mouth =
    joy > 0.5
      ? k.path(
          k.d`M-15 ${cy + 25}Q0 ${cy + 31} 15 ${cy + 25}Q13 ${cy + 41} 0 ${cy + 41}Q-13 ${cy + 41}-15 ${cy + 25}Z`,
          throat
        ) + k.oval(0, cy + 37, 7, 3.6, blush)
      : k.line(k.d`M-11 ${cy + 35}Q0 ${cy + 26} 11 ${cy + 35}`, brown, 4);
  const face =
    k.oval(0, cy + mix(20, 17), mix(26, 32), mix(23, 22), pale) +
    both((side) => k.oval(side * mix(36, 47), cy + 13, 10, 7.5, blush, k.lerp(0.35, 0.85, u))) +
    both((side) => eye(k, side * mix(23, 28), cy - 8, 11, { look, joy, lid })) +
    both(browTo) +
    k.solid(
      k.d`M-12 ${cy + 8}Q0 ${cy + 1} 12 ${cy + 8}Q11 ${cy + 19} 0 ${cy + 22}Q-11 ${cy + 19}-12 ${cy + 8}Z`,
      '#5a2a1c',
      2
    ) +
    k.oval(-4, cy + 8.5, 3.4, 2.1, '#ffffff', 0.7) +
    mouth;
  const bow = (side) =>
    k.at(
      0,
      mix(144, 147),
      k.solid('M3 0C10-16 30-20 35-12C38-4 36 8 32 14C24 18 10 12 3 0Z', 'coral', 4),
      {
        sx: side,
        angle: side * mix(34, 0),
      }
    );
  return (
    both(leg) +
    both(arm) +
    plush(fur(k, 0, mix(183, 192), mix(38, 55), 50, dry, 7), 8) +
    k.oval(0, mix(188, 196), mix(22, 34), mix(32, 33), pale, 0.95) +
    k.line(k.d`M0 ${seam[0]}V${seam[1]}` + stitches.join(''), '#d9a56a', 3) +
    both(ear) +
    k.at(0, cy - 50, plush('M-15 8C-22-6-14-14-7-9C-8-22 4-24 6-12C12-20 22-12 15 8Z', 3), {
      scale: u,
    }) +
    plush(fur(k, 0, cy, mix(52, 66), mix(55, 53), dry, 8), 8) +
    face +
    both(bow) +
    k.solid(k.pill(0, mix(144, 147), 15, 15, 6), 'coral', 3)
  );
}
/** A sock that hangs over an edge at 0 0. */
const sock = (k) =>
  k.solid(
    'M-22-5Q-1-12 20-5L21 72C24 84 40 88 49 93C60 100 57 122 40 122H0C-16 122-24 110-22 94Z',
    'blue',
    6
  ) +
  k.path('M-22-5Q-1-12 20-5L20.4 18H-22Z', '#fff6dc') +
  k.path('M-22 42H20.6V58H-22Z', '#fff6dc', 0.85);

/** A radiator with its top at y 222. `heat` tells how hot a rib is, 0…1, from the valve to the end. */
function radiator(k, heat) {
  const ribs = Array.from({ length: 9 }, (_, i) => {
    const way = k.pill(104 + 34 * i, 268, 30, 92, 13);
    const warm = heat(i);
    return (
      k.solid(way, 'enamel', 5, '#8fa3c4') +
      (warm > 0.01 ? k.path(way, 'ember', 0.92 * warm) : '') +
      k.line(k.d`M${96 + 34 * i} 236V${262}`, '#ffffff', 4.5, 0.75)
    );
  });
  return (
    k.solid(k.pill(116, 318, 15, 22, 4), '#8fa3c4', 3) +
    k.solid(k.pill(364, 318, 15, 22, 4), '#8fa3c4', 3) +
    k.line('M66 330V300H92', '#8fa3c4', 11) +
    k.line('M64 330V298H92', '#c9d5e8', 5) +
    k.solid(k.pill(66, 288, 34, 30, 11), 'coral', 5) +
    k.line('M58 280V296M66 280V296M74 280V296', '#a5332c', 3, 0.45) +
    k.solid(k.pill(240, 236, 296, 13, 6), 'enamel', 3, '#8fa3c4') +
    k.solid(k.pill(240, 302, 296, 13, 6), 'enamel', 3, '#8fa3c4') +
    ribs.join('')
  );
}

// ---- zauważyć: an owl and a mouse ----

/** An owl that sits at 0 0. `left` and `right` 0…1 open its eyes, `tilt` turns its head. */
function owl(k, { left, right, look, tilt, breath, puff }) {
  const mask = '#f6dcae';
  const lamp = (side, open) => {
    const [x, r] = [30 * side, 29];
    const lid =
      k.path(k.disc(x, 0, r), '#a86a3c') +
      k.path(k.d`M${x - r} 0A${r} ${r} 0 0 1 ${x + r} 0Q${x} 9 ${x - r} 0Z`, '#7d4826', 0.35);
    if (open < 0.12) return lid + k.line(k.d`M${x - 20} 3Q${x} 18 ${x + 20} 3`, brown, 6);
    const [ix, iy] = [x + 9 * look[0], 9 * look[1]];
    const h = r * Math.min(1.12, open);
    const ball =
      k.path(k.disc(x, 0, r), 'iris') +
      k.path(k.disc(ix, iy, 14.5), '#2b1420') +
      k.path(k.disc(ix - 5.5, iy - 6, 5), '#ffffff') +
      k.path(k.disc(ix + 5, iy + 6, 2.6), '#ffffff', 0.75);
    return (
      lid + k.clip(k.d`M${x - r} 0A${r} ${h} 0 1 1 ${x + r} 0A${r} ${h} 0 1 1 ${x - r} 0Z`, ball)
    );
  };
  const wing =
    k.solid(
      'M40-106C64-92 74-50 58-10C54 0 46-2 44-10C36-2 28-8 30-18C24-46 26-82 40-106Z',
      'feather',
      5
    ) + k.line('M44-14Q50-34 50-52M34-24Q38-42 40-58', '#5b2f1a', 3.4, 0.45);
  const tuft =
    k.solid('M22-38C30-50 48-60 76-62C70-48 68-34 58-20Z', 'feather', 4) +
    k.path('M36-42C46-50 56-54 68-56C62-47 58-40 52-32Z', '#d99a5e', 0.6);
  const twice = (art) => both((side) => k.at(0, 0, art, { sx: side }));
  const breast =
    'M-22-74q7 8 14 0M8-74q7 8 14 0M-7-60q7 8 14 0M-28-48q7 8 14 0M14-48q7 8 14 0M-15-34q7 8 14 0M3-34q7 8 14 0';
  return (
    k.solid(
      'M0-146C42-146 60-110 58-66C56-24 34 3 0 3C-34 3-56-24-58-66C-60-110-42-146 0-146Z',
      'feather',
      9
    ) +
    k.path(
      'M0-104C28-104 41-80 39-52C37-20 22-4 0-4C-22-4-37-20-39-52C-41-80-28-104 0-104Z',
      mask
    ) +
    k.line(breast, '#c08447', 4, 0.8) +
    twice(wing) +
    k.line('M-25 2V9M-16 2V11M-7 2V9M8 2V9M17 2V11M26 2V9', 'orange', 7.5) +
    k.at(
      0,
      -124 - 2 * breath,
      twice(tuft) +
        k.solid(
          'M0-47C38-50 66-30 66 2C66 34 38 46 0 46C-38 46-66 34-66 2C-66-30-38-50 0-47Z',
          'feather',
          7
        ) +
        k.path(
          'M0-14C12-38 40-40 55-24C72-4 62 34 32 36C16 37 6 30 0 22C-6 30-16 37-32 36C-62 34-72-4-55-24C-40-40-12-38 0-14Z',
          mask
        ) +
        lamp(-1, left) +
        lamp(1, right) +
        k.solid('M-10 7Q0 0 10 7Q10 24 0 31Q-10 24-10 7Z', 'orange', 3),
      { angle: tilt, scale: 1 + 0.06 * puff }
    )
  );
}

/** A mouse on tiptoe with a strawberry. Its feet are at 0 0 and it looks to the right. */
function thief(k, { step, scared, look, lid, breath }) {
  const leg = (dx, up, tone) => {
    const lifted = Math.max(0, up);
    const [x, y] = [dx + 13 * up, -5 - 13 * lifted];
    return (
      k.line(k.d`M${dx} -30Q${x + 4} ${y - 16} ${x} ${y}`, tone, 11) +
      k.at(x + 6, y, k.solid(k.pill(0, 0, 27, 10, 5), '#ffc9bd', 2.5), { angle: 24 * lifted })
    );
  };
  const ear = (x, y, r) =>
    k.solid(k.disc(x, y, r), 'mouse', 4) + k.path(k.disc(x + 0.6, y + 1.5, 0.64 * r), '#ffb3ad');
  const tail =
    scared > 0.5 ? 'M-20-24C-40-20-50-34-50-52C-50-66-58-74-68-72' : 'M-20-24C-44-18-54-38-74-32';
  const head =
    ear(-25, -25, 20) +
    k.solid(
      'M-31-4C-31-28-7-37 13-31C31-25 46-7 55 4C53 15 32 24 8 24C-16 24-31 14-31-4Z',
      'mouse',
      6
    ) +
    ear(9, -34, 19) +
    k.path('M20 22C34 20 50 14 54 5C46 6 30 8 18 12Z', '#f3f0ff', 0.6) +
    k.solid(k.disc(55, 3, 6), '#ff7f8a', 2) +
    k.oval(3, 9, 8, 5.6, blush, 0.8) +
    eye(k, 19, -4, 10.5 + 1.5 * scared, { look, lid, wide: 1 + 0.12 * scared }) +
    k.line(
      k.d`M11 ${-21 - 3 * scared}Q19 ${-27 - 3 * scared} 28 ${-22 - 4 * scared}`,
      '#4b5a8a',
      3.4
    ) +
    k.line(scared > 0.5 ? 'M30 16q4-5 8 0t8-1' : 'M28 13Q37 19 44 11', brown, 3.4);
  const seeds = [
    [-8, 1],
    [3, -2],
    [11, 5],
    [-3, 11],
    [6, 14],
    [0, 21],
  ].map(([x, y]) => k.disc(x, y, 1.7));
  const strawberry =
    k.solid(
      'M-19 3C-21-12-10-18 2-18C16-18 22-7 19 4C14 21 5 28 0 28C-6 28-16 19-19 3Z',
      'red',
      4
    ) +
    k.solid('M-14-15L-4-12L-1-23L5-12L15-15L8-6H-7Z', 'leaf', 2) +
    k.path(seeds.join(''), '#ffe9a8');
  return (
    k.line(tail, '#ffa9a4', 6.5) +
    leg(-9, -step, '#7d90c0') +
    k.solid('M-29-32C-31-60-10-74 9-68C27-62 30-36 20-22C8-10-26-12-29-32Z', 'mouse', 5) +
    leg(9, step, '#9db0dc') +
    k.at(15, -80 - 1.5 * breath, head) +
    k.at(34, -44, strawberry) +
    k.line('M6-52Q18-52 27-40', '#9db0dc', 10) +
    k.solid(k.disc(28, -39, 6), '#ffc9bd', 2)
  );
}

// ---- samotny: a hippo ----

/**
 * A young hippo that sits at 0 0 and looks to the right. Gives back what is behind the board it sits on
 * and what is before it. `hope` 0…1 cheers it up, `push` stretches its legs, `nod` lets its head sink,
 * `wag` -1…1 swings its tail.
 */
function hippo(k, { hope, push, nod, look, lid, wag }) {
  const deep = '#4c4a80';
  const part = (way, shade = 6, tone = 'hide') => k.solid(way, tone, shade, deep);
  const nails = (points) => points.map(([x, y]) => k.oval(x, y, 5, 4.4, '#fff1dc')).join('');
  const f = 9 * push;
  const ear = (x, y, angle) =>
    k.at(
      x,
      y,
      part('M-11 10C-16-8-9-23 2-23C14-23 16-6 10 10Z', 3) +
        k.path('M-5 7C-8-5-4-14 2-14C8-14 9-4 5 7Z', '#e79aa9'),
      { angle }
    );
  const gaze = { look, lid, wide: 1 + 0.1 * hope, color: '#33203a' };
  const head =
    ear(-38, -46, k.lerp(-58, -18, hope)) +
    ear(24, -54, k.lerp(56, 14, hope)) +
    part('M-6-58C24-60 46-42 48-16L48 12C40 36-32 42-50 16C-60-6-52-54-6-58Z', 7) +
    k.line('M-38-34Q-32-46-20-50', '#ffffff', 5, 0.4) +
    k.oval(-34, 10, 12, 9, blush, 0.8) +
    part(
      'M-28 0C-20-18 10-24 36-20C64-16 80 4 76 26C72 46 46 50 20 47C-10 45-34 36-34 18C-34 10-32 6-28 0Z',
      7,
      'snout'
    ) +
    k.oval(28, -7, 6.4, 5, deep) +
    k.oval(55, -4, 6, 4.8, deep) +
    k.line('M-18 2Q-12-7-2-10', '#ffffff', 4.5, 0.55) +
    (hope > 0.5
      ? k.path('M-12 24Q22 42 60 22Q54 46 26 47Q-4 47-12 24Z', throat) +
        k.path('M4 38Q22 34 44 37Q38 45 26 45Q10 45 4 38Z', blush)
      : k.line('M-12 38Q24 20 60 38', throat, 4.6)) +
    eye(k, -14, -27, 11.5, gaze) +
    eye(k, 25, -31, 10.5, gaze) +
    brow(k, [-28, -40 - 9 * hope], [-14, -54 - 9 * hope], [-3, -47 - 5 * hope], deep, 5) +
    brow(k, [15, -50 - 4 * hope], [25, -56 - 9 * hope], [38, -45 - 9 * hope], deep, 5);
  return {
    back:
      part(
        k.d`M20-30C50-50 84-38 84-14C84 4 82 14 88 ${24 + f}C90 ${32 + f} 84 ${34 + f} 76 ${34 + f}H52C44 ${34 + f} 44 ${26 + f} 48 ${16 + f}Z`,
        5
      ) +
      nails([
        [82, 28 + f],
        [72, 31 + f],
      ]),
    front:
      k.at(-54, -14, k.line('M0 0C-14 0-20-12-14-22', deep, 7), { angle: 20 * wag }) +
      part(
        'M-55 9C-75-30-62-94-20-110C16-120 54-100 62-58C68-22 58-6 34 0L-34 21Q-50 25-55 9Z',
        9
      ) +
      k.path('M14-6C-6-30-4-78 24-94C50-86 64-52 56-22C50-2 30 4 14-6Z', 'snout', 0.75) +
      part(
        k.d`M-36-12C-34-42 2-58 34-48C58-40 62-16 58 4C57 16 66 18 66 ${28 + f}C66 ${36 + f} 58 ${38 + f} 50 ${38 + f}H18C8 ${38 + f} 6 ${30 + f} 11 ${20 + f}C16 12 14 4 2 4C-14 5-34 2-36-12Z`,
        7
      ) +
      nails([
        [60, 31 + f],
        [49, 34 + f],
        [37, 35 + f],
      ]) +
      k.line('M-22-26Q-12-40 8-42', '#ffffff', 5, 0.35) +
      k.at(8 + 2 * nod, -146 + 5 * nod, head, { angle: 3 * nod - 5 * hope }) +
      part(
        'M-42-84C-40-104-14-108-2-92C8-80 26-77 46-80C64-84 80-80 80-67C80-55 68-50 52-50C22-46-8-50-26-62C-36-69-42-76-42-84Z'
      ) +
      nails([
        [74, -74],
        [77, -65],
        [71, -57],
      ]),
  };
}

export const pictures = {
  // At last the two in the film kiss, and just then somebody in front who finds himself more
  // beautiful opens his tail. Left, right, over the top: it is always there already.
  zasłaniać: {
    ms: 6500,
    still: 0.81,
    draw(t, k) {
      const paints =
        k.gradient('film', ['#ffe3b0', '#ffb39c', '#ee7f94']) +
        k.gradient('peacock', ['#6db4f4', '#3273d2', '#23479e']);
      const opens = 0.29;
      const up = k.pop(t, 0.16, 0.25) * (1 - k.ramp(t, 0.92, 0.985));
      const fan = k.pop(t, opens, opens + 0.15) * (1 - k.ramp(t, 0.87, 0.95));
      // Nobody sees how the two go back to their places.
      const near = k.ramp(t, 0.03, 0.36) * (1 - k.ramp(t, 0.8, 0.9));
      const love = k.pop(t, 0.38, 0.46) * (1 - k.ramp(t, 0.84, 0.88));
      const film =
        k.path('M40 10H440V240H40Z', 'film') +
        k.oval(240, 150, 86, 86, '#fff1c4', 0.8) +
        k.line('M30 214Q240 196 450 214', '#8a4a5e', 12) +
        k.bird(k.lerp(128, 168, near), 210, 118, { tone: 'coral', angle: 4 * near }) +
        k.bird(k.lerp(352, 312, near), 210, 118, { tone: 'sky', flip: true, angle: -4 * near }) +
        k.at(240, 56 - 4 * k.swing(t, 5), k.heart(0, 0, 26), { scale: love > 0.03 ? love : 0 });

      const tries = (a, b) => k.hold(t, a, a + 0.04, b, b + 0.04);
      const follows = (a, b) => tries(a + 0.015, b + 0.01);
      const lean = 13 * (tries(0.54, 0.6) - tries(0.44, 0.51));
      const watches = t < opens + 0.02 || t > 0.97;
      const sad =
        0.42 * k.span(t, opens + 0.02, 0.4) +
        0.06 * k.span(t, 0.4, 0.86) +
        0.52 * k.span(t, 0.86, 0.97);
      const viewer = k.actor('rudek', watches ? 'rest' : 'try_again', watches ? t : sad, {
        x: 94,
        y: 436,
        height: 250,
        lean: lean - 5 * k.beat(t, opens + 0.01, opens + 0.1),
        lift: 20 * k.hold(t, opens + 0.04, 0.38, 0.88, 0.96) + 24 * tries(0.65, 0.74),
        shadow: 0,
        gaze: watches ? { x: 0.8, y: -0.6 } : { x: 0, y: 0 },
      });
      const vain = peacock(k, t, {
        fan,
        sway: 11 * (follows(0.54, 0.6) - follows(0.44, 0.51)),
        vain: 0.95 * k.hold(t, opens - 0.01, opens + 0.02, 0.9, 0.93),
        look: k.hold(t, 0.22, 0.235, 0.255, 0.27) - k.hold(t, 0.18, 0.195, 0.21, 0.225),
      });
      const curtain = (side) =>
        k.at(
          240,
          0,
          k.solid('M184-10H260V310H196Q172 150 184-10Z', 'wine', 6) +
            k.line('M200-6Q190 150 210 304M220-6Q212 150 226 304', k.ink('wine'), 5, 0.55),
          { sx: side }
        );
      const seat = (x) =>
        k.solid(
          k.d`M${x - 54} 372V330C${x - 54} 304 ${x - 36} 300 ${x} 300C${x + 36} 300 ${x + 54} 304 ${x + 54} 330V372Z`,
          'red',
          7
        ) + k.line(k.d`M${x - 40} 328Q${x - 40} 315 ${x - 24} 313`, '#ffc1a8', 5, 0.6);
      return (
        k.backdrop('dusk', { to: 'night', by: 0.72, ground: 0, shape: false }) +
        // The lights are out.
        k.path('M0 0H480V360H0Z', '#25163c', 0.62) +
        paints +
        once(k, 'plume-a', plume(k, 'leaf')) +
        once(k, 'plume-b', plume(k, 'teal')) +
        k.oval(240, 130, 300, 210, 'glow', 0.5) +
        both(curtain) +
        k.path(k.pill(240, 128, 388, 228, 20), '#fff8ea') +
        k.clip(k.pill(240, 128, 372, 212, 14), film) +
        k.at(240, 332 + 235 * (1 - up), vain, { scale: 1 + 0.1 * follows(0.65, 0.74) }) +
        viewer +
        [-22, 92, 206, 320, 434].map(seat).join('')
      );
    },
  },

  // The appointment nobody looks forward to. The bigger the patient, the smaller the dentist.
  wizyta: {
    ms: 6500,
    still: 0.27,
    draw(t, k) {
      const taps = [0.31, 0.37, 0.43];
      const tap = taps.reduce((sum, at) => sum + k.beat(t, at - 0.025, at + 0.025), 0);
      const open =
        k.ramp(t, 0.135, 0.205) * (1 - k.ramp(t, 0.7, 0.76)) + 0.04 * k.shake(t, 0.2, 0.28, 2);
      const fear = k.hold(t, 0.03, 0.08, 0.5, 0.57);
      const shiver = 1.3 * fear * k.swing(t, 44);
      const [low, high] = [2 + 5 * open, k.lerp(-1, -38, open)];
      const joint = [112 + shiver, 192];
      const patient = crocodile(k, {
        low,
        high,
        fear,
        joy: k.hold(t, 0.55, 0.57, 0.985, 1),
        look: [0.9, k.lerp(-0.3, 0.6, open)],
        lid: 0.95 * k.hold(t, 0.285, 0.3, 0.45, 0.465),
      });

      // He sits on the nose, hops around its tip into the open mouth, and at last back again.
      const inside = k.ramp(t, 0.115, 0.235) - k.ramp(t, 0.665, 0.77);
      const [from, over, to] = [
        [joint[0] + 191, joint[1] - 52],
        [440, 104],
        [284, 202],
      ];
      const way = (i) =>
        (1 - inside) ** 2 * from[i] + 2 * inside * (1 - inside) * over[i] + inside * inside * to[i];
      const knocks =
        k.beat(t, 0.03, 0.06) +
        k.beat(t, 0.07, 0.1) +
        k.beat(t, 0.82, 0.86) +
        k.beat(t, 0.87, 0.91);
      const doctor = k.at(way(0), way(1), dentist(k), {
        angle: -11 * tap - 9 * knocks + 10 * k.beat(inside, 0, 1),
      });
      const sweat = [0, 1, 2].map((i) => {
        const u = k.after(3 * t, i / 3);
        return fear > 0.5 && open > 0.5
          ? k.at(joint[0] - 26 - 34 * u, 98 - 26 * i + 46 * u * u - 14 * u, drop(k, 6.5), {
              angle: 40,
              scale: k.hold(u, 0, 0.2, 0.75, 1),
            })
          : '';
      });
      return (
        k.backdrop('rose') +
        k.gradient('gullet', ['#a83246', '#7a1c34', '#551028']) +
        k.gradient('beam', ['#fffef2', '#fffbe0', '#fff3c0'], 'x1="1" x2="0" y2=".6"') +
        k.gradient('arm', ['#aee3a8', '#66bd80', '#3f926e']) +
        dentalLamp(k, open) +
        seated(k) +
        k.at(...joint, patient.back) +
        (inside > 0.6 ? doctor : '') +
        k.at(...joint, patient.front) +
        (inside > 0.6 ? '' : doctor) +
        sweat.join('') +
        k.sparkle(264, 196, 30 * k.beat(t, 0.49, 0.6)) +
        k.sparkle(266, 208, 30 * k.beat(t, 0.8, 0.92)) +
        k.at(0.6 * shiver, 0, clinging(k, fear))
      );
    },
  },

  // Psst! He opens his coat, and there is everything, from a fish to a diamond, with a price on it.
  oferta: {
    ms: 5600,
    still: 0.57,
    draw(t, k) {
      const paints =
        k.gradient('fox', ['#ffa256', '#ee7430', '#c9531f']) +
        k.gradient('sock', ['#6d4634', '#4a2a20', '#331a14']) +
        k.gradient('coat', ['#f8e0b2', '#dfb475', '#b98448']);
      const open = k.pop(t, 0.26, 0.47) * (1 - k.ramp(t, 0.86, 0.94));
      const look = k.hold(t, 0.11, 0.13, 0.19, 0.21) - k.hold(t, 0.02, 0.04, 0.09, 0.11);
      const crouch = k.hold(t, 0.03, 0.07, 0.2, 0.24) + k.beat(t, 0.2, 0.28);
      const sly = k.hold(t, 0.32, 0.38, 0.84, 0.88);
      // The front of the coat turns on its seam: first one sees the cloth, then the lining.
      const fold = -Math.cos(Math.PI * clamp(open));
      const wide = fold > 0 ? fold * (1 + 0.5 * (open - clamp(open))) : 0;
      const u = (fold + 1) / 2;
      const swing = 15 * k.shake(t, 0.295, 0.7, 4);
      const half = (side) => {
        if (fold <= 0) {
          const cloth =
            k.solid('M14 124C10 80 6 40 4 0H-51V128Q-18 134 14 124Z', 'coat', 5) +
            k.path(k.disc(-36, 52, 5.5) + k.disc(-36, 84, 5.5), k.ink('coat'), 0.8);
          return k.at(240 + 50 * side, 190, cloth, { sx: side * Math.max(0.05, -fold) });
        }
        const cloth =
          'M-6 2C38-8 98-24 150-32C162 22 160 84 143 138C118 126 92 130 70 134C46 138 18 126-6 130Z';
        const lining =
          'M-6 10C40 0 94-14 141-22C150 26 149 78 134 124C112 114 90 119 68 123C46 126 18 115-6 119Z';
        const thing = ([name, x, y, tagX, tagY, scale = 1], i) =>
          k.at(
            x,
            y - 34,
            k.at(
              0,
              34,
              k.at(0, 0, goods[name](k), { scale }) +
                k.at(tagX, tagY, again(k, 'price-tag'), { angle: 6 - 5 * i }),
              { sx: side }
            ),
            { angle: side * swing * (1 - 0.15 * i) }
          );
        const art =
          k.at(5 * side, 7, k.path(cloth, '#4a1533', 0.13)) +
          k.solid(cloth, 'coat', 5) +
          k.solid(lining, 'plum', 5) +
          (side < 0 ? leftHalf : rightHalf).map(thing).join('');
        // The paw holds the upper corner, so the cloth is lower until the arm is up.
        const high = k.lerp(0.62, 1, u);
        return k.at(240 + 46 * side, 190 + 130 * (1 - high), art, {
          sx: side * Math.max(0.05, wide),
          sy: high,
        });
      };
      const reach = [
        [18, 199],
        [k.lerp(86, 92, u), k.lerp(196, 194, u)],
        [k.lerp(98, 150, u), k.lerp(258, 184, u)],
        [k.lerp(16, 46 + 153 * wide, u), k.lerp(232, 158, u)],
      ];
      const arm = sleeve(k, reach);
      const lapel = k.solid(
        'M2 184C16 178 38 180 48 190C56 198 58 206 56 214L34 222Q30 224 26 220L2 192Z',
        'coat',
        4
      );
      const foot = (side) =>
        k.solid(
          k.d`M${side * 24 - 25} 322Q${side * 24 - 25} 302 ${side * 24} 302Q${side * 24 + 27} 302 ${side * 24 + 27} 321Q${side * 24 + 26} 328 ${side * 24 + 14} 328H${side * 24 - 14}Q${side * 24 - 25} 328 ${side * 24 - 25} 322Z`,
          'sock',
          4
        );
      const tail =
        k.solid(
          'M0 0C38 16 88 10 104-26C114-50 104-72 90-80C94-60 84-44 66-38C38-30 12-26 0 0Z',
          'fox',
          6
        ) + k.path('M90-80C94-60 84-44 68-39C78-32 94-32 104-38C110-56 102-72 90-80Z', '#fff6e4');
      const twice = (art) => both((side) => k.at(240, 0, art, { sx: side }));
      return (
        k.backdrop('mint', { to: 'sky', by: 0.45 }) +
        paints +
        once(k, 'price-tag', priceTag(k)) +
        k.shadow(240, 328, 100 + 60 * wide) +
        k.at(240, 0, both(foot)) +
        k.at(262, 306, tail, { angle: 4 * k.swing(t, 3) }) +
        k.solid(
          'M190 206C192 190 222 190 224 168H256C258 190 288 190 290 206L302 294Q304 316 282 316H198Q176 316 178 294Z',
          'fox',
          8
        ) +
        k.path(
          'M240 196C268 196 276 230 274 262C272 292 258 306 240 306C222 306 208 292 206 262C204 230 212 196 240 196Z',
          '#fff6e4'
        ) +
        both(half) +
        twice(arm) +
        twice(lapel) +
        k.at(
          240,
          126 + 8 * crouch,
          foxHead(k, {
            look: [look, 0],
            sly,
            wink: k.hold(t, 0.66, 0.68, 0.74, 0.76),
            wag: k.beat(t, 0.46, 0.52) + k.beat(t, 0.53, 0.59),
            glint: k.beat(t, 0.38, 0.5),
          }),
          { angle: 5 * look + 3 * sly }
        )
      );
    },
  },

  // Everybody has signed with their own feet. The last one has the biggest feet, and she wants in.
  'zapisać się': {
    ms: 6000,
    still: 0.62,
    draw(moment, k) {
      const t = moment % 1;
      const hit = 0.27;
      const joy = k.hold(t, 0.44, 0.46, 0.84, 0.86);
      const mood = {
        look: [0.8, k.lerp(0.1, 0.9, k.ramp(t, 0.08, 0.2))],
        lid: 0.95 * k.beat(t, hit - 0.01, hit + 0.06),
        joy,
      };
      // The blow runs up the list, from the bottom row to the top one.
      const jump = (i) => {
        const late = hit + 0.012 * (3 - i);
        return 9 * k.beat(t, late, late + 0.08) + 3 * joy * Math.max(0, k.swing(t, 8, 0.12 * i));
      };
      const page = memberList(k, { mood, jump, joined: k.pop(t, 0.42, 0.52), signed: t > hit });
      const fresh = () => memberList(k, { mood: { look: [0.8, 0.1] } });
      // The page turns over the clip, and the next one is under it.
      const turns = k.ramp(t, 0.865, 0.955);
      const flying = k.at(0, -138, k.at(0, 146, page), {
        sx: 1 + 0.06 * Math.sin(Math.PI * turns),
        sy: Math.max(0.01, Math.cos(0.5 * Math.PI * turns)),
        opacity: 1 - k.ramp(turns, 0.8, 0.98),
      });
      const pages =
        turns === 0 ? k.at(0, 8, page) : k.at(0, 8, fresh()) + (turns < 1 ? flying : '');
      const board =
        k.at(7, 9, k.path(k.pill(0, 0, 270, 328, 22), '#4a1533', 0.15)) +
        k.solid(k.pill(0, 0, 270, 328, 22), 'teal', 8) +
        pages +
        k.solid(
          'M-46-140V-154Q-46-162-38-162H-24Q-20-176 0-176Q20-176 24-162H38Q46-162 46-154V-140Q46-133 39-133H-39Q-46-133-46-140Z',
          'steel',
          5
        ) +
        k.path(k.disc(0, -162, 6), 'navy') +
        k.line('M-36-152H-14', '#ffffff', 4, 0.7);

      // The paw finds the free row, swings back and slaps the page. Then it shows itself and waves.
      const aims = k.ramp(t, 0.03, 0.15);
      const back = k.hold(t, 0.14, 0.215, 0.235, hit);
      const down = k.ramp(t, 0.225, hit);
      const away = k.ramp(t, hit + 0.03, 0.4);
      const gone = k.ramp(t, 0.86, 0.94);
      const x = k.lerp(k.lerp(k.lerp(560, 336, aims), 222, down), 396, away) + 170 * gone;
      const y = k.lerp(k.lerp(k.lerp(330, 250, aims), 262, down), 176, away) + 60 * gone;
      const size = 128 + 26 * back;
      const angle = k.lerp(-38, -14, away) + 11 * k.swing(t, 7) * k.hold(t, 0.44, 0.48, 0.82, 0.86);
      const face = Math.cos(Math.PI * k.span(t, hit + 0.03, hit + 0.08));
      const whose = 'szarlotka';
      const paw =
        face > 0
          ? k.hand(0, 0, size, { pose: 'grab', whose, angle })
          : k.hand(0, 0, size, { pose: 'open', whose, angle }) +
            k.at(0, 0, paintedPads(k), { angle, scale: size / 100 });
      return (
        k.backdrop('mint', { to: 'butter', by: 0.45, ground: 0 }) +
        k.gradient('print', ['#ff8a68', '#ee5a40', '#cc3a33']) +
        k.at(178, 188, board, {
          angle: -3 + 1.8 * k.shake(t, hit, hit + 0.16, 3),
          scale: 1 - 0.02 * k.beat(t, hit, hit + 0.08),
        }) +
        k.burst(206, 268, 62, k.span(t, hit, hit + 0.13), { count: 10, tone: 'coral', width: 9 }) +
        k.at(x + 14 * back, y - 34 * back, paw, { sx: Math.max(0.1, Math.abs(face)) })
      );
    },
  },

  // Three times five minutes, and somebody takes them away: a quarter of an hour with extra cheese.
  kwadrans: {
    ms: 6000,
    still: 0.62,
    draw(t, k) {
      const [x, y, size] = [214, 188, 122];
      const r = 0.77 * size - 1;
      const [cut, back] = [0.36, 0.87];
      const steps = [0.06, 0.13, 0.2].reduce((sum, at) => sum + k.pop(t, at, at + 0.05), 0);
      // At the end the hand turns back and brings the quarter with it.
      const minute = 5 * steps * (1 - k.ramp(t, back, 0.97));
      const missing = t > cut && t < back;
      const tugs = 3 * k.hold(t, 0.56, 0.6, 0.72, 0.76) * k.swing(t, 9);
      const d =
        30 * k.ramp(t, cut, 0.46) + 30 * k.pop(t, 0.46, 0.58) + 250 * k.ramp(t, 0.77, 0.86) + tugs;
      const quarter = sector(k, r, 0, 3);
      const whole = again(k, 'pizza');

      const hour = onClock(8 + minute / 60, 0.45 * r);
      const long = onClock(minute / 5, 0.66 * r);
      const hands =
        k.line(k.d`M0 0L${hour[0]} ${hour[1]}`, 'navy', 13.5) +
        k.line(k.d`M0 0L${long[0]} ${long[1]}`, 'navy', 10) +
        k.solid(k.disc(0, 0, 10), 'coral', 2.5);
      const rest = k.clip(sector(k, r, 3, 12), whole);
      const dial = missing
        ? rest + k.line(k.d`M0 ${3 - r}V0H${r - 3}`, '#c98a3a', 3)
        : t > cut && minute > 0.05
          ? rest + k.clip(sector(k, r, minute / 5, 3), whole)
          : whole +
            (minute > 0.4 ? k.line(k.d`M0 0V${4 - r}`, '#b2672a', 3, 0.8) : '') +
            k.path(quarter, '#ffffff', 0.4 * k.beat(t, 0.25, 0.33)) +
            k.line(quarter, '#fffdf0', 6, k.hold(t, 0.25, 0.27, 0.33, cut));

      const stretch = 1 - k.ramp(t, 0.76, 0.8);
      const sag = 8 + 7 * k.span(t, 0.46, 0.76);
      const strings = [
        [0.26, 8],
        [0.46, 11],
        [0.66, 8],
      ].map(([at, thick], i) => {
        const [root, far] = [thick * stretch, 1.1 * at * r];
        return (
          cheeseString(k, [0, -at * r], [d, -d - far], [0, root], sag + 3 * i) +
          cheeseString(k, [(at + 0.06) * r, 0], [d + far, -d], [root, 0], sag - 3 * i)
        );
      });
      const slice =
        k.at(5, 9, k.path(quarter, '#4a1533', 0.004 * d)) +
        k.at(0, 4.5, k.path(quarter, '#b2672a')) +
        k.clip(quarter, whole);
      const taken =
        (stretch > 0 ? strings.join('') : '') +
        k.at(d, -d, slice, { scale: 1 + 0.1 * Math.min(1, d / 60) });

      const reach = 66 + d + 160 * (1 - k.ramp(t, 0.27, 0.355));
      const ring = k.hold(t, 0.23, 0.25, 0.3, 0.34);
      return (
        k.backdrop('lilac') +
        k.gradient('crust', ['#f7c67c', '#dd9546', '#b2672a']) +
        k.gradient('cheese', ['#fff3b8', '#ffe07c', '#f9c04f']) +
        k.gradient('salami', ['#f57a5c', '#d8462f', '#ae2c26']) +
        once(k, 'pizza', pizza(k, r)) +
        k.shadow(x, 330, 112) +
        k.clock(x, y, size, { bells: true, tone: 'teal', t, ring }) +
        k.at(x, y, k.inset(k.disc(0, 0, r), '#256570', 9) + dial + hands + (missing ? taken : ''), {
          angle: 7 * ring * k.swing(t, 12),
        }) +
        (t > 0.26 && t < back
          ? k.hand(x + reach, y - reach, 108, { pose: 'grab', whose: 'profesor', angle: 225 })
          : '')
      );
    },
  },

  // Two squares ahead and one to the side: only a horse jumps like this. The king knows when it is
  // over.
  szachy: {
    ms: 6000,
    still: 0.62,
    draw(t, k) {
      const paints =
        k.gradient('ivory', ['#fffdf4', '#ffefd2', '#e9c794']) +
        k.gradient('mane', ['#f3cf98', '#dfab68', '#b97c40']) +
        k.gradient('ebony', ['#666da3', '#3d4470', '#23274a']);
      const [cols, rows] = [6, 3];
      // Where the squares meet: the board gets wider towards us.
      const corner = (col, row) => {
        const y = 232 + 88 * (row / rows) ** 1.12;
        const half = k.lerp(160, 224, (y - 232) / 88);
        return [240 + half * ((2 * col) / cols - 1), y];
      };
      const square = ([col, row]) =>
        k.soft(
          [corner(col, row), corner(col + 1, row), corner(col + 1, row + 1), corner(col, row + 1)],
          0.5
        );
      const squares = Array.from({ length: cols * rows }, (_, i) => [
        i % cols,
        Math.floor(i / cols),
      ]);
      const field = (odd) =>
        squares
          .filter(([col, row]) => (col + row) % 2 === odd)
          .map(square)
          .join('');
      const way = [
        [0, 0],
        [1, 0],
        [2, 0],
        [2, 1],
      ];
      const lights = way.map((place, i) => {
        const from = 0.09 + 0.045 * i;
        return k.path(square(place), 'gold', 0.95 * k.hold(t, from, from + 0.03, 0.8, 0.86));
      });

      const lands = 0.37;
      const leaves = k.ramp(t, 0.87, 0.97);
      const jump = k.ramp(t, 0.22, lands) - leaves;
      const air = 4 * jump * (1 - jump);
      const squash =
        k.beat(t, 0.14, 0.245) + k.beat(t, lands - 0.01, lands + 0.06) + 0.8 * k.beat(t, 0.96, 1);
      const [from, to] = [corner(0.5, 0.62), corner(2.5, 1.62)];
      const [x, ground] = [k.lerp(from[0], to[0], jump), k.lerp(from[1], to[1], jump)];
      const proud = k.hold(t, lands + 0.05, lands + 0.09, 0.82, 0.86);
      const horse = knight(k, {
        grin: proud,
        joy: k.hold(t, 0.66, 0.68, 0.78, 0.8),
        look: [0.9, 0.2],
        toss: 5 * proud * k.swing(t, 12),
      });

      // The board shakes when it lands: he hops, rocks, and gives up.
      const [throne, floor] = corner(4.5, 0.62);
      const hop = k.beat(t, lands, lands + 0.07);
      const rock = k.shake(t, lands + 0.03, 0.62, 3);
      const fear = k.hold(t, lands, lands + 0.05, 0.86, 0.93);
      const sweat = k.after(4 * t, 0.2);
      const majesty = king(k, t, {
        fear,
        flag: k.pop(t, 0.56, 0.64) * (1 - k.ramp(t, 0.82, 0.88)),
        look: [-0.9, 0.3],
        lid: 0.95 * k.beat(t, 0.05, 0.08),
      });
      return (
        k.backdrop('peach', { ground: 0 }) +
        paints +
        k.shadow(240, 342, 240) +
        k.solid(
          'M66 218H414Q421 218 424 224L475 326Q480 348 462 348H18Q0 348 5 326L56 224Q59 218 66 218Z',
          'wood',
          [0, 14]
        ) +
        k.path(field(0), '#ffeccb') +
        k.path(field(1), '#3f9f9c') +
        lights.join('') +
        k.shadow(throne, floor + 2, 60 - 12 * hop) +
        k.at(throne, floor + 5 - 16 * hop, majesty, {
          scale: 0.94,
          angle: (rock > 0 ? 17 : 8) * rock,
        }) +
        (fear > 0.9
          ? k.at(throne - 48 - 16 * sweat, floor - 172 + 34 * sweat, drop(k, 6.5), {
              angle: 20,
              scale: k.hold(sweat, 0, 0.15, 0.7, 1),
            })
          : '') +
        k.shadow(x, ground + 2, 58 * (1 - 0.35 * air), 1 - 0.4 * air) +
        k.burst(to[0], to[1] - 4, 62, k.span(t, lands, lands + 0.12), {
          count: 5,
          from: -0.27,
          to: -0.05,
          width: 6,
          tone: 'paper',
        }) +
        k.at(x, ground + 5 - 50 * air, horse, {
          scale: 0.94,
          sx: 1 + 0.09 * squash - 0.05 * air,
          sy: 1 - 0.13 * squash + 0.06 * air,
          angle: (leaves > 0 ? 8 : -12) * air,
        })
      );
    },
  },

  // Straight from the bath, thin, dark and offended. Somebody puts him on the radiator, and it gets
  // warm, rib by rib. Then: poof! The sock still needs a while.
  wyschnąć: {
    ms: 6500,
    still: 0.67,
    draw(moment, k) {
      const t = moment % 1;
      const [poof, taken, comes] = [0.42, 0.83, 0.9];
      const dry = t < comes ? k.pop(t, poof, poof + 0.12) : 0;
      const wet = 1 - clamp(dry);
      const heat = (i) =>
        k.ramp(t, 0.08 + 0.022 * i, 0.22 + 0.022 * i) * (1 - k.ramp(t, 0.86, 0.96));
      const warm = heat(5);
      const seat = 222;
      const size = 0.84;

      // A paw takes the dry one away by his ear, and puts the next wet one down.
      const up = t < comes ? k.ramp(t, taken, comes - 0.01) : 1 - k.ramp(t, comes, 0.995);
      const swings = k.hold(t, taken, taken + 0.02, 0.985, 1) * (9 * k.swing(t, 11) - 10);
      const lands = k.beat(t, 0, 0.05) + 0.7 * k.beat(t, poof + 0.02, poof + 0.1);
      const held = 1 - k.hold(t, 0.015, 0.06, 0.775, taken - 0.005);
      const bear = teddy(k, {
        dry,
        look: [0.1, k.lerp(0.7, -0.9, k.hold(t, 0.77, 0.79, comes, comes + 0.02))],
        joy: k.hold(t, poof, poof + 0.02, 0.77, 0.78),
        lid: t < poof ? 0.34 : 0,
        held,
        glee: 0.7 * k.hold(t, 0.5, 0.55, 0.74, 0.79) * k.swing(t, 8),
      });
      const shivers =
        1.8 * (k.hold(t, 0.1, 0.12, 0.2, 0.23) + k.hold(t, 0.36, 0.39, poof - 0.005, poof));
      const bx = 226 + shivers * k.swing(t, 60);
      // While he is in the air he swings from his ear.
      const [ex, ey] = [-37 * size, -208 * size];
      const ear = [bx + ex, seat + ey - 290 * up];
      const [dx, dy] = turned(ex, ey, swings);
      const cheer = k.span(t, poof, poof + 0.16);
      const puffs = [
        [-92, 118],
        [92, 104],
        [-78, 196],
        [80, 200],
      ].map(([x, y], i) =>
        k.puff(226 + x * (1 + 0.5 * cheer), y, 26, 1.15 * cheer - 0.05 * i, { tone: '#ffffff' })
      );

      // What comes and goes has a group of its own, so that the page need not draw the rest anew.
      const group = (...art) => `<g>${art.join('')}</g>`;
      const puddle = (x, w) =>
        w > 4
          ? k.oval(x, 335, w, 0.16 * w, '#4d9fe0', k.span(w, 4, 24)) +
            k.oval(x - 0.2 * w, 332.5, 0.5 * w, 0.045 * w, '#ffffff', 0.45 * k.span(w, 4, 24))
          : '';
      const drip = (x, y, start, much = 0.95) => {
        const u = k.after(4 * t, start);
        const fall = k.span(u, 0.4, 0.92);
        return much > 0.05 && u < 0.92
          ? k.at(x, y + (332 - y) * fall * fall, drop(k, 8.5), { scale: much * k.ramp(u, 0, 0.35) })
          : '';
      };
      // Where a drop meets the hot metal it goes pssst.
      const hiss = [0.24, 0.29, 0.34].map((at, i) =>
        k.puff(176 + 50 * i, 226 - 60 * k.span(t, at, at + 0.12), 17, k.span(t, at, at + 0.12), {
          tone: '#ffffff',
        })
      );
      const drips = k.hold(t, 0.01, 0.04, 0.24, 0.4);
      const pool = k.ramp(t, 0.03, 0.3) * (1 - k.ramp(t, 0.44, 0.7));
      const splashes = [-1, 1].map((side) =>
        k.burst(226 + 46 * side, seat + 4, 34, k.span(t, 0, 0.07), {
          ...{ count: 4, tone: '#6fc0f5', width: 8 },
          ...(side < 0 ? { from: -0.27, to: -0.04 } : { from: 0.04, to: 0.27 }),
        })
      );
      const wave = (x, shift) =>
        k.at(0, 0, k.steam(x, 206, 2 * t + shift, { size: 54, count: 2, tone: '#ff9a76' }), {
          opacity: 0.75 * warm,
        });
      return (
        k.backdrop('sky', { shape: false }) +
        k.gradient('enamel', ['#ffffff', '#f1f5fb', '#d3deee']) +
        k.gradient('ember', ['#ffd9a8', '#ffa27c', '#f2694e'], 'x2="0" y2="1"') +
        k.halo('warmth', '#ffe3b8', 1) +
        k.gradient(
          'bear',
          [
            ['#f6c988', '#a5714a'],
            ['#dd9b58', '#80502f'],
            ['#b66f38', '#5b341f'],
          ].map(([fine, soaked]) => k.blend(fine, soaked, wet))
        ) +
        k.clip('M0 0H480V298Q240 276 0 298Z', k.path(k.disc(240, 190, 158), '#bfe1f8', 0.8)) +
        k.oval(240, 262, 235, 104, 'warmth', warm) +
        wave(102, 0) +
        wave(368, 0.4) +
        k.shadow(240, 331, 176) +
        puddle(226, 74 * pool) +
        puddle(378, 44) +
        radiator(k, heat) +
        k.at(346, seat + 1, sock(k), { scale: 0.72 }) +
        group(drip(378, 306, 0.1), drip(360, 308, 0.6)) +
        splashes.join('') +
        k.burst(226, 120, 104, k.span(t, poof, poof + 0.13), { count: 12, width: 8 }) +
        k.at(ear[0] - dx, ear[1] - dy, k.at(0, -236, bear), {
          scale: size,
          sx: 1 + 0.07 * lands,
          sy: 1 - 0.09 * lands,
          angle: swings,
        }) +
        group(
          drip(208, 252, 0.05, drips),
          drip(243, 252, 0.45, drips),
          drip(190, 214, 0.72, 0.85 * drips),
          drip(258, 214, 0.25, 0.85 * drips),
          ...puffs,
          ...hiss
        ) +
        (held > 0.01
          ? k.hand(ear[0], ear[1] - 170 * (1 - held), 92, {
              pose: 'grab',
              whose: 'szarlotka',
              angle: 180,
            })
          : '')
      );
    },
  },

  // It was so quiet, and the berry was so red. Whoever notices something does not only look: the
  // eyes go on like two lamps.
  zauważyć: {
    ms: 6500,
    still: 0.58,
    draw(t, k) {
      const paints =
        k.gradient('feather', ['#d99a62', '#a5663a', '#6d3c24']) +
        k.gradient('iris', ['#fffbd0', '#ffd94a', '#f79d1c'], 'x2="0" y2="1"') +
        k.gradient('mouse', ['#d5dffa', '#a3b6e0', '#7588ba']);
      const [sees, forgets] = [0.4, 0.82];
      const awake = (1 - k.ramp(t, forgets, forgets + 0.05)) * (1 - k.beat(t, 0.64, 0.68));
      const left = k.pop(t, sees, sees + 0.06) * awake;
      const right = k.pop(t, sees + 0.025, sees + 0.085) * awake;
      const light =
        k.hold(t, sees + 0.02, sees + 0.05, forgets, forgets + 0.04) * (0.5 + 0.5 * awake);
      const snores = k.after(t, forgets + 0.06);
      const notice = k.pop(t, sees + 0.02, sees + 0.09) * (1 - k.ramp(t, 0.78, 0.81));

      // It comes on tiptoe from the right, and when the light is out, it goes the same way backwards.
      const comes = k.span(t, 0, sees);
      const goes = k.ramp(t, 0.88, 0.995);
      const x = k.lerp(566, 344, comes) + 222 * goes;
      const pace = Math.sin(2 * Math.PI * 3.5 * (comes - goes));
      const moves = t < sees || goes > 0;
      const frozen = 0.85 * k.hold(t, sees, sees + 0.02, 0.85, 0.88);
      const scared = k.hold(t, sees + 0.02, sees + 0.04, 0.85, 0.88);
      const mouse = thief(k, {
        step: moves ? pace : frozen,
        scared,
        look: scared > 0.5 ? [0.7, -0.9] : [0.8, 0.1],
        lid: 0.95 * k.beat(t, 0.72, 0.75),
        breath: k.swing(t, 4) * (1 - scared),
      });
      const y = 326 - (moves ? 5 * Math.abs(pace) : 0);
      const sweat = k.after(4 * t, 0.3);

      const bird = owl(k, {
        left,
        right,
        look: [0.75, 0.7],
        tilt: 11 * k.pop(t, sees, sees + 0.12) * (1 - k.ramp(t, forgets, forgets + 0.05)),
        breath: k.swing(t, 2) * (1 - scared),
        puff: k.beat(t, sees, sees + 0.1),
      });
      const beam =
        `<linearGradient id="${k.id('beam')}" gradientUnits="userSpaceOnUse" x1="146" y1="112" x2="342" y2="328">` +
        '<stop stop-color="#fff4b8" stop-opacity=".95"/><stop offset="1" stop-color="#ffeec0" stop-opacity=".5"/></linearGradient>';
      return (
        k.backdrop('night') +
        k.path('M0 0H480V360H0Z', '#5a1f86', 0.24) +
        paints +
        beam +
        k.moon(424, 58, 25) +
        k.at(
          0,
          0,
          k.path('M112 138L246 328A96 17 0 0 0 438 328L182 86Z', 'beam') +
            k.oval(342, 328, 96, 17, '#fff3c0', 0.75),
          { opacity: light }
        ) +
        k.solid(
          'M-20 214C40 202 150 206 226 222Q240 226 228 236C160 236 60 236-20 250Z',
          'wood',
          6
        ) +
        k.line('M20 224Q80 216 140 220M60 236Q110 230 160 231', '#7d4320', 3, 0.4) +
        k.solid('M196 222C204 206 220 200 238 200C234 214 220 224 204 226Z', 'leaf', 3) +
        k.at(136, 215, bird, { scale: 0.94 }) +
        k.at(262, 74, k.exclaim(0, 0, 34), { scale: notice, angle: 14 }) +
        k.shadow(x, 327, 40, 0.9) +
        k.at(x + 1.2 * scared * k.swing(t, 48), y, mouse, { sx: -1 }) +
        (scared > 0.9
          ? k.at(x + 24 + 18 * sweat, y - 116 + 30 * sweat, drop(k, 6.5), {
              angle: -26,
              scale: k.hold(sweat, 0, 0.15, 0.7, 1),
            })
          : '') +
        (snores < 0.52
          ? k.at(0, 0, k.zzz(210, 94, 2 * t, { size: 19, tone: '#cdd6ff' }), {
              opacity: k.hold(snores, 0, 0.06, 0.49, 0.52),
            })
          : '')
      );
    },
  },

  // A seesaw needs two. A leaf comes to sit on the other end, and he plays with it ever so gently.
  // Then the wind takes it away.
  samotny: {
    ms: 6500,
    still: 0.86,
    draw(t, k) {
      const pivot = [276, 264];
      const plays = k.beat(t, 0.52, 0.595) + k.beat(t, 0.595, 0.67);
      const kick = k.beat(t, 0.1, 0.22) + 0.62 * plays;
      const hope = k.hold(t, 0.45, 0.51, 0.71, 0.77);
      const angle = -17 + 9 * kick + 1.6 * k.shake(t, 0.21, 0.34, 3);
      const onBoard = (along, up) => {
        const [x, y] = turned(along, -up, angle);
        return [pivot[0] + x, pivot[1] + y];
      };
      const seat = onBoard(-136, 9);
      const friend = hippo(k, {
        hope,
        push: kick,
        wag: hope * k.swing(t, 11),
        nod: k.hold(t, 0.28, 0.38, 0.42, 0.48) + k.hold(t, 0.76, 0.84, 0.95, 1),
        look: [0.9, -0.5],
        lid: 0.9 * k.beat(t, 0.055, 0.085) + 0.25 * k.hold(t, 0.76, 0.82, 0.94, 0.99),
      });
      // He turns with the board, so that his hands stay on the handle, and he breathes.
      const turn = angle + 17;
      const breath = 0.013 * k.swing(t, 3);

      const fall = k.span(t, 0.33, 0.5);
      const blown = k.span(t, 0.68, 0.8) ** 2;
      const flutter = Math.sin(3 * Math.PI * (1 - fall)) * (1 - fall);
      const [endX, endY] = onBoard(156, 17);
      const leaf = k.at(
        endX + 50 * flutter + 150 * blown,
        k.lerp(-30, endY - 8 * plays, fall) - 90 * blown,
        k.solid('M-21 5C-17-13 4-20 24-9C18 11-4 18-21 5Z', 'orange', 3) +
          k.line('M-28 8Q0-2 15-7', '#a8481a', 2.8),
        { angle: 44 * flutter + 220 * blown - 8 }
      );
      const tear = k.span(t, 0.8, 0.97);

      const handle = (x) =>
        k.line(k.d`M${x} -6V-44`, '#2a848b', 9) + k.solid(k.pill(x, -45, 32, 12, 6), 'teal', 2.5);
      const board =
        handle(-52) +
        handle(104) +
        k.solid(k.pill(0, 0, 396, 19, 9.5), 'gold', [3, 6]) +
        k.line('M-186-4H-160M70-4H130', '#fff6dc', 4, 0.6) +
        k.solid(k.pill(158, -12, 56, 14, 7), 'coral', 3.5);
      return (
        k.backdrop('dusk') +
        k.gradient('hide', ['#cdd3f0', '#98a0cf', '#6a6ea8']) +
        k.gradient('snout', ['#f6dfe4', '#dfbccd', '#b58fb0']) +
        k.shadow(150, 330, 100) +
        k.shadow(410, 330, 56, 0.55) +
        k.at(...seat, friend.back, { angle: turn }) +
        k.solid(
          'M236 330L262 264Q276 250 290 264L316 330Q317 334 312 334H240Q235 334 236 330Z',
          'teal',
          7
        ) +
        k.at(...pivot, board, { angle }) +
        k.solid(k.disc(...pivot, 8), 'paper', 2) +
        k.at(...seat, friend.front, { angle: turn, sx: 1 - 0.6 * breath, sy: 1 + breath }) +
        k.at(seat[0] - 9, seat[1] - 156 + 60 * tear * tear, drop(k, 7.5, '#8fd3ff'), {
          scale: Math.min(1, 5 * tear),
          opacity: 1 - k.ramp(tear, 0.85, 1),
        }) +
        (fall > 0 && blown < 1 ? leaf : '')
      );
    },
  },
};
