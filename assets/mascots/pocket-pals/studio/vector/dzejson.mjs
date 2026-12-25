// Dzejson Kabanos. The pose is constructed in the boar's own drawing
// coordinates. His supporting hoof lands at (140, 434) before projection.
import { doings, isDoing, isMood, moods, presence } from './presence.mjs';
import { kit } from './props.mjs';

const rad = Math.PI / 180;
const tau = 2 * Math.PI;
const scale = 1.1;
const stage = (p) => [30 + p[0] * scale, 506 + (p[1] - 434) * scale];
const num = (x) => Math.round(x * 100) / 100;
const xy = (p) => p.map(num).join(' ');
const plus = ([x, y], [a, b]) => [x + a, y + b];
const diff = ([x, y], [a, b]) => [x - a, y - b];
const mix = (a, b, t) => a + (b - a) * t;
const between = ([x, y], [a, b], t) => [mix(x, a, t), mix(y, b, t)];
const polar = (a, d) => [Math.cos(rad * a) * d, Math.sin(rad * a) * d];
const rotate = ([x, y], a) => [
  x * Math.cos(rad * a) - y * Math.sin(rad * a),
  x * Math.sin(rad * a) + y * Math.cos(rad * a),
];
const clamp = (t) => Math.max(0, Math.min(1, t));
function ramp(t, a, b) {
  const u = clamp((t - a) / (b - a));
  return u * u * (3 - 2 * u);
}
const hold = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
const beat = (t, a, b, c) => ramp(t, a, b) * (1 - ramp(t, b, c));
const group = (tx, art) => '<g transform="' + tx + '">' + art + '</g>';
const at = (p, a, art) => group('translate(' + xy(p) + ') rotate(' + num(a) + ')', art);
const pivot = (p, a, art) => group('rotate(' + num(a) + ' ' + xy(p) + ')', art);
const fade = (weight, art) =>
  weight <= 0.001 ? '' : '<g opacity="' + num(clamp(weight)) + '">' + art + '</g>';
const path = (d, c, extra = '') => '<path d="' + d + '" fill="' + c + '" ' + extra + '/>';
const line = (d, c, w) =>
  path(
    d,
    'none',
    'stroke="' +
      c +
      '" stroke-width="' +
      num(w) +
      '" stroke-linecap="round" stroke-linejoin="round"'
  );
const oval = (x, y, w, h, c) =>
  '<ellipse cx="' +
  num(x) +
  '" cy="' +
  num(y) +
  '" rx="' +
  num(w) +
  '" ry="' +
  num(h) +
  '" fill="' +
  c +
  '"/>';
const clip = (id, d, art) =>
  '<clipPath id="dz-' +
  id +
  '">' +
  path(d, 'black') +
  '</clipPath><g clip-path="url(#dz-' +
  id +
  ')">' +
  art +
  '</g>';
