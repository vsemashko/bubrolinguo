import { both, box, cream, ink, rect, blossom } from './brush.mjs';

// The same household in all six hundreds. Their hair, glasses and coats stay recognisable.
const family = {
  son: ['#ffc48d', '#75372a', 'teal', 'crop'],
  daughter: ['#fac092', '#773725', 'coral', 'pigtails'],
  boy: ['#df9161', '#382333', 'gold', 'curls'],
  girl: ['#ffce99', '#a63c27', 'leaf', 'bob'],
  mother: ['#ffc08b', '#8c3429', 'plum', 'bun'],
  father: ['#fab074', '#75372a', 'blue', 'beard'],
  husband: ['#fab074', '#75372a', 'blue', 'beard'],
  woman: ['#c67a51', '#402032', 'coral', 'curls'],
  man: ['#9e563a', '#331c23', 'teal', 'crop'],
  gran: ['#ffbb86', '#eedfd2', 'pine', 'bun'],
  grandpa: ['#ce8358', '#e9d8bd', 'wine', 'beard'],
  clerk: ['#ffbe87', '#713925', 'navy', 'bob'],
  doctor: ['#cc7643', '#382336', 'paper', 'bun'],
  chief: ['#ffba80', '#583123', 'navy', 'crop'],
  baby: ['#ffc788', '#923a20', 'sky', 'curl'],
};

function eye(k, x, t, act, offset) {
  if (act === 'cry') {
    return k.at(x, 0, k.line('M-9-9L5 0L-9 7', ink, 5), { sx: x < 0 ? 1 : -1 });
  }
  const shut = k.beat(k.after(t, offset), 0.06, 0.12) + k.beat(k.after(t, offset), 0.72, 0.76);
  if (act === 'sleep' || shut > 0.6) return k.line(k.d`M${x - 10} 2q10 10 20 0`, ink, 4.7);
  if (act === 'beam' || act === 'laugh') return k.line(k.d`M${x - 10} 5q10-16 20 0`, ink, 5);
  const look = act === 'think' ? -4 : act === 'read' ? 4 : 0;
  return k.at(
    x,
    0,
    k.oval(0, 0, 12.6, 15, cream) +
      k.oval(1.6, look, 10.4, 12.7, ink) +
      k.oval(2, look + 6, 5.8, 4, '#844827', 0.78) +
      k.oval(-2, look - 5.3, 4.2, 4.4, '#ffffff') +
      k.oval(5.5, look + 2, 1.9, 2.1, cream) +
      k.line('M-12-5Q-10-16 0-16Q10-16 13-6', ink, 3.8),
    { sy: 1 - shut }
  );
}

/** Expressive eyes and mouth, centred on the eye line. */
export function expression(k, t, act, offset = 0) {
  const sad = act === 'sad' || act === 'afraid' || act === 'angry' || act === 'cry';
  const ask = act === 'ask' || act === 'wow' || act === 'panic';
  const laugh = act === 'laugh' || act === 'cheer';
  const open =
    act === 'cry'
      ? 10 + 4 * k.swing(t, 4)
      : act === 'talk' || act === 'wave'
        ? 5 + 3 * k.swing(t, 8, offset)
        : laugh
          ? 9
          : ask
            ? 7
            : 0;
  const mouth = open
    ? k.oval(0, 24, ask ? 7 : 11, open, ink) +
      k.oval(0, 24 + open * 0.52, ask ? 4 : 6.5, open * 0.36, '#fa8582')
    : k.line(
        sad
          ? 'M-10 27Q0 16 10 27'
          : act === 'think' || act === 'read'
            ? 'M-6 25L6 23'
            : act === 'sleep'
              ? 'M-6 21Q0 26 6 21'
              : 'M-11 20Q0 33 11 20',
        ink,
        4
      );
  return (
    both(
      (s) =>
        k.oval(s * 41, 14, 11, 6.6, '#ff746d', 0.65) +
        eye(k, s * 25, t, act, offset) +
        k.at(s * 26, -22 - (ask && s < 0 ? 5 : 0), k.line('M-8 1Q0-3 8 1', ink, 3.7, 0.84), {
          angle: act === 'angry' ? -25 * s : sad ? 27 * s : ask ? 12 * s : 0,
        })
    ) +
    k.path('M-3 7Q0 5 4 7Q2 12-3 10Z', '#ba5433', 0.53) +
    mouth
  );
}

