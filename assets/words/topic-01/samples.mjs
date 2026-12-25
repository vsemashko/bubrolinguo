/**
 * Six pictures that set the bar for the others. Each one starts with its idea in a sentence or two,
 * then come the timing and the drawing.
 */

// The doughnut: a ball of dough that has settled a little, a puddle of icing with drops of different
// length, and three bites from the right.
const bun =
  'M80 192C74 122 146 66 240 66C334 66 406 122 400 192C404 262 334 306 240 306C146 306 76 262 80 192Z';
const icing =
  'M106 152C116 106 168 82 238 82C310 82 362 106 374 150C380 174 366 188 353 184C342 180 344 168 333 168C321 168 325 200 309 202C293 204 297 178 283 178C268 178 275 224 255 226C236 228 243 184 227 184C212 184 215 206 199 206C184 206 187 178 172 178C158 178 160 192 144 192C120 192 98 182 106 152Z';
// Candied orange peel on the icing: x, y and how it lies.
const peel = [
  [152, 136, -34],
  [192, 112, 24],
  [204, 150, 74],
  [244, 104, -16],
  [262, 142, 38],
  [298, 112, 12],
  [326, 144, -30],
];
// Each bite takes one scallop out of the air and lays open a bigger one of the crumb.
const bites = [
  { at: 0.17, crumb: [360, 104, 40], air: [416, 98, 42] },
  { at: 0.26, crumb: [342, 168, 50], air: [424, 168, 45] },
  { at: 0.35, crumb: [356, 232, 38], air: [404, 240, 36] },
];

