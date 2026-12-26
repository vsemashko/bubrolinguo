/** A small queue pictogram, shared by the ticket and the machine. */
function queue(k, x, y, scale) {
  const person = (dx, dy, tone) =>
    k.at(
      dx,
      dy,
      k.oval(0, -11, 11, 11, tone) + k.path('M-16 18C-17-2 17-2 16 18Q0 24-16 18Z', tone)
    );
  return k.at(
    x,
    y,
    person(-26, 0, '#83cfd1') + person(26, 0, '#83cfd1') + person(0, -5, '#fff9e6'),
    { scale }
  );
}

// The ticket comes out of the slot, the paw pulls it free and its number lights up.
function numberTicket(t, k) {
  const print = k.ramp(t, 0.06, 0.31);
  const reach = k.ramp(t, 0.26, 0.39);
  const take = k.ramp(t, 0.39, 0.59);
  const call = k.hold(t, 0.53, 0.59, 0.87, 0.95);
  const out = k.ramp(t, 0.78, 0.95);
  const screen =
    k.line('M320 0V57M420 0V57', '#64738e', 8) +
    k.solid(k.pill(370, 74, 158, 92, 17), 'navy', 7) +
    k.inset(k.pill(370, 71, 134, 65, 11), '#202543') +
    k.write(call > 0.3 ? '42' : '41', 366, 71, 44, call > 0.3 ? '#98ffba' : '#ffce64') +
    k.burst(370, 74, 71, k.span(t, 0.54, 0.67), { count: 12, tone: 'gold', width: 6 });
  const machine =
    k.solid(k.pill(146, 302, 236, 34, 13), 'navy', 8) +
    k.solid(k.pill(154, 178, 224, 255, 36), 'teal', 15) +
    k.solid(k.pill(146, 172, 221, 255, 34), 'paper', 10) +
    k.line('M48 77Q48 56 72 56H129', '#ffffff', 8) +
    k.inset(k.pill(145, 110, 184, 81, 18), 'navy', 7) +
    queue(k, 109, 113, 1) +
    k.oval(199, 109, 25, 25, '#143444') +
    k.oval(199, 107, 21, 21, print < 1 ? 'gold' : 'leaf') +
    k.line('M189 105l10 10l10-10', '#fffefa', 6) +
    k.inset(k.pill(145, 191, 197, 47, 14), 'teal', 6) +
    k.path(k.pill(145, 190, 170, 18, 8), '#253049') +
    k.line('M72 241h50M72 254h50M72 267h50', '#bc9e84', 6, 0.64);
  const edge = 'l-7-6l-7 6'.repeat(10);
  const paper =
    k.solid('M-70-68H70V67' + edge + 'Z', 'paper', 5) +
    k.path(k.pill(0, -51, 120, 21, 6), 'teal') +
    queue(k, 0, -50, 0.38) +
    k.write('42', 0, 1, 55, 'navy') +
    k.line('M-55 42h8m10 0h8m10 0h8m10 0h8m10 0h8m10 0h8m10 0h8', '#c89563', 4);
  const x = 145 + 148 * take + 228 * out;
  const y = 124 + 134 * print - 42 * take + 230 * out;
  const tilt = 9 * take + 4 * k.shake(t, 0.59, 0.77, 2);
  const ticket = k.at(x, y, paper, { angle: tilt, scale: 1 + 0.27 * take });
  const slip = take === 0 ? k.clip('M0 190H480V360H0Z', ticket) : ticket;
  return (
    k.backdrop('sky', { ground: 279 }) +
    screen +
    k.shadow(153, 315, 154) +
    machine +
    k.oval(224, 241, 7, 7, print < 1 ? 'orange' : 'leaf') +
    (print && out < 1 ? slip : '') +
    (reach && out < 1
      ? k.hand(x + 47 + 342 * (1 - reach), y + 53 + 107 * (1 - reach), 106, {
          pose: 'grab',
          whose: 'rudek',
          angle: -52,
        })
      : '') +
    k.sparkle(405, 189, 19 * k.beat(t, 0.57, 0.76))
  );
}

