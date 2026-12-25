/** The kinds of practice, on the same stage as the words. A small bird tries every one of them. */

const sheet =
  'M150 66Q152 50 168 50L322 58Q338 60 337 76L330 306Q329 322 313 322L152 316Q136 315 137 299Z';
/** The way of the eraser over the cross: up and down, and from right to left. */
const wipe = [
  [290, 126],
  [292, 218],
  [258, 126],
  [252, 220],
  [218, 126],
  [212, 220],
  [180, 126],
  [180, 216],
];
const along = (k, u) => {
  const at = Math.min(0.9999, u) * (wipe.length - 1);
  const i = Math.floor(at);
  return [0, 1].map((n) => k.lerp(wipe[i][n], wipe[i + 1][n], at - i));
};

/** Headphones around the ear of the bird. The band goes on behind its head. */
const band = (k) => k.line('M30-106C70-104 100-80 104-44', '#a22932', 24);
const headphones = (k) =>
  k.line('M-8 4C-40-48-26-112 34-106', '#a22932', 24) +
  k.line('M-9 2C-40-48-27-110 36-106', 'red', 17) +
  k.line('M-23-46C-24-72-10-92 14-99', '#ffc9b8', 5, 0.9) +
  k.at(
    0,
    6,
    k.solid(k.pill(0, 0, 70, 92, 33), 'red', 9) +
      k.solid(k.pill(-2, 0, 38, 58, 19), 'navy', 6) +
      k.line('M-10-14V2', '#ffffff', 5, 0.5),
    { angle: -5 }
  );
const tone = 'teal';

