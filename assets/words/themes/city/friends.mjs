import { box, eyes, seal, times, plus } from './paint.mjs';

// The neighbours of the school and the town hall, with ears and uniforms of their own.
const cast = {
  bear: ['#b15b31', 'wood', 'teal'],
  mouse: ['#746782', 'steel', 'plum'],
  rabbit: ['#d5a77e', 'cream', 'coral'],
  fox: ['#bd5322', 'orange', 'blue'],
  panda: ['#332c48', 'paper', 'leaf'],
};

function uniform(k, job, coat, t) {
  const jacket = job === 'doctor' || job === 'lab' ? 'paper' : job === 'judge' ? 'navy' : coat;
  const shirt =
    box(k, 0, 41, 81, 62, 22, jacket, 4) +
    k.path('M-25 16L0 49L25 16Z', 'cream') +
    k.path('M-10 24H10L3 36L9 51L0 58L-9 51L-3 36Z', coat === 'coral' ? 'blue' : 'red');
  switch (job) {
    case 'doctor':
    case 'lab':
      return (
        shirt +
        k.line('M-24 13C-42 61 24 61 13 16M-6 50Q-9 67 22 57V43', 'navy', 3.4) +
        k.oval(22, 41, 7, 7, 'sky') +
        k.oval(22, 40, 4, 4, 'paper')
      );
    case 'judge':
      return (
        shirt + k.path('M-19 25L-25 58L0 64L24 58L16 25Z', 'plum') + k.line('M0 26V58', 'gold', 3)
      );
    case 'worker':
      return (
        shirt +
        box(k, 0, 45, 57, 51, 7, 'blue') +
        box(k, 0, 50, 37, 19, 4, 'sky') +
        k.line('M-19 31V17M19 31V17', 'blue', 10) +
        k.line('M-19 31v1M19 31v1', 'gold', 6)
      );
    case 'courier':
      return (
        shirt +
        k.line('M30 13L-23 71', 'wine', 11) +
        box(k, 17, 50, 35, 23, 4, 'gold', 2) +
        k.line('M4 43L17 53L30 43', '#915026', 3)
      );
    case 'student':
      return (
        shirt +
        k.line('M-32 19L-26 70M32 19L26 70', 'coral', 10) +
        box(k, 0, 56, 35, 23, 6, 'navy') +
        seal(k, 0, 56, 8)
      );
    case 'senior':
      return shirt + k.line('M-33 24Q0 60 33 24', 'cream', 10) + k.line('M-26 57H26', 'paper', 5);
    case 'cashier':
      return (
        shirt +
        box(k, 0, 51, 66, 42, 10, 'teal') +
        box(k, 14, 44, 21, 13, 3, 'paper') +
        k.line('M6 44H19', 'blue', 3)
      );
    case 'clerk':
      return (
        shirt + box(k, 22, 44, 28, 21, 4, 'paper', 1) + k.line('M16 40H26M16 47h14', 'blue', 3)
      );
    case 'chief':
      return shirt + k.path('M16 40L23 34L29 40L36 33V43H16Z', 'paper');
    case 'graduate':
      return shirt + k.line('M-32 24L0 52L32 24', 'gold', 7);
    case 'singer':
      return (
        shirt +
        k.at(0, 34, k.path('M0 0L-21-10V12L0 3L22 11V-10Z', 'pink') + k.oval(0, 0, 6, 6, 'wine'), {
          angle: 7 * k.swing(t),
        })
      );
    default:
      return shirt;
  }
}

function hat(k, job, t) {
  switch (job) {
    case 'chief':
      return (
        box(k, 0, -55, 74, 20, 8, 'navy', 3) +
        k.path('M-26-59L-22-79Q0-86 22-79L26-59Z', 'navy') +
        k.line('M-23-60H23', 'gold', 7)
      );
    case 'worker':
      return (
        k.path('M-44-44C-40-91 39-94 44-44Z', 'gold') +
        k.line('M0-75V-49', '#df8726', 8) +
        k.line('M-41-44H46', 'orange', 11) +
        k.line('M-25-57L-19-64', '#fff9c6', 5)
      );
    case 'courier':
    case 'inspector':
      return (
        k.path('M-46-50Q-49-75-18-75Q35-82 40-51Z', job === 'courier' ? 'blue' : 'navy') +
        k.path('M-44-54H41L56-46Q26-36-44-48Z', 'navy') +
        seal(k, 6, -65, 9)
      );
    case 'doctor':
      return box(k, 0, -59, 61, 35, 10, 'paper', 3) + plus(k, 0, -58, 11, 'red');
    case 'graduate':
      return k.at(
        0,
        -57,
        k.path('M-41-10H40V8Q0-7-41 8Z', 'navy') +
          k.path('M-66-14L0-33L66-14L0 0Z', '#3b3e65') +
          k.line('M0-16L48-10L55 7', 'gold', 4) +
          k.at(55, 7, k.line('M0 0V12', 'gold', 6), { angle: 19 * k.swing(t, 2) }),
        { angle: -6 }
      );
    case 'judge':
      return (
        times(5, (i) => k.oval((i - 2) * 18, -52 + 4 * (i - 2) ** 2, 15, 14, 'steel')) +
        times(4, (i) => k.oval((i - 1.5) * 18, -60 + 4 * (i - 1.5) ** 2, 15, 13, 'paper'))
      );
    default:
      return '';
  }
}

