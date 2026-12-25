// The bathroom of flat 4 at six in the morning. A pipe has come off behind the washing machine, and the
// water goes over the machine in an arch. Outside it is getting light, so the lamp is on by day too.
// The valve still has its red wheel: nobody has turned it yet. In the second drawing somebody has: the
// wheel is gone, nothing comes out of the pipe any more, and the water stands. The room comes from `bathroom.mjs`, the
// water is drawn here. The rug and the green binder swim out on one side and come back on the other.

import {
  bathroom,
  brushes,
  copper,
  duck,
  frame,
  lonely,
  n,
  range,
  rug,
  swing,
} from './bathroom.mjs';

/** What comes through the frosted glass before the sun does. */
const dawn = (night) =>
  night
    ? {
        air: ['#17256a', '#2c3f8e', '#5a59a8'],
        blots: [
          [-40, 48, 56, 50, '#cfd8ff', 0.6],
          [48, 140, 34, 34, '#ffc46a', 0.95],
          [-20, 190, 110, 50, '#e58aa8', 0.7],
        ],
      }
    : {
        air: ['#7f96dc', '#b9aee6', '#ffc3b4'],
        blots: [
          [-52, 44, 60, 50, '#e3e6ff', 0.8],
          [44, 178, 90, 56, '#ffb08a', 0.9],
          [48, 128, 26, 26, '#fff0b0', 1],
        ],
      };

const sea = (night) =>
  night
    ? {
        deep: ['#2f8fae', '#16598c', '#0d3468'],
        veils: ['#2a86ac', '#1f6f9e', '#165a8c', '#10447a'],
        crest: '#a8e6ee',
        jet: ['#d2f4f4', '#74c8dc', '#3f97c4'],
        foam: '#e6fbfa',
        glare: '#ffdf9a',
        white: '#ffe9c0',
      }
    : {
        deep: ['#9fe0ec', '#5fbedb', '#3a9cc6'],
        veils: ['#86d2e6', '#66c0dc', '#4fb0d4', '#3c9fca'],
        crest: '#f2fdff',
        jet: ['#d3f3fc', '#6cc8ee', '#3ea6dc'],
        foam: '#ffffff',
        glare: '#fff0b8',
        white: '#ffffff',
      };

/** A stream from `from` over the point `over` down to `to`. It is thin at first and gets wider. */
function stream(k, t, tones, [x, y], [ox, oy], [ex, ey], [a, b]) {
  const { path, line, down } = k;
  const bend = n(x + 0.3 * (ox - x));
  const side = Math.sign(ex - x);
  const middle = (d) =>
    `M${n(x + d * a)} ${y}Q${n(bend + d * a)} ${n(oy + 0.4 * d * a)} ${ox} ${n(oy + 0.4 * d * a)}Q${n(ex - side * 6 - d * side * b * 0.7)} ${n(oy + 0.4 * d * a)} ${n(ex - d * side * b)} ${ey}`;
  const drops = (dash, turns) => {
    const length = dash.reduce((sum, v) => sum + v);
    return ` stroke-dasharray="${dash.join(' ')}" stroke-dashoffset="${n(-((turns * t) % 1) * length)}"`;
  };
  return (
    path(
      `M${x - a} ${y}Q${n(bend - a)} ${oy - a} ${ox} ${oy - a}Q${ex + side * b} ${oy - a} ${ex + side * b} ${ey}H${ex - side * b}Q${ex - side * (b + 6)} ${oy + a} ${ox} ${oy + a}Q${n(bend + a)} ${oy + a} ${x + a} ${y}Z`,
      down(...tones.jet),
      0.88
    ) +
    line(middle(-0.8), tones.foam, 5, 0.9) +
    line(middle(-0.2), tones.foam, 6, 0.7, drops([70, 40, 26, 34], 31)) +
    line(middle(0.45), tones.foam, 4, 0.6, drops([34, 52, 60, 24], 31)) +
    line(middle(0.9), tones.jet[2], 5, 0.6, drops([90, 30], 40))
  );
}

/** Drops that fly from a point and fall: each has its own way, and all are back in time. */
function spray(k, t, tones, [x, y], ways, size = 1) {
  const drop = '<path d="M0-9Q7 0 7 4A7 7 0 0 1-7 4Q-7 0 0-9Z"/>';
  return k.stamp(
    drop,
    ways.map(([dx, up, fall], i) => {
      const u = (14 * t + i * 0.38) % 1;
      const height = -4 * up * u * (1 - u) + fall * u * u;
      return [
        x + dx * u,
        y + height,
        0,
        size * (0.9 - 0.4 * u + (i % 3) * 0.15),
        tones.jet[i % 2],
        1 - u ** 6,
      ];
    })
  );
}