/** A doughnut on its plate at the moment t of its short life. */
function doughnut(k, t) {
  const size = bites.map(({ at }) => k.ramp(t, at, at + 0.018));
  const discs = (which, more = 0) =>
    bites
      .map(({ [which]: [x, y, r] }, i) => (size[i] ? k.disc(x, y, (r + more) * size[i]) : ''))
      .join('');
  // What lies open: the three scallops, and what is between them.
  const laid = (less) => discs('crumb', -less) + (size[2] ? k.disc(392, 172, 66 * size[2]) : '');

  const strip = ([x, y, angle], i) =>
    k.at(
      x,
      y,
      k.line('M-8 4Q0 1 9 4', '#c2540f', 10, 0.2) +
        k.line('M-9 0Q0-3 8 0', i % 3 ? 'orange' : 'gold', 9.5) +
        k.line('M-8-2.5Q-3-4 2-4', '#fff1cf', 2.6, 0.8),
      { angle }
    );
  // The pale belt of a doughnut that has swum in hot fat, first on one side, then on the other.
  const paler = (offset, opacity) =>
    `<stop offset="${offset}" stop-color="#ffe2a6" stop-opacity="${opacity}"/>`;
  const belt =
    `<radialGradient id="${k.id('belt')}" gradientUnits="userSpaceOnUse" cx="240" cy="-109" r="374">` +
    `${paler(0.85, 0) + paler(0.9, 0.7) + paler(0.93, 0.8) + paler(1, 0)}</radialGradient>`;
  const whole =
    belt +
    k.solid(bun, 'dough', 13) +
    k.path(bun, 'belt') +
    k.line('M100 150C108 128 122 112 140 100', '#ffe7b8', 9, 0.55) +
    k.at(3, 9, k.path(icing, '#8a3d12', 0.28)) +
    k.solid(icing, 'icing', 7, '#d99a86') +
    k.line('M124 144C130 122 152 106 180 99', '#ffffff', 11) +
    k.oval(199, 95.5, 6, 5, '#ffffff') +
    peel.map(strip).join('');

  const pores = [
    [330, 128, 4],
    [312, 172, 5],
    [336, 232, 4.5],
    [372, 90, 3.5],
    [322, 204, 3],
    [388, 232, 3],
    [352, 112, 2.5],
  ].map(([x, y, r]) => k.disc(x, y, r));
  const crumb =
    k.path(discs('crumb', 6), '#a5521c') +
    k.clip(
      laid(0),
      k.path('M250 30H430V310H250Z', '#efc47f') +
        k.path(laid(8), 'crumb') +
        k.path(pores.join(''), '#eebd6e') +
        k.line(bun, '#c97a2e', 13)
    );
  // The jam runs down in one drop that gets longer and longer.
  const run = 58 * k.ramp(t, 0.42, 0.84);
  const jam =
    k.solid(
      k.d`M-37-4C-39-21-24-33-2-33C22-33 52-27 54-8C55 7 41 12 31 16C26 18 27 26 25 32C23 37 15 37 13 32C12 27 11 22 7 23C2 24 2 32 2 ${40 + 0.6 * run}C2 ${36 + run} 6 ${38 + run} 6 ${44 + run}A12.5 12.5 0 0 1-19 ${44 + run}C-19 ${38 + run}-15 ${36 + run}-15 ${40 + 0.6 * run}C-15 28-19 21-26 15C-32 10-36 5-37-4Z`,
      'jam',
      5
    ) +
    k.line('M-25-7Q-23-21-6-23', '#ff9fa6', 7, 0.9) +
    k.line(k.d`M-12 ${39 + run}V${45 + run}`, '#ff9fa6', 4.4, 0.9);
  const bitten =
    size[0] > 0 &&
    k.cut(
      // The last disc blunts the thin point between two scallops.
      discs('air') + (size[2] ? k.disc(410, 207, 19 * size[2]) : ''),
      whole + k.clip(bun, crumb) + k.at(350, 168, jam, { scale: k.pop(t, 0.36, 0.52) })
    );

  const chew = bites.reduce((sum, { at }) => sum + k.beat(t, at - 0.02, at + 0.07), 0);
  // It is soft: it still trembles after the plate has stopped, and it breathes.
  const jelly = k.shake(k.after(t, 0.965), 0, 0.12, 3) + 0.12 * k.swing(t, 2);
  return (
    k.shadow(246, 334, 200) +
    k.path('M58 306C58 324 130 342 240 342C350 342 422 324 422 306Z', '#c3d3e8') +
    k.oval(240, 306, 182, 25, 'paper') +
    k.oval(240, 306, 163, 20.5, 'blue', 0.55) +
    k.oval(240, 306, 156, 19, 'paper') +
    k.oval(250, 311, 128, 13, '#8a5a4a', 0.22) +
    k.oval(246, 312, 92, 9, '#6b2f12', 0.42) +
    k.at(240, 313, k.at(-240, -306, bitten || whole), {
      angle: -1.6 * chew,
      sx: 1 + 0.03 * chew + 0.02 * jelly,
      sy: 1 - 0.05 * chew - 0.03 * jelly,
    })
  );
}

