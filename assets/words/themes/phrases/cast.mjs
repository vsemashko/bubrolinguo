// The storytellers stand with both feet at (0,0), a hundred units tall.
// Their gaze, ears and paws follow the action even in a two-character conversation.
const coats = {
  cat: ['orange', '#b95b25', 'teal'],
  bear: ['wood', '#7a3826', 'coral'],
  rabbit: ['paper', '#c19e97', 'plum'],
  fox: ['coral', '#a53b20', 'pine'],
  dog: ['cream', '#925034', 'blue'],
  wolf: ['steel', '#586383', 'wine'],
  mouse: ['sky', '#4b70a4', 'plum'],
  panda: ['paper', '#383454', 'leaf'],
  pig: ['pink', '#c55f70', 'navy'],
  pup: ['wood', '#622934', 'gold'],
};
const dark = '#3d2029';
const snow = '#fffcf5';

function eye(s, side, mood, look, blink) {
  const { oval, at, line, path } = s;
  if (mood === 'love') return path('M0 5C-17-4-4-13 0-7C4-13 17-4 0 5Z', 'red');
  if (mood === 'laugh' || mood === 'glad' || mood === 'delight' || (mood === 'wink' && side < 0))
    return line('M-6 1Q0-8 6 1', dark, 2.7);
  if (blink > 0.68 || ['sleep', 'relief', 'proud', 'cry', 'sigh'].includes(mood))
    return line('M-5-1Q0 4 5-1', dark, 2.7);
  const unsure = ['unsure', 'skeptic', 'puzzled'].includes(mood);
  const angry = ['mad', 'grumpy'].includes(mood);
  const sad = ['sad', 'shy', 'worry', 'oops'].includes(mood);
  const wide = ['shock', 'amazed', 'surprise', 'oops'].includes(mood);
  const lift = unsure ? 2 * side : wide ? -2 : 0;
  const brow = angry ? 'M-6-4L6-10' : sad ? 'M-6-11Q-1-8 5-8' : 'M-5-9Q0-12 5-9';
  return (
    at(
      0,
      0,
      oval(0, 0, 6.8, 8.2, snow) +
        at(
          look,
          0,
          oval(0, 0, 5.25, 6.9, dark) +
            oval(0.7, 3.8, 3.2, 1.9, '#a95930', 0.77) +
            oval(-1.6, -2.8, 2.25, 2.35, snow) +
            oval(2.4, 1.5, 1.08, 1.08, snow)
        ) +
        line('M-6.7-1C-5-11 5-11 6.7-1', dark, 1.3),
      {
        sx: wide ? 1.12 : 1,
        sy:
          (1 - 0.52 * blink) * (mood === 'serious' || (unsure && side > 0) ? 0.77 : wide ? 1.1 : 1),
      }
    ) + at(0, lift, line(brow, dark, angry ? 2.75 : 1.9, angry ? 1 : 0.82), { sx: side })
  );
}

function mouth(s, mood) {
  const { path, line, oval, at, t, swing } = s;
  if (mood === 'laugh' || mood === 'glad' || mood === 'delight' || mood === 'talk') {
    const smile =
      path('M-10 0Q0 4 10 0C11 13-11 13-10 0Z', dark) +
      path('M-6.6 7Q0 2 6.6 7Q0 13-6.6 7Z', '#f77779');
    return at(0, 0, smile, {
      sy: mood === 'talk' ? 0.58 + 0.38 * swing(t, 8) : 0.91 + 0.1 * swing(t, 4),
    });
  }
  if (mood === 'shock') return oval(0, 4, 8, 7, dark) + oval(0, 8, 5.5, 2.4, '#ed6578');
  if (['surprise', 'amazed', 'worry', 'oops'].includes(mood)) return oval(0, 3, 3.5, 4.4, dark);
  if (mood === 'mad' || mood === 'cry') return path('M-8 5Q0-7 8 5Q0 8-8 5Z', dark);
  if (['sad', 'grumpy', 'shy'].includes(mood)) return line('M-6 4Q0-2 6 4', dark, 2.1);
  if (['unsure', 'skeptic', 'puzzled'].includes(mood)) return line('M-4 3Q1 3 6 1', dark, 2.2);
  if (mood === 'sleep' || mood === 'sigh') return oval(0, 3, 2.4, 2.9, dark);
  if (mood === 'serious') return line('M-5 2H5', dark, 2);
  return line('M-8 0Q0 9 8 0', dark, 2.2);
}