/** Where a stream meets the water: rings that grow, and foam. */
function splash(k, t, tones, x, y, size) {
  const { oval, at, stamp } = k;
  const rings = range(3).map((i) => {
    const u = (8 * t + i / 3) % 1;
    return `<ellipse rx="${n(40 + 90 * u)}" ry="${n(8 + 17 * u)}" fill="none" stroke="${tones.crest}" stroke-width="${n(5 - 3 * u)}" opacity="${n(0.8 * (1 - u))}"/>`;
  });
  const foam = range(7).map((i) => [
    -42 + 14 * i,
    -4 - 5 * Math.abs(swing(t, 11, i * 0.29)) - (i % 2) * 5,
    0,
    0.7 + 0.3 * Math.sin(1.1 * i + 0.4),
    tones.foam,
  ]);
  return at(
    x,
    y,
    rings.join('') + oval(0, 2, 52, 11, tones.foam, 0.7) + stamp('<circle r="13"/>', foam),
    0,
    size
  );
}

/** The binder with the instruction for this very case. The page about it is number seventeen. */
function binder(k) {
  const { solid, path, line, oval, box } = k;
  const [green, shade] = ['#4fb868', '#2a8450'];
  return (
    path('M-58-74H58L64-62H-64Z', '#fffaf0') +
    line('M-56-70H57M-59-66H60', '#c3d2d8', 1.6) +
    solid('M-32-66H62Q70-66 70-58V52H-32Z', green, shade, 5, 0) +
    path('M50-66H62Q70-66 70-58V-46Z', '#e6eff1') +
    solid('M-68-58Q-68-66-60-66H-28V52H-68Z', '#6fd085', shade, 5, 0) +
    box(-62, -57, 27, 46, 4, '#fffaf0') +
    line('M-56-46H-41M-56-37H-41M-56-28H-47', '#5a7f8f', 3) +
    oval(-48, 8, 13, 13, '#e6eff1') +
    oval(-48, 8, 8, 8, '#1f5f3c')
  );
}