export const pictures = {
  // A week without a gap, except one. It is a real little window, with somebody who has time.
  okienko: {
    ms: 6000,
    still: 0.55,
    draw(t, k) {
      const week = [238, 184, 412, 308, { rows: ['cpkgo', 'cpogt', 'ob.nt', 'okgcp'] }];
      const gap = k.cell(...week, 2, 2);
      const grown = k.pop(t, 0.06, 0.2) * (1 - k.ramp(t, 0.9, 0.97));
      const open = k.pop(t, 0.17, 0.36) * (1 - k.ramp(t, 0.82, 0.9));
      const up = k.pop(t, 0.2, 0.36) * (1 - k.ramp(t, 0.8, 0.87));

      const [w, h] = [140, 128];
      const window = k.window(0, 0, w, h, {
        open,
        shutters: 'leaf',
        inside: k.sun(46, -36 + 80 * (1 - up), 18, t),
      });
      // He leans out: the sill cuts him off, the frame above does not. His tail stays inside.
      const cat = k.clip(
        k.d`M${-w / 2 - 6} -150H${w / 2 + 6}V8L${w / 2 - 14} 14V${h / 2}H${-w / 2 - 6}Z`,
        k.actor('rudek', 'signature', k.span(t, 0.27, 0.83), {
          x: 1,
          y: h / 2 + 50 + 130 * (1 - up),
          height: 174,
          shadow: 0,
        })
      );
      return (
        k.backdrop('mint', { ground: 0 }) +
        k.planner(...week) +
        // The rest of the week fades while he has his coffee.
        k.path(k.pill(238, 211, 394, 238, 14), '#fff6e6', 0.45 * open) +
        k.sparkle(gap.x, gap.y, 24 * k.beat(t, 0, 0.12)) +
        k.at(
          gap.x,
          k.lerp(gap.y, 204, grown),
          k.oval(0, 0, 150, 120, 'glow', open) + window + cat,
          {
            scale: k.lerp(gap.w / 160, 1, grown),
            opacity: k.hold(t, 0.05, 0.08, 0.945, 0.975),
          }
        )
      );
    },
  },

  // Hot head, cold bag. The red line climbs until the ice begins to boil.
  gorączka: {
    ms: 5600,
    still: 0.5,
    draw(t, k) {
      const heat = k.hold(t, 0.06, 0.42, 0.64, 0.95);
      const boil = heat * k.swing(t, 16);
      // The sad face of the scene for a mistake, held: its phase only sways, and once the eyes close.
      const phase = 0.4 + 0.04 * k.swing(t, 1) + 0.17 * k.beat(t, 0.7, 0.86);
      const patient = { x: 214, y: 470, height: 420, shadow: 0 };
      const { mouth, crown, angle } = k.face('szarlotka', 'try_again', phase, patient);

      const skin = 'M-19 1C-23-9-12-16 0-16C12-16 23-9 19 1C17 8-17 8-19 1Z';
      const ice = [
        k.pill(-10, -4, 9, 9, 2),
        k.pill(2, -6, 9, 9, 2),
        k.pill(12, 0, 8, 8, 2),
        k.pill(-3, 5, 9, 7, 2),
      ];
      const lid = k.solid('M-6 0V-4Q-6-6-4-6H4Q6-6 6-4V0Q0 2-6 0Z', 'coral', 0.9);
      const bag =
        k.solid(skin, 'sky', 1.6) +
        k.clip(
          skin,
          k.path(ice.join(''), '#ffffff', 0.5) +
            k.line('M-3-15Q-10-9-14 7M3-15Q10-9 14 7M0-15V7', 'blue', 0.7, 0.5)
        ) +
        k.line('M-16-4Q-14-10-8-12', '#ffffff', 2, 0.9) +
        k.at(0, -15 - 1.8 * heat * Math.abs(k.swing(t, 10)), lid, { angle: 6 * boil });
      const blush =
        k.oval(-4, 31, 9, 8, 'flush', 0.1 + 0.8 * heat) +
        k.oval(16, 24, 8, 6.4, 'flush', 0.1 + 0.8 * heat);
      // It hisses out on both sides of the bag, and flies up and away.
      const steam = [-1, 1].flatMap((side) =>
        [0, 1, 2].map((i) => {
          const u = k.after(4 * t + i / 3, 0.17 * side);
          return k.puff(crown.x + side * (70 + 92 * u), crown.y + 14 - 74 * u * u, 40, u, {
            tone: '#ffffff',
            opacity: k.ramp(heat, 0.5, 1),
          });
        })
      );

      const level = k.lerp(30, 126, heat);
      const thermometer =
        k.solid(k.pill(78, 0, 176, 31, 15.5), 'paper', 5) +
        k.path(k.pill(85, 2, 126, 12, 6), '#ecd9cd') +
        k.path(k.pill(22 + level / 2, 2, level, 12, 6), 'red') +
        k.line('M56-9.5v1.5M79-9.5v1.5M102-9.5v1.5M125-9.5v1.5', 'navy', 3.5, 0.6);

      const pillow =
        'M28 82C20 62 38 50 58 60C96 80 150 66 232 66C314 66 368 80 406 60C426 50 444 62 436 82C418 124 424 190 432 230C440 270 440 300 430 330H34C24 300 24 270 32 230C40 190 46 124 28 82Z';
      const creases =
        'M50 82Q74 104 84 132M414 82Q390 104 380 132M76 78Q104 92 116 108M388 78Q360 92 348 108';
      const quilt = 'M-20 380V312C60 268 150 286 240 282C330 286 420 268 500 312V380Z';
      const dots = [40, 120, 200, 280, 360, 440].map(
        (x, i) =>
          k.disc(x, 322 + 6 * Math.abs(i - 2.5), 8) + k.disc(x + 40, 350 + 4 * Math.abs(i - 2), 8)
      );
      const paw =
        k.solid('M-26 2C-28-16-14-24 2-23C18-23 28-14 26 2C25 16-24 17-26 2Z', '#ffdcab', 5) +
        k.line('M-8 8V-3M8 8V-3', '#dd9550', 3.5);
      return (
        k.backdrop('rose', { ground: 0, to: 'dusk', by: 0.6 * heat }) +
        k.halo('flush', '#ff4f34') +
        k.gradient('linen', ['#c9efe6', '#9fd9ce', '#74bcb6']) +
        k.solid(pillow, 'linen', 14) +
        k.line(creases, k.ink('linen'), 5, 0.35) +
        steam.join('') +
        k.actor('szarlotka', 'try_again', phase, { ...patient, wear: blush + k.at(-1, 1, bag) }) +
        k.at(mouth.x, mouth.y, thermometer, { angle: angle - 14 + 1.5 * boil }) +
        k.solid(quilt, 'blue', 12) +
        k.path(dots.join(''), '#ffffff', 0.35) +
        k.line('M-20 316C60 272 150 290 240 286C330 290 420 272 500 316', 'paper', 26) +
        k.at(172, 284, paw, { angle: -6 }) +
        k.at(304, 284, paw, { angle: 5 })
      );
    },
  },

  // There is no room between two o'clock and four o'clock, and still somebody gets in.
  wcisnąć: {
    ms: 5400,
    still: 0.49,
    draw(t, k) {
      // Three pushes: when each one starts and lands, and how deep he is then. At last he pops out.
      const pushes = [
        { from: 0.08, to: 0.15, deep: 0.34 },
        { from: 0.23, to: 0.3, deep: 0.34 },
        { from: 0.38, to: 0.46, deep: 0.32 },
      ];
      const sum = (part) => pushes.reduce((all, push) => all + part(push), 0);
      const press = sum(({ from, to }) => k.beat(t, from, to + 0.06));
      const depth =
        sum(({ from, to, deep }) => deep * k.ramp(t, from, to)) * (1 - k.pop(t, 0.88, 1));
      const tremble = depth * k.shake(t, 0.46, 0.6, 5);

      const clock = (side, tone, hour) => {
        const x = 240 + side * (92 + 28 * depth + 3 * press);
        const face = { hour, minute: 0, tone, bells: true, ring: 0.5 * press, t };
        return (
          k.shadow(x, 320, 82) +
          k.at(x + side * 60, 318, k.clock(-side * 60, -98, 86, face), {
            angle: side * (2 * depth + 4 * press + 2 * tremble),
          })
        );
      };
      // Oh! says his face as long as he is pushed. Then it is quite cosy in there.
      const gasp = ['try_again', 0.055 * k.hold(t, 0.09, 0.14, 0.5, 0.56)];
      const act = ['profesor', ...(t < 0.56 ? gasp : ['correct', k.span(t, 0.56, 0.88)])];
      const squeezed = {
        x: 240 + 2 * tremble,
        y: 318 - 90 * (1 - depth),
        height: 204,
        sx: k.lerp(0.86, 0.62, Math.min(1, 1.5 * depth)),
        sy: 1.02 + 0.1 * depth - 0.07 * press,
        shadow: 0,
      };
      const { crown } = k.face(...act, squeezed);
      const lift =
        70 * k.hold(t, 0.8, 0.87, 0.94, 1) +
        16 * (1 - press) * (1 - k.hold(t, 0.4, 0.44, 0.9, 0.96));

      const strain = [-1, 1].flatMap((side) =>
        pushes.map(({ to }) =>
          k.burst(240, crown.y + 60, 92, k.span(t, to - 0.03, to + 0.12), {
            count: 3,
            from: 0.08 * side,
            to: 0.17 * side,
            tone: 'coral',
            width: 9,
          })
        )
      );
      const lands = k.span(t, 0.45, 0.62);
      const dust = [-1, 1].map((side) => k.puff(240 + side * (24 + 22 * lands), 314, 20, lands));
      return (
        k.backdrop('lilac') +
        strain.join('') +
        clock(-1, 'teal', 2) +
        clock(1, 'gold', 4) +
        k.shadow(240, 319, 46, k.ramp(depth, 0.55, 1)) +
        k.actor(...act, squeezed) +
        k.hand(crown.x + 2, crown.y + 15 - lift, 102, { angle: 180, whose: 'szarlotka' }) +
        dust.join('')
      );
    },
  },

  // He has been waiting so long that birds have settled on his head. Only now the door opens.
  dopiero: {
    ms: 6500,
    still: 0.735,
    draw(t, k) {
      const opens = 0.57;
      const evening = k.hold(t, 0.1, 0.54, 0.9, 1);
      // From two to seven while he waits, and quickly on to the next two o'clock at the end.
      const time = 2 + 5 * k.ramp(t, 0.03, opens - 0.01) + 7 * k.ramp(t, 0.9, 0.995);
      const open = 0.86 * k.pop(t, opens, opens + 0.16) * (1 - k.ramp(t, 0.9, 0.97));

      // He looks around, loses heart, and at last he jumps for joy.
      const waits = ['idle', k.span(t, 0, 0.26)];
      const droops = [
        'try_again',
        0.42 * k.span(t, 0.26, 0.4) + 0.1 * k.span(t, 0.4, 0.56) + 0.48 * k.span(t, 0.56, 0.6),
      ];
      const cheers = ['lesson_complete', k.span(t, 0.6, 0.97)];
      const act = t < 0.26 ? waits : t < 0.6 ? droops : cheers;

      const comes = 1 - k.ramp(t, 0.08, 0.18);
      const goes = k.ramp(t, 0.93, 1);
      const nest = k.pop(t, 0.2, 0.3) * (1 - k.ramp(t, 0.93, 0.98));
      const hatched = k.pop(t, 0.42, 0.5) * (1 - k.ramp(t, 0.92, 0.95));
      const chick = (x, angle, shift) =>
        k.at(
          x,
          -5 + 8 * (1 - hatched) + 0.7 * k.swing(t, 9, shift),
          k.path(k.disc(0, -2, 4.4), 'gold') +
            k.path('M-3-2.2L0-4L3-2.2L0 1.6Z', 'orange') +
            k.path('M-1.7-2.1L0-3L1.7-2.1L0-0.6Z', 'wine') +
            k.path(k.disc(-2.2, -4, 0.75) + k.disc(2.2, -4, 0.75), '#33202a') +
            k.line('M0-6.4Q0-8 1.4-8.4', 'orange', 0.9),
          { angle }
        );
      const flying = comes + goes > 0.02;
      const bird = k.bird(-2.5 - 16 * comes + 60 * goes, 2 - 62 * comes - 62 * goes, 17, {
        wing: flying ? 0.5 + 0.5 * k.swing(t, 40) : 0,
        blink: k.beat(t, 0.35, 0.37),
      });
      const home =
        k.line('M-14-4L-18-7M13-4.5L18-8M10 0L15 1', '#7d4320', 1) +
        k.solid('M-15-5C-14 4-7 6 0 6C7 6 14 4 15-5C9-2.5-9-2.5-15-5Z', 'wood', 1.4) +
        k.line('M-12-1.5Q-4 1.5 6-0.5M-9 2.5Q1 4 11 0M-3-1.5Q5-0.5 13-3', '#7d4320', 0.9);
      const guests =
        bird +
        k.at(0, 0, (hatched > 0.02 ? chick(-11, -14, 0) + chick(11, 12, 0.3) : '') + home, {
          scale: nest,
          opacity: k.ramp(nest, 0, 0.3),
        });
      return (
        k.backdrop('peach', { to: 'dusk', by: evening }) +
        // The rays lie under the clock, so they shoot out from behind it.
        k.burst(76, 78, 57, k.span(t, opens - 0.02, opens + 0.12), { count: 12 }) +
        k.clock(76, 78, 49, { time, since: t < 0.9 ? 2 : undefined, tone: 'teal' }) +
        k.door(374, 314, 236, { open, flip: true }) +
        k.actor('teodor', ...act, {
          x: 202,
          y: 322,
          height: 200,
          wear: k.at(-1, 2, guests, { scale: 1.5 }),
        })
      );
    },
  },

  // He has waited so long that he has fallen asleep on his feet. He tips over, and the push runs
  // through the whole queue until it throws the first one into the air.
  kolejka: {
    ms: 6500,
    still: 0.04,
    draw(t, k) {
      const falls = 0.34;
      const wakes = 0.37;
      // From the front to the back: place, height, colour, and when the push arrives.
      const queue = [
        { x: 390, h: 68, tone: 'sky', hit: 0.4 },
        { x: 327, h: 98, tone: 'coral', hit: 0.385 },
        { x: 268, h: 56, tone: 'leaf', hit: 0.37 },
        { x: 216, h: 84, tone: 'plum', hit: 0.355 },
      ];
      const birds = queue.map(({ x, h, tone, hit }, i) => {
        const first = i === 0;
        const flight = first ? k.span(t, hit, hit + 0.15) : 0;
        const up = 4 * flight * (1 - flight);
        const push = k.beat(t, hit - 0.015, hit + 0.06) - 0.4 * k.beat(t, hit + 0.04, hit + 0.12);
        const lands = first ? k.beat(t, hit + 0.145, hit + 0.2) : 0;
        // One after the other they look round at him, and then back to the counter.
        const looks = (first ? 0.59 : 0.47) + 0.02 * i;
        const turn = k.hold(t, looks, looks + 0.035, 0.8 - 0.02 * i, 0.835 - 0.02 * i);
        const face = Math.cos(Math.PI * turn);
        const scolds = k.hold(t, 0.62, 0.64, 0.7, 0.72) * Math.abs(k.swing(t, 16, 0.13 * i));
        const breath = 0.012 * k.swing(t, 3, 0.21 * i);
        const art =
          k.shadow(x, 322, 0.42 * h * (1 - 0.4 * up), 1 - 0.5 * up) +
          k.bird(x + 9 * push, 322 - 118 * up, h, {
            tone,
            flip: face < 0,
            angle: 15 * push - 14 * k.swing(flight),
            sx: Math.max(0.12, Math.abs(face)) * (1 + 0.12 * lands - breath),
            sy: 1 - 0.12 * Math.max(0, push) - 0.16 * lands + breath,
            wing: up > 0 ? 0.55 + 0.45 * k.swing(t, 34) : 0,
            open: Math.max(scolds, up),
            blink: k.beat(t, 0.1 + 0.05 * i, 0.13 + 0.05 * i),
          });
        // Nobody covers a beak: who looks back stands before the others, and before him.
        return { art, layer: face < 0 ? 20 - i : i };
      });

      // He nods off, sinks further and further, and starts up.
      const sinks = k.span(t, 0.2, falls) ** 2.4 * (1 - k.ramp(t, falls + 0.005, wakes + 0.02));
      const start = k.beat(t, wakes - 0.01, wakes + 0.06);
      const asleep = 1 - k.hold(t, falls + 0.005, wakes, 0.84, 0.96);
      const act =
        asleep > 0 ? ['doze', 1.25 * k.after(t, 0.84)] : ['try_again', k.span(t, wakes, 0.84)];
      const boar = { x: 104 + 16 * sinks, y: 324, height: 240, lean: 13 * sinks, lift: 16 * start };

      const stripe = (i) => {
        const x = 408 + 25 * i;
        const way = k.d`M${x + 6} 74H${x + 31}L${x + 25} 122A12.5 12.5 0 0 1 ${x} 122Z`;
        return k.solid(way, i % 2 ? 'paper' : 'coral', [0, 5]);
      };
      const cake = (x, y) =>
        k.at(
          x,
          y - 9 * k.beat(t, 0.405, 0.45),
          k.solid(k.pill(0, -10, 36, 25, 12), 'orange', 4) +
            k.solid(
              'M-14-11C-16-27 16-27 14-11C10-6 8-12 4-12C1-12 1-4-3-4C-7-4-5-12-8-12C-11-12-13-7-14-11Z',
              'paper',
              2
            )
        );
      // The stall goes on beyond the edge.
      const shade = k.ink('teal');
      const stand =
        k.shadow(480, 322, 84) +
        k.path('M422 100H500V322H432Q422 322 422 312Z', 'teal') +
        k.inset(
          k.pill(490, 166, 108, 104, 10),
          '#ffe9ad',
          9,
          k.path('M430 100H500V142H430Z', k.ink('gold'), 0.3)
        ) +
        cake(456, 215) +
        cake(490, 215) +
        cake(473, 194) +
        k.path(k.pill(492, 280, 104, 54, 10), shade, 0.3) +
        k.path('M422 232H500V244H422Z', shade, 0.4) +
        k.solid(k.pill(482, 223, 136, 20, 9), 'wood', 6) +
        k.path('M422 110H436V142H422Z', shade, 0.35) +
        [0, 1, 2].map(stripe).join('') +
        k.solid(k.pill(482, 70, 144, 18, 9), 'wood', 5);
      return (
        k.backdrop('butter') +
        stand +
        [...birds, { art: k.actor('dzejson', ...act, { ...boar, on: asleep }), layer: 10 }]
          .sort((a, b) => a.layer - b.layer)
          .map(({ art }) => art)
          .join('')
      );
    },
  },

  // Three bites, and the jam comes out. Then the next one, please.
  pączek: {
    ms: 5200,
    still: 0.66,
    draw(t, k) {
      const leaves = k.span(t, 0.85, 0.94) ** 2;
      const comes = 1 - (1 - k.span(t, 0.88, 0.97)) ** 3;
      const crumbs = bites.flatMap(({ at, crumb: [x, y] }, i) => {
        const u = k.span(t, at, at + 0.14);
        const fly = (side, j) =>
          k.oval(
            x + 20 + 14 * i + 62 * side * u,
            y - 90 * (0.7 + 0.2 * j) * u + 250 * u * u,
            5 - 0.7 * j,
            4.4 - 0.7 * j,
            j % 2 ? '#c06a28' : '#ffe2a2',
            1 - k.ramp(u, 0.75, 1)
          );
        return u > 0 && u < 1 ? [-1.1, -0.3, 0.5, 1.2].map(fly) : [];
      });
      return (
        k.backdrop('sky') +
        k.gradient('dough', ['#f9c676', '#e2933c', '#b8621f']) +
        k.gradient('icing', ['#fffdfa', '#fff4ec', '#fbdccf']) +
        k.gradient('crumb', ['#f6cf83', '#ffe9b4', '#fff4d6'], 'x2="1" y2=".3"') +
        k.gradient('jam', ['#ee4a62', '#c41f45', '#8f1338']) +
        (leaves < 1 ? k.at(480 * leaves, 0, doughnut(k, t)) : '') +
        crumbs.join('') +
        k.sparkle(132, 124, 26 * k.beat(t, 0.03, 0.15)) +
        (comes ? k.at(-470 * (1 - comes), 0, doughnut(k, t < 0.5 ? t : t - 1)) : '')
      );
    },
  },
};