function ear(s, who, side, fur, trim, turn) {
  const { oval, at, path, line } = s;
  let shape;
  if (who === 'rabbit') {
    shape =
      oval(0, -11, 11, 26, trim) + oval(-1, -12, 10.5, 26, fur) + oval(-1, -13, 5.3, 18, 'pink');
  } else if (who === 'dog' || who === 'pup') {
    shape =
      path('M-6-6C12-22 26-8 25 19C26 40 7 39 5 26Z', trim) +
      line('M9-5Q16-2 17 10', '#ffb074', 3, 0.52);
  } else if (['mouse', 'bear', 'panda'].includes(who)) {
    const r = who === 'mouse' ? 17 : 12;
    shape =
      oval(0, 0, r, r, trim) +
      oval(-1, 0, r - 2, r - 2, who === 'panda' ? 'navy' : fur) +
      oval(-1, 1, r * 0.58, r * 0.58, 'pink');
  } else {
    shape =
      path('M-18 6Q-1-17 10-19Q19-21 11 14Z', fur) +
      path('M-7 4Q0-6 8-10L7 9Z', who === 'wolf' ? trim : '#fa9692');
    if (who === 'fox' || who === 'wolf') shape += path('M2-16Q14-25 14-14L13-5Z', trim);
  }
  return at(23 * side, -20, shape, { sx: side, angle: turn * side });
}

/** One close-up, around the eyes. Facing is the direction of the gaze, not a mirrored light. */
export function face(s, who, mood, options = {}) {
  const { at, oval, line, path, t, swing, beat } = s;
  const { look = 0, phase = 0 } = options;
  const [fur, trim] = coats[who];
  const u = (t + phase + 1) % 1;
  const blink = beat(u, 0.69, 0.746) + beat(u, 0.185, 0.235);
  const turn = 4 * swing(u, 2) + (mood === 'sad' || mood === 'sleep' ? 18 : 0);
  const hands = (part) => part(-1) + part(1);
  const marking = (side) => {
    if (who === 'panda' || (who === 'dog' && side < 0))
      return at(15 * side, -1, oval(0, 0, 11, 14, trim), { angle: side * 22 });
    if (who === 'cat')
      return at(30 * side, 3, path('M-1-5L8-10L7-6L-1-2ZM-1 2L8 0L8 4L-1 5Z', trim), { sx: side });
    return '';
  };
  const crest =
    who === 'cat'
      ? path('M-10-28L-7-17L-4-28L1-16L4-28L9-17L11-28Q0-32-10-28Z', trim)
      : who === 'fox' || who === 'wolf' || who === 'pup'
        ? path('M-13-25Q-25-40-5-31Q9-43 12-27Q2-31-13-25Z', fur)
        : '';
  const snout =
    who === 'pig'
      ? oval(0, 11, 11, 7, trim) +
        oval(0, 10, 10.3, 6, '#ffb2b4') +
        oval(-4, 10, 1.8, 3, trim) +
        oval(4, 10, 1.8, 3, trim)
      : oval(0, 13, 16, 12, who === 'rabbit' ? '#ffebda' : '#fff0d4') +
        path('M-6 8C-7 4 7 4 6 8Q0 17-6 8Z', who === 'rabbit' ? '#b65963' : dark) +
        oval(-1.7, 7.1, 2.1, 0.95, '#ffffff', 0.51);
  const eyes = (side) => at(side * 15, 0, eye(s, side, mood, look * 1.35, blink));
  const cheek = (side) => oval(side * 23, 10, 6.2, 3.8, '#fc7a74', mood === 'shy' ? 0.98 : 0.56);
  const beard =
    who === 'fox' || who === 'wolf'
      ? path('M-38 0Q-24 2 0 17Q21 3 38 0Q41 29 0 30Q-39 30-38 0Z', 'cream')
      : '';
  const tear = (side) =>
    at(side * 15, 9 + 10 * beat(u, 0.12, 0.87), path('M0-3Q-7 4 0 6Q7 4 0-3Z', 'blue'));
  return (
    hands((side) => ear(s, who, side, fur, trim, turn)) +
    oval(1, 2, 38, 31, trim) +
    oval(-0.8, 0, 38, 30.5, fur) +
    crest +
    beard +
    hands(marking) +
    hands(cheek) +
    at(
      look * 2,
      0,
      hands(eyes) +
        snout +
        at(0, who === 'pig' ? 17 : 13, mouth(s, mood)) +
        (mood === 'cry' || mood === 'laugh' ? hands(tear) : '')
    ) +
    (who === 'mouse' ? line('M-26 13l-16-2M-26 17l-15 3M26 13l16-2M26 17l15 3', dark, 1.4) : '')
  );
}

