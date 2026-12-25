/** Unit 2: soon, late or already. Eight verbs and adverbs, each one a small scene from a day. */

const rad = Math.PI / 180;
const eye = '#33202a';
const brew = '#6b3820';
const range = (count) => Array.from({ length: count }, (_, i) => i);

/** The outline of a soft tube through [x, y, half its width]: a sleeve, a tail, an arm. */
function tube(k, points, ends = [1, 1]) {
  const at = (i) => points[Math.max(0, Math.min(points.length - 1, i))];
  // A smooth way through all points, five steps from one to the next.
  const curve = (i, u) =>
    [0, 1, 2].map((c) => {
      const [a, b, d, e] = [at(i - 1)[c], at(i)[c], at(i + 1)[c], at(i + 2)[c]];
      return b + 0.5 * u * (d - a + u * (2 * a - 5 * b + 4 * d - e + u * (3 * (b - d) + e - a)));
    });
  const way = points.slice(1).flatMap((_, i) => range(5).map((s) => curve(i, s / 5)));
  way.push(points.at(-1));
  const bones = way.map(([x, y, w], i) => {
    const [a, b] = [way[Math.max(0, i - 1)], way[Math.min(way.length - 1, i + 1)]];
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    return { x, y, w, dx: (b[0] - a[0]) / far, dy: (b[1] - a[1]) / far };
  });
  // A point beside a bone: `along` its way and `out` to its left, in half widths.
  const beside = ({ x, y, w, dx, dy }, along, out) => [
    x + w * (along * dx + out * dy),
    y + w * (along * dy - out * dx),
  ];
  const cap = (bone, side, round) =>
    [0.8, 0, -0.8].map((a) => beside(bone, side * round * Math.cos(a), side * Math.sin(a)));
  const ring = [
    ...bones.map((bone) => beside(bone, 0, 1)),
    ...cap(bones.at(-1), 1, ends[1]),
    ...[...bones].reverse().map((bone) => beside(bone, 0, -1)),
    ...cap(bones[0], -1, ends[0]),
  ];
  const middle = (i) => {
    const [[a, b], [c, d]] = [ring[i % ring.length], ring[(i + 1) % ring.length]];
    return k.d`${(a + c) / 2} ${(b + d) / 2}`;
  };
  const bends = ring.map(([x, y], i) => k.d`Q${x} ${y} ` + middle(i));
  return `M${middle(ring.length - 1)}${bends.join('')}Z`;
}

/** A mug h high around its foot. A broken one has lost the left half of its rim. */
function mug(k, h, { broken = false, empty = false } = {}) {
  const p = (x, y) => k.d`${x * h} ${y * h}`;
  const rim = broken
    ? `M${p(-0.47, -0.36)}L${p(-0.31, -0.53)}L${p(-0.2, -0.33)}L${p(-0.02, -0.56)}L${p(0.07, -0.47)}L${p(0.22, -0.84)}L${p(0.34, -0.78)}L${p(0.5, -0.96)}`
    : `M${p(-0.5, -1)}L${p(0.5, -1)}`;
  const left = broken
    ? `${p(-0.44, 0)} ${p(-0.47, -0.2)} ${p(-0.47, -0.36)}`
    : `${p(-0.46, 0)} ${p(-0.5, -0.45)} ${p(-0.5, -1)}`;
  const body = `${rim}C${p(0.5, -0.45)} ${p(0.46, 0)} ${p(0.32, 0)}L${p(-0.32, 0)}C${left}Z`;
  const inside = `M${p(-0.45, -0.3)}L${p(-0.38, -0.62)}L${p(-0.24, -0.55)}L${p(-0.13, -0.74)}L${p(0.02, -0.66)}L${p(0.14, -0.92)}L${p(0.5, -0.98)}L${p(0.5, -0.3)}Z`;
  const band = `M${p(-1, -0.6)}Q${p(0, -0.46)} ${p(1, -0.6)}L${p(1, -0.34)}Q${p(0, -0.2)} ${p(-1, -0.34)}Z`;
  const handle = `M${p(0.46, -0.78)}C${p(0.88, -0.9)} ${p(0.9, -0.22)} ${p(0.44, -0.28)}`;
  return (
    k.line(handle, '#2a848b', 0.15 * h) +
    (broken ? k.path(inside, '#1d626b') : '') +
    k.solid(body, 'teal', 0.09 * h) +
    k.clip(body, k.path(band, 'paper')) +
    (broken
      ? ''
      : k.oval(0, -h, 0.5 * h, 0.12 * h, '#8adccd') +
        k.oval(0, -0.985 * h, 0.42 * h, 0.085 * h, empty ? '#2a848b' : brew) +
        k.line(
          `M${p(-0.34, -0.8)}Q${p(-0.36, -0.5)} ${p(-0.27, -0.22)}`,
          '#ffffff',
          0.055 * h,
          0.7
        ))
  );
}

/** What the birds talk about: a cat that is quite pleased with itself, and a mug in two halves. */
function gossip(k) {
  const crack = 'L-5-39L6-28L-4-13L2 2';
  const half = (way, band) => k.solid(way, 'teal', 4) + k.path(band, 'paper');
  return {
    cat:
      k.solid(
        'M-37-6L-39-33Q-37-41-30-38L-15-27Q0-31 15-27L30-38Q37-41 39-33L37-6C37 19 20 30 0 30C-20 30-37 19-37-6Z',
        'orange',
        5
      ) +
      k.path('M-33-31L-31-17L-21-25ZM33-31L31-17L21-25Z', '#ffc2a0') +
      k.oval(0, 15, 17, 11.5, '#fff3dc') +
      k.path('M-23-3H-6A8.5 8.5 0 0 1-23-3ZM23-3H6A8.5 8.5 0 0 0 23-3Z', eye) +
      k.line('M-25-4H-5M25-4H5', '#7d2f16', 4) +
      k.path('M-5 7H5L0 12Z', '#7d2f16') +
      k.line('M0 12Q-5 19-10 16M0 12Q5 19 10 16', '#7d2f16', 3),
    what: k.question(0, 0, 31, 'blue'),
    mug:
      k.at(-5, 27, half(`M-28-54H3${crack}H-14C-25 2-28-20-28-54Z`, 'M-28-38H-5L4-29L0-21H-27Z'), {
        angle: -9,
      }) +
      k.at(
        6,
        27,
        k.line('M22-45C46-51 46-11 20-15', '#2a848b', 9) +
          half(`M4-54${crack}H14C25 2 28-20 28-54Z`, 'M-4-38H28L27-21H1L6-28Z'),
        { angle: 11 }
      ),
    no: k.exclaim(0, 0, 31, 'coral'),
  };
}

/** A ladybird around its feet, looks to the right. `fly` lifts its red shell and spreads the wings. */
function ladybird(k, t, fly) {
  const wing = (angle) =>
    k.at(-2, -22, k.oval(-16, -9, 22, 9.5, '#ffffff', 0.85), {
      angle: angle + 14 * fly * k.swing(t, 90),
      scale: fly,
    });
  const shell =
    k.solid('M-37-16C-38-34-24-44-11-44C3-44 11-31 10-16Z', 'red', 4) +
    k.path(k.disc(-23, -25, 4.6) + k.disc(-11, -34, 4.4) + k.disc(-3, -23, 4.4), eye) +
    k.line('M-28-31Q-23-38-16-40', '#ffffff', 3.4, 0.7);
  return (
    k.line('M-12-3l-4 6M1-3v7M13-3l4 6', eye, 4) +
    wing(52) +
    wing(18) +
    k.path(k.disc(25, -11, 10), eye) +
    k.line('M28-19Q30-28 37-29M23-20Q22-29 28-33', eye, 3) +
    k.path('M-20-3C-18-13-8-18 2-18C12-18 20-12 21-3Z', eye) +
    k.at(14, -14, k.at(0, 28, shell), { angle: 24 * fly }) +
    k.oval(28.5, -13.5, 3.4, 4, '#ffffff') +
    k.oval(29.5, -13, 1.7, 2.2, eye)
  );
}

