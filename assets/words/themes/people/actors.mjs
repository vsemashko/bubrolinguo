/** A word picture has a single time line. Its most legible moment is also the still frame. */
export function scene(tone, art, still = 0.48, ms = 4400, ground = 286) {
  return {
    ms,
    still,
    draw(t, k) {
      return k.backdrop(tone, { ground }) + art(k, t);
    },
  };
}

export const repeat = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
export const both = (draw) => draw(-1) + draw(1);
export const place = (k, x, y, scale, art, angle = 0) => k.at(x, y, art, { scale, angle });
export const panel = (k, x, y, w, h, tone = 'paper', r = 12) => k.path(k.pill(x, y, w, h, r), tone);

/** The neighbours have the same proportions, so they can exchange coats, tools and seats. */
const pets = {
  cat: ['orange', '#aa4b21', 'paper', 'teal'],
  bear: ['wood', '#804023', 'cream', 'coral'],
  bunny: ['paper', '#ad7993', 'pink', 'plum'],
  fox: ['coral', '#872838', 'paper', 'navy'],
  pup: ['cream', '#764231', '#fff2da', 'blue'],
  mouse: ['steel', '#5e5268', '#fff0e4', 'leaf'],
};
const dark = '#3a2027';
const sad = new Set(['sad', 'worry', 'cry', 'sick', 'sorry', 'scared', 'shy', 'pain']);
const angry = new Set(['angry', 'fury', 'mean', 'jealous']);
const loud = new Set(['shout', 'talk', 'laugh', 'gasp']);

function ear(k, t, kind, side, mood) {
  const [fur, shade] = pets[kind];
  const a = side * (3 * k.swing(t, 2) + (sad.has(mood) ? 19 : 0));
  const inside = kind === 'bunny' ? 'pink' : '#f79587';
  let art;
  switch (kind) {
    case 'bunny':
      art = k.oval(0, -29, 22, 57, fur) + k.oval(1, -29, 12, 43, inside);
      break;
    case 'fox':
    case 'cat':
      art =
        k.path('M-42 6Q-28-39 9-51Q27-59 27-44Q30-19 18 26Z', fur) +
        k.path('M-23 4Q-4-31 16-38Q20-21 7 11Z', inside);
      break;
    case 'pup':
      art =
        k.path('M-31-13C-26-39 35-31 49 24C61 74 40 95 16 70Z', 'wood') +
        k.path('M11-7C34 2 46 56 33 67Q20 78 19 53Z', shade, 0.65);
      break;
    default:
      art =
        k.oval(0, 0, kind === 'mouse' ? 45 : 34, kind === 'mouse' ? 43 : 33, fur) +
        k.oval(
          1,
          1,
          kind === 'mouse' ? 30 : 21,
          kind === 'mouse' ? 30 : 20,
          kind === 'mouse' ? inside : shade,
          0.75
        );
  }
  return k.at(side * (kind === 'bunny' ? 32 : 62), kind === 'bunny' ? -41 : -45, art, {
    sx: side,
    angle: a,
  });
}

function eye(k, side, mood, blink, look) {
  const down = sad.has(mood);
  const brow = angry.has(mood) ? -18 : mood === 'wonder' ? (side < 0 ? -9 : 16) : down ? 17 : 0;
  const wide = ['wow', 'gasp', 'scared', 'shout'].includes(mood);
  const sleepy = ['sleep', 'sick', 'calm', 'kiss'].includes(mood);
  const squint = ['joy', 'laugh', 'proud', 'sneeze', 'pain'].includes(mood);
  const browLine = k.at(
    0,
    wide ? -32 : -25,
    k.line('M-12 0Q-2-5 10 0', dark, angry.has(mood) ? 6 : 4, 0.83),
    { angle: side * brow }
  );
  const lens =
    mood === 'sneeze'
      ? k.line(side < 0 ? 'M-10-8L13 1L-10 10' : 'M10-8L-13 1L10 10', dark, 5.5)
      : sleepy || blink > 0.63
        ? k.line('M-13 2Q-1 14 14 2', dark, 5.4)
        : squint
          ? k.line('M-14 3Q-1-14 14 3', dark, 5.8)
          : k.at(
              0,
              0,
              k.oval(0, 1, 17, 19, '#fffdfa') +
                k.at(
                  look[0] * 4,
                  look[1] * 3,
                  k.oval(0, 0, 12.5, 15, dark) +
                    k.oval(0, 8, 7.5, 4.6, '#995138', 0.84) +
                    k.oval(-4, -6, 5.2, 5.2, '#fffdfa') +
                    k.oval(5, 3, 2, 2, '#fffdfa')
                ) +
                k.line('M-17 1Q-16-18 0-18Q15-18 17 1', dark, 3.8),
              {
                scale: wide ? 1.12 : 1,
                sy: (1 - 0.8 * blink) * (mood === 'bored' || mood === 'mean' ? 0.65 : 1),
              }
            );
  return k.at(34 * side, -2, browLine + lens);
}