const spectacles = (k) =>
  both(
    (s) => k.oval(25 * s, 0, 19, 18, '#d7faff', 0.18) + k.line(k.disc(25 * s, 0, 19), 'navy', 3.6)
  ) + k.line('M-6-4Q0-7 6-4M-44-4L-55-8M44-4L55-8', 'navy', 4);

function head(k, t, name, act, offset) {
  const [skin, hair, , style] = family[name];
  const bun = style === 'bun';
  const curls = style === 'curls';
  const beard = style === 'beard';
  const tufts = style === 'pigtails';
  const baby = style === 'curl';
  const back =
    (bun ? k.oval(16, -54, 29, 25, hair) : '') +
    (style === 'bob' || bun || tufts ? rect(k, 0, -6, 125, 104, 42, hair) : '') +
    (curls
      ? both((s) => k.oval(39 * s, -19, 30, 39, hair) + k.oval(36 * s, 7, 30, 30, hair))
      : '') +
    (tufts
      ? both((s) =>
          k.at(s * 50, -24, k.oval(s * 10, 3, 17, 20, hair) + k.oval(s * 6, -1, 6, 8, 'gold'), {
            angle: s * 9 * k.swing(t, 3),
          })
        )
      : '');
  const fringe = baby
    ? k.line('M0-42Q-12-63 7-64Q18-63 10-53', hair, 6)
    : k.path(
        'M-55-4C-72-60-24-69 7-63C34-69 68-45 54-7Q43-8 37-30Q17-17-20-24Q-36-26-37-23Q-42-9-55-4Z',
        hair
      ) +
      k.path('M-38-37Q-29-53 4-50Q-8-39-38-37Z', cream, 0.19) +
      (curls
        ? both((s) => k.oval(36 * s, -40, 24, 22, hair) + k.oval(16 * s, -53, 21, 17, hair))
        : '') +
      (style === 'crop'
        ? k.path('M-36-43Q-38-66-56-67Q-34-72-11-55Q-2-77 11-71L10-51Z', hair)
        : '') +
      (tufts ? blossom(k, -41, -30, 14, 'pink') : '');
  return (
    back +
    both((s) => k.oval(s * 53, 4, 11, 13, skin) + k.oval(s * 55, 5, 5, 7, '#c45b42', 0.42)) +
    k.oval(0, 0, 54, 49, k.ink(skin)) +
    k.oval(-1, -3, 54, 49, skin) +
    (beard
      ? k.path('M-53 1Q-43 21-25 16L25 16Q42 22 53 1Q52 55 0 52Q-51 52-53 1Z', hair) +
        k.oval(0, 24, 20, 12, skin)
      : '') +
    fringe +
    k.at(2, 0, expression(k, t, act, offset)) +
    (['gran', 'grandpa', 'chief', 'clerk', 'husband'].includes(name) ? spectacles(k) : '')
  );
}

function suit(k, name, tone) {
  if (name === 'doctor')
    return (
      k.path('M-18 12L0 50L18 12Z', 'teal') +
      k.line('M-21 7Q-22 41-9 37Q8 31 16 43', 'navy', 4) +
      k.oval(16, 44, 7, 7, 'steel')
    );
  if (name === 'chief' || name === 'clerk')
    return k.path('M-19 8L0 52L19 8Z', 'paper') + k.path('M-5 16L5 16L8 38L0 49L-8 38Z', 'coral');
  return (
    k.line('M-18 18Q0 36 18 18', cream, 5, 0.78) +
    k.line('M-30 52Q0 61 30 52', k.ink(tone), 5, 0.32)
  );
}