// The last three fields are empty. The nib and the end of the blue line are the same point.
function application(t, k) {
  const arrive = k.hold(t, 0, 0.11, 0.78, 0.91);
  const fields = [0.11, 0.35, 0.59];
  const end = [130, 109, 149];
  const pen = (x, y) =>
    k.at(
      x,
      y,
      k.oval(18, 3, 28, 5, 'shade', 0.66) +
        k.at(
          0,
          0,
          k.line('M0 0v-12', '#153268', 6) +
            k.solid('M-3-4L-13-37H13L3-4Z', 'steel', 4) +
            k.solid(k.pill(0, -95, 29, 143, 12), 'blue', 5) +
            k.line('M-8-35V-147', '#c1efff', 4, 0.67) +
            k.path(k.pill(0, -36, 30, 9, 3), 'gold') +
            k.path(k.pill(0, -144, 31, 9, 3), 'gold') +
            k.solid(k.pill(0, -172, 16, 19, 4), 'navy', 3) +
            k.line('M10-140h10v45', '#fed366', 7),
          { angle: 45 }
        ) +
        k.hand(52, -52, 105, { whose: 'profesor', pose: 'grab', angle: -58 })
    );
  const point = (i, f) => {
    const turns = 5 + i;
    return [
      -81 + end[i] * f + 4.7 * k.swing(f, turns),
      -17 + 50 * i + (6 + 3.1 * k.swing(f, 3, i / 4)) * k.swing(f, turns, 0.18) + 2 * k.swing(f, 2),
    ];
  };
  const inkOpacity = 1 - k.ramp(t, 0.91, 1);
  let tip = point(0, 0);
  const lines = fields
    .map((start, i) => {
      const f = k.ramp(t, start, start + 0.18);
      if (t >= start) tip = point(i, f);
      else if (i && t > start - 0.06) {
        const u = k.ramp(t, start - 0.06, start);
        tip = [
          k.lerp(tip[0], -81, u),
          k.lerp(tip[1], point(i, 0)[1], u) - 21 * Math.sin(Math.PI * u),
        ];
      }
      const field = k.line(k.pill(0, -17 + 50 * i, 192, 36, 6), '#b2bcca', 3.3);
      if (!f) return field;
      const steps = Math.ceil(80 * f);
      const ink = Array.from({ length: steps + 1 }, (_, j) => {
        const u = Math.min(f, j / 80);
        const [x, y] = point(i, u);
        return k.d`${!j || Math.abs(u - 0.46) < 0.02 ? 'M' : 'L'}${x} ${y}`;
      }).join('');
      return field + k.line(ink, '#3064ba', 4.7, inkOpacity);
    })
    .join('');
  const photo = k.at(
    -68,
    -81,
    k.path(k.pill(0, 0, 62, 62, 9), 'sky') +
      k.clip(
        k.pill(0, 0, 62, 62, 9),
        k.bird(2, 34, 53, { tone: 'gold', blink: k.beat(t, 0.8, 0.88) })
      )
  );
  const finished = k.ramp(t, 0.76, 0.83);
  const paper =
    k.path(k.pill(0, 3, 229, 270, 5), 'paper') +
    photo +
    k.line('M-18-94H81M-18-72H48', '#6892a4', 9) +
    k.line('M-89 116H-46M-31 116H11', '#bcc0c3', 5) +
    lines +
    k.at(0, 0, k.check(80, 113, 20, 'leaf', finished), { opacity: inkOpacity });
  const clip =
    k.oval(0, -140, 23, 23, 'steel') +
    k.oval(0, -149, 7, 7, 'navy') +
    k.solid(k.pill(0, -127, 123, 32, 8), 'steel', 5) +
    k.line('M-50-134h94', '#ffffff', 5);
  return (
    k.backdrop('rose', { ground: 0 }) +
    k.at(
      206,
      184,
      k.path(k.pill(6, 7, 269, 310, 25), '#731c3b', 0.24) +
        k.solid(k.pill(0, 0, 269, 310, 25), 'teal', 10) +
        k.path(k.pill(0, 8, 232, 272, 6), '#d0bfa5') +
        paper +
        clip +
        (arrive ? pen(tip[0] + 410 * (1 - arrive), tip[1] - 38 * (1 - arrive)) : ''),
      { angle: -6 }
    )
  );
}