const water = (pours) => ({
  ms: 14000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { at, under, line, path, box, down, halo } = k;
    const tones = sea(night);
    const { p, ...room } = bathroom(k, t, wide, {
      lit: true,
      sky: dawn(night),
      month: 1,
      wheel: pours,
      inside: '',
      load: under(0.6, () => lonely(k)),
    });
    const [mx, my, size] = p.machine;
    const [left, right] = wide ? [-230, 1130] : [0, 900];
    const top = my - 350 * size;
    /** A line of waves. It goes on by whole waves, so it is where it was when the round is over. */
    const crest = (y, high, long, turns) => {
      const shift = (((turns * t) % 1) + 1) % 1;
      const waves = Math.ceil((right - left) / long) + 1;
      return `M${n(left - long + shift * long)} ${n(y + 2 * swing(t, 2, y / 90))}q${long / 4}-${high} ${long / 2} 0${`t${long / 2} 0`.repeat(2 * waves - 1)}`;
    };
    /** Light on the upper half of every wave. */
    const shine = (edge, high, long, width, see) => {
      const steps = range(24).map((i) => Math.hypot(1 / 48, ((high / long) * (1 - i / 11.5)) / 12));
      const half = long * steps.reduce((sum, v) => sum + v);
      const dash = ` stroke-dasharray="${n(0.8 * half)} ${n(1.2 * half)}" stroke-dashoffset="${n(-0.1 * half)}"`;
      return line(edge, tones.crest, width, see, dash);
    };
    const veil = (i, y, high, long, turns, see) => {
      const edge = crest(y, high, long, turns);
      return (
        path(`${edge}V900H${left - long}Z`, tones.veils[i], see) + shine(edge, high, long, 5, 0.85)
      );
    };
    const mirrored = (x, w, from, tone, see, dash) =>
      line(
        `M${x} ${from}V896`,
        tone,
        w,
        see,
        ` stroke-linecap="butt" stroke-dasharray="${dash} ${20 - dash}" stroke-dashoffset="${n(-((4 * t) % 1) * 20)}"`
      );
    // The loose pipe looks out from behind the machine.
    const [sx, sy] = [mx - 40 * size, top - 28];
    const spout = under(
      0.6,
      () =>
        copper(
          k,
          `M${n(sx - 46)} ${n(top + 40)}Q${n(sx - 40)} ${n(sy + 14)} ${n(sx - 6)} ${n(sy + 2)}`
        ) +
        at(sx - 4, sy, box(-9, -13, 17, 26, 4, '#d99638') + box(-9, -13, 12, 22, 4, '#ffcf70'), -24)
    );
    const ends = wide ? [972, 602] : [818, 500];
    const over = (dx, dy) => [n(sx + dx * size), n(sy - dy)];
    const arch = under(false, () =>
      pours
        ? stream(k, t, tones, over(4, 0), over(96, 52), [ends[0], 788], [14, 29]) +
          stream(k, t, tones, over(0, 0), over(-40, 32), [ends[1], 764], [8, 16])
        : ''
    );
    // What runs over the lid and down the front of the machine. The dials stay free.
    const tongues = [210, 60, 6, 9, 46, 30, 8, 7, 250].map(
      (low, i) => low + 0.12 * low * swing(t, 4, 0.3 * i)
    );
    const film = !pours
      ? ''
      : under(false, () =>
          at(
            mx,
            my,
            path(
              `M-139-341${tongues.map((low) => `V${n(low - 334)}a11 11 0 0 0 22 0V-328a4.5 4.5 0 0 1 9 0`).join('')}V-341Z`,
              down(...tones.jet),
              0.8
            ) +
              line(
                tongues
                  .map((low, i) => (low > 20 ? `M${31 * i - 132}-330V${n(low - 338)}` : ''))
                  .join(''),
                tones.foam,
                3.5,
                0.85,
                ` stroke-dasharray="40 24 18 18" stroke-dashoffset="${n(-((20 * t) % 1) * 100)}"`
              ),
            0,
            size
          )
        );
    const span = right - left + 300;
    const swim = (phase, y, draw, light) => {
      const u = (t + phase) % 1;
      return under(light, () =>
        at(left - 150 + span * u, y + 4 * swing(t, 4, phase), draw(), 5 * swing(t, 3, phase))
      );
    };
    const pool = under(false, () => ({
      back:
        box(left, 700, right - left, 200, 0, down(...tones.deep)) +
        shine(crest(708, 5, 80, 2), 5, 80, 3.5, 0.7),
      near: veil(0, 736, 8, 100, -2, 0.72),
      middle: veil(1, 768, 10, 130, 2, 0.66),
      glare:
        mirrored(mx, 220 * size, 772, tones.white, night ? 0.16 : 0.32, 7) +
        mirrored(p.lamp[0], 70, 776, tones.glare, night ? 0.6 : 0.55, 8) +
        mirrored(p.mirror[0], 90, 772, tones.white, night ? 0.14 : 0.3, 6),
      front: veil(2, 812, 12, 160, -2, 0.6) + veil(3, 852, 14, 200, 1, 0.6),
    }));
    const flying = [
      [-120, 60, 150],
      [90, 110, 60],
      [190, 90, 260],
      [-70, 90, 80],
      [40, 70, 90],
      [260, 60, 380],
      [150, 130, 180],
      [-30, 60, 60],
    ];
    const jumping = [
      [-84, 46, 4],
      [70, 60, 4],
      [-40, 84, 4],
      [36, 96, 4],
      [96, 34, 4],
    ];
    const height = wide ? 806 : 782;
    const captain = at(
      26,
      -64,
      under(0.55, () => duck(k)),
      4,
      0.95
    );
    return frame(
      k,
      room.wall +
        room.pipe +
        pool.back +
        room.far +
        arch +
        spout +
        room.machine +
        film +
        (pours ? under(false, () => spray(k, t, tones, [sx, sy], flying)) : '') +
        pool.near +
        room.tub +
        pool.middle +
        pool.glare +
        (pours
          ? under(
              false,
              () =>
                splash(k, t, tones, ends[0], 784, 1.1) +
                spray(k, t, tones, [ends[0], 778], jumping, 1.2) +
                splash(k, t, tones, ends[1], 766, 0.6)
            )
          : '') +
        swim(0.79, height, () => rug(k, true), 0.5) +
        swim(0.29, height - 6, () => at(0, 0, captain + binder(k), -9), 0.5) +
        pool.front +
        room.lamp +
        (night ? halo(p.lamp[0], 830, 300, 60, ['#ffcf8a', 0.3]) : '')
    );
  },
});
export const place = water(true);
export const still = water(false);