/** Drawn in a square of side 200, with both shoes on y=100. */
export function person(k, t, name, act = 'smile', offset = 0) {
  const [skin, , tone] = family[name];
  const child = ['son', 'daughter', 'girl', 'boy', 'baby'].includes(name);
  const stride = act === 'walk' ? k.swing(t, 5) : act === 'run' ? k.swing(t, 7) : 0;
  const jump =
    act === 'cheer' || act === 'laugh' ? k.beat(t, 0.18, 0.48) + 0.6 * k.beat(t, 0.57, 0.81) : 0;
  const bob = 2 * k.swing(t, 2, offset) - Math.abs(stride) * 5 - 13 * jump;
  const lean =
    act === 'sleep'
      ? 12 + 4 * k.swing(t, 2)
      : act === 'think'
        ? -12 + 3 * k.swing(t, 1)
        : act === 'ask'
          ? -8 * k.swing(t, 2)
          : act === 'no'
            ? 9 * k.swing(t, 4)
            : act === 'sad'
              ? 7
              : act === 'wow'
                ? -5
                : 3 * k.swing(t, 2, offset);
  const leg = (s) =>
    act === 'sit'
      ? k.at(
          s * 16,
          51,
          k.line('M0 0L13 6L20 21', 'navy', 19) +
            k.oval(25, 21, 15, 12, tone) +
            k.line('M17 28H32', cream, 4),
          { sx: s, angle: s * 6 * k.swing(t, 3) }
        )
      : k.at(
          s * 17,
          51,
          k.line('M0 0L0 39', 'navy', 19) +
            box(k, 2, 41, 28, 14, 7, name === 'doctor' ? 'blue' : tone, 4) +
            k.line('M-8 44H12', cream, 3, 0.79),
          {
            angle: s * (act === 'run' ? 45 : 30) * stride,
            sy: (act === 'sit' ? 0.55 : 1) - 0.07 * Math.abs(stride),
          }
        );
  const arm = (s) => {
    if (act === 'pray') {
      return k.at(
        0,
        0,
        k.line('M30 22Q46 60 8 37', tone, 20) +
          k.line('M21 31L17 48', cream, 4) +
          k.oval(7, 28, 8, 17, skin) +
          k.line('M1 21V40', '#c07248', 2.5),
        { sx: s }
      );
    }
    if (act === 'lift') {
      return k.at(
        0,
        0,
        k.line('M30 22Q105 28 50-100', tone, 22) +
          k.line('M52-76L69-82', cream, 5) +
          k.oval(50, -101, 16, 13, skin),
        { sx: s }
      );
    }
    if (act === 'self' && s > 0) {
      const tap = 4 * k.swing(t, 3);
      return (
        k.line('M28 20Q55 48 19 39', tone, 21) +
        k.line('M26 30L23 47', cream, 4) +
        k.at(
          tap,
          0,
          k.oval(14, 36, 12, 12, skin) +
            k.line('M12 32L-2 23', skin, 10) +
            k.line('M-3 21L2 25', cream, 2.7, 0.67)
        )
      );
    }
    const raised =
      act === 'cheer' || act === 'laugh' || act === 'panic' || (act === 'wave' && s > 0);
    const turn = raised
      ? 116 + 13 * k.swing(t, 5)
      : act === 'ask'
        ? 96 + 9 * k.swing(t, 2)
        : act === 'hold'
          ? 74
          : (act === 'point' || act === 'talk') && s > 0
            ? 93 + 10 * k.swing(t, 3)
            : act === 'think' || act === 'read'
              ? -28
              : act === 'sit'
                ? 36
                : 18 - stride * 45;
    if (raised)
      return k.at(
        s * 30,
        19,
        k.line('M0 0Q35 12 55-12', tone, 19) +
          k.line('M44-10L55 0', cream, 4) +
          k.oval(60, -18, 11, 13, skin) +
          k.oval(53, -25, 6, 6, skin),
        { sx: s, angle: s * (90 - turn) }
      );
    return k.at(
      s * 30,
      19,
      k.line('M0 0Q4 17 0 33', tone, 20) +
        k.line('M-6 25H6', cream, 3.5, 0.77) +
        k.oval(0, 37, 11, 12, skin) +
        k.oval(-8, 34, 5, 7, skin),
      { angle: -s * turn }
    );
  };
  const yes = act === 'yes' ? 5 * k.swing(t, 4) : 0;
  if (name === 'baby')
    return k.at(
      0,
      bob,
      k.oval(0, 27, 64, 68, 'sky') +
        k.path('M-59 5Q-25 34 54 7C61 74 8 103-19 88Q-69 70-59 5Z', 'paper') +
        k.path('M62 15Q19 27-48 61Q-5 128 46 71Q61 51 62 15Z', 'sky') +
        k.line('M-34 61Q-15 51 24 40', cream, 5, 0.75) +
        k.at(0, -29 + yes, head(k, t, name, act, offset), { angle: lean, scale: 1.04 })
    );
  return k.at(
    0,
    bob,
    both(leg) +
      k.path('M-34 60Q-44 4 0 0Q44 4 34 60Q0 72-34 60Z', tone) +
      k.path('M28 34Q39 53 33 61Q7 71-27 63Q18 61 28 34Z', k.ink(tone), 0.48) +
      suit(k, name, tone) +
      both(arm) +
      k.at(
        act === 'no' ? 7 * k.swing(t, 4) : 0,
        -30 + yes,
        head(k, t, name, act === 'pray' ? 'sleep' : act, offset),
        {
          angle: lean,
          scale: child ? 1.05 : 0.93,
        }
      )
  );
}