// The locker swings open. The parcel comes towards us and leaves an empty compartment.
function parcel(t, k) {
  const ok = k.hold(t, 0.07, 0.13, 0.86, 0.94);
  const open = k.hold(t, 0.13, 0.34, 0.79, 0.97);
  const reach = k.ramp(t, 0.29, 0.43);
  const lift = k.ramp(t, 0.43, 0.67);
  const leave = k.ramp(t, 0.72, 0.88);
  const locker = (x, y, w, h) =>
    k.at(
      x,
      y,
      k.path(k.pill(0, 0, w, h, 4), 'gold') +
        k.line(k.d`M${8 - w / 2} ${5 - h / 2}h${w - 16}`, '#fff2ad', 3, 0.72) +
        k.oval(w / 2 - 13, 1, 5, 5, '#8e531f') +
        k.oval(w / 2 - 14, 0, 3.8, 3.8, '#fff5cd')
    );
  const van =
    k.path('M185 67H233L251 80V91H185Z', 'navy') +
    k.path('M230 71H234L245 80H230Z', '#d4f4ff') +
    k.path(k.pill(203, 73, 46, 26, 4), 'teal') +
    k.line('M165 70h32M173 79h18', '#fffbed', 4) +
    [196, 237].map((x) => k.oval(x, 91, 8, 8, 'navy') + k.oval(x, 91, 3, 3, 'paper')).join('');
  const bank =
    k.solid(k.pill(222, 304, 339, 29, 7), 'navy', 6) +
    k.solid(k.pill(223, 174, 352, 275, 14), '#a35422', 8) +
    [76, 139, 202, 265].map((y) => locker(94, y, 79, 59)).join('') +
    locker(216, 76, 157, 59) +
    van +
    locker(216, 265, 157, 59) +
    locker(346, 76, 95, 59) +
    locker(346, 265, 95, 59) +
    k.path(k.pill(346, 170, 95, 121, 5), 'navy') +
    k.path(k.pill(346, 145, 73, 53, 6), '#14354c') +
    k.line('M320 190h6m14 0h6m14 0h6M320 207h6m14 0h6m14 0h6', '#d2ecff', 9) +
    k.check(346, 145, 26, '#78efab', ok) +
    k.solid(k.pill(222, 40, 377, 33, 12), 'navy', 7) +
    k.line('M51 34h134', '#8ba1c1', 5) +
    k.inset(k.pill(216, 170, 157, 121, 4), '#262341', 9) +
    k.path('M138 230L160 205H269L294 230Z', '#515071');
  const hinge = Math.PI * 0.68 * open;
  const edge = 138 + 156 * Math.cos(hinge);
  const side = 18 * Math.sin(hinge);
  const door =
    k.solid(
      k.d`M138 110L${edge} ${110 - side}V${230 + side}L138 230Z`,
      edge < 138 ? 'orange' : 'gold',
      5
    ) +
    k.line(k.d`M138 113L${edge} ${113 - side}`, '#fff2ad', 4) +
    k.oval(edge - 13 * Math.cos(hinge), 170, 6 * Math.abs(Math.cos(hinge)), 6, 'navy') +
    k.line('M138 123v25M138 192v25', 'steel', 8);
  const box =
    k.path('M-65-32L-25-52L65-40V35L27 52L-65 41Z', 'wood') +
    k.path('M-65-32L-25-52L65-40L27-20Z', '#ffde96') +
    k.path('M27-20L65-40V35L27 52Z', '#a85228') +
    k.path('M-65-32L27-20V52L-65 41Z', '#e7a35a') +
    k.path('M-29-27L11-47L29-45L-11-25V1L-16-3L-21 0L-25-4L-29-1Z', 'cream') +
    k.line('M-63-31L24-20', '#fff3b7', 2.8, 0.83) +
    k.at(
      -32,
      18,
      k.path(k.pill(0, 0, 47, 24, 2), 'paper') +
        k.line('M-17-6v10M-5-6v10M0-6v10M15-6v10', '#4e4350', 2) +
        k.line('M-12-5v10M8-5v10', '#4e4350', 4),
      { angle: 7 }
    ) +
    k.line('M9 34V15M4 20l5-6l5 8M2 39l13 2', '#93411e', 3.3);
  const x = 216 + 88 * lift + 298 * leave;
  const y = 173 - 18 * k.beat(t, 0.43, 0.59) + 79 * lift + 80 * leave;
  const scale = 0.94 + 0.63 * lift;
  const parcel = k.at(x, y, box, { scale, angle: -5 * lift });
  return (
    k.backdrop('sky', { ground: 286, to: 'lilac', by: 0.44 }) +
    k.shadow(226, 319, 204) +
    bank +
    (open && leave < 1 ? parcel : '') +
    door +
    (reach && leave < 1
      ? k.hand(
          x + 41 * scale + 309 * (1 - reach),
          y + 18 * scale + 126 * (1 - reach),
          84 + 30 * lift,
          { pose: 'grab', whose: 'dzejson', angle: -60 }
        )
      : '') +
    k.sparkle(423, 114, 17 * k.beat(t, 0.51, 0.74))
  );
}

export const pictures = {
  'pobrać numerek': { ms: 4600, still: 0.665, draw: numberTicket },
  'wypełnić wniosek': { ms: 5300, still: 0.695, draw: application },
  'odebrać paczkę z paczkomatu': { ms: 5200, still: 0.665, draw: parcel },
};