const paint = (id) => 'url(#dz-' + id + ')';
function space(origin, angle, anchor = [0, 0]) {
  return {
    angle,
    map: (p) => plus(origin, rotate(diff(p, anchor), angle)),
    /** From the drawing back into this space. */
    find: (p) => plus(rotate(diff(p, origin), -angle), anchor),
    draw: (art) => at(origin, angle, group('translate(' + xy([-anchor[0], -anchor[1]]) + ')', art)),
  };
}
const tones = {
  mane: ['#8c4825', '#602e18', '#71381c'],
  curl: ['#8f4322', '#6d341c'],
  fur: ['#a4572d', '#954b28', '#844120'],
  chin: ['#e6935c', '#d57542'],
  cheek: ['#ed805c', '#eb744e'],
  snout: ['#e47e5f', '#c56850'],
  nostril: ['#402010', '#69301b'],
  tusk: ['#fff0cc', '#ffdea9'],
  ear: ['#bb5537', '#e47c5b'],
  eye: ['#341509', '#52230f'],
  leg: ['#733418', '#9a4f28'],
  foot: ['#67331e', '#46220f'],
  palm: ['#a6542b', '#753719'],
  hand: ['#a05229', '#854323'],
  coat: ['#424051', '#333346', '#292a3c'],
  sleeve: ['#454458', '#353446'],
  cuff: ['#303046', '#212332'],
  zip: ['#fff2cd', '#f5cd9c'],
  glass: ['#275974', '#13334b', '#0a1e35'],
  gold: ['#fff8c6', '#f3b147'],
};
const defs =
  '<defs>' +
  Object.entries(tones)
    .map(
      ([id, colors]) =>
        '<linearGradient id="dz-' +
        id +
        '" x1="25%" y1="0%" x2="53%" y2="100%">' +
        colors
          .map((c, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="' + c + '"/>')
          .join('') +
        '</linearGradient>'
    )
    .join('') +
  '</defs>';

function eye(p, far, s, id = far ? 'far' : 'near') {
  const shut = Math.max(s.blink, far ? 0 : s.wink);
  const h = (16 + s.worry * 3.1) * (1 - shut) + 2.25 * shut;
  const w = 17 + 3.1 * s.worry + 0.9 * shut;
  // Closed in joy it is an arc, closed by effort or sleep a bowl.
  const b = shut * (-8 + 16 * (s.worry + s.grit + s.sleep));
  const delta = (far ? -1 : 1) * s.worry * 3;
  const gap = 1 - shut;
  const lid = `M${-w} ${delta}C${-w} ${b * 0.4 - h * 0.56} ${-w * 0.53} ${b - h} 0 ${b - h}S${w} ${b * 0.4 - h * 0.56} ${w} ${-delta} C${w} ${b * 0.6 + h * 0.63} ${w * 0.61} ${b + h} 0 ${b + h}S${-w} ${b * 0.4 + h * 0.58} ${-w} ${delta}Z`;
  const x = (-5 + s.lookX * 6 + (far ? -1 : 1) * s.worry * 2.7) * gap;
  const y = s.lookY * 4.4;
  const twinkle = ramp(gap, 0.35, 0.99);
  const iris =
    oval(x, y, 15 + 3 * s.worry + 9 * shut, 17 + 2.5 * s.worry, paint('eye')) +
    fade(
      twinkle,
      oval(x + 5, y - 5, 4.7 + s.worry, 4.4 + s.worry, '#fff6dc') +
        fade(
          s.worry,
          oval(x - 3, y + 4, 2.7, 2.7, '#fff2c2') + line('M-10 12Q-2 17 6 13', '#bc7136', 2)
        )
    );
  const eyeball = path(lid, '#fff1d2') + clip(id, lid, iris);
  // Closed in delight it has to be seen from afar, so it becomes one bold arc.
  const laugh = s.joy * ramp(shut, 0.55, 0.95);
  const eyebrow = far
    ? path('M-14 3C-13 -6 -3 -12 6 -8Q14 -4 15 4Q5 -5 -8 6Q-15 12 -14 3', '#361a0f')
    : path('M-21 11Q-14 -18 15 -5Q22 -2 19 2Q-8 -3 -21 11', '#361a0f');
  return (
    at(
      p,
      far ? -14 : -9,
      group(
        'scale(' + (far ? '0.74 0.79' : '1 1') + ')',
        laugh > 0
          ? fade(1 - laugh, eyeball) +
              fade(laugh, line('M-17 5Q-13 -10 0 -11Q13 -10 17 5', '#361a0f', far ? 8 : 7))
          : eyeball
      )
    ) +
    at(
      [
        p[0] + (far ? -3 : 0),
        p[1] - (far ? 30 : 34) + s.brow + 1.5 * s.worry + 6 * s.grit + (far ? 1 : -1) * s.arch,
      ],
      (far ? 1 : -1) * (34 * s.worry + shut * 5 - 22 * s.grit),
      eyebrow
    )
  );
}

function snout(s) {
  return at(
    [292 + s.noseX, 153 + s.noseY],
    s.sniff,
    path('M-41 21 Q-34 46 3 42 Q32 37 37 12 Q22 28 -41 21', '#6c331d') +
      path(
        'M-39 16 C-39 -7 -12 -42 4 -39 C22 -37 42 -15 39 5 C36 29 7 41 -17 38 C-31 36 -39 31 -39 16',
        paint('snout')
      ) +
      path('M-37 5 C-32 -11 -9 -41 5 -39 Q15 -38 21 -31 Q13 -35 5 -35 Q-11 -37 -37 5', '#ed9976') +
      at(
        [-10, 3],
        13,
        oval(0, 1.8, 8, 16, '#a24e34') + oval(-1, 0, 6.1 + 1.6 * s.flare, 15.2, paint('nostril'))
      ) +
      at(
        [20, -2],
        -13,
        oval(1, 1, 6.7, 15, '#a24e34') + oval(0, 0, 5.25 + 1.45 * s.flare, 14, paint('nostril'))
      )
  );
}

function jaw(s) {
  const f = s.frown,
    smile = s.smile;
  // A small mouth draws together between the tusks.
  const less = (p, q) => between(p, q, s.small);
  const left = less(plus([204, 175], [18 * f, 43 * f]), [244, 210]);
  const right = less(plus([323, 181], [-29 * f, 33 * f]), [283, 208]);
  const a = less(plus([225, 204], [1 * f, -29 * f - 3 * smile]), [251, 194]);
  const b = less(plus([290, 201], [-18 * f, -27 * f + 3 * smile]), [275, 193]);
  const h = mix(7 + 32 * smile + 6 * f, 3, s.small);
  const d = `M${xy(left)} C${xy(a)} ${xy(b)} ${xy(right)} C${xy(plus(b, [0, h]))} ${xy(plus(a, [0, h]))} ${xy(left)}Z`;
  const upper = `M${xy(left)}C${xy(a)} ${xy(b)} ${xy(right)}`;
  const lips = path(d, '#491e0d') + line(upper, '#401a0b', 3 + 4 * f);
  return (
    fade(
      f,
      path('M196 169Q225 134 291 168Q320 203 286 221C235 244 187 218 196 169', paint('chin'))
    ) +
    (s.blow ? fade(1 - s.blow, lips) : lips) +
    fade(smile, clip('tongue', d, oval(259, 225, 24, 16, '#e4795c'))) +
    (s.teeth > 0 ? clip('teeth', d, line(upper, '#fff6dd', 22 * s.teeth)) : '') +
    fade(
      s.grit,
      path(d, '#fff0cc') +
        line(
          `M${xy(between(left, a, 0.45))}C${xy(plus(a, [4, h * 0.42]))} ${xy(plus(b, [-6, h * 0.42]))} ${xy(between(right, b, 0.45))}`,
          '#8a4a2c',
          2.6
        )
    ) +
    fade(
      s.lick,
      at(
        [229, 193],
        8,
        path('M-10 -4Q-11 14 0 15Q11 14 10 -4Z', '#e4795c') + line('M0 0V6', '#b9503d', 2.2)
      )
    ) +
    fade(
      s.blow,
      oval(219, 193, 22, 18, paint('fur')) +
        oval(270, 205, 14, 12, '#6f3116') +
        oval(270, 204, 13, 11, '#c0694a') +
        oval(271, 205, 7, 6.2, '#3e1a09')
    ) +
    fade(
      (1 - f) * (1 - s.blow),
      path('M196 181Q198 170 214 170Q216 172 209 174Q202 179 196 181', '#3e1a09')
    ) +
    fade(f * (1 - s.small), line('M242 207 Q250 201 262 207', '#f2a565', 3.3)) +
    fade(s.small, line('M256 220Q264 216 273 219', '#f2a565', 3.3))
  );
}
function tusks(s) {
  return (
    at(
      [244 - 15 * s.frown, 177 + 6 * s.frown],
      -14 * s.frown,
      path('M-17 6 Q-9 24 6 20 Q17 17 15 6Z', '#733317') +
        path(
          'M-8 -21C-12 -22 -23 -6 -16 8C-10 23 14 21 15 8Q16 3 10 1Q-5 -3 -6 -17Q-6 -21 -8 -21',
          paint('tusk')
        ) +
        path('M-9 14 Q9 15 12 4Q19 11 8 16Q-3 21 -9 14', '#f4c888')
    ) +
    at(
      [331, 177 + 3 * s.frown],
      10 * s.frown,
      path('M-17 8C-12 21 10 16 16 -7Q19 -19 13 -15Q5 -4 -6 -4L-18 2Z', paint('tusk')) +
        path('M-16 7Q5 16 15 -6Q9 15 -3 17Q-11 17 -16 7', '#f3c58a')
    )
  );
}
function muzzle(s) {
  const crease = path('M237 140 Q250 128 267 129 Q253 131 237 140', '#77361a');
  // It would run right across an eye that is wide with worry, or that laughs.
  const gone = Math.max(s.small, s.joy);
  return at([s.yaw, s.pitch], 0, jaw(s) + tusks(s) + (gone ? fade(1 - gone, crease) : crease));
}
const skullLine =
  'M96 215 C97 182 127 154 126 120 C155 71 203 64 232 76 C265 74 287 98 302 141 L327 179 Q348 207 297 235L250 263C195 265 121 248 112 219L95 228Z';
function nearEar(s) {
  return pivot(
    [130, 128],
    s.ear,
    path('M69 127C88 174 118 169 135 137L118 124Z', '#63321b', 'opacity=".6"') +
      path('M68 103Q84 98 142 122 Q138 149 108 156C76 163 58 112 68 103', paint('fur')) +
      path('M70 108Q103 126 134 136C119 166 75 165 70 108', paint('ear'))
  );
}
/** Between two paths that are drawn with the same commands. */
function morph(from, to, t) {
  const number = /-?[\d.]+/g;
  const goal = to.match(number);
  let i = 0;
  return t ? from.replace(number, (v) => num(mix(Number(v), Number(goal[i++]), t))) : from;
}
function head(s) {
  const mane = group(
    'rotate(' + num(s.hair) + ' 213 96)',
    path(
      'M99 254Q80 228 91 206L68 216L82 185L50 210Q53 191 80 165L53 177Q58 149 83 145 Q68 97 123 82 L91 76Q111 49 146 59L119 39 Q159 29 188 45L173 26 Q201 28 216 50 Q213 38 210 34Q241 43 229 111 L181 203Z',
      paint('mane')
    ) +
      path(
        'M93 75 Q120 55 178 79 Q159 55 128 42 Q204 59 210 100 Q112 151 85 115L128 87Z',
        '#582810',
        'opacity=".47"'
      )
  );
  const farEar = pivot(
    [252, 81],
    s.farEar,
    // When he is sorry it folds over in the middle and hangs down.
    path(
      morph(
        'M229 80Q240 48 262 32Q267 29 269 36Q287 74 266 103Z',
        'M229 80Q246 38 296 66Q303 71 300 78Q288 84 266 103Z',
        s.fold
      ),
      '#592917'
    ) +
      path(
        morph(
          'M250 85 Q260 49 267 34Q286 70 268 98Z',
          'M258 88 Q272 66 298 76Q288 82 268 98Z',
          s.fold
        ),
        paint('ear')
      )
  );
  const face = at(
    [s.yaw, s.pitch],
    0,
    oval(169, 167 - 3 * s.joy, 19 + 3 * s.worry + 2 * s.joy, 13.7, paint('cheek')) +
      eye([205, 136], false, s) +
      eye([268 - 8 * s.worry, 122 - 3 * s.worry], true, s)
  );
  return (
    mane +
    farEar +
    path(skullLine, paint('fur')) +
    path('M94 221Q107 218 112 210Q107 234 151 242L98 257Q90 245 94 221', '#753711') +
    nearEar(s) +
    face
  );
}

function leg(hip, foot, a, far) {
  const q = far ? 1 : -1;
  const top = plus(hip, [-48, -30]),
    inner = plus(hip, [44, -20]);
  const bottom = plus(foot, [q * 26, -14]),
    instep = plus(foot, [-q * 24, -12]);
  const left = far ? instep : bottom,
    right = far ? bottom : instep;
  return (
    path(
      `M${xy(top)}Q${xy(plus(left, [-6, -22]))} ${xy(left)}Q${xy(foot)} ${xy(right)}Q${xy(plus(right, [18, -25]))} ${xy(inner)}Z`,
      far ? '#713419' : paint('leg')
    ) +
    at(
      foot,
      a,
      path('M-25 -18Q-1 -13 13 -16 Q23 -18 27 -3 Q24 3 6 0H-19 Q-27 0 -25 -18Z', paint('foot')) +
        path(far ? 'M13 0L10 -12Q17 -7 18 0Z' : 'M-11 0 Q-8 -14 3 -14 L-7 0Z', '#3f1d0f')
    )
  );
}
function tail(s) {
  const angle = s.tail;
  return pivot(
    [118, 371],
    angle,
    line('M127 370 Q95 386 79 353', '#69351c', 10) +
      pivot(
        [83, 355],
        s.flick,
        path(
          'M84 361C48 367 45 319 80 305 Q72 320 79 336Q80 326 87 321Q99 345 84 361',
          paint('mane')
        )
      )
  );
}
function jacket() {
  return (
    path('M111 344L301 341L299 370Q270 399 217 401L146 395L113 379Z', paint('leg')) +
    path('M106 354Q121 382 193 376L299 356L295 373C252 389 158 394 116 375Z', '#64331b') +
    path(
      'M106 358C99 332 113 280 140 221L275 211 Q324 239 312 354C318 390 129 385 108 364Z',
      paint('coat')
    ) +
    path('M114 328Q160 358 227 350L218 357Q155 363 107 344Z', '#272738') +
    path('M249 249Q270 282 248 378L238 378 Q257 289 240 254Z', paint('zip')) +
    path('M149 304L124 336L130 340L155 307Z M292 302L311 335L306 340L287 306Z', '#272738') +
    oval(255, 278, 5, 8, paint('zip'))
  );
}
function collar() {
  return (
    path('M123 245L248 258L251 271L124 277Z M252 265L301 241L308 267L260 277Z', '#3c3b4e') +
    path(
      'M105 245C131 217 229 206 251 260Q267 221 313 235L295 252Q265 252 251 267 Q208 235 122 267Z',
      paint('zip')
    ) +
    path('M118 253Q147 229 242 249L252 261L288 242L311 270L287 270L151 270Z', '#353448') +
    path('M126 244Q179 222 243 256L251 263L289 245L303 256L250 272L140 263Z', '#232431') +
    path('M106 245C151 210 225 220 244 264Q172 246 141 261L121 267Z', paint('sleeve')) +
    path('M259 262 Q275 232 312 239L297 257Z', paint('coat'))
  );
}
/** The end of a sleeve, over the wrist. `back` is the way to the elbow, where it must not wrap. */
function cuff({ elbow, wrist, back = angle(wrist, elbow) }) {
  const d = Math.hypot(...diff(elbow, wrist));
  const cut = Math.min(d * 0.53, 31);
  return at(
    wrist,
    back,
    path(
      `M-4 -25Q${cut / 2} -29 ${cut} -25Q${cut - 8} -3 ${cut} 26Q8 30 -5 26Q-11 0 -4 -25`,
      paint('cuff')
    ) + path(`M${cut - 4} -24Q${cut - 11} 0 ${cut - 5} 26L-4 26Q-9 -4 -4 -24Z`, paint('sleeve'))
  );
}
const sleeve = (arm, far) => upperSleeve(arm, far) + cuff(arm);
function upperSleeve(arm, far) {
  const { shoulder: p, elbow: e, wrist: w } = arm;
  const d = Math.hypot(...diff(e, w));
  const middle = between(p, e, 0.5),
    end = between(e, w, 0.45);
  const seam = `M${xy(p)} L${xy(middle)} Q${xy(e)} ${xy(end)} L${xy(between(w, e, Math.min(0.5, 18 / d)))}`;
  // Project each stripe along the bend. The curve tightens where a bent
  // sleeve folds over the chest, then opens with the elbow.
  const stripe = (side) => {
    const coords = far
      ? side < 0
        ? [
            [300, 252],
            [357, 301],
            [235, 288],
          ]
        : [
            [291, 255],
            [338, 286],
            [232, 276],
          ]
      : side < 0
        ? [
            [134, 252],
            [104, 293],
            [194, 327],
          ]
        : [
            [150, 252],
            [124, 286],
            [217, 316],
          ];
    const a0 = angle(p, e) + 90,
      a1 = angle(e, w) + 90;
    const guide = [
      plus(p, polar(a0, 7 * side)),
      plus(e, polar(a0, 8 * side)),
      plus(w, polar(a1, 7 * side)),
    ];
    const neutral = far
      ? [
          [293, 257],
          [333, 320],
          [220, 293],
        ]
      : [
          [145, 262],
          [119, 334],
          [217, 308],
        ];
    const bones = [p, e, w];
    const [start, bend, finish] = guide.map((q, i) => {
      const offset = rotate(diff(coords[i], neutral[i]), arm.frame.angle);
      return between(q, plus(bones[i], offset), arm.fold * arm.fold);
    });
    return line(`M${xy(start)}Q${xy(bend)} ${xy(finish)}`, '#ffe9be', 6);
  };
  return (
    group('translate(0 6)', line(seam, '#20202f', 57)) +
    line(seam, paint('sleeve'), 56) +
    stripe(-1) +
    stripe(1)
  );
}
function hand({ wrist: w, angle }, thumb = 0, zoom = 0) {
  return at(
    w,
    angle,
    group(
      'scale(' + (1 + 0.74 * zoom) + ')',
      path('M-10 -18Q9 -31 26 -18Q43 -6 33 12Q29 23 7 22L-7 20Q-17 1 -10 -18Z', paint('palm')) +
        path('M13 -14Q25 -24 34 -15C47 -2 41 15 31 16Q17 17 10 5Z', paint('hand')) +
        path('M20 2Q24 1 32 -1Q42 -1 42 3Q36 1 29 3Q25 4 20 2', '#512512') +
        path(
          `M-1 -18 C3 ${-28 - 3 * thumb} ${11 + 31 * thumb} ${-30 - 4 * thumb} ${17 + 36 * thumb} ${-21 - 3 * thumb} C${26 + 39 * thumb} ${-15 - 10 * thumb} ${18 + 51 * thumb} -8 ${12 + 24 * thumb} -4Q-3 4 -1 -18Z`,
          paint('hand')
        ) +
        fade(thumb, at([16 + 35 * thumb, -17 - 4 * thumb], 0, line('M-7 0L-1 0', '#d68549', 2))) +
        (thumb > 0
          ? group(
              'translate(' +
                num(17 + 4 * thumb) +
                ' 10) scale(' +
                num(0.58 + 0.42 * thumb) +
                ' ' +
                num(0.22 + 0.78 * thumb) +
                ')',
              path(
                'M-17 4 Q-16 -17 9 -14 Q25 -13 21 4 Q28 17 17 20 Q12 29 5 25 Q-9 29 -15 12Z',
                paint('hand')
              ) + fade(thumb, line('M14 5L18 17M4 10Q7 17 6 22M-6 10L-5 19', '#5a2a12', 2.2))
            )
          : '') +
        fade(
          zoom,
          at(
            [15, -1],
            21,
            path(
              'M-11 20Q-21 11 -19 0Q-25 -14 -11 -17Q-5 -24 7 -19Q18 -21 20 -11Q26 -1 16 15Q3 25 -11 20',
              paint('palm')
            ) +
              line(
                'M-8 -15 Q-12 -7 -10 -3 M4 -17 Q1 -12 2 -5 M15 -14 Q11 -8 12 -5',
                '#6a2f13',
                2.1
              ) +
              path('M-16 -1Q-20 1 -21 7Q-19 18 -5 19Q9 18 2 10Z', paint('hand')) +
              line('M-5 -17Q-1 -19 3 -18M8 -16L12 -15', '#da8450', 2.1)
          )
        )
    )
  );
}
const angle = (p, q) => Math.atan2(q[1] - p[1], q[0] - p[0]) / rad;
function joint(frame, shoulder, elbow, wrist, a) {
  return {
    frame,
    fold: 1,
    shoulder: frame.map(shoulder),
    elbow: frame.map(elbow),
    wrist: frame.map(wrist),
    angle: frame.angle + a,
  };
}

// Angles and projected lengths for the two links of a sleeve, plus the
// rotation of the cloven hoof. Starting in polar coordinates keeps a wrist
// from cutting through the elbow while unfolding the arms.
const poses = {
  drop: [
    [140, 99, 64, 53, 78],
    [46, 80, 63, 54, 94],
  ],
  hip: [
    [126, 21, 68, 59, 12],
    [50, 157, 63, 59, 156],
  ],
  bump: [
    [155, -134, 71, 55, -116],
    [54, 153, 67, 60, 158],
  ],
  point: [
    [148, -130, 73, 74, -90],
    [48, 150, 62, 48, 143],
  ],
  flex: [
    [159, -108, 76, 71, -94],
    [11, 287, 68, 61, 289],
  ],
};
function limb(body, far, s) {
  const p = far ? [293, 257] : [145, 262];
  const e = far ? [333, 320] : [119, 334],
    w = far ? [220, 293] : [217, 308];
  const a = far ? 192 : -19;
  const [action, t, accent = 0] = far ? s.far : s.near;
  const follow = t * accent;
  if (t === 0) return joint(body, p, e, w, a);
  const [upper, lower, d, h, rotation] = poses[action][far ? 1 : 0];
  const u0 = angle(p, e),
    v0 = angle(e, w) + (far ? 360 : 0);
  const arc = Math.sin(t * Math.PI);
  const u = mix(u0, upper, t) + follow;
  const v = mix(v0, lower, t) + follow * 0.6;
  // The far arm opens beneath the tusk before it lifts into the flex.
  const sweep = far && action === 'flex' ? arc : 0;
  const elbow = plus(plus(p, polar(u, mix(Math.hypot(...diff(e, p)), d, t))), [
    7 * sweep,
    7 * sweep,
  ]);
  const wrist = plus(plus(elbow, polar(v, mix(Math.hypot(...diff(w, e)), h, t) - 14 * arc)), [
    10 * sweep,
    24 * sweep,
  ]);
  const arm = joint(body, p, elbow, wrist, mix(a, rotation, t) + follow * 0.85);
  arm.fold = 1 - t;
  return arm;
}
// The hinge is the shared origin of the spectacles and the pinching hoof.
// Use the moving face as the target even when he leans into the wink.
function fitShades(s, body, skull) {
  const high = skull.map([158 + s.yaw, 120 + s.pitch]);
  const low = body.map([135, 295]);
  const { wear, peek } = s;
  const turnAngle = mix(8 + body.angle, skull.angle - 10, wear) + peek * 3;
  const hinge = plus(between(low, high, wear), [
    -48 * Math.sin(Math.PI * wear) ** 2,
    28 * peek + 4 * s.recoil,
  ]);
  const frame = space(hinge, turnAngle);
  const wrist = frame.map([-12, 35]);
  const hoof = space(wrist, turnAngle, [-12, 35]);
  const p = body.map([145, 262]);
  const e = plus(p, [
    -72 + 4 * wear - 17 * Math.sin(Math.PI * wear),
    31 - 70 * wear + 12 * peek + 21 * Math.sin(Math.PI * wear),
  ]);
  const left = { frame: body, shoulder: p, elbow: e, wrist, angle: turnAngle, fold: 0 };
  return { frame, hoof, left, high };
}
function sunGlasses(s, frame) {
  const glint = -64 + 290 * s.glint;
  const shine =
    s.glint === 0 || s.glint === 1
      ? ''
      : group(
          'translate(' + num(glint) + ' 0)',
          path('M-16 -9H6L-41 56H-63Z', '#77d8e9', 'opacity=".43"') +
            path('M15 -9H22L-25 56H-32Z', '#d4ffff', 'opacity=".69"')
        );
  const lens = (near, outline) => {
    const top = near ? 'M11 5 Q42 -1 64 6' : 'M88 4Q109 0 135 6';
    return (
      path(outline, paint('glass'), 'stroke="#162034" stroke-width="6" stroke-linejoin="round"') +
      clip(near ? 'lensL' : 'lensR', outline, shine) +
      line(top, '#97d1de', 2.4) +
      fade(0.85, line(near ? 'M20 38 Q41 51 59 35' : 'M95 35 Q112 46 128 33', '#365c77', 1.8))
    );
  };
  return frame.draw(
    line(`M1 4L${-32 * s.wear} ${4 + 11 * s.wear}`, '#212336', 6) +
      path('M-3 -1 Q36 -7 76 0 Q115 -7 149 0 L147 12Q112 2 80 10L64 10Q25 2 -5 11Z', '#1b2234') +
      lens(false, 'M82 4 Q111 -3 143 3 L138 22 C135 48 94 52 87 30Z') +
      lens(true, 'M5 4 Q39 -4 71 4 L66 26 C62 53 16 53 11 29Z') +
      line('M70 12Q76 5 84 12', '#172437', 5) +
      oval(9, 8, 3.8, 2.4, paint('gold')) +
      oval(139, 7, 3.4, 2.4, paint('gold'))
  );
}
function grip(s, glass) {
  const { hoof, frame } = glass;
  const back = hoof.draw(
    path('M-28 35C-43 12 -23 -12 -3 -12Q10 -7 1 11L7 29Q-9 49 -28 35', paint('palm'))
  );
  return (
    back +
    sunGlasses(s, frame) +
    hoof.draw(
      path(
        'M-23 -1C-14 -14 11 -12 12 0Q15 12 4 14Q-7 12 -10 14C8 18 2 36 -11 36 Q-34 34 -35 15Q-34 0 -23 -1',
        paint('hand')
      ) +
        line('M-23 13Q-16 10 -8 14M-22 26Q-11 20 -3 26', '#642e17', 2.6) +
        line('M-6 -5Q3 -7 7 -2', '#c97947', 2.1)
    )
  );
}
export function dzejsonContact(t) {
  const { s, glass } = pose('signature', t);
  return {
    hinge: stage(glass.frame.map([0, 0])),
    finger: stage(glass.hoof.map([0, 0])),
    temple: stage(glass.high),
    worn: s.wear === 1 && s.peek === 0,
    glint: s.glint,
    peek: s.peek,
  };
}

function acting(event, t, gaze) {
  const pulse = (a, b, c) => beat(t, a, b, c);
  const stay = (a, b, c, d) => hold(t, a, b, c, d);
  const wave = (rate, phi = 0) => Math.sin(tau * (t * rate + phi));
  const air = stay(0, 0.14, 0.86, 1);
  const breath = wave(1) * air;
  const s = {
    x: 0,
    dy: 1.75 * breath,
    lean: 0,
    lift: 0,
    nod: 0,
    tilt: 0,
    yaw: 0,
    pitch: 0,
    wink: 0,
    blink: 0,
    worry: 0,
    frown: 0,
    smile: 0,
    brow: 0,
    arch: 0,
    lookX: 0,
    lookY: 0,
    hair: 0,
    ear: 1.5 * breath,
    farEar: 1.3 * breath,
    tail: 3.3 * breath,
    flick: -4.6 * breath,
    flare: 0,
    noseX: 0,
    noseY: 0.86 * breath,
    sniff: 0,
    kick: 0,
    step: 0,
    kickFar: 0,
    heel: 0,
    punch: 0,
    thumb: 0,
    near: ['hip', 0],
    far: ['hip', 0],
    // Only for what he does beside an exercise: the neck pushed forward, effort in the face, lips
    // that blow, eyes shut in sleep, the tip of the tongue, and the far hoof with its finger out or
    // with a thumb up.
    neck: 0,
    grit: 0,
    blow: 0,
    sleep: 0,
    lick: 0,
    finger: 0,
    thumbFar: 0,
    // Only for how he feels after an answer: eyes that laugh, teeth in the grin, a mouth drawn
    // small, the far ear folded over, both hooves closed to fists, or the near one on his neck and
    // the far one open.
    joy: 0,
    teeth: 0,
    small: 0,
    fold: 0,
    fists: 0,
    grasp: 0,
    open: 0,
  };
  switch (event) {
    case 'signature': {
      const wind = pulse(0.015, 0.102, 0.234),
        wear = stay(0.097, 0.307, 0.727, 0.943);
      const still = stay(0.299, 0.391, 0.544, 0.631);
      const snap = pulse(0.264, 0.344, 0.426),
        peek = stay(0.556, 0.649, 0.708, 0.824);
      const chin = pulse(0.381, 0.497, 0.634);
      s.wear = wear;
      s.peek = peek;
      s.glint = ramp(t, 0.337, 0.534);
      s.recoil = wind;
      s.far = ['hip', 1, 5 * peek];
      s.x = -5 * wind - 5 * snap + 7 * still;
      s.dy += 6 * wind + 7 * snap - 4 * chin + 4 * peek;
      s.lean = -1.4 * wind + 2 * peek;
      s.tilt = 4 * wind - 5 * wear + 8 * snap - 6 * chin + 8 * peek;
      s.nod = 4 * wind + 6 * snap - 4 * chin + 4 * peek;
      s.pitch = 2 * wind - 2 * chin;
      s.yaw = -6 * wind - 4 * wear;
      s.lookX = -0.95 * wind + 0.1 * wear;
      s.lookY = 1.28 * wind - 0.52 * peek;
      s.brow = -5 * wear;
      s.arch = 4 * wind + 4.8 * peek;
      s.blink = Math.max(pulse(0.119, 0.152, 0.19), pulse(0.79, 0.818, 0.854));
      s.wink = stay(0.624, 0.663, 0.712, 0.768);
      s.smile = 0.4 * still + 0.83 * peek;
      s.hair = -6 * wind + 4 * snap - 4 * peek;
      s.ear += 8 * chin - 6 * peek;
      s.farEar -= 8 * wear;
      s.flare = 0.65 * peek;
      s.tail += 8 * wear * wave(1.7, -0.22);
      s.flick -= 15 * peek;
      break;
    }
    case 'welcome': {
      // A chin-up, then a friendly knuckle bump that reaches out of the picture.
      const wind = pulse(0.012, 0.14, 0.3),
        up = stay(0.16, 0.42, 0.653, 0.912);
      const meet = pulse(0.344, 0.517, 0.725);
      s.near = ['bump', up, -6 * wind + 4 * meet];
      s.far = ['hip', stay(0.06, 0.274, 0.801, 0.997)];
      s.punch = stay(0.282, 0.482, 0.552, 0.766);
      s.x = -7 * wind + 8 * meet;
      s.lean = -3 * wind + 3 * meet;
      s.nod = -8 * wind + 5 * meet - 4 * pulse(0.661, 0.767, 0.873);
      s.tilt = -7 * wind + 5 * up + 3 * meet;
      s.dy += 6 * wind + 4 * meet;
      s.arch = 4 * wind + 3 * up;
      s.lookX = -0.8 * wind;
      s.yaw = -9 * wind - 5 * meet;
      s.smile = 0.82 * up;
      s.blink = pulse(0.092, 0.127, 0.181);
      s.wink = stay(0.437, 0.501, 0.573, 0.681);
      s.tail += 13 * up * wave(2.4, -0.17);
      s.hair = -5 * wind + 3 * meet;
      s.ear += 8 * pulse(0.46, 0.555, 0.651);
      s.farEar -= 6 * meet;
      break;
    }
    case 'correct': {
      const wind = pulse(0.025, 0.135, 0.296),
        good = stay(0.144, 0.392, 0.682, 0.93);
      const nod = pulse(0.33, 0.452, 0.603),
        strong = stay(0.357, 0.476, 0.657, 0.78);
      s.near = ['point', good, 8 * strong];
      s.far = ['hip', stay(0.062, 0.32, 0.761, 0.991)];
      s.thumb = stay(0.32, 0.435, 0.671, 0.781);
      s.x = -4 * wind + 7 * good;
      s.lean = 2 * wind - 2.7 * good;
      s.nod = 8 * nod - 4 * wind;
      s.dy += 6 * wind + 5 * nod;
      s.tilt = 5 * wind - 7 * good + 7 * nod;
      s.pitch = 5 * nod;
      s.arch = 4.5 * good;
      s.smile = 0.8 * strong;
      s.yaw = -10 * wind;
      s.lookX = -1.22 * pulse(0.062, 0.209, 0.399);
      s.blink = pulse(0.347, 0.415, 0.507);
      s.wink = stay(0.52, 0.595, 0.656, 0.741);
      s.hair = 3 * nod - 2 * strong;
      s.farEar -= 8 * strong;
      s.ear += 7 * good;
      s.tail += 13 * nod - 5 * good;
      s.flick -= 12 * strong;
      break;
    }
    case 'try_again': {
      const gasp = pulse(0.002, 0.063, 0.17);
      const sink = stay(0.058, 0.219, 0.505, 0.757),
        fall = pulse(0.131, 0.236, 0.361);
      const soft = stay(0.598, 0.76, 0.857, 0.99);
      const nod = pulse(0.68, 0.791, 0.887);
      const look = stay(0.134, 0.238, 0.373, 0.531);
      s.worry = stay(0.013, 0.151, 0.546, 0.732);
      s.frown = stay(0.045, 0.157, 0.557, 0.696);
      s.blink = Math.max(pulse(0.112, 0.147, 0.194), pulse(0.56, 0.614, 0.697));
      s.x = -8 * gasp - 7 * sink + 4 * soft;
      s.dy += -6 * gasp + 13 * sink + 4 * fall + 4 * nod;
      s.nod = -6 * gasp + 2 * sink + 3 * fall + 5 * nod;
      s.tilt = 2.8 * sink + 2 * fall - 4 * soft + 6 * nod;
      s.lean = 1.65 * sink - 2 * soft;
      s.pitch = -2 * gasp - 0.5 * sink;
      s.yaw = -15 * sink + 3 * soft;
      s.lookX = -0.67 * look;
      s.lookY = 1.42 * stay(0.064, 0.184, 0.491, 0.62) - 0.16 * soft;
      s.brow = -6 * gasp + 1.6 * sink;
      s.ear += 11 * gasp - 29 * sink;
      s.farEar += 38 * sink - 7 * gasp;
      s.hair = -6 * fall - 4 * sink + 3 * nod;
      s.noseX = 9 * sink;
      s.noseY -= 6 * s.worry + 3 * gasp;
      s.sniff = 5 * fall - 5 * soft;
      s.flare = 0.65 * gasp;
      s.tail -= 11 * sink;
      s.flick += 20 * sink - 9 * soft;
      s.smile = 0.35 * soft;
      s.near = ['drop', stay(0.088, 0.268, 0.501, 0.959)];
      s.far = ['drop', stay(0.025, 0.224, 0.602, 0.986)];
      s.offer = soft;
      break;
    }
    case 'lesson_complete': {
      // A spring-loaded double flex. The boots tuck on the way up, heels
      // return ahead of the shoulders and the tall hair settles last.
      const low = pulse(0.016, 0.143, 0.235);
      const u = clamp((t - 0.229) / 0.246);
      const jump = 4 * u * (1 - u);
      const land = pulse(0.475, 0.521, 0.654);
      const flex = stay(0.101, 0.313, 0.761, 0.941);
      const roll = pulse(0.506, 0.615, 0.719) - pulse(0.651, 0.732, 0.841);
      s.near = ['flex', flex, 8 * roll - 5 * land];
      s.far = ['flex', stay(0.044, 0.27, 0.823, 0.998), -9 * roll + 4 * land];
      s.x = -4 * low + 7 * jump + 8 * roll;
      s.dy += 19 * low + 15 * land - 3 * pulse(0.554, 0.652, 0.738);
      s.lift = 36 * jump;
      s.kick = 16 * jump;
      s.kickFar = 6 * jump;
      s.step = 12 * jump;
      s.heel = -13 * jump;
      s.lean = -4 * jump + 4 * roll;
      s.nod = 7 * low + 6 * land - 4 * jump;
      s.tilt = 7 * low - 4 * jump + 7 * land + 5 * roll;
      s.pitch = -3 * jump + 3 * land;
      s.blink = Math.max(
        pulse(0.069, 0.129, 0.19),
        stay(0.231, 0.311, 0.394, 0.477),
        pulse(0.809, 0.86, 0.92)
      );
      s.arch = 5 * flex;
      s.yaw = 9 * roll;
      s.smile = flex;
      s.lookX = 1.5 * roll;
      s.hair = 5 * low - 6 * jump + 8 * land - 3 * roll;
      s.ear -= 13 * low + 14 * land - 16 * jump;
      s.farEar += 11 * land - 10 * jump;
      s.sniff = -6 * jump + 4 * land;
      s.tail += 11 * jump - 8 * land;
      s.flick += 7 * flex * wave(4);
      break;
    }
    case 'rest':
    case 'talk': {
      const { mouth, stress, sway, blink, glance, rise } = presence(event, t, gaze);
      s.smile = mouth(0, 0.04, 0.85);
      s.nod = 5 * stress + 1.8 * breath - 3 * rise;
      s.tilt = 2.5 * sway - 5 * rise;
      s.x = 3 * sway;
      s.yaw = 8 * glance;
      s.lookX = 1.2 * glance;
      s.lookY = -1.2 * rise;
      s.blink = blink;
      s.brow = -3 * stress;
      s.arch = 3 * stress;
      s.ear += 3 * rise + 4 * stress;
      s.hair += 2 * stress;
      s.tail += 4 * sway;
      break;
    }
    case 'idle': {
      const turn = stay(0.07, 0.241, 0.439, 0.759);
      const nose = pulse(0.215, 0.284, 0.347) + 0.8 * pulse(0.345, 0.406, 0.498);
      const tick = pulse(0.514, 0.571, 0.625) + pulse(0.609, 0.663, 0.738);
      s.yaw = -12 * turn;
      s.lookX = -1.24 * turn + 0.52 * pulse(0.461, 0.742, 0.844);
      s.lookY = -0.63 * turn;
      s.blink = Math.max(pulse(0.189, 0.213, 0.252), pulse(0.685, 0.715, 0.761));
      s.brow = -3 * turn;
      s.arch = 4 * turn;
      s.tilt = -6.5 * turn + 2 * tick;
      s.nod = -2.5 * nose + 1.8 * breath;
      s.sniff = -8 * nose;
      s.noseY -= 6 * nose;
      s.flare = nose;
      s.ear += 16 * tick;
      s.farEar -= 6 * tick;
      s.hair += 3 * tick;
      s.tail += 7 * turn;
      s.flick += 11 * air * wave(2);
      s.kickFar = 5 * tick;
      break;
    }
  }
  return s;
}
function pose(event, t, gaze, s = acting(event, t, gaze)) {
  const body = space([206 + s.x, 351 + s.dy - s.lift], s.lean, [206, 351]);
  const skull = space(body.map([191 + s.neck, 151 + s.nod]), s.tilt + s.lean, [191, 151]);
  const glass = event === 'signature' ? fitShades(s, body, skull) : null;
  const left = glass ? glass.left : limb(body, false, s);
  if (s.offer) {
    left.elbow = between(left.elbow, body.map([107, 322]), s.offer);
    left.wrist = between(left.wrist, body.map([171, 301]), s.offer);
    left.angle = mix(left.angle, body.angle - 21, s.offer);
    left.fold *= 1 - s.offer;
  }
  const right = limb(body, true, s);
  return { s, body, skull, left, right, glass };
}
export function dzejsonLift(event, t) {
  return acting(event, t).lift * scale;
}
export function dzejsonRetry(t) {
  const s = acting('try_again', t);
  return {
    worry: s.worry,
    frown: s.frown,
    blink: s.blink,
    gazeY: s.lookY,
    headDrop: s.dy + s.nod,
    earDrop: s.farEar,
    offer: s.offer,
  };
}
function trunk({ s, body }) {
  return (
    body.draw(tail(s)) +
    leg(body.map([254, 375]), [254 + s.step, 429 - s.lift - s.kickFar], -s.heel, true) +
    leg(body.map([167, 376]), [139 - s.step, 434 - s.lift - s.kick], s.heel, false) +
    body.draw(jacket())
  );
}
const onStage = (art) => group('translate(30 28.6) scale(1.1)', art);

// What he does beside an exercise. Every act begins with the resting pose of the same moment, and
// `on` leads from there into it: numbers are mixed, arms swing to their places and props grow in
// the hooves.
const props = kit('dz-', '#efb33d');
/** A prop with its origin at p. The kit is drawn in stage pixels, the rig in units of its own. */
const prop = (p, a, art, size = 1) =>
  size < 0.02
    ? ''
    : group(`translate(${xy(p)}) rotate(${num(a)}) scale(${num(size / scale)})`, art);

const bone = 72;
const distance = (p, q) => Math.hypot(...diff(q, p));
/** The same direction as a, written as the number closest to c. */
const nearest = (a, c) => a + 360 * Math.round((c - a) / 360);
/** Where the elbow is: it points outwards, or hangs down under a raised hoof (`up`). */
function elbowOf(p, { wrist, up, above = bone, below = bone }, far) {
  const [x, y] = diff(wrist, p);
  const d = Math.hypot(x, y);
  const open = Math.acos(Math.min(1, (d + (above ** 2 - below ** 2) / d) / 2 / above)) / rad;
  return plus(p, polar(Math.atan2(y, x) / rad + (!up === !far ? open : -open), above));
}
/**
 * The directions and lengths of an arm whose wrist gets to a place. An arm that points out of the
 * picture looks shorter, so it says itself where its elbow is, or how long it looks `above` and
 * `below` it. `then` is a second pose, and `go` how far the arm has swung to it.
 */
function bend(p, goal, far) {
  const { wrist, elbow = elbowOf(p, goal, far), turn, then, go } = goal;
  const here = [
    nearest(angle(p, elbow), far ? 60 : 110),
    nearest(angle(elbow, wrist), far ? 240 : -60),
    turn,
    distance(p, elbow),
    goal.elbow ? distance(elbow, wrist) : (goal.below ?? bone),
  ];
  if (!then) return here;
  const next = bend(p, then, far);
  const [upper, lower, turned, above, below] = here.map((v, i) => mix(v, next[i], go));
  // Half way the hoof swings past us, so the forearm looks shorter and stays below his face.
  return [upper, lower, turned, above, below - 22 * Math.sin(Math.PI * go)];
}
/** An arm between its place at rest and a goal. It turns, so the wrist never cuts the elbow. */
function reach(rest, goal, far, on) {
  if (!goal) return rest;
  const { shoulder, elbow, wrist } = rest;
  const [upper, lower, turn, above, below] = bend(shoulder, goal, far);
  const e = plus(
    shoulder,
    polar(mix(angle(shoulder, elbow), upper, on), mix(distance(shoulder, elbow), above, on))
  );
  const way = mix(nearest(angle(elbow, wrist), far ? 240 : -60), lower, on);
  // On its way the forearm points at us and looks shorter. A big `tuck` keeps the hoof off his chin.
  const long = mix(distance(elbow, wrist), below, on) - (goal.tuck ?? 14) * Math.sin(Math.PI * on);
  const w = plus(e, polar(way, long));
  const back = way + 180;
  return { ...rest, elbow: e, wrist: w, back, angle: mix(rest.angle, turn, on), fold: 1 - on };
}
/** The middle of a hoof, where it holds a thing. */
const palm = ({ wrist, angle }) => plus(wrist, polar(angle, 15));
/** A hoof with its thumb out on the far arm, the mirror image of the near one. It comes closer. */
const farThumb = ({ wrist, angle }, thumb) => {
  const size = num(1 + 0.45 * thumb);
  return group(
    `translate(${xy(wrist)}) rotate(${num(angle)}) scale(${size} ${-size})`,
    hand({ wrist: [0, 0], angle: 0 }, thumb)
  );
};

/**
 * The far hoof from the front with one finger out: at the chin, up in the air, or at the learner.
 * Two fingers are folded, and the thumb lies across them.
 */
const pointing = ({ wrist, angle }, out) => {
  const top = num(-8 - 31 * out);
  return at(
    plus(wrist, rotate([20, -5], angle)),
    angle + 90,
    path(
      'M-19 -8Q-19 -20 -8 -21H16Q26 -19 27 -6Q28 14 17 22Q2 28 -11 22Q-20 14 -19 -8Z',
      paint('palm')
    ) +
      path(
        'M-1 -13Q0 -24 8 -24Q14 -24 15 -17Q19 -22 24 -18Q30 -10 26 5Q22 9 14 6Q8 11 1 5Z',
        paint('hand')
      ) +
      path('M-18 6Q-8 0 4 4Q14 8 10 14Q6 19 -4 17L-12 21Q-20 17 -18 6Z', paint('hand')) +
      line('M0 -12V3M14 -13V4M-9 17Q-2 18 5 17Q10 15 10 11', '#5a2a12', 2) +
      line(`M-8.5 -3V${top}`, '#6d3419', 21) +
      line(`M-9 -3V${top}`, '#9d5028', 17.5)
  );
};
/** A hoof drawn upright over its wrist. With side -1 it is a mirror image, for the near arm. */
const upright = ({ wrist, angle }, side, size, art) =>
  group(
    `translate(${xy(wrist)}) rotate(${num(angle + 90)}) scale(${num(side * size)} ${num(size)})`,
    art
  );
/** Closed to a fist: two folded fingers, and the thumb across them. */
const fist = (arm, side) =>
  upright(
    arm,
    side,
    1.1,
    path(
      'M-27 -19C-29 -31 -24 -43 -12 -44C-7 -49 8 -49 12 -44C23 -45 30 -32 28 -18C27 -3 16 5 2 6C-14 7 -25 -3 -27 -19Z',
      paint('palm')
    ) +
      path(
        'M-26 -24C-28 -39 -20 -47 -10 -47C0 -47 2 -39 1 -27Q0 -15 -11 -14Q-24 -14 -26 -24ZM2 -28C1 -41 5 -48 14 -47C25 -46 30 -36 28 -24Q26 -14 15 -14Q3 -15 2 -28Z',
        '#ab5a2e'
      ) +
      path(
        'M-27 -14C-23 -24 -6 -25 11 -19C21 -15 20 -4 10 -2C1 0 -4 -1 -12 5C-22 6 -29 -4 -27 -14Z',
        '#b8652f'
      ) +
      line('M1.5 -41V-23M-24 -20Q-8 -26 11 -19Q20 -15 18 -7', '#522410', 2.6) +
      line('M-19 -40Q-13 -43 -7 -40M9 -40Q15 -43 21 -39', '#e09058', 2.8)
  );
/** The far hoof turned up: what can you do. It gets bigger while it opens. */
const openHoof = (arm, open) =>
  upright(
    arm,
    1,
    0.75 + 0.4 * open,
    path(
      'M-18 2C-27 -3 -37 -15 -33 -24C-28 -31 -20 -25 -15 -19C-20 -32 -21 -46 -10 -50C-1 -52 4 -44 4 -35C8 -45 16 -52 24 -45C32 -37 24 -25 20 -14C22 -2 17 7 6 9C-4 11 -12 8 -18 2Z',
      paint('palm')
    ) +
      path(
        'M-14 -18C-19 -32 -20 -45 -10 -49C-1 -51 3 -43 3 -34L3 -20C-2 -15 -10 -14 -14 -18ZM5 -34C9 -44 16 -50 23 -44C30 -37 23 -25 19 -15C14 -12 8 -15 4 -20ZM-18 1C-27 -4 -36 -15 -32 -23C-27 -29 -20 -23 -14 -16C-10 -10 -12 1 -18 1Z',
        '#b8652f'
      ) +
      line('M3.5 -35V-23', '#522410', 2.4) +
      line('M-12 -42Q-9 -45 -5 -44M14 -43Q19 -45 22 -41', '#e09058', 2.6)
  );
/** The near hoof on his neck, from the back: two thick fingers in the fur. */
const fingers =
  'M-22 6C-26 -10 -26 -29 -15 -37C-6 -43 1 -37 1.5 -28C3 -39 11 -43 18 -36C27 -27 25 -8 21 8Z';
const neckHoof = (arm) =>
  upright(
    arm,
    1,
    1.05,
    // The wrist is bent. This is its joint, half in the cuff.
    oval(-3, -4, 20, 20, '#974d27') +
      path(fingers, '#ab5a2e') +
      path('M-22 6C-25 -6 -26 -20 -21 -30C-20 -14 -8 -4 22 -4L21 8Z', '#974d27') +
      line('M1.5 -30Q0 -22 1 -13', '#522410', 2.6) +
      line('M-17 -30Q-14 -35 -8 -35M8 -36Q14 -37 18 -31', '#e09058', 2.8)
  );
/** What the far hoof looks like when it has something to say. */
function signal(arm, { fists, open, finger, thumbFar }) {
  if (fists > 0) return fist(arm, 1);
  if (open > 0) return openHoof(arm, open);
  return finger > 0 ? pointing(arm, finger) : farThumb(arm, thumbFar);
}
/** The far arm when it points out of the picture, to where the learner and the exercise are. */
const there = (body, jab) => ({
  wrist: body.map([350 + 12 * jab, 302 + 3 * jab]),
  elbow: body.map([318, 322]),
  turn: 382,
});

const turns = (t, n = 1) => Math.sin(tau * n * t);
/** Several beats one after the other. */
const beats = (t, ...all) => all.reduce((sum, times) => sum + beat(t, ...times), 0);
/**
 * Eyes and head turn to x y, and for `away` of the time to where the learner points. `tilt` is
 * what the head does besides.
 */
const looking = (gaze) => (x, y, away, tilt) => ({
  lookX: mix(1.5 * x, 1.2 * gaze.x, away),
  lookY: mix(1.5 * y, 1.2 * gaze.y, away),
  yaw: mix(7 * x + 1.5 * gaze.x, 8 * gaze.x, away),
  pitch: mix(5 * y, 3 * gaze.y, away),
  tilt: mix(5 * y, 5 * gaze.y, away) + tilt,
});

/** A dumbbell for one hoof, in stage pixels like the kit. Its middle is the origin. */
const dumbbell =
  line('M-30 0H30', '#d5dbe2', 11) +
  path('M-40-20Q-40-26-34-26H-30Q-24-26-24-20V20Q-24 26-30 26H-34Q-40 26-40 20Z', '#5b6283') +
  path('M40-20Q40-26 34-26H30Q24-26 24-20V20Q24 26 30 26H34Q40 26 40 20Z', '#5b6283') +
  path('M-56-29Q-56-36-49-36H-43Q-37-36-37-30V30Q-37 36-43 36H-49Q-56 36-56 29Z', '#e7553e') +
  path('M56-29Q56-36 49-36H43Q37-36 37-30V30Q37 36 43 36H49Q56 36 56 29Z', '#e7553e') +
  line('M-32-18V8M31-18V8', '#8c94b5', 4) +
  line('M-49-27V6M44-27V6', '#ffab93', 4.5);

/** The microphone of the kit. Held out to the learner, its head grows and its handle gets short. */
function microphone(out) {
  const end = num(54 - 40 * out);
  const mesh =
    'M-23-23L23 23M-8-31Q19-19 31 8M-31-8Q-19 19 8 31M23-23L-23 23M8-31Q-19-19-31 8M31-8Q19 19-8 31';
  const ring = 'M-23-9V-1Q-23 7-15 7H15Q23 7 23-1V-9Q23-13 19-12Q0-5-19-12Q-23-13-23-9Z';
  return (
    path(
      `M-15-36H15L11 ${end}Q11 ${end + 10} 0 ${end + 10}Q-11 ${end + 10}-11 ${end}Z`,
      paint('kit-grip')
    ) +
    line(`M-7-26L-5 ${end - 4}`, '#8c94b5', 4) +
    group(
      `translate(0 ${num(4 * out - 76)}) scale(${num(1 + 0.2 * out)})`,
      oval(0, 0, 37, 37, paint('kit-steel')) +
        line(mesh, '#6f7b8b99', 3) +
        line('M-24-16Q-18-27-8-29', '#ffffff', 6)
    ) +
    group(`translate(0 ${num(5 * out - 40)})`, path(ring, paint('kit-accent')))
  );
}

/** A message, with a dot for each key he has pressed. Origin: the tip of its tail. */
const message = (keys) =>
  path(
    'M0 0L-33-13H-67Q-83-13-83-29V-45Q-83-61-67-61H-27Q-11-61-11-45V-31Q-11-25-15-20Z',
    paint('kit-coral')
  ) + [-66, -47, -28].map((x, i) => fade(keys - i, oval(x, -37, 6.8, 6.8, '#fff1d2'))).join('');

// Each act is one round: its beats, the numbers of the pose, the places of the hooves, the props.
// The last two are his moods after an answer.
const acts = {
  // One hoof has the book, the other one trains. At a good bit it forgets to go on, then makes up
  // for it, and because both hooves are busy he blows the page over.
  read(t) {
    const good = hold(t, 0.32, 0.38, 0.68, 0.74);
    const glad = hold(t, 0.5, 0.54, 0.66, 0.72);
    const low =
      beat(t, 0.03, 0.12, 0.21) +
      ramp(t, 0.21, 0.3) -
      0.45 * ramp(t, 0.3, 0.36) -
      0.55 * ramp(t, 0.48, 0.54) +
      0.72 * beats(t, [0.54, 0.585, 0.63], [0.63, 0.675, 0.72]);
    const breath = hold(t, 0.72, 0.77, 0.785, 0.81);
    const puff = hold(t, 0.79, 0.81, 0.86, 0.91);
    const page = ramp(t, 0.81, 0.94);
    // His lines go from his left to his right, so for the learner from right to left.
    const row = ramp(t, 0.02, 0.14) - ramp(t, 0.14, 0.18) + ramp(t, 0.18, 0.31) - page;
    return {
      mood: (look) => ({
        ...look(
          0.9 - 1.5 * row,
          0.95 - 0.35 * good,
          hold(t, 0.47, 0.52, 0.64, 0.69),
          3 - 2.5 * row * (1 - good) - 5 * good - 9 * breath + 2 * puff
        ),
        nod: 4 - 6 * good - 7 * breath - puff + 3 * glad * (1 - low),
        neck: 6 * puff,
        x: 13 - 3 * low,
        lean: 1.5 * low - 1.5 * breath + 2 * puff,
        dy: 3 - 3 * good + 4 * low * glad - 3 * breath,
        smile: 0.1 + 0.09 * turns(t, 9) * (1 - good) + 0.25 * good + 0.5 * glad,
        blow: puff,
        flare: breath,
        sniff: -5 * breath,
        brow: 2 - 9 * good + 2 * glad - 5 * breath,
        arch: 3 * good,
        blink: Math.max(
          0.2 * (1 - good),
          0.6 * puff,
          beats(t, [0.31, 0.335, 0.37], [0.68, 0.71, 0.75])
        ),
        perk: 14 * good - 5 + 8 * breath,
        wag: glad,
      }),
      arms({ body }) {
        const way = -106 - 104 * low;
        const curl = body.map(plus([128, 332], polar(way, bone)));
        return {
          near: { wrist: curl, turn: way + body.angle, up: true },
          far: { wrist: body.map([289, 352]), turn: 180 },
        };
      },
      art({ body, skull, left, right, on, size }) {
        const lean = body.angle - 3;
        const place = plus(palm(right), rotate([-46 * size, 2 * size], lean));
        // His breath rolls up under the page and takes it along.
        const curl = 'c-14-2-14-20-1-19c10 1 9 13 1 12';
        const gust = line(`M0 0q-16 9-40 6${curl}M-6 17q-23 9-58 6${curl}`, '#fff6e0', 5);
        const from = skull.map([246, 212]);
        const drift = ramp(t, 0.79, 0.91);
        return {
          front: prop(place, lean, props.book(page), 0.94 * size),
          near: prop(palm(left), left.angle + 90, dumbbell, 0.92 * size),
          over: fade(puff * ramp(on, 0.6, 1), at(plus(from, [-20 * drift, 6 * drift]), -14, gust)),
        };
      },
    };
  },

  // Nods with his whole neck. When his favourite bit comes, he shuts his eyes and sings along.
  listen(t) {
    // Four beats: quickly down, slowly up again.
    const b = beat((4 * t) % 1, 0, 0.38, 1);
    const joy = hold(t, 0.44, 0.52, 0.86, 0.94);
    return {
      mood: (look) => ({
        ...look(0.3, 0.1, hold(t, 0.14, 0.2, 0.34, 0.42), 14 * b - 6 - 5 * joy),
        neck: 17 * b - 6,
        nod: 11 * b - 4,
        x: 7 * turns(t, 2) + 2,
        lean: 2.2 * turns(t, 2),
        dy: 9 * b - 2,
        kickFar: 6 * (1 - b),
        smile: 0.12 + joy * (0.3 + 0.55 * b),
        blink: Math.max(joy, beat(t, 0.04, 0.07, 0.11)),
        brow: -2 - 3 * b - 3 * joy,
      }),
      arms: ({ body, skull }) => ({
        near: { wrist: skull.map([92, 186]), turn: skull.angle - 60, up: true },
        far: { wrist: body.map([350, 266 - 22 * joy + 16 * b]), turn: 285, up: true },
      }),
      art({ skull, left, on }) {
        const ear = [117, 141];
        const { behind, over } = props.headphones(ear, [279, 90], [204, 70], 34);
        // They come up in his hoof, and the band swings over his head.
        const up = ramp(on, 0.15, 1);
        const place = xy(between(skull.find(palm(left)), ear, up));
        const way = `translate(${place}) rotate(${num(70 * up - 70)}) scale(${num(up)})`;
        const put = (art) => (up < 0.02 ? '' : group(way + ' translate(-117 -141)', art));
        const notes = prop(skull.map([92, 118]), 0, props.sound(t, -1), 0.8 * ramp(on, 0.6, 1));
        return { behind: put(behind), worn: put(over), over: notes };
      },
    };
  },

  // MOC is Polish for power. The O goes up to his chest and back into its gap, and he shows some.
  build(t) {
    const up = ramp(t, 0.09, 0.27) * (1 - ramp(t, 0.5, 0.61));
    const strain = hold(t, 0.05, 0.12, 0.28, 0.34);
    const shaky = hold(t, 0.3, 0.33, 0.42, 0.47);
    const thud = beat(t, 0.6, 0.625, 0.7);
    const flex = hold(t, 0.65, 0.75, 0.86, 0.98);
    const pump = beat(t, 0.76, 0.8, 0.86);
    const low = (1 - up) * (1 - hold(t, 0.67, 0.77, 0.85, 0.96));
    const [x, y] = [208 + 4 * shaky * turns(t, 6), 447 - 100 * up];
    return {
      mood: (look) => ({
        ...look(
          0.25 - 0.9 * flex,
          1 - 0.8 * up - 0.9 * flex,
          hold(t, 0.8, 0.85, 0.9, 0.95),
          5 * low + 3 * thud - 5 * flex - 3 * pump
        ),
        nod: 5 * low + strain - 4 * flex,
        x: 3 * shaky * turns(t, 12) + 4 * flex,
        lean: 1.5 * low - 1.5 * flex,
        dy: 19 * low - 2 * up + 5 * thud,
        step: 8,
        grit: strain,
        smile: 0.35 * strain + 0.85 * flex,
        blink: Math.max(0.55 * strain, beats(t, [0.6, 0.63, 0.68], [0.88, 0.91, 0.95])),
        brow: 5 * strain - 9 * shaky - 5 * flex,
        perk: 8 * flex - 8 * strain,
        wag: flex,
      }),
      arms({ body }) {
        const biceps = { wrist: body.map([54, 226]), turn: 14 * pump - 98, up: true };
        const hip = { wrist: body.map([281, 332]), turn: 156 };
        return {
          near: { wrist: [x - 57, y - 40], turn: 6, then: biceps, go: flex },
          far: { wrist: [x + 66, y - 40], turn: 174, then: hip, go: flex },
        };
      },
      art({ on }) {
        // The others hop when the heavy one lands between them.
        const hop = 6 * beat(t, 0.61, 0.645, 0.7);
        const grown = (late) => 0.9 * ramp(on, late, 0.8 + late);
        return {
          back:
            prop([125, 447 - hop], -hop / 2, props.block('M', 0), grown(0)) +
            prop([291, 447 - hop], hop / 2, props.block('C', 2), grown(0.2)),
          front: prop([x, y], 8 * shaky * turns(t, 12), props.block('O', 1), grown(0.1)),
        };
      },
    };
  },

  // Weighs the pieces like two dumbbells: this one, that one. Then arms wide, a deep breath, and he
  // presses them together. He shows them around, and getting them apart is hard work again.
  match(t) {
    const [one, other] = [beat(t, 0, 0.07, 0.15), beat(t, 0.12, 0.2, 0.29)];
    const wind = beat(t, 0.26, 0.33, 0.38);
    const joined = hold(t, 0.33, 0.4, 0.79, 0.865);
    const click = beat(t, 0.38, 0.405, 0.52);
    const show = hold(t, 0.46, 0.53, 0.68, 0.75);
    const tug = hold(t, 0.72, 0.76, 0.79, 0.83);
    const plop = beat(t, 0.8, 0.87, 0.97);
    // 1 is a piece on each hoof, at his sides. 0 is edge to edge before his belly.
    const apart = 1 - joined + 0.13 * wind + 0.1 * plop;
    const heave = 26 * apart * (one - other);
    const y = 350 - 16 * show;
    const large = 1 + 0.07 * show;
    const way = ([from, to]) => from.map((v, i) => mix(v, to[i], apart));
    /**
     * An arm between the two places, both given as they are at apart 0 and 1. The hoof swings past
     * us from one to the other, so the forearm looks short on the way.
     */
    const arm = (lift, middle, { elbow, wrist, piece, turn }) => {
      const ends = elbow.map((p, i) => [
        nearest(angle(p, wrist[i]), middle),
        distance(p, wrist[i]),
      ]);
      const [to, long] = way(ends);
      const short = 24 * Math.sin(Math.PI * clamp(apart));
      const hoof = plus(way(elbow), plus(polar(to, long - short), [0, -lift]));
      const grip = way(piece.map((p, i) => diff(p, wrist[i])));
      return { elbow: way(elbow), wrist: hoof, turn: mix(...turn, apart), grip };
    };
    const red = arm(heave, -60, {
      elbow: [
        [78, 288],
        [124, 331],
      ],
      wrist: [
        [171 - 52 * large, y - 24],
        [82, 308],
      ],
      piece: [
        [208 - 37 * large, y],
        [68, 298],
      ],
      turn: [8, -145],
    });
    const blue = arm(-heave, 240, {
      elbow: [
        [356, 288],
        [306, 331],
      ],
      wrist: [
        [245 + 60 * large, y - 24],
        [344, 308],
      ],
      piece: [
        [208 + 36.6 * large, y],
        [356, 298],
      ],
      turn: [176, 325],
    });
    return {
      mood: (look) => ({
        ...look(
          0.8 * other - one,
          0.7 - 0.3 * show,
          hold(t, 0.48, 0.54, 0.66, 0.72),
          3 * other - 4 * one + 5 * click - 6 * show - 4 * wind
        ),
        nod: 3 - 3 * wind + 3 * click - 5 * show + 3 * tug,
        x: 2 * turns(t) - 7 * (wind + plop) + 1.5 * tug * turns(t, 24),
        lean: 2.5 * (one - other),
        dy: 3 - 6 * wind + 7 * click + 4 * tug - 4 * plop,
        grit: Math.max(hold(t, 0.34, 0.37, 0.42, 0.46), tug),
        smile: 0.1 + 0.85 * show + 0.5 * plop,
        blink: Math.max(
          0.6 * tug,
          beats(t, [0.26, 0.29, 0.32], [0.4, 0.43, 0.47], [0.6, 0.63, 0.67])
        ),
        brow: 4 * tug - 4 * wind - 5 * show - 7 * plop,
        arch: 5 * (one + other),
        perk: 14 * click - 6 * tug + 10 * plop,
        wag: show,
      }),
      arms({ body }) {
        const goal = ({ wrist, elbow, turn }) => ({
          wrist: body.map(wrist),
          elbow: body.map(elbow),
          turn,
        });
        return { near: goal(red), far: goal(blue) };
      },
      art({ body, left, right, on, size }) {
        const held = (hoof, side, [x, z]) => {
          const place = plus(hoof.wrist, rotate([x * size, z * size], body.angle));
          return prop(place, body.angle, props.puzzle(side), 0.88 * large * size);
        };
        const ray = (a) => `M${xy(polar(a, 14 + 16 * click))}L${xy(polar(a, 24 + 30 * click))}`;
        const sparks = line([-150, -120, -90, -60, -30].map(ray).join(''), '#efb33d', 7);
        return {
          front:
            fade(2 * click * ramp(on, 0.6, 1), at(body.map([208, 286]), 0, sparks)) +
            held(left, 'left', red.grip) +
            held(right, 'right', blue.grip),
        };
      },
    };
  },

  // Fills a page like a training plan: a nod for each row, and a full stop with the whole arm. That
  // is something to be proud of. Next page!
  write(t) {
    const written = clamp((t - 0.02) / 0.54);
    const row = beats(t, [0.19, 0.225, 0.28], [0.4, 0.435, 0.49]);
    const swing = beat(t, 0.55, 0.62, 0.65);
    const thud = beat(t, 0.64, 0.66, 0.74);
    const done = hold(t, 0.68, 0.74, 0.83, 0.9);
    const flip = ramp(t, 0.82, 0.95);
    const back = ramp(t, 0.82, 0.98);
    const away = hold(t, 0.68, 0.75, 0.88, 0.985);
    const [from, to, dot] = [props.nib(written), props.nib(0), 22 * ramp(t, 0.555, 0.61)];
    const tip = [
      mix(from.x + dot, to.x, back) + 34 * swing + 26 * away,
      mix(from.y - 16 * from.lift, to.y, back) - 66 * swing - 34 * away,
    ];
    const slant = 70 - 14 * swing;
    const hang = 3 * thud - 5 - 2 * done;
    return {
      mood: (look) => ({
        ...look(
          tip[0] / 130 - 0.1,
          1.05 - 0.5 * swing,
          done,
          5 + tip[0] / 20 + 3 * row - 6 * swing + 8 * thud - 12 * done
        ),
        nod: 6 + 2 * row - 5 * swing + 6 * thud - 8 * done,
        x: 2 * turns(t),
        lean: 1.5 * thud - 2 * swing,
        dy: 5 - 5 * done - 4 * swing + 6 * thud,
        lick: 1 - hold(t, 0.555, 0.595, 0.9, 0.97),
        grit: hold(t, 0.6, 0.63, 0.66, 0.7),
        smile: 0.1 + 0.75 * done,
        blink: Math.max(
          0.14 * (1 - done),
          0.8 * thud,
          beats(t, [0.31, 0.34, 0.38], [0.76, 0.79, 0.83])
        ),
        brow: 3 - 5 * swing - 8 * done,
        arch: 6 * done - 2,
        perk: 13 * done + 8 * thud - 5,
        wag: done,
      }),
      arms({ body }) {
        const pad = space(body.map([172, 376 + 5 * thud - 8 * done]), body.angle + hang);
        const point = pad.map([tip[0] / scale, tip[1] / scale]);
        const fingers = plus(point, rotate([0, -44], slant));
        return {
          near: { wrist: pad.map([-58, -10]), turn: pad.angle + 6 },
          far: { wrist: plus(fingers, polar(14, 15)), turn: 194 },
        };
      },
      art({ body, left, right, size }) {
        const lean = body.angle + hang;
        const place = plus(left.wrist, rotate([58 * size, 10 * size], lean));
        const point = plus(palm(right), rotate([0, 44 * size], slant));
        // The full stop goes over the rings with the rest of the page.
        const up = t > 0.645 ? Math.cos(Math.PI * flip) : 0;
        const end = props.nib(1);
        const stop =
          up > 0.02 ? oval(end.x + 22, (end.y - 2 + 130) * up - 130, 6.5, 6 * up, '#2b2f45') : '';
        return {
          front: prop(place, lean, props.notebook(written, flip) + stop, size),
          far: prop(point, slant, props.pencil(), 1.25 * size),
        };
      },
    };
  },

  // Says a word into the microphone himself. Then it comes out of the picture: and now you!
  mic(t) {
    const word = beats(t, [0.01, 0.05, 0.09], [0.09, 0.13, 0.17], [0.17, 0.22, 0.3]);
    const out = hold(t, 0.28, 0.37, 0.8, 0.95);
    const jab = beats(t, [0.36, 0.39, 0.46], [0.48, 0.52, 0.6]);
    const yes = beats(t, [0.62, 0.67, 0.73], [0.73, 0.78, 0.86]);
    return {
      mood: (look) => ({
        ...look(-0.3, 0.3, out, 2 - 5 * out + 4 * word + 6 * yes),
        nod: 1 - 4 * out + 3 * word + 5 * yes,
        x: 4 - 12 * out,
        lean: 2 - 4 * out + jab,
        dy: 2 * word + 3 * yes,
        smile: 0.12 + 0.6 * word + 0.45 * out,
        blink: beats(t, [0.25, 0.28, 0.32], [0.6, 0.63, 0.67]),
        brow: -2 - 3 * word - 6 * out,
        arch: 5 * out,
        finger: hold(t, 0.29, 0.36, 0.78, 0.86),
        perk: 10 * out,
      }),
      arms({ body }) {
        const mine = { wrist: body.map([188, 334 - 5 * word]), turn: -10 };
        const offered = { wrist: body.map([184, 353]), elbow: body.map([108, 316]), turn: -14 };
        const pump = { wrist: body.map([356, 282 - 14 * word]), turn: 286, up: true };
        return {
          near: { ...mine, then: offered, go: out },
          far: { ...pump, then: there(body, jab), go: hold(t, 0.28, 0.36, 0.8, 0.93) },
        };
      },
      art: ({ left, size }) => ({
        near: prop(palm(left), 16 - 12 * out, microphone(out), (1 + 0.3 * out) * size),
      }),
    };
  },

  // A hoof behind the ear and a nod for every word, all of him leaning in. And then: thumb up!
  hear(t) {
    const nod = 0.5 - 0.5 * Math.cos(tau * 3 * t);
    const wow = hold(t, 0.44, 0.53, 0.84, 0.95);
    return {
      mood: (look) => ({
        ...look(-0.5, 0.1, 0.6, 9 * nod - 8),
        neck: 4 * nod - 8,
        nod: 2 + 10 * nod - 3 * wow,
        x: 20 - 14 * wow,
        lean: 2 * nod - 5 + wow,
        dy: 4 + 4 * nod - 2 * wow,
        smile: 0.1 + 0.6 * wow,
        blink: beats(t, [0.3, 0.33, 0.37], [0.86, 0.89, 0.93]),
        brow: -4 - 4 * wow,
        arch: 6 * (1 - wow),
        thumbFar: wow,
        perk: 10 + 5 * turns(t, 6) * (1 - wow) + 4 * wow,
        wag: wow,
      }),
      arms({ body, skull }) {
        // In a call the sides are cut off, so the thumb goes up in front of his chest.
        const top = {
          wrist: body.map([312, 298 + 7 * nod]),
          elbow: body.map([334, 330]),
          turn: 272,
        };
        return {
          near: { wrist: skull.map([64, 172]), turn: skull.angle - 66, up: true },
          far: { wrist: body.map([279, 330]), turn: 156, then: top, go: wow },
        };
      },
      art({ s, skull, on }) {
        const words = props.waves(1 - t, -1);
        // The hoof is behind the ear, so the ear is drawn once more in front of it.
        return {
          over:
            fade(ramp(on, 0, 0.3), skull.draw(nearEar(s))) +
            prop(skull.map([76, 122]), 0, words, 0.85 * ramp(on, 0.3, 1)),
        };
      },
    };
  },

  // Thinking is lifting too. His fist pushes the heavy head up, once for every dot in the cloud, and
  // each time it is harder. Then the finger goes up: one moment, he has it soon.
  think(t) {
    const [one, two, three] = [0.125, 0.375, 0.625].map((n) => beat(t, n - 0.05, n, n + 0.1));
    const lift = one + 1.1 * two + 1.25 * three;
    const effort = 0.35 * two + three;
    const wait = hold(t, 0.72, 0.8, 0.9, 0.99);
    const shake = wait * turns(t, 6);
    return {
      mood: (look) => ({
        ...look(0.75, -0.95, hold(t, 0.73, 0.78, 0.88, 0.95), 4 - 8 * lift - 2 * wait),
        nod: 5 - 9 * lift - 6 * wait,
        x: 3 * turns(t) - 4 * wait,
        dy: 2 * lift - 2 * wait,
        smile: 0.03 + 0.6 * wait,
        blink: Math.max(0.65 * three, beats(t, [0.21, 0.24, 0.28], [0.7, 0.73, 0.77])),
        brow: 3 * effort - 4 - 6 * wait,
        arch: 5 - 6 * effort,
        grit: three,
        finger: 0.42 + 0.58 * wait,
        perk: 12 * wait - 8 * effort,
      }),
      arms({ body, skull }) {
        const chin = { wrist: skull.map([316, 266]), elbow: body.map([318, 326]), turn: 272 };
        const up = { wrist: body.map([368 + 3 * shake, 256]), turn: 276 + 9 * shake, up: true };
        return {
          near: { wrist: body.map([262, 334]), turn: -4 },
          far: { ...chin, then: up, go: wait },
        };
      },
      art({ body, skull, on }) {
        const drop = path('M0 -15Q11 1 9 7A9.5 9.5 0 0 1-9 7Q-11 1 0 -15Z', '#83bfeb');
        const way = ramp(t, 0.58, 0.76);
        const sweat = at(skull.map([150 - 34 * way, 84 + 22 * way * way]), -50 * way, drop);
        return {
          over:
            prop(body.map([298, 93]), 0, props.thought(t + 0.125), ramp(on, 0.25, 1)) +
            fade(on * hold(t, 0.58, 0.61, 0.7, 0.76), sweat),
        };
      },
    };
  },

  // Shows the picture like a referee: well? Then he flips the card into the air, and there is the
  // letter. And who knew it? He did.
  card(t) {
    const raise = hold(t, 0.01, 0.11, 0.85, 0.99) + 0.12 * beat(t, 0.07, 0.11, 0.19);
    const well = beats(t, [0.17, 0.21, 0.27], [0.27, 0.31, 0.37]);
    const air = clamp((t - 0.42) / 0.15);
    const flight = 4 * air * (1 - air);
    const swing = beat(t, 0.36, 0.395, 0.425) + beat(t, 0.56, 0.585, 0.65);
    const turn = air + ramp(t, 0.87, 0.99);
    const me = hold(t, 0.61, 0.68, 0.83, 0.92);
    const tap = beats(t, [0.67, 0.705, 0.745], [0.745, 0.78, 0.82]);
    return {
      mood: (look) => ({
        ...look(
          -0.9,
          -0.2 - 0.8 * flight,
          hold(t, 0.12, 0.17, 0.33, 0.39) + hold(t, 0.67, 0.71, 0.8, 0.86),
          3 * tap - 6 * well - 6 * me - 4 * flight + 4 * swing
        ),
        nod: 2 * well + 2 * tap - 2 - 5 * flight + 3 * swing,
        x: 20 - 2 * me,
        lean: 2 - 1.5 * well - 3 * me,
        dy: 4 * (1 - raise) + 6 * swing - 4 * flight + 2 * tap,
        smile: 0.05 + 0.12 * well + 0.3 * flight + 0.8 * me,
        blink: beats(t, [0.1, 0.13, 0.17], [0.56, 0.585, 0.63], [0.84, 0.87, 0.91]),
        brow: -3 - 4 * well - 4 * flight - 2 * me,
        arch: 5 * (1 - me),
        thumbFar: me,
        perk: 5 * well + 7 * me + 10 * flight,
        wag: me,
      }),
      arms({ body }) {
        const high = [68 - 12 * raise, 300 - 50 * raise + 14 * swing - 8 * flight];
        const chest = { wrist: body.map([306 - 7 * tap, 298]), turn: 194 };
        return {
          near: { wrist: body.map(high), turn: 20 * raise - 104, up: true },
          far: { wrist: body.map([279, 330]), turn: 156, then: chest, go: me },
        };
      },
      art({ left, on, size }) {
        const place = plus(left.wrist, polar(left.angle, 24 * size));
        const lean = 15 * raise - 20 - 8 * flight;
        return { near: prop(plus(place, [0, -74 * flight * on]), lean, props.card(turn), size) };
      },
    };
  },

  // Types with two heavy hooves, a dot in the message for every key. Then his biceps go along.
  chat(t) {
    const typing = 1 - hold(t, 0.4, 0.44, 0.95, 0.995);
    const one = typing * Math.max(0, turns(t, 6)) ** 2;
    const two = typing * Math.max(0, -turns(t, 6)) ** 2;
    const [press, send] = [one + two, ramp(t, 0.4, 0.49)];
    const selfie = hold(t, 0.48, 0.61, 0.78, 0.92);
    // The head goes first and comes back last, so the phone does not pass right before his face.
    const lead = hold(t, 0.42, 0.54, 0.86, 0.985);
    const flash = beat(t, 0.67, 0.695, 0.77);
    return {
      mood: (look) => ({
        ...look(
          0.1 + 0.8 * lead,
          0.95 - 1.4 * lead,
          hold(t, 0.14, 0.19, 0.28, 0.34),
          3 - 9 * lead + 3 * (one - two)
        ),
        nod: 4 + 3 * press - 7 * lead,
        x: 2 * turns(t) - 14 * lead,
        lean: one - two - 3 * lead,
        dy: 3 + 2 * press - 4 * lead,
        smile: 0.1 + 0.12 * press + 0.8 * selfie,
        wink: hold(t, 0.64, 0.68, 0.75, 0.79),
        blink: beats(t, [0.09, 0.12, 0.16], [0.86, 0.89, 0.93]),
        brow: -5 * lead,
        arch: 4 * lead,
        perk: 7 * lead,
        wag: selfie,
      }),
      arms({ body }) {
        const biceps = { wrist: body.map([54, 226 - 5 * flash]), turn: -98, up: true };
        const high = { wrist: body.map([370, 236]), turn: 268, up: true };
        const key = (x, down) => body.map([x, 326 + 14 * down]);
        return {
          near: { wrist: key(168, one), turn: -6, then: biceps, go: selfie },
          far: { wrist: key(260, two), turn: 186, then: high, go: selfie },
        };
      },
      art({ body, right, on, size }) {
        // On its way it tips over to the side, away from his mouth.
        const tip = 200 * selfie * (1 - selfie);
        const knock = 6 * (two - one);
        const lean = body.angle + knock + 13 * selfie + tip;
        const place = plus(palm(right), rotate([mix(-31, 0, selfie) * size, -14 * size], tip));
        const star = 'M0 -30Q3 -3 30 0Q3 3 0 30Q-3 3 -30 0Q-3 -3 0 -30Z';
        const light = path(star, '#efb33d') + group('scale(.62)', path(star, '#fffdf6'));
        const lens = plus(place, [2 * size, -82 * size]);
        const grown = 1.12 * ramp(t, 0.03, 0.09) * (1 + 0.08 * press) * ramp(on, 0.6, 1);
        const text = group(`scale(${num(grown)})`, message(12 * t - 1));
        return {
          front: prop(place, lean, props.phone(0.75 - 0.6 * selfie + 0.6 * flash), size),
          over:
            fade(1 - send, at(body.map([145, 273 - 46 * send]), -6 * send, text)) +
            prop(lens, 40 * flash, light, 1.7 * flash * size),
        };
      },
    };
  },

  // One huge eye in the glass looks everywhere. Then the nose takes over, and there it is, the
  // mistake: he points right at it.
  search(t) {
    const nose = hold(t, 0.44, 0.5, 0.62, 0.68);
    const sniff = beats(t, [0.49, 0.52, 0.56], [0.56, 0.59, 0.64]);
    const found = hold(t, 0.635, 0.71, 0.85, 0.94);
    const jab = beats(t, [0.68, 0.71, 0.75], [0.76, 0.79, 0.84]);
    const scan = turns(t, 2) * (1 - nose) * (1 - found);
    return {
      mood: (look) => ({
        ...look(
          0.9 * scan + 0.6 * nose,
          0.25 + 0.7 * nose,
          found,
          2 + 6 * nose - 5 * sniff - 5 * found
        ),
        nod: 2 + 4 * nose - 2 * sniff - 4 * found,
        x: 5 * scan + 8 * nose - 14 * found,
        lean: 1.5 + 2 * nose - 3 * found + jab,
        dy: 4 + 5 * nose - 3 * found,
        flare: sniff,
        noseY: -6 * sniff,
        sniff: -8 * sniff,
        smile: 0.8 * found,
        finger: hold(t, 0.65, 0.7, 0.84, 0.89),
        blink: beats(t, [0.16, 0.19, 0.23], [0.4, 0.43, 0.46], [0.9, 0.93, 0.97]),
        brow: 1 - 7 * found,
        arch: 3,
        perk: 5 * scan + 12 * found,
        wag: found,
      }),
      arms({ body, skull }) {
        return {
          near: { wrist: skull.map([111 + 3 * scan, 219]), turn: skull.angle - 40, up: true },
          far: { wrist: body.map([279, 330]), turn: 156, then: there(body, jab), go: found },
        };
      },
      art({ s, skull, left, size }) {
        const lean = skull.angle + 48;
        const grip = plus(palm(left), rotate([0, -22 * size], lean));
        const glass = plus(grip, rotate([0, (props.lens.y / scale) * size], lean));
        const [x, y] = skull.find(glass);
        const cheek = oval(169, 167, 19, 13.7, paint('cheek'));
        const face = at([s.yaw, s.pitch], 0, cheek + eye([205, 136], false, s, 'lens'));
        // The same face, only bigger. It slides in the glass as the glass moves over it.
        const bigger = group(
          `rotate(${num(skull.angle - lean)}) scale(1.7) translate(${xy([-x, -y])})`,
          path(skullLine, paint('fur')) + face
        );
        return { near: prop(grip, lean, props.magnifier(bigger), size) };
      },
    };
  },

  // Asleep on his feet with his arms crossed. With every breath he tips over a little more, until
  // the bubble at his nose bursts. Has anybody seen that? Nobody. So he sleeps on.
  doze(t) {
    const breath = 0.5 - 0.5 * Math.cos(tau * 2 * t);
    const deep = ramp(t, 0, 0.7) * (1 - ramp(t, 0.715, 0.75));
    const awake = hold(t, 0.715, 0.75, 0.86, 0.96);
    const glance = beat(t, 0.82, 0.845, 0.88) - beat(t, 0.765, 0.79, 0.83);
    const pop = beat(t, 0.71, 0.725, 0.77);
    const bubble =
      ramp(t, 0.03, 0.22) * (0.6 + 0.4 * breath + 0.25 * deep) * (1 - ramp(t, 0.71, 0.722));
    return {
      mood: () => ({
        lookX: 1.4 * glance,
        lookY: 0.5 - 0.6 * awake,
        yaw: 5 * glance,
        pitch: 4 - 4 * awake,
        tilt: 9 - 7 * breath * (1 - awake) + 5 * deep - 10 * awake + 2 * glance,
        nod: 11 - 7 * breath * (1 - awake) + 5 * deep - 12 * awake,
        x: 8 * deep - 5 * awake,
        lean: 9 * deep - 1.5 * breath - 2 * awake,
        kick: 7 * deep * deep,
        dy: 7 - 6 * breath * (1 - awake) + 3 * deep - 7 * awake,
        smile: 0.06 * breath,
        sleep: 1,
        blink: 1 - 0.95 * hold(t, 0.72, 0.74, 0.87, 0.92),
        brow: 3 - 10 * awake,
        flare: 0.8 * breath,
        noseY: -2 * breath,
        perk: 24 * awake - 12 - 4 * deep,
      }),
      arms: () => ({}),
      art({ s, skull, on }) {
        const nose = skull.map([280 + s.yaw, 166 + s.pitch + s.noseY]);
        const snore = oval(-2, 24, 25, 25, '#a9dcfad0') + line('M-17 15Q-14 5 -4 3', '#ffffff', 5);
        const drops =
          'M-26-10L-34-14M-10-26L-13-34M12-25L16-33M27-8L35-11M-24 14L-31 19M22 15L29 20';
        const sighs = prop(skull.map([282, 102]), 0, props.sleep(t), 0.95 * ramp(on, 0.3, 1));
        return {
          over:
            fade(1 - hold(t, 0.72, 0.74, 0.9, 0.99), sighs) +
            at(nose, 0, group(`scale(${num(bubble * on)})`, snore)) +
            fade(pop * on, at(plus(nose, [-2, 24]), 0, line(drops, '#83bfeb', 4))),
        };
      },
    };
  },

  // The answer is right. His fists go up and down to a beat that only he hears, one, two, and then
  // both at once: yes! For that he opens his eyes, because he means the learner.
  glad(t) {
    const pump = (phase) => beat(phase % 1, 0, 0.3, 0.92);
    const yes = hold(t, 0.535, 0.635, 0.68, 0.82);
    const look = hold(t, 0.53, 0.58, 0.76, 0.83);
    const [one, two] = [2 * t + 0.5, 2 * t].map((phase) => pump(phase) * (1 - yes));
    // The body gives way to the fist that goes up, and the head goes along with the fist.
    const sway = one - two;
    return {
      mood: (looking) => ({
        ...looking(0, -0.1, 0.4 * look, 6 * yes - 3 * sway - 7),
        neck: 8,
        nod: 7 * yes - 5,
        x: 13 + 4 * sway,
        lean: 1.5 * sway + 2 * yes - 5,
        dy: 8 * yes - 5 - 3 * Math.max(one, two),
        kick: 5 * one,
        kickFar: 5 * two,
        smile: 1,
        teeth: 1,
        joy: 1,
        blink: 1 - look,
        brow: -5 - 2 * look,
        arch: 2,
        fists: 1,
        perk: 10,
        wag: 1,
      }),
      arms({ body }) {
        const near = between([47, 243 - 24 * one], [92, 270], yes);
        const far = between([368, 243 - 23 * two], [342, 270], yes);
        return {
          near: { wrist: body.map(near), turn: 12 * yes - 94, up: true, tuck: 14 },
          far: { wrist: body.map(far), turn: 274 - 12 * yes, up: true, tuck: 48 },
        };
      },
      art: () => ({}),
    };
  },

  // The answer is wrong. A hoof on his neck, a sigh, a look at the answers. Then the other hoof turns
  // up: that one gets everybody. Come on, together.
  sorry(t) {
    const rub = turns(t, 8) * hold((t + 0.5) % 1, 0.47, 0.54, 0.78, 0.88);
    // The app cuts to the first frame from "try_again", where he stands taller and just blinks. So a
    // round begins with shut eyes on top of a deep breath, and he sinks from there.
    const sigh = 1 - hold(t, 0.015, 0.15, 0.84, 0.985);
    const shut = 1 - hold(t, 0.025, 0.075, 0.95, 0.985);
    const answers = hold(t, 0.45, 0.51, 0.61, 0.68);
    const offer = hold(t, 0.68, 0.76, 0.86, 0.97);
    const nod = beats(t, [0.76, 0.8, 0.85], [0.84, 0.88, 0.94]);
    return {
      mood(looking) {
        const tilt = 6 + 0.8 * rub - 4 * answers - 4 * offer + 2 * nod;
        const look = looking(1.2 * answers - 0.1, 1.05 * answers - 0.1, 0.25 * (1 - answers), tilt);
        return {
          ...look,
          pitch: look.pitch - 4,
          nod: 5 + 2 * nod,
          x: 4 - 2 * offer - 4 * sigh,
          lean: 2 - 1.5 * offer - 1.5 * sigh,
          dy: 20 - 10 * sigh + nod,
          worry: 1,
          frown: 1,
          small: 1,
          noseX: 8,
          noseY: -7,
          ear: -56,
          farEar: 10,
          fold: 1,
          grasp: 1,
          open: offer,
          brow: -2 * offer,
          arch: 3 * offer,
          blink: Math.max(
            shut,
            beats(t, [0.23, 0.26, 0.3], [0.42, 0.45, 0.49], [0.65, 0.68, 0.72])
          ),
        };
      },
      arms({ body, skull }) {
        const belly = { wrist: body.map([226, 306]), turn: 186, tuck: 28 };
        // Close to him, because on a phone a speech bubble begins right there.
        const palmUp = {
          wrist: body.map([322, 314 - 4 * nod]),
          elbow: body.map([304, 326]),
          turn: 316 - 12 * nod,
        };
        return {
          // The forearm goes back behind him, so it looks shorter.
          near: {
            wrist: skull.map([74 + 3 * rub, 210 + 6 * rub]),
            up: true,
            above: 78,
            below: 51,
            turn: skull.angle - 40 + 4 * rub,
          },
          far: { ...belly, then: palmUp, go: offer },
        };
      },
      art({ s, skull, left, on }) {
        // The hoof throws a shade on his neck, and the ear hangs over it.
        const under = { ...left, wrist: plus(left.wrist, [6, 6]) };
        return {
          back: fade(0.5 * ramp(on, 0.7, 1), upright(under, 1, 1.08, path(fingers, '#4a1f0c'))),
          over: fade(ramp(on, 0.6, 0.9), skull.draw(nearEar(s))),
        };
      },
    };
  },
};
/** What goes round until it is no longer needed, and how long a round takes. */
const rounds = { ...doings, ...moods };
const goesRound = (event) => isDoing(event) || isMood(event);

/** The numbers of the resting pose with those of an act mixed in. */
function mixed(event, t, gaze, on) {
  const mood = (at) => acts[event](at).mood(looking(gaze));
  // The same moment 90 ms ago shows how fast he moves. What is loose stays behind by that much.
  const [now, past] = [mood(t), mood((t + 1 - 90 / rounds[event]) % 1)];
  const moved = (key) => (now[key] ?? 0) - (past[key] ?? 0);
  const spin = moved('tilt');
  const sink = moved('dy');
  const drop = moved('nod') + sink;
  const { perk = 0, wag = 0, ...numbers } = now;
  const s = acting('rest', t, gaze);
  for (const key in numbers) s[key] = mix(s[key], numbers[key], on);
  // He breathes in every act.
  s.dy += on * 1.2 * turns(t, 2);
  s.hair += on * (0.5 * drop - 0.9 * spin);
  s.ear += on * (perk + 0.8 * drop - 0.7 * spin);
  s.farEar -= on * (0.8 * perk + 0.9 * spin);
  s.tail += on * (5 * turns(t, 2) + 8 * wag * turns(t, 6) + 1.6 * sink);
  s.flick += on * (6 * wag * turns(t, 6) + 2.5 * sink);
  return s;
}

/** Hides what a deep nod pushes out below the collar. */
function tucked(body, art) {
  const place = `translate(${xy(body.map([0, 0]))}) rotate(${num(body.angle)})`;
  const chest = 'M-300-300H800V800H-300ZM124 268L251 267L306 262V390H124Z';
  return (
    `<clipPath id="dz-tuck"><path transform="${place}" clip-rule="evenodd" d="${chest}"/></clipPath>` +
    '<g clip-path="url(#dz-tuck)">' +
    art +
    '</g>'
  );
}
function busy(event, t, gaze, on) {
  const { arms, art } = acts[event](t);
  const { s, body, skull, ...rest } = pose('rest', t, gaze, mixed(event, t, gaze, on));
  const goals = arms({ body, skull });
  const left = reach(rest.left, goals.near, false, on);
  const right = reach(rest.right, goals.far, true, on);
  const size = ramp(on, 0.1, 0.95);
  const drawn = art({ s, body, skull, left, right, on, size });
  const { behind = '', worn = '', back = '', near = '', far = '', front = '', over = '' } = drawn;
  const nose = at([s.yaw, s.pitch], 0, snout(s));
  // Another drawing of the hoof takes over while its finger is still short: it comes in on top, and
  // only then the first one goes, so the arm never ends in a see-through hoof.
  const swapped = (hoof, other, much) => fade(2 - 10 * much, hoof) + fade(10 * much, other);
  const grip = Math.max(s.fists, s.grasp);
  const nearHand = grip
    ? swapped(hand(left), s.fists ? fist(left, -1) : neckHoof(left), grip)
    : hand(left);
  const nearHoof = near + nearHand + cuff(left);
  const farHand = swapped(
    hand(right),
    signal(right, s),
    Math.max(s.thumbFar, s.finger, s.fists, s.open)
  );
  const farHoof = far + farHand + cuff(right);
  // What he holds in front of him lies over the upper arms and under the hooves. While it is small
  // it comes out from behind the arms, because at rest they are crossed over it.
  const taken = front && on > 0.5;
  return (
    defs +
    props.defs +
    onStage(
      trunk({ s, body }) +
        tucked(body, skull.draw(behind + head(s) + worn + muzzle(s) + nose)) +
        body.draw(collar()) +
        back +
        (taken ? '' : front) +
        upperSleeve(left, false) +
        (taken ? '' : nearHoof) +
        upperSleeve(right, true) +
        (taken ? front + nearHoof : '') +
        farHoof +
        over
    )
  );
}

export function dzejson(event, t, take, gaze, on = 1) {
  if (goesRound(event) && on > 0) return busy(event, t % 1, gaze ?? { x: 0, y: 0 }, on);
  const it = pose(goesRound(event) ? 'rest' : event, t, gaze);
  const { s, body, skull, left, right, glass } = it;
  const nose = at([s.yaw, s.pitch], 0, snout(s));
  const upper = skull.draw(head(s) + muzzle(s) + (glass ? '' : nose)) + body.draw(collar());
  const back = hand(right) + sleeve(right, true);
  const arms = glass
    ? back + sleeve(left, false) + grip(s, glass) + skull.draw(nose)
    : hand(left, s.thumb, s.punch) + sleeve(left, false) + back;
  return defs + onStage(trunk(it) + upper + arms);
}