export const pictures = {
  // A mistake is rubbed out, and there is room for the right answer.
  'practice.mistakes': {
    ms: 5200,
    still: 0.16,
    draw(t, k) {
      const rub = k.span(t, 0.12, 0.5);
      const gone = k.ramp(t, 0.5, 0.54);
      const right = k.pop(t, 0.58, 0.72) * (1 - k.ramp(t, 0.9, 0.95));
      const again = k.pop(t, 0.94, 1);
      const [x, y] = along(k, rub);
      // It comes down to the sheet, works, and goes off to the right.
      const away = 1 - k.hold(t, 0.03, 0.12, 0.5, 0.58);
      const trail = wipe
        .slice(0, 1 + Math.floor(rub * (wipe.length - 1)))
        .concat([[x, y]])
        .map(([a, b], i) => (i ? 'L' : 'M') + k.n(a) + ' ' + k.n(b))
        .join('');
      const hop = 26 * k.beat(t, 0.6, 0.7) + 14 * k.beat(t, 0.71, 0.79);
      const crumbs = [0, 1, 2, 3, 4, 5].map((i) => {
        const u = (rub * 3 + i / 6) % 1;
        return k.oval(
          x + 26 - 74 * u + 7 * i,
          y + 34 + 60 * u * u,
          5 - 0.4 * i,
          3.6 - 0.3 * i,
          i % 2 ? 'coral' : '#ffc9b8',
          (1 - away) * (1 - k.ramp(u, 0.6, 1))
        );
      });
      const eraser =
        k.solid(k.pill(0, 0, 74, 118, 20), 'coral', 8) +
        k.solid('M-41-60H41V22H-41Z', 'blue', 8) +
        k.path('M-41-36H41V-20H-41Z', 'paper') +
        k.line('M-28-50V6', '#ffffff', 6, 0.5);
      return (
        k.backdrop('peach') +
        k.shadow(240, 324, 132) +
        k.solid(sheet, '#fff8ea', 9) +
        k.line('M172 268L300 273M171 292L252 295', '#e6cfae', 11) +
        k.line('M174 84L262 88', '#e6cfae', 11) +
        (gone < 1 ? k.cross(236, 172, 54, 'red') + (rub ? k.line(trail, '#fff8ea', 58) : '') : '') +
        (again ? k.at(236, 172, k.cross(0, 0, 54, 'red'), { scale: again }) : '') +
        k.at(236, 172, k.check(0, 0, 58, 'leaf'), { scale: right }) +
        k.burst(236, 172, 78, k.span(t, 0.62, 0.78), { count: 9, width: 8 }) +
        crumbs.join('') +
        k.shadow(398, 318, 46) +
        k.bird(398, 318 - hop, 112, {
          tone,
          flip: true,
          wing: 0.75 * k.beat(t, 0.6, 0.8),
          open: k.beat(t, 0.62, 0.8),
          blink: k.beat(t, 0.24, 0.27),
        }) +
        k.at(x + 30 + 330 * away, y - 32 - 330 * away, eraser, { angle: 38 + 16 * away })
      );
    },
  },
  // Not a single cross on the sheet. It gets a star, and that has to be celebrated.
  'practice.clean': {
    ms: 5200,
    still: 0.56,
    draw(t, k) {
      const row = (i) => k.pop(t, 0.06 + 0.08 * i, 0.16 + 0.08 * i) * (1 - k.ramp(t, 0.92, 0.97));
      const star = k.pop(t, 0.34, 0.46) * (1 - k.ramp(t, 0.92, 0.97));
      const jump = [0.42, 0.52, 0.62, 0.72].map(
        (at, i) => k.beat(t, at, at + 0.1) * (1 - 0.18 * i)
      );
      const up = jump.reduce((sum, u) => sum + u, 0);
      const lines = [0, 1, 2].map(
        (i) =>
          k.line(`M216 ${114 + 62 * i}L${302 - 22 * (i % 2)} ${118 + 62 * i}`, '#e6cfae', 11) +
          k.at(181, 112 + 62 * i, k.check(0, 0, 21, 'leaf'), { scale: row(i) })
      );
      const paper = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
        const from = 0.38 + 0.19 * ((i * 0.38) % 1);
        const u = k.span(t, from, from + 0.38);
        return k.at(
          40 + 44 * i + 14 * k.swing(u, 1.5, i / 5),
          -14 + 270 * u,
          k.solid(k.pill(0, 0, 13, 19, 4), ['coral', 'gold', 'blue', 'plum'][i % 4], 3),
          { angle: 40 * i + 300 * u, opacity: u > 0 && u < 1 ? 1 - k.ramp(u, 0.8, 1) : 0 }
        );
      });
      return (
        k.backdrop('mint') +
        k.shadow(226, 324, 128) +
        k.solid(sheet, '#fff8ea', 9) +
        lines.join('') +
        k.burst(322, 86, 64, k.span(t, 0.4, 0.56), { count: 9, width: 8 }) +
        k.at(322, 86, k.star(0, 0, 46, 'gold'), { scale: star, angle: 10 + 5 * k.swing(t, 3) }) +
        paper.join('') +
        k.shadow(398, 318, 46 * (1 - 0.3 * up)) +
        k.bird(398, 318 - 34 * up, 116, {
          tone,
          flip: true,
          wing: up,
          open: k.hold(t, 0.38, 0.44, 0.8, 0.86),
          blink: k.beat(t, 0.24, 0.27),
        })
      );
    },
  },
  // A hand of cards opens. The one in the middle turns over and shows its other side.
  'practice.words': {
    ms: 5600,
    still: 0.62,
    draw(t, k) {
      const open = k.pop(t, 0.03, 0.2) * (1 - k.ramp(t, 0.9, 0.99));
      const lift = k.hold(t, 0.22, 0.34, 0.84, 0.92);
      const turn = k.ramp(t, 0.32, 0.48) - k.ramp(t, 0.78, 0.9);
      const face = Math.cos(Math.PI * turn);
      const [w, h] = [132, 176];
      const card = (tone, inside, angle, up = 0, wide = 1) =>
        k.at(
          240,
          356,
          k.at(
            0,
            -164 - up,
            k.solid(k.pill(0, 0, w, h, 22), '#fffaf0', 7) +
              k.solid(k.pill(0, 0, w - 24, h - 24, 14), tone, 6) +
              inside,
            { sx: wide }
          ),
          { angle: angle * open }
        );
      const cup = k.cup(0, 34, 64, { band: 'coral', tone: 'paper' });
      const sun = k.sun(0, 0, 25, 0);
      return (
        k.backdrop('lilac') +
        k.shadow(240, 330, 130) +
        card('coral', cup, -27) +
        card('leaf', sun, 27) +
        card(
          face > 0 ? 'plum' : 'gold',
          face > 0
            ? k.write('Ł', 0, 0, 84, '#fffaf0')
            : k.at(0, 6, k.heart(0, 0, 40, 'red'), { scale: 1 + 0.07 * k.swing(t, 6) }),
          0,
          26 * lift,
          Math.max(0.04, Math.abs(face))
        ) +
        k.sparkle(150, 74, 24 * k.beat(t, 0.46, 0.66)) +
        k.sparkle(338, 60, 18 * k.beat(t, 0.52, 0.72)) +
        k.shadow(404, 322, 40, 0.8) +
        k.bird(404, 322 - 12 * k.beat(t, 0.44, 0.54), 92, {
          tone,
          flip: true,
          open: k.beat(t, 0.44, 0.6),
          blink: k.beat(t, 0.2, 0.23),
        })
      );
    },
  },
  // Big headphones, a small bird, and it can't sit still.
  'practice.listen': {
    ms: 4200,
    still: 0.24,
    draw(t, k) {
      const beat = k.swing(t, 4);
      const down = Math.abs(k.swing(t, 2));
      const size = 236;
      const lean = 6 * k.swing(t, 2);
      const notes = [0, 1, 2, 3].map((i) => {
        const u = (t + i / 4) % 1;
        const side = i % 2 ? 1 : -1;
        return k.at(
          240 + side * (128 + 54 * u) + 8 * k.swing(t, 2, i / 4),
          208 - 158 * u,
          k.note(0, 0, 25, i % 2 ? 'plum' : 'blue', i > 1),
          { scale: k.hold(u, 0, 0.2, 0.75, 1), angle: 12 * side * beat }
        );
      });
      const squash = 1 - 0.045 * down;
      return (
        k.backdrop('sky') +
        notes.join('') +
        k.shadow(240, 326, 96) +
        k.at(
          240,
          326,
          k.at(-14, -142, band(k)) +
            k.bird(0, 0, size, {
              tone,
              blink: k.hold(t, 0.12, 0.18, 0.42, 0.48) + k.beat(t, 0.8, 0.84),
              open: 0.7 * k.beat(t, 0.55, 0.7),
              wing: 0.3 + 0.3 * k.swing(t, 2, 0.25),
            }) +
            k.at(-14, -142, headphones(k)),
          { angle: lean, sx: 2 - squash, sy: squash }
        )
      );
    },
  },
  // Its own concert: deep breath, and out come the notes.
  'practice.speak': {
    ms: 4600,
    still: 0.39,
    draw(t, k) {
      const breath = k.hold(t, 0.06, 0.2, 0.24, 0.32);
      const sing = k.hold(t, 0.26, 0.34, 0.8, 0.9);
      const voice = sing * (0.72 + 0.28 * k.swing(t, 8));
      const wave = (i) => {
        const u = (t * 3 + i / 3) % 1;
        const r = 26 + 70 * u;
        return k.at(
          262,
          146,
          k.line(
            `M${k.n(-0.8 * r)} ${k.n(-0.6 * r)}A${k.n(r)} ${k.n(r)} 0 0 0 ${k.n(-0.8 * r)} ${k.n(0.6 * r)}`,
            'coral',
            9
          ),
          { opacity: sing * (1 - u) }
        );
      };
      const microphone =
        k.line('M0 60V166', 'navy', 15) +
        k.line('M-44 168H44', 'navy', 17) +
        k.solid('M-22 34H22L14 92H-14Z', 'navy', 6) +
        k.solid(k.pill(0, 34, 62, 18, 9), 'gold', 4) +
        k.solid(k.disc(0, -12, 45), 'steel', 9) +
        k.clip(
          k.disc(0, -12, 45),
          k.line(
            'M-60-30H60M-60-12H60M-60 6H60M-60 24H60M-27-70V50M-9-70V50M9-70V50M27-70V50',
            '#7f8b9c',
            3,
            0.55
          )
        ) +
        k.line('M-26-32Q-18-44-6-46', '#ffffff', 8, 0.85);
      const notes = [0, 1].map((i) => {
        const u = (t * 2 + i / 2) % 1;
        return k.at(
          196 - 70 * u + 12 * k.swing(t, 3, i / 2),
          112 - 76 * u,
          k.note(0, 0, 23, i ? 'plum' : 'coral', !!i),
          { scale: sing * k.hold(u, 0, 0.2, 0.7, 1) }
        );
      });
      return (
        k.backdrop('butter') +
        k.shadow(152, 322, 64) +
        k.at(152, 156, microphone, { angle: -3 + 2 * voice }) +
        [0, 1, 2].map(wave).join('') +
        notes.join('') +
        k.shadow(344, 324, 74) +
        k.at(
          344,
          324,
          k.bird(0, 0, 186, {
            tone,
            flip: true,
            open: 1.9 * voice,
            wing: 0.75 * sing + 0.12 * k.swing(t, 8) * sing,
            blink: k.hold(t, 0.3, 0.36, 0.74, 0.8),
          }),
          {
            angle: 5 * breath - 6 * sing,
            sx: 1 + 0.06 * breath - 0.03 * voice,
            sy: 1 - 0.03 * breath + 0.05 * voice,
          }
        )
      );
    },
  },
};