/** A portrait around the nose. The face is 174 wide with the eyes at y = −2. */
export function portrait(k, t, kind = 'cat', options = {}) {
  const {
    mood = 'smile',
    look = [0, 0],
    phase = 0,
    hat = '',
    accessory = '',
    extra = '',
    turn = 0,
  } = options;
  const [fur, shade, snout] = pets[kind];
  const u = k.after(t, phase);
  const blink = k.beat(u, 0.18, 0.26) + k.beat(u, 0.82, 0.88);
  const mask =
    kind === 'fox'
      ? 'M-84-5Q-78-69-8-69Q65-74 79-21L97 13Q85 13 79 20L87 29Q0 110-92 30L-80 20L-100 10Z'
      : 'M-86-3C-83-54-42-72 0-71C45-73 83-47 86 0C99 58 47 76 0 76C-53 76-99 52-86-3Z';
  const face =
    k.at(3, 5, k.path(mask, shade, 0.84)) +
    k.path(mask, fur) +
    (kind === 'pup'
      ? k.oval(32, -9, 34, 41, 'wood')
      : kind === 'cat'
        ? k.path(
            'M-24-68L-14-48Q-9-44-11-68M-4-71L0-46Q2-40 6-71M14-69L15-50Q18-44 25-68Z',
            shade,
            0.71
          )
        : kind === 'fox'
          ? k.path('M-77 17Q-40 12 0 36Q33 12 79 16Q0 102-77 17Z', 'paper')
          : k.line('M-54-40Q-35-56-16-56', '#fffbea', 6, 0.56));
  const cheeks = both((side) =>
    k.oval(side * 55, 22, 16, mood === 'shy' ? 12 : 8, '#ff7782', mood === 'shy' ? 0.98 : 0.72)
  );
  const old = accessory === 'glasses' || accessory === 'moustache';
  const eyes =
    both((side) => eye(k, side, mood, blink, look)) +
    (old ? k.line(k.disc(-34, -1, 22) + k.disc(34, -1, 22) + 'M-12 0Q0-8 12 0', '#61353c', 5) : '');
  let mouth = k.line('M-14 41Q0 56 14 41', dark, 4.5);
  if (sad.has(mood) || angry.has(mood)) mouth = k.line('M-13 49Q0 38 13 49', dark, 5);
  if (mood === 'bored' || mood === 'think') mouth = k.line('M-9 45H9', dark, 4.5);
  if (mood === 'mean') mouth = k.line('M-14 48Q9 49 18 36', dark, 5.5);
  if (mood === 'wow' || mood === 'wonder') mouth = k.oval(0, 46, 8, 10, dark);
  if (mood === 'fury') mouth = k.path('M-17 52Q0 24 17 52Z', dark);
  if (mood === 'sneeze') mouth = k.oval(1, 47, 14, 13, dark) + k.oval(1, 54, 8, 4, '#e57174');
  if (mood === 'kiss') mouth = k.line('M-5 39Q14 42 3 46Q13 53-4 53', '#b43543', 5);
  if (loud.has(mood))
    mouth = k.at(
      0,
      37,
      k.path('M-22 0Q1 8 22 0Q23 24 0 24Q-20 24-22 0Z', dark) +
        k.path('M-14 19Q-2 6 14 20Q0 29-14 19Z', '#f37674'),
      { sy: mood === 'talk' ? 0.6 + 0.38 * k.swing(u, 6) : 1 + 0.14 * k.swing(u, 4) }
    );
  const muzzle =
    k.oval(0, 35, kind === 'fox' ? 48 : 39, 29, kind === 'bunny' ? '#ffede3' : snout) +
    k.path(
      'M-12 21C-12 14 11 14 12 21Q10 30 0 32Q-9 30-12 21Z',
      kind === 'bunny' || mood === 'sick' ? 'coral' : dark
    ) +
    k.oval(-4, 20, 3.6, 2, '#fffefa', 0.62) +
    mouth +
    (accessory === 'moustache'
      ? k.path('M0 33C-17 27-26 46-42 37Q-26 62 0 44Q27 63 42 37C27 44 14 27 0 33Z', 'steel')
      : '');
  const tears =
    mood === 'cry'
      ? both((side) =>
          k.at(
            side * 40,
            11 + 26 * ((u * 3 + 0.3 * side + 1) % 1),
            k.path('M0-3Q17 17 0 20Q-15 17 0-3Z', 'sky')
          )
        )
      : '';
  const bow =
    accessory === 'bow'
      ? k.at(
          51,
          -57,
          k.path('M0-1Q-36-35-32 1Q-31 26 0 1Q33 26 31-4Q30-34 0-1Z', 'red') +
            k.oval(0, 0, 9, 10, 'coral'),
          { angle: 17 }
        )
      : '';
  return (
    ear(k, u, kind, -1, mood) +
    ear(k, u, kind, 1, mood) +
    face +
    k.at(turn, 0, cheeks + muzzle + eyes + tears + extra) +
    bow +
    hat
  );
}