function friend(kind, job = '', expression = '', accent) {
  const [edge, face, dress] = cast[kind];
  return (k, t, pose = '') => {
    // A held object and its two paws share the body's motion. The sleeves go behind it.
    const {
      action = '',
      paws,
      hold = '',
      step,
    } = typeof pose === 'string' ? { action: pose } : pose;
    const coat = accent || dress;
    const lift = 2.2 * k.swing(t, 2);
    const happy = action === 'glad' || expression === 'glad';
    const sad = action === 'worry' || expression === 'worry';
    const ear = (side) => {
      if (kind === 'rabbit')
        return k.at(28 * side, -42, k.oval(0, -15, 14, 30, face) + k.oval(0, -17, 7, 20, 'pink'), {
          angle: side * (20 + 7 * k.swing(t, 2)),
        });
      if (kind === 'fox')
        return k.at(
          side * 35,
          -40,
          k.path('M-20 1L0-38L20 1Z', 'orange') + k.path('M-10-4L0-25L10-4Z', 'wine'),
          { angle: side * 25 }
        );
      const r = kind === 'mouse' ? 26 : 19;
      return (
        k.oval(side * 38, -44, r, r, edge) +
        k.oval(side * 38, -44, r * 0.64, r * 0.65, kind === 'panda' ? 'navy' : 'pink')
      );
    };
    const mask =
      kind === 'panda' ? [-1, 1].map((s) => k.oval(s * 23, -21, 17, 19, '#443347')).join('') : '';
    const glasses = ['lab', 'senior', 'clerk'].includes(job)
      ? k.line(k.disc(-20, -20, 15) + k.disc(20, -20, 15) + 'M-5-20H5', '#343758', 3.6)
      : '';
    const head =
      ear(-1) +
      ear(1) +
      k.oval(1, -15, 53, 45, edge) +
      k.oval(0, -19, 53, 45, face) +
      k.oval(0, -1, 31, 20, kind === 'panda' ? '#f7ddcb' : '#fff0cc') +
      mask +
      k.at(
        0,
        -20,
        eyes(k, t, 20, action === 'left' ? -1 : 1, sad ? 'worry' : happy ? 'glad' : '')
      ) +
      k.path(
        'M-7-7Q0-12 8-7Q8-2 0 1Q-8-2-7-7Z',
        kind === 'rabbit' || kind === 'mouse' ? '#cc5863' : '#38202a'
      ) +
      k.line(
        sad ? 'M-7 10Q0 3 8 10' : action === 'talk' ? 'M-8 6Q-2 17 10 5' : 'M-8 6Q0 12 8 6',
        '#4c2425',
        3
      ) +
      glasses +
      hat(k, job, t);
    const arm = (side) =>
      k.at(side * 30, 33, k.line('M0 0L17 21', coat, 19) + k.oval(20, 25, 11, 11, face), {
        angle:
          side *
          (action === 'wave' && side === 1
            ? -96 + 18 * k.swing(t, 3)
            : action === 'show'
              ? -65
              : 3 * k.swing(t, 2)),
        sx: side,
      });
    const sleeves = paws
      ? paws
          .map(([x, y], i) => {
            const side = i ? 1 : -1;
            const seam = k.d`M${side * 30} 33Q${side * 55} ${(y + 61) / 2} ${x} ${y}`;
            return k.line(seam, k.ink(coat), 21) + k.line(seam, coat, 17);
          })
          .join('')
      : action === 'lift'
        ? ''
        : arm(-1) + arm(1);
    const grip =
      paws
        ?.map(([x, y]) =>
          k.at(
            x,
            y,
            k.oval(1, 2, 12, 12, edge) +
              k.oval(0, 0, 12, 12, face) +
              k.line('M-3 5v4M3 5v4', k.ink(face), 2, 0.6)
          )
        )
        .join('') || '';
    const feet =
      step === undefined
        ? k.oval(-20, 75, 18, 8, '#45364c') + k.oval(20, 75, 18, 8, '#45364c')
        : [-1, 1]
            .map((s) => {
              const advance = s * step;
              const x = 19 * s + 11 * step + 15 * s * Math.max(0, advance);
              const y = 96 - 16 * Math.max(0, advance);
              return (
                k.line(k.d`M${18 * s} 55Q${x} ${45 + 15 * (1 - advance)} ${x} ${y}`, 'navy', 19) +
                k.at(x, y, k.oval(4, 0, 20, 10, '#45364c') + k.line('M-6-4H6', '#989abb', 3), {
                  angle: -24 * advance,
                })
              );
            })
            .join('');
    return (
      feet +
      k.at(
        0,
        lift,
        uniform(k, job, coat, t) +
          sleeves +
          k.at(0, 0, head, { angle: (sad ? -8 : happy ? 7 : 0) + 2.5 * k.swing(t) }) +
          hold +
          grip
      )
    );
  };
}

export const friends = {
  bear: friend('bear'),
  fox: friend('fox'),
  panda: friend('panda'),
  mouse: friend('mouse'),
  rabbit: friend('rabbit'),
  clerk: friend('bear', 'clerk', '', 'blue'),
  chief: friend('panda', 'chief', '', 'navy'),
  worker: friend('bear', 'worker'),
  student: friend('mouse', 'student', '', 'pine'),
  graduate: friend('panda', 'graduate', '', 'navy'),
  professor: friend('fox', 'senior', '', 'pine'),
  scientist: friend('mouse', 'lab'),
  doctor: friend('bear', 'doctor'),
  cashier: friend('rabbit', 'cashier'),
  courier: friend('fox', 'courier'),
  inspector: friend('panda', 'inspector', '', 'blue'),
  judge: friend('bear', 'judge'),
  senior: friend('bear', 'senior', '', 'wine'),
  singer: friend('fox', 'singer', '', 'plum'),
};