export function pet(k, t, name, act = 'smile') {
  const cat = name === 'cat';
  const fur = cat ? 'orange' : 'wood';
  const sleep = act === 'sleep';
  const tail = k.at(
    -42,
    52,
    k.line('M0 4Q-51-1-41-38', cat ? 'orange' : 'wood', 17) + k.line('M-42-33l3-12', 'cream', 17),
    { angle: (sleep ? 6 : 23) * k.swing(t, 5) }
  );
  const ear = (s) =>
    k.at(
      s * 42,
      -29,
      cat
        ? k.path('M-22 4L-12-45Q-10-52-5-49L26-5Z', fur) + k.path('M-13-7L-8-33L9-8Z', 'pink')
        : k.path('M-24-11C-6-34 18-31 25-11C47 60 17 79-2 42Q-20 8-24-11Z', '#733421') +
            k.line('M11-11Q25 23 14 35', '#ac5429', 6),
      { sx: s, angle: s * 6 * k.swing(t, 3) }
    );
  return (
    tail +
    k.oval(0, 48, 53, 44, fur) +
    k.oval(9, 53, 34, 31, 'cream') +
    both((s) => k.oval(s * 29, 84, 21, 13, 'cream')) +
    k.at(
      0,
      -15 + 3 * k.swing(t, 2),
      both(ear) +
        k.oval(0, 0, 61, 56, fur) +
        (cat
          ? k.path('M-17-53Q-12-18-5-44Q-1-11 4-45Q11-19 18-53Z', '#b94c1c')
          : k.path('M-7-55Q6-15-14 3L21 6Q6-12 15-54Z', 'cream')) +
        k.oval(4, 26, 32, 23, 'cream') +
        expression(k, t, act) +
        k.path('M-5 11Q-2 6 10 10Q11 18 3 18Q-2 18-5 11Z', ink) +
        (cat
          ? both((s) => k.at(s * 40, 24, k.line('M0-3l29-6M3 4l29 8', ink, 3), { sx: s }))
          : k.at(1, 37, k.path('M-7-5V3Q0 19 8 3V-5Z', 'coral'), {
              sy: sleep ? 0 : 1 + 0.2 * k.swing(t, 6),
            })),
      { angle: sleep ? 12 : 6 * k.swing(t, 2) }
    )
  );
}