/** A duck h high around its feet, looks to the right. `step` -1…1 waddles. */
function duck(k, h, tone, step, { look = 0, open = 0 } = {}) {
  const foot = (x, far) =>
    k.line(k.d`M${x} -16L${x + 7 * far} ${-3 - 5 * Math.max(0, far)}h11`, '#e0761f', 6.5);
  const bill = (angle) =>
    k.at(47, -79, k.path('M-3-8C10-9 22-5 23 0C22 4 8 6-3 5Z', 'orange'), { angle });
  return k.at(
    0,
    0,
    foot(-9, -step) +
      foot(8, step) +
      k.solid(
        'M-42-36C-58-44-64-60-58-68C-49-61-40-58-29-58C-19-62-4-64 6-60C11-66 8-73 6-79C3-95 15-105 30-104C46-103 55-91 53-78C51-68 45-63 43-54C41-28 25-11-3-11C-27-11-40-22-42-36Z',
        tone,
        [5, 6]
      ) +
      k.path(
        'M-32-44C-22-55 4-52 13-41C9-25-12-19-26-28C-32-32-34-38-32-44Z',
        tone === 'paper' ? '#efd6b0' : '#dc982c',
        0.9
      ) +
      k.oval(32 + 4 * look, -84 - 4 * look, 5, 6.2, eye) +
      k.oval(33.6 + 4 * look, -86.4 - 4 * look, 1.8, 1.8, '#ffffff') +
      k.oval(25, -73, 6, 4.2, '#ff8f78', 0.6) +
      (open ? bill(16 * open) : '') +
      bill(-9 * open),
    { angle: 5 * step, scale: h / 100 }
  );
}