/**
 * Feet at (x,y), height 300 in local coordinates. The two paws can hold something in common,
 * or each be sent to a different point. Coordinates of the paws are relative to the feet.
 */
export function friend(k, t, kind, x, y, height, options = {}) {
  const [fur, , , shirt] = pets[kind];
  const {
    coat = shirt,
    lean = 0,
    lift = 0,
    shadow = 1,
    look = [0, 0],
    paws = [
      [-67, -76],
      [67, -76],
    ],
    head = 0,
    phase = 0,
    flip = false,
    hold = '',
    chest = '',
    front = '',
    foot = 0,
  } = options;
  const u = k.after(t, phase);
  const step = k.swing(u, 2);
  const top = -194 + 2.7 * step;
  const feet = both((s) =>
    k.at(
      27 * s,
      -18,
      k.oval(0, -1, 23, 21, 'navy') +
        k.oval(s * 5, 5, 27, 13, '#39243d') +
        k.line('M-13 0Q-5-4 3-3', '#825873', 4),
      { angle: s * foot }
    )
  );
  const body =
    k.path('M-57-53Q-64-149 1-157Q68-141 57-40C43-12-47-10-57-53Z', coat) +
    k.path('M-56-57Q-21-19 52-67L57-45Q35-7-42-29Z', '#301e42', 0.16) +
    k.line('M-42-118Q0-93 42-118', '#ffefcc', 9) +
    k.oval(0, -85, 6, 6, '#ffe9b0') +
    k.oval(0, -62, 6, 6, '#ffe9b0') +
    chest;
  const sleeve = both((s) => {
    const [px, py] = paws[s > 0 ? 1 : 0];
    const arm = k.d`M${s * 41}-110Q${s * 72} ${(py - 113) * 0.5} ${px} ${py}`;
    return k.line(arm, k.ink(coat), 34, 0.43) + k.line(arm, coat, 27);
  });
  const fingers = paws
    .map(([px, py]) =>
      k.at(
        px,
        py,
        k.oval(0, 2, 20, 19, '#572539', 0.28) +
          k.oval(0, -1, 19, 18, fur) +
          k.line('M-8 9l2 5M1 9l1 5', '#682c26', 2.4, 0.4)
      )
    )
    .join('');
  const headArt = k.at(0, top, portrait(k, t, kind, { ...options, look }), {
    angle: head + 1.6 * step,
  });
  return (
    k.shadow(x, y, 0.35 * height, shadow * (1 - Math.min(0.65, lift / 180))) +
    k.at(x, y - lift, feet + body + sleeve + headArt + hold + fingers + front, {
      sx: flip ? -1 : 1,
      scale: height / 300,
      angle: lean,
    })
  );
}