function paw(s, side, pose, fur, trim, u) {
  const { line, at, oval, swing, hold, d } = s;
  const wave = swing(u, 4);
  const emphasis = hold(u, 0.07, 0.29, 0.69, 0.95);
  let [x, y] = [34, -21];
  if (pose === 'wave' && side > 0) [x, y] = [45 + 8 * wave, -51 - 6 * wave];
  if (pose === 'point' && side > 0) [x, y] = [43 + 8 * emphasis, -32];
  if (pose === 'show' || pose === 'cheer')
    [x, y] = [42, -39 - (pose === 'cheer' ? 18 : 3) * emphasis + 2 * wave];
  if (pose === 'hug') [x, y] = [20, -15 - 4 * emphasis];
  if (pose === 'heart' || (pose === 'chest' && side > 0)) [x, y] = [7, -29];
  if (pose === 'run') [x, y] = [35, -25 + 10 * wave * side];
  if (pose === 'shy') [x, y] = [19, -35 - 14 * emphasis];
  if (pose === 'think' && side < 0) [x, y] = [10, -39 - 4 * emphasis];
  if (pose === 'shrug') [x, y] = [40, -30 - 13 * emphasis];
  if (pose === 'lower') [x, y] = [30, -45 + 30 * emphasis];
  if (pose === 'quiet' && side > 0) [x, y] = [0, -43];
  const elbow = Math.min(-13, 0.52 * y);
  return at(
    0,
    0,
    line(d`M18-30Q27 ${elbow} ${x} ${y}`, trim, 15, 0.8) +
      line(d`M18-31Q27 ${elbow - 1.8} ${x} ${y - 1.6}`, fur, 14) +
      oval(x, y + 1, 9.2, 8.6, trim) +
      oval(x, y - 0.8, 9, 8.6, fur) +
      line(d`M${x - 4} ${y + 1}v3M${x} ${y + 2}v3`, trim, 1.5, 0.67) +
      (pose === 'quiet' && side > 0 ? line(d`M0 ${y}v-11`, fur, 7) : ''),
    { sx: side }
  );
}

/** Paws come forward to hold a small object. Height is measured to the top of the ears. */
export function player(s, who, mood, x, y, h, opts = {}) {
  const { shadow, at, oval, path, line, swing, t, beat } = s;
  const {
    pose = 'rest',
    side = 1,
    lean = 0,
    head = 0,
    carry = '',
    phase = 0,
    look = side,
    jump = 0,
  } = opts;
  const [fur, trim, jersey] = coats[who];
  const u = (t + phase + 1) % 1;
  const scale = h / (who === 'rabbit' ? 121 : 104);
  const hop = (mood === 'laugh' ? 3 * beat((4 * u) % 1, 0, 1) : 0) + jump / scale;
  const run = pose === 'run' ? 7 * swing(u, 4) : 0;
  const shoe = (foot) =>
    at(
      foot * (14 + run),
      -6 - Math.max(0, foot * run),
      oval(0, 0, 12, 7, trim) + oval(-1, -1.7, 11, 6.5, fur)
    );
  const body =
    shoe(-1) +
    shoe(1) +
    path('M-22-44C-31-31-32-9-21-7Q0-1 21-7C32-9 31-31 22-44Z', jersey) +
    line('M-20-13Q0-8 21-13', trim, 2, 0.4) +
    path('M-25-37Q0-44 25-37L22-30Q0-20-22-30Z', jersey) +
    line('M-16-28Q-7-25 3-26', snow, 2, 0.55);
  const neck = -64 - 1.15 * swing(u, 2);
  const expression = at(0, neck, face(s, who, mood, { look, phase }), {
    angle: head + 2 * swing(u),
  });
  return (
    (opts.shadow === false ? '' : shadow(x, y, h * 0.33, 0.9)) +
    at(
      x,
      y - hop * scale,
      body +
        expression +
        carry +
        at(0, 0, paw(s, -1, pose, fur, trim, u) + paw(s, 1, pose, fur, trim, u), { sx: side }),
      { scale, angle: lean }
    )
  );
}