export const pictures = {
  // The moment when the head is still looking for the way out. First the bristles, then the eyes,
  // then all of him, and the wool crackles.
  założyć: {
    ms: 6200,
    still: 0.47,
    draw(t, k) {
      const back = 1 - k.ramp(t, 0.91, 0.985);
      const tips = k.ramp(t, 0.07, 0.13) * back;
      const eyes = k.pop(t, 0.22, 0.33) * back;
      const all = k.pop(t, 0.56, 0.65) * back;
      const stuck = k.hold(t, 0.32, 0.36, 0.53, 0.57);
      const strain = stuck * k.swing(t, 26) + 2.4 * k.shake(t, 0.57, 0.73, 4);
      // The way of the collar over the head: at the bristles, under the eyes, around the neck.
      const collar =
        44 +
        20 * tips +
        57 * eyes +
        57 * Math.min(1.03, all) +
        1.2 * strain -
        5 * k.beat(t, 0.5, 0.57);
      const wide = 45 + 37 * eyes - 18 * all;
      const cx = 239 + 6 * k.swing(t, 5) * (1 - eyes);
      const down = 0.12 * tips + 0.42 * eyes + 0.46 * all;

      const [act, phase, gaze] =
        t < 0.62
          ? ['rest', (t + 0.38) % 1, 0.9 * k.swing(t, 5, 0.4)]
          : ['correct', k.span(t, 0.62, 0.93), 0];
      const boar = k.actor('dzejson', act, phase, {
        x: 245,
        y: 369 - 16 * tips,
        height: 308,
        shadow: 0,
        gaze: { x: gaze, y: 0.1 },
      });
      // As long as he is stuck his snout pushes the collar out, and his ear is squeezed out beside it.
      const [out, free] = [Math.min(1, eyes), Math.max(0, Math.min(1, all))];
      const jam = Math.max(0, out) * (1 - free);
      const [l, r] = [cx - wide, cx + wide + 32 * jam];
      const [mid, half] = [(l + r) / 2, (r - l) / 2];
      const rim = 0.19 * wide;
      // What one sees of him: his bristles over the collar, then his eyes, then all of his face.
      const flare = 14 * tips + 46 * out;
      const seen =
        k.d`M${l} ${collar + 10 * free}L${l - 2 * jam} ${collar + 34 * jam + 10 * free}` +
        k.d`L${l - 26 * jam - 2 * free} ${collar + 30 * jam + 10 * free}` +
        k.d`Q${l - 0.6 * flare} ${collar - 4} ${l - flare} ${collar - 44}V-60` +
        k.d`H${r + 8 * out + 76 * free}V${collar - 44 + 14 * free}` +
        k.d`C${r + 6 * out + 53 * free} ${collar - 20 + 22 * free} ${r + 42 * free} ${collar + 17 * free} ${r} ${collar + 12 * free}` +
        k.d`Q${mid} ${collar + 2 * rim} ${l} ${collar + 10 * free}Z`;

      // The knitting: from the collar around the head to the shoulders, and down to the hem.
      const base = collar + 25;
      const shoulder = k.lerp(192, 216, down);
      const hem = k.lerp(254, 288, Math.min(1.1, all));
      const up = 1 - k.ramp(collar, 60, 158);
      const [puff, high] = [k.lerp(12, 44, up), k.lerp(14, 78, up)];
      const body = k.d`M${l - 5} ${base}C${l - 5 - puff} ${base + 4} 143 ${shoulder - high} 142 ${shoulder + 10}V${hem}Q240 ${hem + 14} 338 ${hem}V${shoulder + 10}C337 ${shoulder - high} ${r + 5 + puff} ${base + 4} ${r + 5} ${base}Z`;
      const edge = k.d`M141 ${hem - 3}Q240 ${hem + 11} 339 ${hem - 3}L336 ${hem + 18}Q240 ${hem + 32} 144 ${hem + 18}Z`;
      const neck = k.d`M${l} ${collar}Q${mid} ${collar + 2 * rim} ${r} ${collar}L${r + 7} ${base + 5}Q${mid} ${base + 2 * rim + 9} ${l - 7} ${base + 5}Z`;
      const ribs = [-0.82, -0.56, -0.28, 0, 0.28, 0.56, 0.82].map((u) => {
        const bow = rim * (1 - u * u);
        return k.d`M${mid + u * half} ${collar + bow + 5}L${mid + u * (half + 6)} ${base + bow + 2}`;
      });
      const seams = range(9).map((i) => {
        const u = 0.22 * i - 0.87;
        return k.d`M${240 + 98 * u} ${hem + 7 * (1 - u * u) + 5}v11`;
      });
      const zigzag = range(20).map((i) => {
        const bow = 7 * (1 - (i / 9.5 - 1) ** 2);
        return k.d`${i ? 'L' : 'M'}${140 + 10.6 * i} ${hem - 17 + (i % 2 ? 5 : -5) + bow}`;
      });

      const sleeve = (side, out) => {
        const raise = 1 - k.ramp(t, 0.6, 0.68) * back;
        const wave = k.swing(t, 3, side > 0 ? 0.25 : 0);
        // Until the hoof is through, the end of the sleeve hangs down empty.
        const slack = Math.max(0, 1 - out);
        const elbow = [
          240 + side * k.lerp(140, 146, raise),
          k.lerp(shoulder + 30, shoulder - 34, raise),
        ];
        const hand = [
          240 + side * (k.lerp(182, 158, raise) + 4 * wave),
          k.lerp(186, 90, raise) + (5 * wave + 3 * strain) * raise,
        ];
        const tip = [
          hand[0] + side * k.lerp(16, 38, raise) * slack,
          hand[1] + (k.lerp(40, 30, raise) + 5 * k.swing(t, 6)) * slack,
        ];
        const lean = Math.atan2(hand[1] - elbow[1], hand[0] - elbow[0]) / rad + 90;
        const bones = [
          [240 + side * 76, shoulder + 16, 36],
          [...elbow, 33],
          [...hand, 27],
        ];
        if (slack > 0.08) bones.push([...tip, 25]);
        const hoof =
          k.solid('M-23 18C-29-5-25-31-9-35C1-38 8-35 11-29C23-29 29-9 23 18Z', 'fur', [3, 4]) +
          k.line('M5-33Q1-22 4-15', '#4b2113', 4, 0.8);
        const cuff =
          k.solid(k.pill(0, 0, 59, 25, 9), 'paper', 4) +
          k.line('M-18-6V6M-6-6V6M6-6V6M18-6V6', '#d9b98c', 3, 0.8);
        return (
          k.at(...hand, k.at(0, 34 * slack, hoof), { angle: lean, opacity: k.ramp(out, 0, 0.2) }) +
          k.solid(tube(k, bones, [1, 0.2]), 'coral', 8) +
          k.at(...bones.at(-1).slice(0, 2), cuff, {
            angle: lean + side * 118 * k.ramp(slack, 0.04, 0.4),
          })
        );
      };
      const leg = (x) =>
        k.solid(k.pill(x, 300, 46, 44, 14), 'fur', 5) +
        k.solid(k.d`M${x - 25} 323Q${x - 25} 307 ${x} 307T${x + 25} 323Z`, '#4b2113', 4);
      const zap = (x, y, angle, from) =>
        k.at(x, y, k.line('M-10 15L1 1L-7-2L4-16', 'orange', 6), {
          angle,
          opacity: k.beat(t, from, from + 0.08) + k.beat(t, from + 0.09, from + 0.16),
        });
      return (
        k.backdrop('sky') +
        k.gradient('fur', ['#a9582f', '#8a4326', '#6b301a']) +
        k.shadow(240, 323, 104) +
        leg(202) +
        leg(277) +
        k.solid(k.pill(240, 256, 180, 88, 42), 'fur', 8) +
        k.line('M233 287q7 6 14 0', '#4b2113', 4, 0.7) +
        sleeve(-1, k.pop(t, 0.36, 0.44) * back) +
        sleeve(1, k.pop(t, 0.7, 0.78) * back) +
        k.burst(238, 116, 88, k.span(t, 0.57, 0.7), { count: 9, from: -0.28, to: 0.28, width: 9 }) +
        k.oval(mid, collar, half, rim, '#8f2c2a') +
        k.clip(seen, boar) +
        k.solid(body, 'coral', 9) +
        k.clip(body, k.line(zigzag.join(''), '#ffeed0', 5)) +
        k.solid(edge, 'paper', 5) +
        k.line(seams.join(''), '#d9b98c', 3, 0.8) +
        k.heart(240, (base + hem) / 2 - 1, 24, '#ffeed0') +
        k.solid(neck, 'paper', 5) +
        k.line(ribs.join(''), '#d9b98c', 3, 0.8) +
        zap(146, 66, -46, 0.6) +
        zap(214, 30, -10, 0.625) +
        zap(326, 50, 42, 0.65)
      );
    },
  },

  // Two of them have so much to tell each other that night falls. The third one would like to sleep.
  rozmawiać: {
    ms: 6500,
    still: 0.24,
    draw(t, k) {
      const night = k.hold(t, 0.25, 0.4, 0.83, 0.97);
      const wire = (x) => 238 + (182 * (x - 20) * (460 - x)) / 440 ** 2;
      // A bubble grows out of the beak, stays while the other one answers, and goes.
      const icons = gossip(k);
      const lines = [
        { side: -1, from: 0, to: 0.36, icon: icons.cat },
        { side: 1, from: 0.15, to: 0.55, icon: icons.what },
        { side: -1, from: 0.42, to: 0.8, icon: icons.mug },
        { side: 1, from: 0.6, to: 0.98, icon: icons.no },
      ];
      const bubbles = lines.map(({ side, from, to, icon }) => {
        const grown = Math.min(1.06, k.pop(t, from, from + 0.07)) * (1 - k.ramp(t, to - 0.035, to));
        const art = k.speech(side * 45, -88, 158, 108, icon, { to: [0, 0] });
        return k.at(240 + side * 76, 162, art, { scale: grown, opacity: k.ramp(grown, 0, 0.3) });
      });
      const talker = (side, tone) => {
        const x = 240 + side * 134;
        const open = lines.reduce((sum, one) => {
          const u = one.side === side ? k.span(t, one.from, one.from + 0.15) : 0;
          return sum + Math.abs(k.swing(u, 1.5));
        }, 0);
        return k.bird(x, wire(x) + 3, 118, {
          tone,
          flip: side > 0,
          open,
          wing: 0.6 * open,
          angle: -5 * side * open,
          sy: 1 + 0.03 * open + 0.012 * k.swing(t, 3, 0.2 * side),
          blink:
            k.beat(t, 0.31 + 0.03 * side, 0.35 + 0.03 * side) +
            k.beat(t, 0.72 + 0.1 * side, 0.76 + 0.1 * side),
        });
      };

      // It dozes off, and every new word wakes it up.
      const awake = lines.reduce(
        (sum, { from }) => sum + k.hold(t, from + 0.005, from + 0.02, from + 0.1, from + 0.14),
        0
      );
      const cap =
        k.solid('M34 6C30-16 10-26-8-20C-30-15-44 4-52 26C-40 16-28 12-26 10Z', 'blue', 4) +
        k.solid(k.pill(4, 6, 62, 15, 7), 'paper', 3) +
        k.solid(k.disc(-52, 28, 8), 'paper', 2.5);
      const sleepy = k.at(
        240,
        wire(240) + 3,
        k.bird(0, 0, 100, { tone: 'plum', blink: 1 - Math.min(1, awake) }) +
          (awake > 0.4 ? k.line('M9-84L27-79', eye, 4.5) : '') +
          k.at(3, -95, cap),
        { scale: 0.76, sy: 1 - 0.03 * (1 - awake), angle: 5 * (1 - awake) }
      );
      const pole = (x) =>
        k.solid(k.pill(x, 325, 20, 172, 5), 'wood', 5) +
        k.solid(k.pill(x, 256, 58, 12, 5), 'wood', 4) +
        k.solid(k.pill(x, 241, 13, 20, 5), 'cream', 3);
      const sinks = k.lerp(238, 400, night);
      return (
        k.backdrop('dusk', { to: 'night', by: night, shape: false, ground: 0 }) +
        // The hour between day and night is violet.
        k.path('M0 0H480V360H0Z', '#c22f92', 1.3 * night * (1 - night)) +
        k.oval(240, sinks, 170, 170, 'glow', 0.6 * (1 - night)) +
        k.path(k.disc(240, sinks, 82), '#ffe08f') +
        k.at(240, k.lerp(340, 58, night), k.moon(0, 0, 30), {
          opacity: k.ramp(night, 0.55, 0.95),
        }) +
        k.path('M0 290Q110 262 240 290T480 280V360H0Z', 'floor') +
        pole(20) +
        pole(460) +
        k.line('M-20 254Q0 250 20 238Q240 329 460 238Q480 250 500 254', '#24284a', 6) +
        bubbles.join('') +
        talker(-1, 'coral') +
        talker(1, 'sky') +
        sleepy
      );
    },
  },

  // The doors are closing already, and she flies in between them. Only her tail stays outside.
  zdążyć: {
    ms: 6200,
    still: 0.33,
    draw(t, k) {
      const [mid, half, sill] = [240, 86, 284];
      const [jump, enters, slam] = [0.265, 0.366, 0.41];
      const gap = 1 - 0.42 * k.ramp(t, 0.06, 0.35) - 0.58 * k.ramp(t, enters, slam);
      // The train leaves with her, and the next one comes.
      const leaves = 480 * k.ramp(t, 0.7, 0.92);
      const next = k.ramp(t, 0.93, 0.985);

      const wing = (side, open) => {
        const box = (from, to, y, h, r) =>
          k.pill((side * (from + to)) / 2, y + h / 2, to - from, h, r);
        const gleam = k.d`M${side * 44 - 30} 184L${side * 44 + 18} 92`;
        return k.at(
          mid + side * 76 * open,
          0,
          k.solid(box(0, half, 66, sill - 66, 3), 'gold', 5) +
            k.inset(box(16, 72, 86, 112, 12), 'glass', 4, k.line(gleam, '#ffffff', 11, 0.45)) +
            k.path(box(0, 6, 66, sill - 66, 0), 'navy')
        );
      };
      const doorway = k.d`M${mid - half} ${sill}V78Q${mid - half} 66 ${mid - half + 12} 66H${mid + half - 12}Q${mid + half} 66 ${mid + half} 78V${sill}Z`;
      const inside =
        k.path(doorway, 'warm') +
        k.line(k.d`M${mid - 52} 60V${sill}M${mid + 52} 60V${sill}`, '#e0a45c', 6) +
        k.path(k.d`M${mid - half} 264H${mid + half}V${sill}H${mid - half}Z`, '#d99a5b');
      const pane = (x, art = '') => {
        const gleams = k.d`M${x - 44} 182L${x + 4} 76M${x - 18} 182L${x + 30} 76`;
        return (
          k.path(k.pill(x, 126, 120, 106, 20), '#2a848b', 0.55) +
          k.inset(k.pill(x, 126, 106, 92, 14), 'glass', 5, k.line(gleams, '#ffffff', 9, 0.35) + art)
        );
      };
      /** One carriage. `within` stands behind its doors, `face` at the window, `out` hangs out. */
      const carriage = (shift, open, { within = '', out = '', face = '', lamp = 0 } = {}) =>
        k.at(
          shift,
          0,
          k.path(k.pill(240, 280, 440, 40, 8), 'navy') +
            k.path(k.pill(240, 40, 440, 28, 14), 'navy') +
            k.solid(k.pill(240, 154, 466, 228, 18), 'teal', 7) +
            k.path('M7 206H473V224H7Z', 'paper') +
            pane(74) +
            pane(406, face) +
            k.path(k.pill(mid, 172, 2 * half + 16, 232, 16), '#24284a', 0.35) +
            k.clip(doorway, inside + within + wing(-1, open) + wing(1, open)) +
            k.path(k.disc(mid, 52, 7), k.blend('#5b2430', '#ee4a3c', lamp)) +
            k.oval(mid, 52, 22, 22, 'alarm', lamp) +
            out
        );

      // She runs, takes off, and is in.
      const run = k.span(t, 0.1, jump);
      const fly = k.span(t, jump, 0.4);
      const stride = k.swing(t, 21);
      const her = fly
        ? {
            x: k.lerp(66, 232, fly ** 0.85),
            y: k.lerp(306, sill, fly) - 62 * Math.sin(Math.PI * fly),
            height: k.lerp(176, 166, fly),
            lean: k.lerp(14, 46, k.ramp(fly, 0, 0.45)) - 42 * k.ramp(fly, 0.55, 0.95),
          }
        : { x: k.lerp(-90, 66, run), y: 306 - 9 * Math.abs(stride), height: 176, lean: 14 };
      const phase = fly ? k.lerp(0.33, 0.42, Math.min(1, 2 * fly)) : 0.24 + 0.07 * stride;
      const flying =
        t > 0.1 && t < slam
          ? k.actor('karolina', 'lesson_complete', phase, { shadow: 0, ...her })
          : '';
      const outside = t < enters ? flying : '';
      const face =
        t > 0.43 && t < 0.93
          ? k.actor('karolina', 'welcome', k.span(t, 0.46, 0.88), {
              x: 398,
              y: 262 + 110 * (1 - k.pop(t, 0.44, 0.53)),
              height: 162,
              shadow: 0,
            })
          : '';
      // Her tail comes after her and is caught. It is happy all the same.
      const wag = k.swing(t, 9);
      const caught = k.ramp(t, enters, enters + 0.03);
      const bones = [
        [214, 214, 10, 270, 226, 12],
        [200, 209, 10, 234, 236, 11],
        [184, 202, 10.5, 202, 244, 18],
        [174, 186, 9.5, 168, 228 + 7 * wag, 17],
        [186, 167, 6, 154 + 4 * wag, 192 + 14 * wag, 9],
      ].map(([x, y, w, ...to]) => [x, y, w].map((from, i) => k.lerp(from, to[i], caught)));
      const [, , [cx, cy], [dx, dy], [ex, ey]] = bones;
      const fur = k.d`M${ex} ${ey + 8}Q${dx - 5} ${dy + 2} ${cx - 10} ${cy + 1}`;
      const tail =
        t >= enters && t < 0.93
          ? k.clip(
              k.d`M0 0H${mid + 38 * gap}V360H0Z`,
              k.at(5, 8, k.path(tube(k, bones), '#4a1533'), { opacity: 0.24 * caught }) +
                k.solid(tube(k, bones), 'tail', [4, 6]) +
                k.line(fur, '#c98250', 5, 0.6 * caught)
            )
          : '';
      const bang = k.burst(mid, 150, 78, k.span(t, slam - 0.005, slam + 0.09), {
        count: 5,
        from: -0.1,
        to: 0.1,
        tone: '#ffffff',
        width: 9,
      });
      return (
        k.backdrop('peach', { ground: 296 }) +
        k.gradient('glass', ['#eaf8ff', '#c4e6f7', '#9fd0ec']) +
        k.gradient('warm', ['#fffbe6', '#ffedb8', '#ffd283']) +
        k.gradient('tail', ['#a3562c', '#8a4622', '#6d3418']) +
        k.halo('alarm', '#ff4f34') +
        carriage(leaves + 2.5 * k.shake(t, slam, slam + 0.08, 3), gap, {
          within: t < enters ? '' : flying,
          out: tail,
          face,
          lamp: k.hold(t, 0.03, 0.06, slam, slam + 0.03) * (0.5 + 0.5 * k.swing(t, 10, 0.95)),
        }) +
        (leaves > 0 ? carriage(leaves - 480, next) : '') +
        k.path('M0 300H480V312H0Z', '#fff8ea', 0.75) +
        (outside ? k.shadow(her.x + 20, 322, 46, 0.8 - 0.5 * fly) : '') +
        k.motion(her.x - 40 + 10 * fly, her.y - 72 + 10 * fly, 58, {
          tone: '#ffffff',
          opacity: 0.95 * k.hold(t, 0.14, 0.18, 0.35, 0.37),
        }) +
        bang +
        outside +
        k.puff(72, 308, 30, k.span(t, jump, jump + 0.14)) +
        k.puff(38, 312, 22, k.span(t, 0.23, 0.35)) +
        k.puff(0, 312, 20, k.span(t, 0.19, 0.31))
      );
    },
  },

  // The strongest paw of all gives up. Then a ladybird sits down on the lid.
  otwierać: {
    ms: 6500,
    still: 0.68,
    draw(t, k) {
      const [lands, pop, back] = [0.575, 0.615, 0.945];
      // Two tries: the paw turns, the jar shakes, the lid does not care.
      const first = k.hold(t, 0.09, 0.13, 0.17, 0.2);
      const second = k.hold(t, 0.24, 0.29, 0.38, 0.41);
      const strain = (first + 1.7 * second) * k.swing(t, 44);
      const turn = 15 * first + 24 * second;
      const grip = k.hold(t, 0.015, 0.075, 0.42, 0.49);
      const slip = k.beat(t, 0.4, 0.45);
      const up = k.pop(t, pop, pop + 0.12) * (1 - k.ramp(t, back - 0.075, back));
      const hover = up * k.swing(t, 5);
      const clack = k.shake(t, back, back + 0.05, 2) + k.shake(t, pop, pop + 0.09, 3);

      const glass =
        'M174 128H306C308 146 330 150 332 178V296C332 308 324 316 312 316H168C156 316 148 308 148 296V178C150 150 172 146 174 128Z';
      const room =
        'M178 0H302V128C306 146 328 150 330 178V296C330 308 322 314 312 314H168C158 314 150 308 150 296V178C152 150 176 146 178 128Z';
      const wave = 3 * clack;
      const brine = k.d`M140 ${166 + wave}Q190 ${172 + wave} 240 166T340 ${166 - wave}V330H140Z`;
      const gherkin = (x, y, angle, h) => {
        const warts = [-9, -0.3, 7, -0.18, -6, -0.02, 9, 0.12, -8, 0.26];
        const dots = range(5).map((i) => k.d`M${warts[2 * i]} ${warts[2 * i + 1] * h}v.1`);
        return k.at(
          x,
          y,
          k.solid(k.pill(0, 0, 38, h, 19), 'gherkin', [4, 3], '#1c3d22') +
            k.line(dots.join(''), '#d3e292', 5),
          { angle }
        );
      };
      const garlic = (x, y, r) =>
        k.solid(k.disc(x, y, r), 'paper', 4) +
        k.line(
          k.d`M${x - 3} ${y - r + 4}Q${x - 8} ${y} ${x - 3} ${y + r - 3}M${x + 4} ${y - r + 5}Q${x + 7} ${y} ${x + 3} ${y + r - 4}`,
          '#e0c69d',
          2.4
        );
      const dill =
        'M306 296C300 262 312 232 306 196M305 246L322 232M304 262L290 246M307 224L320 210M306 212L294 200M305 280L321 266';
      // One of them cannot wait.
      const hop = 20 * k.beat(t, pop, pop + 0.11) + 58 * up;
      const eager = gherkin(221, 246 - hop, 2, 126);
      const jar =
        k.path(glass, '#f2f8e4', 0.8) +
        k.path('M174 128H306V136H174Z', '#b9cfa0', 0.5) +
        k.clip(
          room,
          k.path(brine, '#c9d970', 0.85) +
            k.line(dill, 'pine', 4.5) +
            gherkin(258, 232, 7, 120) +
            gherkin(183, 244, -6, 112) +
            eager +
            gherkin(294, 266, 13, 92) +
            garlic(200, 300, 15) +
            garlic(262, 303, 12)
        ) +
        k.path(
          'M148 178C150 150 172 146 174 128H188C186 150 166 158 164 182V300C164 310 170 316 176 316H168C156 316 148 308 148 296Z',
          '#ffffff',
          0.35
        ) +
        k.line('M166 188V268M166 288V289', '#ffffff', 9, 0.8) +
        k.line('M178 132H302', '#ffffff', 5, 0.8);

      // Without its lid one looks into the jar.
      const deep = 10 * Math.min(1, 1.6 * up);
      const mouth =
        k.oval(240, 129, 66, deep, '#dcebc0') +
        k.oval(240, 130, 60, 0.7 * deep, '#8fae5f') +
        k.clip(k.d`M178 40H302V129A62 ${deep} 0 0 1 178 129Z`, eager) +
        k.line(k.d`M175 129A65 ${deep} 0 0 0 305 129`, '#ffffff', 3.6, 0.95);

      // The check on the lid goes round with it.
      const side = 'M-74-40Q-74-48-66-48H66Q74-48 74-40V-8Q74 0 66 0H-66Q-74 0-74-8Z';
      const round = (angle) => 74 * Math.sin(rad * Math.max(-90, Math.min(90, angle)));
      const checks = range(9).map((i) => {
        const angle = 22 * (i - 4) + turn;
        return k.d`M${round(angle - 6)}-48H${round(angle + 6)}V0H${round(angle - 6)}Z`;
      });
      const lid =
        (up > 0.03 ? k.path('M-68-4H68Q64 9 0 9Q-64 9-68-4Z', '#a08a5c') : '') +
        k.solid(side, 'paper', 6) +
        k.clip(
          side,
          k.path(checks.join(''), 'coral', 0.72) +
            k.path('M-80-37H80V-27H-80ZM-80-17H80V-7H-80Z', 'coral', 0.6)
        ) +
        k.line('M-60-43H-22', '#ffffff', 4, 0.8);

      // She comes in a bow, carries the lid as if it were nothing, and puts it back politely.
      const [comes, goes] = [k.ramp(t, 0.49, lands), k.ramp(t, back + 0.005, 1)];
      const flies = Math.max(
        1 - k.ramp(t, lands - 0.02, lands + 0.012),
        k.ramp(t, pop - 0.004, pop + 0.02)
      );
      const guest =
        comes > 0 && goes < 1
          ? k.at(
              320 * (1 - comes) - 320 * goes,
              -47 - 60 * (1 - comes) - 50 * Math.sin(Math.PI * comes) - 90 * goes,
              ladybird(k, t, flies),
              { angle: -10 * (1 - comes) - 12 * goes, scale: 1.15 }
            )
          : '';
      const top = k.at(
        240 + 5 * hover,
        128 - 38 * up - 4 * hover + 2 * clack * (1 - up),
        lid + guest,
        {
          angle: -7 * up + 3 * hover,
        }
      );
      const paw =
        grip > 0
          ? k.hand(240 + 0.5 * turn + strain, 140 - 270 * (1 - grip) - 16 * slip, 158, {
              pose: 'grab',
              whose: 'dzejson',
              angle: 180 + 0.5 * turn - 8 * slip,
            })
          : '';
      const rays = (at, long, from, tone) =>
        [-1, 1].map((s) =>
          k.burst(240, 116, 104, k.span(t, at, at + long), {
            count: 3,
            from: s * from,
            to: s * (from + 0.11),
            tone,
            width: 9,
          })
        );
      return (
        k.backdrop('butter') +
        k.gradient('gherkin', ['#a6cd62', '#74a641', '#4b7d34']) +
        k.shadow(240, 326, 108) +
        k.at(
          240,
          326,
          k.at(
            -240,
            -316,
            [0.125, 0.29, 0.345].flatMap((at) => rays(at, 0.075, 0.2, 'coral')).join('') +
              rays(pop - 0.005, 0.15, 0.16, 'coral').join('') +
              jar +
              (up > 0.03 ? mouth : '') +
              top +
              paw
          ),
          { angle: 0.5 * strain + 2.6 * second * k.swing(t, 11) + 0.8 * clack, scale: 0.88 }
        )
      );
    },
  },

  // Knock, knock. The answer is as big as the door.
  zamknięty: {
    ms: 6000,
    still: 0.65,
    draw(t, k) {
      const paints = k.gradient('shutter', ['#cbd6ea', '#a3b2d0', '#7f90b6']);
      const [lands, knocks] = [0.44, [0.13, 0.18, 0.23]];
      const goes = k.ramp(t, 0.9, 0.98);
      const chained = k.ramp(t, 0.34, 0.41) * (1 - goes);
      const thud = k.shake(t, lands, lands + 0.16, 3);
      const tap = knocks.reduce((sum, at) => sum + k.beat(t, at - 0.02, at + 0.02), 0);
      const rattle = knocks.reduce((sum, at) => sum + k.shake(t, at, at + 0.05, 2), 0);

      const slats = range(9).map((i) => k.d`M126 ${128 + 20 * i}H354`);
      const stripe = (i) => {
        const [a, b] = [96 + 41.2 * i, 78 + 46.4 * i];
        const way = k.d`M${a} 52H${a + 41.4}L${b + 46.6} 104A23.3 21 0 0 1 ${b} 104Z`;
        return k.path(way, i % 2 ? 'paper' : 'coral');
      };
      const shop =
        k.path(k.pill(252, 184, 306, 262, 16), '#161a3d', 0.35) +
        k.solid('M92 70H388V304H92Z', 'plum', 8) +
        k.path('M112 100H368V304H112Z', '#3c2a63') +
        k.at(
          0,
          1.4 * rattle + 2.2 * thud,
          k.solid('M122 96H358V302H122Z', 'shutter', 6) +
            k.line(slats.join(''), '#6f80a8', 4) +
            k.line(slats.join(''), '#ffffff', 1.5, 0.25) +
            k.solid(k.pill(240, 295, 244, 16, 6), 'steel', 4)
        ) +
        k.path('M92 108H388V122H92Z', '#161a3d', 0.28) +
        range(7).map(stripe).join('') +
        k.solid(k.pill(240, 52, 296, 14, 6), 'cream', 3);

      // The chain comes from both posts, link by link, and then the lock falls and snaps shut.
      const links = [-1, 1].flatMap((side) =>
        range(7).map((i) => {
          const u = (i + 0.5) / 7;
          const [x, y] = [
            240 + side * k.lerp(134, 30, u),
            150 + 44 * k.swing(u, 0.25) + 3 * thud * u,
          ];
          return u <= chained ? k.d`M${x - 5} ${y + 2 * side}l10 ${-4 * side}` : '';
        })
      );
      const fall = t < lands ? 330 * (1 - k.span(t, 0.37, lands) ** 2) : 330 * goes;
      const shut = 15 * (1 - k.ramp(t, lands, lands + 0.03)) + 15 * k.ramp(t, 0.86, 0.9);
      const lock =
        k.at(
          0,
          -shut,
          k.line('M-32 8V-18A32 32 0 0 1 32-18V8', '#8b98ac', 17) +
            k.line('M-36 4V-18A36 36 0 0 1-14-49', '#eef2f6', 5, 0.8)
        ) +
        k.solid(k.pill(0, 48, 124, 96, 20), 'gold', 9) +
        k.path(k.pill(0, 20, 104, 7, 3), '#ffe9ad', 0.6) +
        k.path('M-13 45A13 13 0 1 1 13 45Q13 52 7 57L11 74H-11L-7 57Q-13 52-13 45Z', '#5b3420') +
        k.line('M-48 34V64', '#fff6dc', 6, 0.75);
      const locked =
        t > 0.37 && goes < 1
          ? k.at(240, 186 - fall, lock, {
              sx: 1 + 0.07 * thud,
              sy: 1 - 0.09 * thud,
              angle: 2.4 * k.swing(t, 4) * k.hold(t, 0.46, 0.5, 0.86, 0.9),
            })
          : '';

      // The customer knocks, jumps, and drops the bag that was going to be full.
      const fright = k.ramp(t, lands - 0.01, lands + 0.05);
      const home = k.ramp(t, 0.9, 1);
      const steps = k.hold(t, 0, 0.01, 0.08, 0.09) + k.hold(t, 0.9, 0.92, 0.98, 1);
      const x = 100 + 26 * k.ramp(t, 0, 0.09) + 14 * tap - 46 * fright + 20 * home;
      const y =
        324 - 34 * k.beat(t, lands - 0.01, lands + 0.07) - 6 * steps * Math.abs(k.swing(t, 22));
      const droops = k.hold(t, 0.56, 0.64, 0.88, 0.93);
      const tilt =
        12 * tap -
        9 * k.hold(t, 0.26, 0.29, 0.35, 0.38) -
        12 * fright * (1 - home) +
        21 * droops +
        22 * k.beat(t, 0.88, 0.97);
      const lost = k.hold(t, lands + 0.005, lands + 0.05, 0.91, 0.94);
      const beak = [x + 41 + 0.9 * tilt, y - 48 + 0.7 * tilt];
      const bag = k.at(
        k.lerp(beak[0], 142, lost),
        k.lerp(beak[1], 299, lost ** 1.6) - 10 * k.beat(t, lands + 0.05, lands + 0.09),
        k.line('M-7 7C-7-4 7-4 7 7', '#ffd9a0', 3.6) +
          k.solid('M-13 7H13L15 32Q15 35 12 35H-12Q-15 35-15 32Z', 'coral', 3.5) +
          k.heart(0, 21, 6.5, 'paper'),
        { angle: 9 * lost + 7 * (1 - lost) * k.swing(t, 5) }
      );
      const customer = k.bird(x, y, 80, {
        tone: 'leaf',
        open: k.beat(t, lands, lands + 0.14),
        wing: 0.9 * k.beat(t, lands - 0.01, lands + 0.12),
        blink: k.beat(t, 0.68, 0.72) + k.beat(t, 0.78, 0.85),
        angle: tilt,
        sy: 1 - 0.07 * droops,
      });
      return (
        k.backdrop('night') +
        paints +
        k.moon(434, 50, 24) +
        k.at(0, 2.5 * thud, shop) +
        k.line(links.join(''), '#dfe6ef', 13) +
        k.line(links.join(''), '#7885a0', 4.5) +
        k.burst(240, 222, 92, k.span(t, lands - 0.004, lands + 0.12), {
          count: 12,
          tone: '#ffe9ad',
          width: 9,
        }) +
        locked +
        k.shadow(x, 326, 32) +
        customer +
        bag
      );
    },
  },

  // A cuckoo clock, and Teodor is the cuckoo: on the stroke of twelve he is there.
  punktualnie: {
    ms: 6000,
    still: 0.6,
    draw(t, k) {
      const strikes = 0.42;
      // Twelve hours rush by. Then the last three minutes tick, one by one.
      const rush = k.ramp(t, 0.04, 0.3);
      const speed = k.hold(t, 0.06, 0.12, 0.2, 0.28);
      const ticks = [0.32, 0.365, strikes - 0.012].map((at) => k.pop(t, at, at + 0.025));
      const minute = 297 * rush + ticks[0] + ticks[1] + ticks[2];

      const goes = k.ramp(t, 0.9, 0.95);
      const out = Math.min(1.05, k.pop(t, strikes, strikes + 0.1)) * (1 - goes);
      const open = k.pop(t, strikes - 0.004, strikes + 0.05) * (1 - k.ramp(t, 0.94, 0.985));
      const knock = k.shake(t, strikes, strikes + 0.12, 4);

      const sill = 146;
      const wing = (side) => {
        const half = 'M0 0V-38A46 46 0 0 1 46-84V0Z';
        const turn = 160 * rad * open;
        return k.at(
          240 - side * 46,
          sill,
          k.path(half, 'coral') +
            k.path(half, '#4a1533', 0.25 * Math.max(0, Math.sin(turn))) +
            k.path('M9-9V-37A37 37 0 0 1 37-70V-9Z', '#cf4638', 0.7) +
            k.path(k.disc(39, -30, 4.5), 'gold'),
          { sx: side * Math.cos(turn) }
        );
      };
      const cuckoo =
        out > 0.01
          ? k.clip(
              k.d`M-40-60H520V${sill}H-40Z`,
              k.actor('teodor', 'welcome', k.span(t, strikes, 0.92), {
                x: 240 + 2 * knock,
                y: k.lerp(sill + 110, sill + 62, out),
                height: k.lerp(110, 196, out),
                shadow: 0,
              })
            )
          : '';
      const lights = [-1, 1].flatMap((side) =>
        range(4).map((i) => k.disc(240 + side * (30 + 32 * i), 52 + 28.6 * i, 7))
      );
      const pendulum =
        k.line('M0 0V62', '#b8772c', 7) +
        k.solid(k.disc(0, 64, 17), 'gold', 4) +
        k.line('M-9 60Q-8 54-3 52', '#ffffff', 3.4, 0.8);
      const house =
        k.at(240, 270, pendulum, { angle: 13 * k.swing(t, 4) }) +
        k.path(
          k.soft(
            [
              [250, 48],
              [360, 146],
              [360, 314],
              [144, 314],
              [144, 146],
            ],
            12
          ),
          '#4a1533',
          0.13
        ) +
        k.solid(
          k.soft(
            [
              [240, 34],
              [348, 134],
              [348, 300],
              [132, 300],
              [132, 134],
            ],
            12
          ),
          'wood',
          8
        ) +
        k.line('M172 150V288M308 150V288', '#7d4320', 3, 0.3) +
        k.solid(k.pill(240, 300, 244, 20, 8), 'wood', 5) +
        k.solid(
          k.soft(
            [
              [240, 6],
              [382, 134],
              [360, 160],
              [240, 52],
              [120, 160],
              [98, 134],
            ],
            9
          ),
          'pine',
          7
        ) +
        k.path(lights.join(''), 'cream') +
        k.path(k.d`M186 ${sill + 2}V108A54 54 0 0 1 294 108V${sill + 2}Z`, '#8a4f27') +
        k.inset(k.d`M194 ${sill}V108A46 46 0 0 1 286 108V${sill}Z`, '#4b2030', 7) +
        k.clock(240, 226, 62, { hour: 12 * rush - minute / 60, minute, tone: 'gold' }) +
        // The minute he has promised. Now the hand is there.
        k.path(
          k.soft(
            [
              [230, 158],
              [250, 158],
              [240, 174],
            ],
            4
          ),
          'coral'
        ) +
        k.path(k.disc(240, 226, 34), 'navy', 0.13 * speed) +
        k.burst(240, 104, 90, k.span(t, strikes, strikes + 0.14), {
          count: 10,
          from: -0.3,
          to: 0.3,
          tone: 'coral',
          width: 9,
        }) +
        wing(1) +
        wing(-1) +
        cuckoo +
        k.solid(k.pill(240, sill + 4, 122, 14, 6), 'wood', 4);
      return (
        k.backdrop('rose', { ground: 0 }) +
        k.at(236, 184, k.at(-240, -180, house), { scale: 0.95 }) +
        k.check(410, 92, 36, 'leaf', k.ramp(t, 0.52, 0.58) * (1 - k.ramp(t, 0.88, 0.92)))
      );
    },
  },

  // He looks you in the eye while he does it. The floor shows that it is not the first one.
  specjalnie: {
    ms: 6000,
    still: 0.582,
    draw(t, k) {
      const paints =
        k.gradient('sleeve', ['#a83e30', '#7e241b', '#611a14']) +
        k.gradient('chest', ['#ffeccb', '#f8dcae', '#eec68c']) +
        k.gradient('hem', ['#6d2018', '#571a13']) +
        k.gradient('paw', ['#ffc67a', '#f6933d', '#d86c24']);
      const [edge, top, floor, h] = [364, 260, 334, 82];
      const [tips, crash] = [0.592, 0.66];
      // Somebody patient puts a new mug there. That goes on across the end of the round.
      const s = t < 0.2 ? t + 1 : t;
      const fresh = s > 0.86;
      const comes = 1 - k.ramp(s, 0.86, 0.965);
      const goes = k.ramp(s, 0.985, 1.09);
      const bow = 26 * comes + 34 * Math.sin(Math.PI * Math.min(1, 1.5 * comes));
      // Three slow pushes with a pause after each. The last one is quite small.
      const pushed = k.ramp(t, 0.23, 0.29) + k.ramp(t, 0.37, 0.43) + 0.7 * k.ramp(t, 0.535, 0.6);
      const cx = 312 + (fresh ? 0 : 22 * pushed);
      const tilt = fresh ? 0 : 30 * k.span(t, 0.545, tips) ** 1.7;

      // It tips over the edge of the table, and then it turns around its middle and falls.
      const fall = k.span(t, tips, crash);
      const angle = tilt + 122 * fall;
      const [sin, cos] = [Math.sin(tilt * rad), Math.cos(tilt * rad)];
      const middle = [edge + (cx - edge) * cos + 41 * sin, top + (cx - edge) * sin - 41 * cos];
      const cup = fresh
        ? k.at(cx + 230 * comes, top - bow, mug(k, h))
        : t < crash
          ? k.at(
              middle[0] + 26 * fall,
              k.lerp(middle[1], floor - 34, 0.35 * fall + 0.65 * fall * fall),
              k.at(0, 41, mug(k, h, { empty: angle > 60 })),
              { angle }
            )
          : '';

      const glance = k.hold(s, 0.88, 0.94, 0.99, 1.03) + k.hold(s, 1.09, 1.12, 1.16, 1.19);
      const near = k.hold(t, 0.13, 0.2, 0.69, 0.8);
      const reach = k.lerp(250, cx - 36 + 0.34 * tilt, near);
      const lift = 0.22 * tilt * near + 5 * k.beat(t, 0.13, 0.2) + 5 * k.beat(t, 0.69, 0.8);
      const arm = [
        [200, 350, 34],
        [226, 284, 32],
        [reach - 52, 240 - 0.6 * lift, 25],
      ];
      const paw =
        k.solid(k.pill(-24, 0, 20, 50, 8), 'hem', 4) +
        k.solid(
          'M-30-16C-22-21-6-22 3-20C9-23 17-21 19-15C25-14 29-7 26-1C29 5 25 13 19 14C16 20 8 21 3 19C-8 21-24 20-30 15Z',
          'paw',
          [1.5, 5],
          '#8a300d'
        ) +
        k.line('M10-8Q16-9 21-7.5M11 6Q17 7 21.5 6', '#a94b18', 2.6, 0.8);

      const bump = k.shake(t, crash, crash + 0.07, 2);
      const pile =
        k.shadow(406, floor + 3, 58) +
        k.oval(402, floor + 6, 50, 8.5, brew, 0.8) +
        k.at(410, floor + 4 - 3 * Math.abs(bump), mug(k, 64, { broken: true }), {
          angle: 11 + 3 * bump,
        }) +
        k.at(384, floor + 9, k.solid('M-17 6L-8-13L5-8L17 5Q0 11-17 6Z', 'teal', 4)) +
        k.at(362, floor + 6, k.solid('M-14 6L-10-9L1-6L13-14L14 5Q0 10-14 6Z', 'paper', 4));
      const flying = (u, art, options) => (u > 0 && u < 1 ? k.at(...art(u), options(u)) : '');
      const bits = [
        [-1.2, 1],
        [-0.5, 1.35],
        [0.15, 1.1],
        [0.7, 1.4],
        [1.1, 0.9],
      ].map(([side, high], i) =>
        flying(
          k.span(t, crash, crash + 0.13),
          (u) => [
            408 + 56 * side * u,
            floor - 14 - 210 * high * u * (1 - u),
            k.path('M-9 6L-3-9L10 3Z', i % 3 ? 'teal' : 'paper'),
          ],
          (u) => ({ angle: (i % 2 ? 260 : -260) * u, opacity: 1 - k.ramp(u, 0.8, 1) })
        )
      );
      // The coffee leaves the mug a moment before it lands.
      const drops = [
        [18, 30, 8],
        [44, 52, 6],
        [58, 16, 7],
        [30, 74, 5],
      ].map(([far, high, r], i) =>
        flying(
          k.span(t, tips + 0.014, crash + 0.03 + 0.008 * i),
          (u) => [
            edge + 40 + far * u,
            top - 34 - high * u + (110 + high) * u * u,
            k.oval(0, 0, r, 1.1 * r, brew),
          ],
          (u) => ({ scale: 1 - 0.3 * u })
        )
      );
      // A light chest of drawers under a wooden top: the cat and the mug are the dark things here.
      const table =
        k.solid(k.d`M-20 ${top + 18}H340V376H-20Z`, 'chest', 7) +
        k.path(k.d`M-10 ${top + 18}H340V${top + 36}H-10Z`, '#4a1533', 0.2) +
        k.inset(k.pill(162, top + 66, 240, 50, 12), '#e9c58f', 5) +
        k.solid(k.pill(162, top + 67, 226, 38, 9), 'cream', 4) +
        k.solid(k.disc(162, top + 64, 9), 'gold', 3) +
        k.solid(k.pill(162, top + 14, 404, 28, 12), 'wood', 6) +
        k.line(k.d`M20 ${top + 8}H150`, '#fff6dc', 4, 0.5);
      const waiter =
        fresh && goes < 1
          ? k.hand(cx + 50 + 230 * comes + 210 * goes, top - 44 - bow - 30 * goes, 74, {
              pose: 'grab',
              whose: 'szarlotka',
              angle: -90,
            })
          : '';
      return (
        k.backdrop('lilac') +
        paints +
        k.actor('rudek', 'rest', (t + 0.62) % 1, {
          x: 148,
          y: 446,
          height: 392,
          shadow: 0,
          gaze: { x: glance, y: 0.5 * glance },
        }) +
        k.solid(tube(k, arm, [1, 0.3]), 'sleeve', 7) +
        k.at(reach - 26, 236 - lift, paw, { angle: -4 - 0.3 * tilt * near }) +
        k.burst(408, floor - 8, 50, k.span(t, crash - 0.005, crash + 0.11), {
          count: 7,
          from: -0.24,
          to: 0.24,
          tone: 'coral',
          width: 8,
        }) +
        pile +
        k.puff(404, floor - 22, 50, k.span(t, crash - 0.004, crash + 0.1)) +
        bits.join('') +
        drops.join('') +
        (fall ? '' : cup) +
        table +
        (fall ? cup : '') +
        waiter
      );
    },
  },

  // A big bus and a very small family. After you, please. All of you.
  przepuścić: {
    ms: 6400,
    still: 0.44,
    draw(t, k) {
      const paints =
        k.gradient('glass', ['#f2fbff', '#cfeaf7', '#a5d3ec']) +
        k.gradient('road', ['#8b93b5', '#6b739a'], 'x2="0" y2="1"');
      // Now and then the way is free, and the bus wants to start. But here comes the next family.
      const wants = t > 0.5 ? k.ramp(t, 0.9, 0.98) : 1 - k.ramp(t, 0.02, 0.06);
      const brake = k.shake(t, 0.03, 0.17, 2);
      const hum = k.swing(t, 44) * (0.3 + wants);
      const blink = [0.2, 0.27, 0.62, 0.69].reduce((sum, at) => sum + k.beat(t, at, at + 0.05), 0);
      const greets = k.hold(t, 0.31, 0.36, 0.52, 0.57);

      // The last one stops in the middle and looks up. Then it has to hurry.
      const long = 860;
      const late = 46 * k.hold(t, 0.4, 0.5, 0.62, 0.78);
      const stops = k.hold(t, 0.46, 0.5, 0.58, 0.61);
      const walker = ({ behind, h, tone, y, steps }, i) => {
        const last = i === 3;
        const way = long * t - behind - (last ? late : 0) + 38;
        const x = (((way % long) + long) % long) - 90;
        if (x > 540) return '';
        const step = k.swing(t, steps, 0.23 * i) * (last ? 1 - stops : 1);
        const looks = last ? { look: stops, open: k.beat(t, 0.51, 0.57) } : {};
        return (
          k.shadow(x, y + 2, 0.46 * h, 0.8) +
          k.at(x, y - 0.05 * h * Math.abs(step), duck(k, h, tone, step, looks))
        );
      };
      const family = [
        { behind: 0, h: 88, tone: 'paper', y: 330, steps: 15 },
        { behind: 84, h: 50, tone: 'gold', y: 334, steps: 24 },
        { behind: 138, h: 50, tone: 'gold', y: 330, steps: 24 },
        { behind: 192, h: 46, tone: 'gold', y: 335, steps: 26 },
      ].map(walker);

      const lamp = (x) =>
        k.oval(x, 214, 60, 60, 'beam', 0.9 * blink) +
        k.solid(k.disc(x, 214, 21), 'steel', 4) +
        k.inset(k.disc(x, 214, 15.5), blink > 0.3 ? '#fffbe0' : '#ffe9ad', 4) +
        k.oval(x - 5, 209, 4, 3, '#ffffff', 0.9);
      const mirror = (side) =>
        k.line(
          k.d`M${240 + side * 112} 76Q${240 + side * 140} 72 ${240 + side * 140} 96`,
          'navy',
          7
        ) + k.solid(k.pill(240 + side * 140, 116, 26, 48, 11), 'navy', 4);
      const cap =
        k.solid('M-26-82C-30-104-14-114 6-114C28-114 38-104 35-86C16-92-8-92-26-82Z', 'navy', 4) +
        k.path('M10-90C26-94 44-92 56-84C46-80 28-80 12-83Z', '#24284a') +
        k.path(k.disc(8, -102, 5), 'gold');
      // He looks to where they come from. His far wing comes up behind his back, takes the cap and
      // tips it to the lady. Only the tips of its feathers lie over the cap.
      const feathers = 'C-8-55 6-62 14-56C19-52 17-46 11-45C16-43 15-36 9-36C5-36 0-37-4-40';
      const raised = (way, gleam = '') =>
        k.at(-25, -56, k.path(way, '#cf4638') + gleam, { angle: -165 * (1 - greets) });
      const lifts = k.ramp(greets, 0.72, 1);
      const driver = k.at(
        272,
        213,
        (greets > 0.02
          ? raised(
              `M0 4C-22-6-28-30-14-47${feathers}C-4-30 0-14 10-2Z`,
              k.line('M-11-8Q-21-26-10-43', '#fff6dc', 2.6, 0.35)
            )
          : '') +
          k.bird(0, 0, 100, { tone: 'coral', blink: k.beat(t, 0.74, 0.78) }) +
          k.at(-2 * lifts, -14 * lifts, cap, { angle: 9 * lifts }) +
          (greets > 0.7 ? raised(`M-14-47${feathers}Z`) : ''),
        { sx: -1.06, sy: 1.06 }
      );
      const view =
        driver +
        k.line('M166 190A50 34 0 0 1 262 190', 'navy', 9) +
        k.line('M150 176L214 60M178 182L246 60', '#ffffff', 12, 0.28);
      const bus =
        k.solid(k.pill(152, 268, 46, 40, 12), 'navy', 5) +
        k.solid(k.pill(328, 268, 46, 40, 12), 'navy', 5) +
        mirror(-1) +
        mirror(1) +
        k.solid(
          k.soft(
            [
              [132, 28],
              [348, 28],
              [362, 150],
              [362, 262],
              [118, 262],
              [118, 150],
            ],
            26
          ),
          'blue',
          8
        ) +
        k.path(k.pill(240, 123, 214, 126, 25), '#24284a', 0.55) +
        k.inset(k.pill(240, 123, 200, 112, 20), 'glass', 5, view) +
        k.solid(k.pill(240, 46, 96, 20, 9), 'navy', 3) +
        k.heart(240, 46, 7, 'gold') +
        lamp(156) +
        lamp(324) +
        k.solid(k.pill(240, 216, 102, 26, 11), 'navy', 4) +
        k.line('M206 212H274M206 220H274', '#7d86b3', 3, 0.7) +
        k.solid(k.pill(240, 250, 262, 26, 11), 'steel', 5) +
        k.solid(k.pill(240, 250, 62, 17, 5), 'paper', 3);
      const stripes = range(7).map((i) => {
        const [a, b] = [240 + 66 * (i - 3), 240 + 88 * (i - 3)];
        return k.d`M${a - 17} 288H${a + 17}L${b + 24} 352H${b - 24}Z`;
      });
      return (
        k.backdrop('mint', { ground: 262 }) +
        paints +
        k.halo('beam', '#fff6c4', 0.95) +
        k.path('M-10 276Q240 268 490 276V370H-10Z', 'road') +
        k.path(stripes.join(''), 'paper', 0.95) +
        k.shadow(240, 288, 160) +
        k.at(240, 288, k.at(-240, -288, bus), {
          sx: 1 + 0.02 * wants,
          sy: 1 + 0.028 * wants - 0.03 * brake + 0.003 * hum,
        }) +
        family.join('')
      );
    },
  },
};
