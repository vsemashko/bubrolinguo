// Dzejson Kabanos. The pose is constructed in the boar's own drawing
// coordinates. His supporting hoof lands at (140, 434) before projection.
import { presence } from './presence.mjs';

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

function eye(p, far, s) {
  const shut = Math.max(s.blink, far ? 0 : s.wink);
  const h = (16 + s.worry * 3.1) * (1 - shut) + 2.25 * shut;
  const w = 17 + 3.1 * s.worry + 0.9 * shut;
  const b = shut * (-8 + 16 * s.worry);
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
  const eyebrow = far
    ? path('M-14 3C-13 -6 -3 -12 6 -8Q14 -4 15 4Q5 -5 -8 6Q-15 12 -14 3', '#361a0f')
    : path('M-21 11Q-14 -18 15 -5Q22 -2 19 2Q-8 -3 -21 11', '#361a0f');
  return (
    at(
      p,
      far ? -14 : -9,
      group(
        'scale(' + (far ? '0.74 0.79' : '1 1') + ')',
        path(lid, '#fff1d2') + clip(far ? 'far' : 'near', lid, iris)
      )
    ) +
    at(
      [
        p[0] + (far ? -3 : 0),
        p[1] - (far ? 30 : 34) + s.brow + 1.5 * s.worry + (far ? 1 : -1) * s.arch,
      ],
      (far ? 1 : -1) * (34 * s.worry + shut * 5),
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
  const left = plus([204, 175], [18 * f, 43 * f]);
  const right = plus([323, 181], [-29 * f, 33 * f]);
  const a = plus([225, 204], [1 * f, -29 * f - 3 * smile]);
  const b = plus([290, 201], [-18 * f, -27 * f + 3 * smile]);
  const h = 7 + 32 * smile + 6 * f;
  const d = `M${xy(left)} C${xy(a)} ${xy(b)} ${xy(right)} C${xy(plus(b, [0, h]))} ${xy(plus(a, [0, h]))} ${xy(left)}Z`;
  return (
    fade(
      f,
      path('M196 169Q225 134 291 168Q320 203 286 221C235 244 187 218 196 169', paint('chin'))
    ) +
    path(d, '#491e0d') +
    line(`M${xy(left)}C${xy(a)} ${xy(b)} ${xy(right)}`, '#401a0b', 3 + 4 * f) +
    fade(smile, clip('tongue', d, oval(259, 225, 24, 16, '#e4795c'))) +
    fade(1 - f, path('M196 181Q198 170 214 170Q216 172 209 174Q202 179 196 181', '#3e1a09')) +
    fade(f, line('M242 207 Q250 201 262 207', '#f2a565', 3.3))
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
  return at(
    [s.yaw, s.pitch],
    0,
    jaw(s) + tusks(s) + path('M237 140 Q250 128 267 129 Q253 131 237 140', '#77361a')
  );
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
    path('M229 80Q240 48 262 32Q267 29 269 36Q287 74 266 103Z', '#592917') +
      path('M250 85 Q260 49 267 34Q286 70 268 98Z', paint('ear'))
  );
  const nearEar = pivot(
    [130, 128],
    s.ear,
    path('M69 127C88 174 118 169 135 137L118 124Z', '#63321b', 'opacity=".6"') +
      path('M68 103Q84 98 142 122 Q138 149 108 156C76 163 58 112 68 103', paint('fur')) +
      path('M70 108Q103 126 134 136C119 166 75 165 70 108', paint('ear'))
  );
  const face = at(
    [s.yaw, s.pitch],
    0,
    oval(169, 167, 19 + 3 * s.worry, 13.7, paint('cheek')) +
      eye([205, 136], false, s) +
      eye([268 - 8 * s.worry, 122 - 3 * s.worry], true, s)
  );
  return (
    mane +
    farEar +
    path(
      'M96 215 C97 182 127 154 126 120 C155 71 203 64 232 76 C265 74 287 98 302 141 L327 179 Q348 207 297 235L250 263C195 265 121 248 112 219L95 228Z',
      paint('fur')
    ) +
    path('M94 221Q107 218 112 210Q107 234 151 242L98 257Q90 245 94 221', '#753711') +
    nearEar +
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
function sleeve(arm, far) {
  const { shoulder: p, elbow: e, wrist: w } = arm;
  const back = diff(e, w),
    d = Math.hypot(...back);
  const cuffAngle = Math.atan2(back[1], back[0]) / rad;
  const middle = between(p, e, 0.5),
    end = between(e, w, 0.45);
  const cut = Math.min(d * 0.53, 31);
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
    stripe(1) +
    at(
      w,
      cuffAngle,
      path(
        `M-4 -25Q${cut / 2} -29 ${cut} -25Q${cut - 8} -3 ${cut} 26Q8 30 -5 26Q-11 0 -4 -25`,
        paint('cuff')
      ) + path(`M${cut - 4} -24Q${cut - 11} 0 ${cut - 5} 26L-4 26Q-9 -4 -4 -24Z`, paint('sleeve'))
    )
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
function pose(event, t, gaze) {
  const s = acting(event, t, gaze);
  const body = space([206 + s.x, 351 + s.dy - s.lift], s.lean, [206, 351]);
  const skull = space(body.map([191, 151 + s.nod]), s.tilt + s.lean, [191, 151]);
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
export function dzejson(event, t, take, gaze) {
  const { s, body, skull, left, right, glass } = pose(event, t, gaze);
  const lower =
    body.draw(tail(s)) +
    leg(body.map([254, 375]), [254 + s.step, 429 - s.lift - s.kickFar], -s.heel, true) +
    leg(body.map([167, 376]), [139 - s.step, 434 - s.lift - s.kick], s.heel, false) +
    body.draw(jacket());
  const nose = at([s.yaw, s.pitch], 0, snout(s));
  const upper = skull.draw(head(s) + muzzle(s) + (glass ? '' : nose)) + body.draw(collar());
  const back = hand(right) + sleeve(right, true);
  const arms = glass
    ? back + sleeve(left, false) + grip(s, glass) + skull.draw(nose)
    : hand(left, s.thumb, s.punch) + sleeve(left, false) + back;
  return defs + group('translate(30 28.6) scale(1.1)', lower + upper + arms);
}
