// Szarlotka. Draw in the coordinate system of the approved spaniel, then
// place the whole rig once on the same 500 × 540 stage as the other actors.
import { doings, isDoing, isMood, isPresence, moods, presence, swing } from './presence.mjs';
import { kit } from './props.mjs';

const scale = 1.125;
const ground = 389;
const left = 37;
const top = 506 - ground * scale;
const degrees = Math.PI / 180;
const tau = 2 * Math.PI;
const P = (x, y) => ({ x, y });
const shift = (p, x, y) => P(p.x + x, p.y + y);
const stage = (p) => P(left + scale * p.x, top + scale * p.y);
const mix = (a, b, t) => a + (b - a) * t;
const blend = (a, b, t) => P(mix(a.x, b.x, t), mix(a.y, b.y, t));
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (t) => t * t * (3 - 2 * t);
const rise = (t, a, b) => ease(clamp((t - a) / (b - a)));
const hold = (t, a, b, c, d) => rise(t, a, b) * (1 - rise(t, c, d));
const peak = (t, a, b, c) => hold(t, a, b, b, c);
const length = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const direction = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) / degrees;
const rotate = (p, a, c) => {
  const x = p.x - c.x,
    y = p.y - c.y,
    sin = Math.sin(a * degrees),
    cos = Math.cos(a * degrees);
  return shift(c, x * cos - y * sin, x * sin + y * cos);
};
const extend = (p, angle, r) =>
  shift(p, Math.cos(angle * degrees) * r, Math.sin(angle * degrees) * r);
const n = (x) => Math.round(x * 100) / 100;
const xy = (p) => n(p.x) + ' ' + n(p.y);
const group = (tr, art) => `<g transform="${tr}">${art}</g>`;
const at = (p, angle, art) => group(`translate(${xy(p)}) rotate(${n(angle)})`, art);
const spin = (p, angle, art) => group(`rotate(${n(angle)} ${xy(p)})`, art);
const offset = (x, y, art) => group(`translate(${n(x)} ${n(y)})`, art);
const fade = (amount, art) => (amount < 0.001 ? '' : `<g opacity="${n(clamp(amount))}">${art}</g>`);
const path = (d, fill, attr = '') => `<path d="${d}" fill="${fill}" ${attr}/>`;
const stroke = (d, color, width) =>
  path(
    d,
    'none',
    `stroke="${color}" stroke-width="${n(width)}" stroke-linecap="round" stroke-linejoin="round"`
  );
const oval = (x, y, rx, ry, c, angle = 0) =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}" transform="rotate(${n(angle)} ${n(x)} ${n(y)})"/>`;
const dot = (x, y, r, c) => oval(x, y, r, r, c);
const paint = (id) => `url(#sz-${id})`;
const cut = (id, d, art) =>
  `<defs><clipPath id="sz-cut-${id}">${path(d, 'black')}</clipPath></defs><g clip-path="url(#sz-cut-${id})">${art}</g>`;
const brown = '#491e0b';
const colors = {
  copper: ['#bf5918', '#d16a21'],
  curl: ['#c65c19', '#b65313'],
  ear: ['#ae4710', '#8c390e'],
  far: ['#ad4614', '#80330e'],
  caramel: ['#ce661c', '#b74e11'],
  cream: ['#ffefd2', '#ffd49c'],
  blaze: ['#fff0d6', '#ffe2b6'],
  neck: ['#de8740', '#ffdaab'],
  collar: ['#fff6e7', '#ffedcf'],
  cheek: ['#ff995f', '#ff8454'],
  iris: ['#331509', '#441f0e'],
  nose: ['#63311d', '#422012'],
  tongue: ['#ff996a', '#f16e4b'],
  sweater: ['#eb5d39', '#ee6e3e'],
  sleeve: ['#ed603a', '#e96638'],
  rib: ['#d95230', '#e96840'],
  cuff: ['#cc4e2c', '#bb4123'],
  red: ['#bc4224', '#a8381d'],
  paw: ['#ffe0b0', '#ffcd8e'],
  hind: ['#d97c39', '#eaa05d'],
  tail: ['#c15815', '#a0460e'],
  tip: ['#ffe1ae', '#f3ac68'],
  pad: ['#b15a34', '#894021'],
  ball: ['#51e1cf', '#0b8baa'],
  seam: ['#fffec7', '#e8f39a'],
};
const dyes = (table) =>
  '<defs>' +
  Object.entries(table)
    .map(
      ([id, [a, b]]) =>
        `<linearGradient id="sz-${id}" x1="25%" y1="0%" x2="53%" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
    )
    .join('') +
  '</defs>';
const defs = dyes(colors);

// The heavy ear tips lag behind their roots. Dropping a little at the ear
// socket before rotating the lobe lets the cheeks stay clearly visible.
function farEar(s) {
  const p = (x, y) => xy(rotate(P(x, y), -s.flutter * clamp((y - 80) / 78), P(301, 107)));
  const upper = path(
    `M230 21 Q246 -3 266 15 C283 28 282 44 304 49 Q338 59 ${p(332, 89)} C${p(365, 95)} ${p(378, 134)} ${p(358, 156)} L${p(352, 147)} C${p(362, 191)} ${p(331, 204)} ${p(306, 194)} Q${p(280, 212)} ${p(253, 199)} C${p(225, 174)} ${p(222, 94)} 230 21Z`,
    paint('far')
  );
  const wave = path(
    `M234 14 C247 2 263 6 277 23 C289 44 292 45 310 51 Q339 64 ${p(332, 89)} C${p(373, 97)} ${p(375, 140)} ${p(358, 156)} L${p(352, 147)} Q${p(364, 118)} ${p(331, 109)} C${p(305, 104)} ${p(331, 83)} 296 66 C267 55 283 28 234 14Z`,
    paint('curl')
  );
  const light = path(
    `M${p(277, 91)} Q${p(322, 113)} ${p(304, 150)} Q${p(305, 127)} ${p(280, 121)}Z`,
    '#b74f11'
  );
  const root = path(
    `M233 15 C278 20 265 55 294 76 C270 72 271 68 ${p(273, 131)} Q${p(265, 165)} ${p(287, 192)} Q${p(278, 207)} ${p(245, 183)}Z`,
    '#79310c',
    'opacity=".7"'
  );
  return offset(0, 7 * s.earDrop, spin(P(249, 28), s.earR, upper + wave + light + root));
}

function nearEar(s) {
  const p = (x, y) => xy(rotate(P(x, y), s.flutter * clamp((y - 115) / 78), P(98, 134)));
  const outline = `M135 57 C109 42 88 60 79 82 Q71 108 53 102 Q51 101 52 96 Q39 101 49 115 C${p(22, 116)} ${p(5, 143)} ${p(17, 166)} Q${p(4, 189)} ${p(30, 206)} L${p(34, 198)} C${p(32, 229)} ${p(61, 237)} ${p(79, 228)} L${p(75, 232)} Q${p(103, 252)} ${p(125, 219)} L${p(125, 228)} C${p(161, 225)} ${p(163, 186)} ${p(154, 177)} Q${p(168, 149)} ${p(143, 118)} Q126 83 135 57Z`;
  const sweep = path(
    `M134 53 Q92 36 78 90 Q64 112 46 95 Q42 113 49 115 Q${p(2, 117)} ${p(12, 168)} L${p(28, 178)} C${p(21, 149)} ${p(38, 138)} ${p(61, 132)} Q${p(88, 124)} 94 99 C${p(92, 135)} ${p(64, 134)} ${p(56, 153)} Q${p(46, 182)} ${p(66, 194)} Q${p(67, 171)} ${p(92, 160)} Q${p(74, 180)} ${p(85, 199)} C${p(116, 208)} ${p(145, 177)} ${p(124, 140)} Q${p(146, 152)} ${p(144, 176)} C${p(167, 143)} ${p(123, 119)} 117 97 Q110 72 137 57Z`,
    paint('curl')
  );
  const edge = path(
    `M137 57 Q122 99 ${p(150, 126)} C${p(170, 152)} ${p(146, 168)} ${p(154, 190)} Q${p(163, 211)} ${p(140, 225)} C${p(170, 184)} ${p(131, 166)} ${p(144, 143)} C${p(149, 118)} 89 85 137 57Z`,
    '#87360f',
    'opacity=".42"'
  );
  const tuft = path(
    `M${p(16, 166)} Q${p(8, 191)} ${p(30, 206)} Q${p(23, 186)} ${p(34, 170)}Z`,
    '#d1641a',
    'opacity=".25"'
  );
  // Its bare side turns to us from the middle of the fold on.
  const bare = rise(s.fold ?? 0, 0.35, 0.95);
  const lining =
    bare &&
    group(
      `translate(96 146) rotate(113) scale(1 ${n(bare)}) rotate(-113) translate(-96 -146)`,
      path(
        'M127 78C104 72 92 92 80 114C46 120 28 152 42 186C58 214 96 218 118 200C142 178 140 140 127 118Q120 96 127 78Z',
        paint('lining')
      )
    );
  const fur = path(outline, paint('ear')) + cut('ear', outline, sweep + edge + tuft);
  return flap(s, fur + (lining || ''));
}

/** Art that hangs with her near ear from its root. A fold of 1 has swung it up on to her paw. */
function flap(s, art) {
  const { fold = 0 } = s;
  // Coming towards us on its way round, it looks shorter.
  const long = 1 - 0.36 * Math.sin(Math.PI * clamp(fold)) - 0.24 * fold;
  const swung = fold
    ? group(
        `translate(131 61) rotate(${n(113 + 80 * fold)}) scale(${n(long)} 1) rotate(-113) translate(-131 -61)`,
        art
      )
    : art;
  return offset(0, 6 * s.earDrop, spin(P(131, 61), s.earL, swung));
}

// A lid and two curls share control points so that the highlights stay
// behind the moving eyelid. The outer lashes fold with the blinks.
function eye(s, far) {
  const shut = far ? s.blink : Math.max(s.blink, s.wink);
  const gap = 1 - shut;
  const worry = s.worry;
  // Puppy eyes are bigger and rounder, and there is hardly any white in them.
  const plea = s.plea ?? 0;
  const w = (far ? 13.5 : 20.8) + 1.6 * (s.wide + plea);
  // Laughing eyes arch up. In sleep the lids hang down, and the lashes with them.
  const heavy = (s.sleepy ?? 0) * shut;
  const arc = 11 * shut - 26 * heavy;
  const upper = -(far ? 19 : 24) * gap - arc - 3 * (s.wide + plea) * gap;
  const lower = ((far ? 16 : 20) + 4 * plea) * gap;
  const bias = (far ? -1 : 1) * worry * 6;
  const line = `M${n(-w)} 3 C${n(-w * 0.86)} ${n(upper + bias * gap)} ${n(w * 0.61)} ${n(upper - bias * gap)} ${n(w)} 3`;
  const white = `${line} C${n(w * (1 - 0.39 * shut))} ${n(lower * 1.48 - arc)} ${n(-0.86 * w)} ${n(lower * 1.42 - arc)} ${n(-w)} 3Z`;
  const irisX = (far ? -3 : -5) + s.gazeX * (far ? 5 : 7);
  const irisY = 3 + s.gazeY * 6;
  const big = worry + 2 * plea;
  const iris =
    path(white, '#fff2dd') +
    oval(irisX, irisY, (far ? 10.7 : 16.5) + big, (far ? 17.2 : 18.8) + big, paint('iris')) +
    dot(irisX + 5, irisY - 7 - worry * 2, (far ? 4 : 5) + worry * 0.65 + 1.4 * plea, '#fffdf4') +
    fade(
      Math.max(worry, plea),
      dot(irisX - 4 - plea, irisY + 1 + 3 * plea, 2.4 + 0.9 * plea, '#ffecbb')
    );
  const lash = far
    ? path(
        `M7 ${n(-6 + 14 * heavy)} Q17 1 ${n(19 + 3 * heavy)} ${n(-7 + 6 * heavy)} Q21 ${n(6 * heavy)} 12 6Z`,
        '#371508'
      )
    : path(`M-16 ${n(-5 + 11 * heavy)} Q-19 2 -31 5 Q-26 8 -16 5Z`, '#371508');
  const shape =
    fade(rise(gap, 0.002, 0.07), cut(far ? 'far' : 'near', white, iris)) +
    stroke(line, '#381708', 2.4 + 2.6 * shut) +
    offset(0, shut, lash);
  const arch = (x, y, u, v) => xy(P(mix(x, u, worry), mix(y, v, worry)));
  const brow = path(
    `M${arch(-16, 7, -17, 9)} C${arch(-13, -12, -5, 9)} ${arch(5, -19, 4, 0)} ${arch(14, -6, 9, -10)} Q${arch(-2, -6, 14, -16)} ${arch(-16, 7, 17, -8)} Q${arch(-16, 7, 10, 9)} ${arch(-16, 7, -17, 9)}Z`,
    brown
  );
  const browAngle = mix(far ? -2 : -8, far ? 0 : -9, worry) + (far ? 8 : -8) * plea * worry;
  const eyebrow = at(
    P(far ? 2 : -8, -26 - 4 * s.wide + 3 * shut + s.brow * (far ? 1 : -1)),
    browAngle,
    group(far ? 'scale(-.78 .78)' : 'scale(1 1)', brow)
  );
  const place = P(
    (far ? 252 : 185) + s.turn * (far ? 5 : 8),
    (far ? 59 : 89) + s.gazeY * (far ? 1.2 : 2.5)
  );
  return at(place, far ? -27 : -10, shape + eyebrow);
}

function nose(s) {
  const tr = P(248 + s.turn * 9, 93.5 + s.sniff * 2);
  return at(
    tr,
    -13 + 3 * s.sniff,
    path('M-16 -2 C-16 -12 7 -14 14 -9 C20 -3 9 13 1 12 Q-20 8 -16 -2Z', paint('nose')) +
      path(
        `M-12 5 Q-4 ${n(-6 * s.sniff)} -3 11 Q-10 9 -12 5 M12 -4 Q${n(16 + 2 * s.sniff)} -5 12 3 Q${n(9 - 4 * s.sniff)} 0 12 -4`,
        '#351408'
      ) +
      path('M-11 -5 Q-5 -11 4 -9 Q-3 -8 -11 -5', '#915039', 'opacity=".32"')
  );
}

function mouth(s) {
  const mood = s.frown;
  const gasp = s.gasp;
  const a = 26 - 2 * mood - 16 * gasp;
  const b = 17 + 7 * mood - 7 * gasp;
  const y = 15 * mood + 9 * gasp;
  const q = (x, v) => xy(P(x, v));
  const ridge = `M${q(-a, y)} Q${q(0, y + 15 - 44 * mood - 37 * gasp)} ${q(b, y)}`;
  const floor = y + 3 + 27 * s.open + 16 * gasp;
  const silhouette = `${ridge} C${q(b - 4 + 6 * gasp, floor * 0.73)} ${q(8, floor)} ${q(0, floor)} C${q(-11, floor)} ${q(-a + 9 - 10 * gasp, y + 0.45 * (floor - y))} ${q(-a, y)}Z`;
  const tongue = path(
    `M-16 ${n(floor - 4)} Q-10 ${n(floor - 20)} -2 ${n(floor - 14)} L-4 ${n(floor - 18)} Q10 ${n(floor - 18)} 13 ${n(floor - 4)} L13 39 H-16Z`,
    paint('tongue')
  );
  const tail = 1 - mood - gasp;
  // The scenes rush through the shapes between a smile and a gasp or a pout, but an act may stay in
  // one. The crease in her cheek has gone by then, and a small pout is no more than a line.
  const crease = s.now ? clamp(1 - 4 * (mood + gasp)) : tail;
  const sulk = s.now ? '' : path(`${ridge} Q0 ${n(y - 14)} ${q(-a, y)}Z`, brown);
  const lip = `${ridge} Q${q(b + 6 * tail, y + 5 * tail)} ${q(b + 13 * tail, y - tail)}`;
  const smile = fade(
    rise(s.open + gasp, 0.04, 0.32),
    path(silhouette, '#541d0d') +
      cut('tongue', silhouette, fade((1 - gasp) * (1 - mood), tongue)) +
      stroke(silhouette, brown, 1.9)
  );
  const pout = fade(mood, sulk + stroke('M-6 15 Q0 12 6 15', '#ce7945', 2.4));
  const art =
    smile +
    pout +
    stroke(lip, brown, 2.6 + 3.6 * mood) +
    fade(crease, stroke('M-28 1 L-25 -2', brown, 1.9)) +
    loll(s, floor);
  // A laugh fills her face, and a sulk is small.
  const { grin } = s;
  return at(
    P(239 + 9 * s.turn, 117 + 1.6 * s.gazeY),
    -13 - 5 * mood,
    grin ? group(`scale(${n(1 + grin)})`, art) : art
  );
}

/** Her tongue hangs out over her lip and flaps with every hop. */
function loll({ tongue = 0, flap }, lip) {
  if (!tongue) return '';
  const y = (v) => n(12 + v * tongue);
  const art =
    path(
      `M-12 4 C-14 -7 -8 -10 -1 -10 C7 -10 12 -7 12 4 C14 ${y(5)} 13 ${y(21)} -1 ${y(21)} C-15 ${y(21)} -13 ${y(5)} -12 4Z`,
      paint('tongue')
    ) + stroke(`M0 0 Q1 ${y(1)} -1 ${y(10)}`, '#d95137', 2.2);
  return at(P(0, lip - 12), flap, group(`scale(${n(rise(tongue, 0, 0.5))})`, art));
}

function head(s) {
  const scalp =
    'M118 59 C137 18 179 2 207 6 Q256 5 269 52 C272 64 293 70 296 97 C298 135 262 171 213 175 Q144 179 125 141Z';
  const face =
    path(scalp, paint('copper')) +
    cut(
      'blaze',
      scalp,
      path(
        'M136 30 C187 17 216 64 214 92 C211 105 196 113 195 131 Q195 138 185 144 Q175 160 204 172 L259 171 C308 130 300 88 268 78 C221 82 226 27 202 3 Q162 2 136 30Z',
        paint('blaze')
      ) +
        path('M138 28 Q182 10 203 32 Q176 1 138 28', '#f8ca92', 'opacity=".32"') +
        path(
          'M118 57 Q121 41 143 30 Q124 41 122 58 Q150 71 152 113 Q163 118 172 142 L164 175H115Z',
          '#923c0c',
          'opacity=".42"'
        ) +
        path('M142 158 Q186 176 235 174 L173 184Z', '#86330e', 'opacity=".48"')
    );
  const muzzle = offset(
    s.turn * 6,
    0,
    path(
      'M179 155 C182 143 194 147 195 128 Q199 115 214 95 Q222 72 256 75 Q294 76 292 106 C296 143 246 178 195 168 Q179 164 179 155Z',
      paint('cream')
    ) + path('M183 161 Q238 184 279 138 Q249 180 204 173Z', '#e7a062', 'opacity=".32"')
  );
  const cheeks =
    oval(176 + s.turn * 5, 132, 18.3, 14.4, paint('cheek'), -10) +
    oval(284 + s.turn * 4, 87, 9.3, 11.8, paint('cheek'), -38);
  return face + muzzle + cheeks + eye(s, false) + eye(s, true) + mouth(s) + nose(s) + lick(s);
}
// The tip follows a curved sweep over the nose and returns under the lip.
function lick(s) {
  const q = s.lick;
  if (!q) return '';
  const side = s.turn * 9;
  const y = 122 - 37 * q;
  const x = 239 + side + (16 + 21 * s.lickSide) * q;
  return fade(
    rise(q, 0, 0.25),
    path(
      `M${n(232 + side)} 125 Q${n(235 + side)} ${n(y)} ${n(x - 4)} ${n(y - 2)}
    C${n(x + 9)} ${n(y - 7)} ${n(x + 14)} ${n(y + 4)} ${n(x + 5)} ${n(y + 11)}
    Q${n(247 + side)} 127 ${n(232 + side)} 125Z`,
      paint('tongue')
    ) + stroke(`M${n(x)} ${n(y + 1)} L${n(x - 6 * q)} ${n(y + 10 * q)}`, '#d95137', 1.8)
  );
}

// The root moves with the hip. Bend the feathering along the same spine
// as the dark coat so the two colors meet even on the quickest wag.
function tail(s) {
  const root = P(126, 292);
  const p = (x, y) => xy(rotate(P(x, y), s.tip * clamp((113 - x) / 60), P(91, 293)));
  const plume = `M${p(108, 287)} C${p(73, 290)} ${p(64, 279)} ${p(54, 260)} Q${p(31, 281)} ${p(52, 303)}
    L${p(35, 296)} C${p(27, 322)} ${p(56, 332)} ${p(69, 328)} Q${p(51, 338)} ${p(68, 341)}
    Q${p(92, 348)} ${p(115, 317)}Z`;
  const fluff =
    path(plume, paint('tip')) +
    cut(
      'tip',
      plume,
      path(
        `M${p(58, 338)} Q${p(82, 338)} ${p(106, 293)} L${p(126, 342)} ${p(61, 356)}Z`,
        '#dc7b36',
        'opacity=".32"'
      )
    );
  const rootFur = path(
    `M${p(142, 271)} Q${p(91, 286)} ${p(74, 249)}
    C${p(59, 259)} ${p(62, 286)} ${p(84, 294)} L${p(69, 300)}
    Q${p(74, 314)} ${p(104, 311)} Q${p(118, 289)} ${p(147, 302)}Z`,
    paint('tail')
  );
  const hung = (angle, art) => at(s.body(root), angle + s.roll, offset(-126, -292, art));
  // Too quick for the eye: its light end is still where it has just been.
  const { wake = [] } = s;
  const tuft = `M${p(74, 262)} Q${p(64, 272)} ${p(54, 260)} Q${p(31, 281)} ${p(52, 303)}
    L${p(35, 296)} C${p(27, 322)} ${p(56, 332)} ${p(69, 328)} Q${p(51, 338)} ${p(68, 341)}
    Q${p(84, 344)} ${p(98, 330)} L${p(84, 300)}Z`;
  const blur = wake.map((late, i) =>
    fade(0.24 + 0.12 * i, hung(s.wag + late, path(tuft, '#eda257')))
  );
  return blur.join('') + hung(s.wag, fluff + rootFur);
}

function legs(s) {
  const hip = (x, y) => xy(s.body(P(x, y)));
  const l = P(106 + s.lx, 382 + s.ly);
  const r = P(213 + s.rx, 389 + s.ry);
  const toe = (x, y) => xy(rotate(shift(l, x, y), s.lfoot, l));
  const ankle = (x, y) => xy(rotate(shift(r, x, y), s.rfoot, r));
  const back =
    path(
      `M${hip(183, 283)} L${hip(247, 275)}
    C${hip(243, 326)} ${ankle(16, -44)} ${ankle(4, -23)} L${ankle(-18, 0)}
    Q${ankle(-39, 2)} ${ankle(-45, -42)} L${hip(160, 295)}Z`,
      paint('hind')
    ) +
    at(
      r,
      s.rfoot,
      path('M-21 -1 Q-23 -20 1 -25 Q24 -25 24 -6 Q23 3 -21 -1Z', paint('paw')) +
        path('M8 -16 Q18 -12 18 -1 L15 0 Q16 -10 8 -16', '#e39a51')
    );
  const thigh = `M${hip(126, 259)} Q${hip(167, 275)} ${hip(223, 287)}
    C${hip(207, 319)} ${toe(65, -27)} ${toe(37, -26)}
    C${toe(31, -4)} ${toe(18, 2)} ${toe(1, 0)}
    Q${toe(-27, -3)} ${toe(-5, -70)} Q${hip(117, 268)} ${hip(126, 259)}Z`;
  const front =
    path(thigh, paint('cream')) +
    cut(
      'leg',
      thigh,
      path(
        `M${hip(114, 280)} C${hip(111, 338)} ${hip(149, 342)} ${hip(174, 292)} L${hip(119, 240)}Z`,
        paint('caramel')
      ) +
        path(
          `M${toe(-11, -44)} C${toe(-27, 4)} ${toe(17, 11)} ${toe(31, -27)}
      Q${toe(53, -25)} ${toe(89, -48)} L${toe(31, 11)} ${toe(-30, 9)}Z`,
          '#e69b59',
          'opacity=".69"'
        ) +
        path(
          `M${toe(-5, -3)} Q${toe(7, -3)} ${toe(13, -19)}
      Q${toe(12, -5)} ${toe(2, 0)}Z`,
          '#e29954'
        )
    );
  return back + front;
}

const torso =
  'M169 183 Q206 168 254 192 C270 213 270 262 264 293 Q256 314 189 308 C129 304 104 276 120 255 C142 228 162 195 169 183Z';
function jersey(s, upperSleeve) {
  const panels =
    path(torso, paint('sweater')) +
    cut(
      'pullover',
      torso,
      path('M130 238 Q143 247 164 234 Q150 254 141 268 L115 251Z', paint('cuff')) +
        path('M163 187 C204 200 221 212 235 242 Q208 211 163 194Z', '#b43c22', 'opacity=".71"') +
        path('M253 190 Q272 230 265 287 L292 250Z', '#c84c2a') +
        path('M119 246 Q161 288 242 281 L260 322 H105Z', paint('rib')) +
        path('M118 245 Q140 270 168 279 Q139 273 118 251Z', '#c14427', 'opacity=".7"') +
        path(
          'M145 269 Q137 281 137 296 H140 Q141 279 148 270 M168 280 Q161 294 160 307 H164 Q164 296 170 281 M183 285 L179 309 H182 L186 285 M206 283 L201 311 H204 L209 284',
          '#bd4526',
          'opacity=".79"'
        ) +
        oval(241, 238, 6.6, 8.3, paint('cuff'), 8)
    );
  const neck =
    path('M171 157 Q178 179 167 190 L239 223 L254 185 Q242 178 249 157Z', paint('neck')) +
    path(
      'M167 188 Q166 178 176 172 Q226 184 236 199 Q238 183 251 177 Q271 192 239 223Z',
      paint('collar')
    ) +
    path('M236 199 Q241 204 239 223 Q237 204 236 199', '#f6d5aa');
  const attach = (art) => at(s.body(P(192, 295)), s.roll, offset(-192, -295, art));
  // In the acts she throws her head back, and then more of her neck is seen.
  const nape = s.scene ? path('M171 162L176 116H254L249 162Z', '#de8740') : '';
  return attach(nape + panels) + upperSleeve + attach(neck);
}

/** A direction counted from `from`, so an arm on its way round does not jump by a whole turn. */
const bearing = (a, b, from) => direction(a, b) + (direction(a, b) < from ? 360 : 0);

// Both sleeve halves end in rounded caps. A fitted ribbed cuff keeps
// the joint between paw and sweater curved as the wrist turns.
function sleeve(a, near) {
  const { shoulder, elbow, hand } = a;
  const upper = length(shoulder, elbow),
    fore = length(elbow, hand);
  const a1 = bearing(shoulder, elbow, a.from),
    a2 = bearing(elbow, hand, a.from);
  const wool = near ? paint('sleeve') : paint('cuff');
  const first = at(
    shoulder,
    a1,
    path(
      `M0 -26 Q${n(0.6 * upper)} -28 ${n(upper)} -22 a22 22 0 0 1 0 44 Q${n(0.5 * upper)} 26 0 26 a26 26 0 1 1 0 -52Z`,
      wool
    )
  );
  const second = at(
    elbow,
    a2,
    path(
      `M0 -22 Q${n(fore * 0.6)} -23 ${n(fore)} -20 L${n(fore)} 20 Q${n(fore * 0.5)} 24 0 22 a22 22 0 0 1 0 -44Z`,
      near ? paint('sleeve') : paint('cuff')
    ) +
      path(
        `M-20 8 Q-9 24 ${n(fore - 10)} 12 L${n(fore)} 20 Q-4 30 -20 8Z`,
        paint('red'),
        'opacity=".44"'
      ) +
      offset(
        fore,
        0,
        path(
          'M-18 -21 C-28 -13 -29 10 -17 22 L6 18 L5 -18Z',
          near ? paint('cuff') : paint('sleeve')
        )
      )
  );
  return { upper: first, lower: second };
}

// The toes unfold above one continuous palm. Their pads only become
// visible as the wrist turns toward us.
function paw(a, near) {
  const o = a.open;
  const color = paint('paw');
  const fingers = [-1, 0, 1]
    .map((i) => {
      const x = (10 + 4 * o) * i;
      const y = -9 - (10 - 6 * Math.abs(i)) * o;
      return at(
        P(x, y),
        i * o * 17,
        oval(0, 0, 8 + 1.5 * o, 9 + 2 * o, color) + fade(o, oval(0, -2, 4.7, 6, paint('pad')))
      );
    })
    .join('');
  const top = -26 + 16 * o;
  const palm =
    path(
      `M-21 7 Q-27 ${n(top)} -3 ${n(top)} Q24 ${n(top)} 22 4 Q10 26 -6 19 Q-18 17 -21 7Z`,
      color
    ) + path('M-18 9 Q-2 22 15 7 L22 -2 Q20 16 2 20 Q-14 21 -18 9', '#e9a363', 'opacity=".73"');
  const front = path(
    'M-12 -24 Q-14 -15 -10 -10 Q-11 -18 -9 -25 M4 -26 Q1 -15 6 -9 Q4 -18 8 -25',
    '#df934f'
  );
  const side = path(
    'M-21 -10 Q-21 -4 -11 -4 Q-19 -3 -22 2 M-21 -5 Q-17 -12 -10 -13 Q-21 -13 -22 -10',
    '#efad69'
  );
  // We see the far paw from its side, until she holds it up in front of her.
  const { up } = a;
  const creases = near ? front : up ? fade(up, front) + fade(1 - up, side) : side;
  const thumb = oval(-12 - 6 * o, -1, 8, 11, color, -38);
  const surface =
    thumb + fingers + palm + fade(1 - o, creases) + fade(o, oval(0, 4, 13, 10, paint('pad')));
  return at(a.hand, a.angle, group(`scale(${n(near ? 1.13 - 0.13 * o : 1)} 1)`, surface));
}

// The ball falls onto the floor once. Both free arcs share a constant
// gravity, with a little velocity lost at impact. Time is one whole shot.
const released = 0.205;
const bounce = 0.242;
const caught = 0.624;
const radius = 28;
const gravity = 14000;
function airborne(t) {
  const dt = t - bounce;
  const v = dt < 0 ? 3480 : -3100;
  return [
    t,
    251 + 180 * dt,
    ground - radius + dt * (v + 0.5 * gravity * dt),
    180,
    v + gravity * dt,
  ];
}
const launch = airborne(released),
  receive = airborne(caught);
const carry = [
  [0, 239, 265, 0, 0],
  [0.071, 229, 279, 0, 0],
  [0.149, 234, 216, 160, -460],
  [0.177, 240, 201, 125, 0],
  launch,
  receive,
  [0.663, 320, 246, -210, 450],
  [0.706, 295, 270, -780, 670],
  [0.781, 221, 273, -94, -86],
  [0.872, 229, 233, 0, 0],
  [1, 239, 265, 0, 0],
];

// Hermite tangents on the wrist tracks are the same as those on the
// ballistic track at the two instants the ball changes hands.
function track(t, keys) {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const [a, x, y, v, w] = keys[i];
  const [b, u, z, j, k] = keys[i + 1];
  const duration = b - a;
  const q = clamp((t - a) / duration);
  const f = duration * q * (1 - q) * (1 - q),
    g = duration * q * q * (q - 1);
  return P(mix(x, u, ease(q)) + v * f + j * g, mix(y, z, ease(q)) + w * f + k * g);
}
const armX = Math.cos(23 * degrees),
  armY = Math.sin(23 * degrees);
const toPalm = (p, side, r) => shift(p, side * r * armX, r * armY);
function handoff(key, side) {
  const [t, x, y, v, w] = key;
  const p = toPalm(P(x, y), side, radius + 8);
  return [t, p.x, p.y, v, w];
}
const nearTrack = [
  handoff(launch, -1),
  [0.241, 182, 302, -930, 0],
  [0.322, 151, 275, 0, -169],
  [0.47, 171, 264, 180, 35],
  [0.518, 194, 265, 720, -220],
  [0.59, 258, 180, 1170, -1090],
  [0.604, 273, 171, 860, 0],
  handoff(receive, -1),
];
const farTrack = [
  handoff(launch, 1),
  [0.241, 312, 301, 230, 0],
  [0.31, 300, 256, -355, -270],
  [0.428, 259, 227, 0, -64],
  [0.51, 283, 234, 653, -80],
  [0.59, 362, 175, 178, -620],
  [0.604, 363, 170, 0, 0],
  handoff(receive, 1),
];
function fetchBall(t) {
  const held = t <= released || t >= caught;
  const [, x, y] = airborne(t);
  const ball = held ? track(t, carry) : P(x, y);
  const palm = (side, keys) => (held ? toPalm(ball, side, radius + 8) : track(t, keys));
  const spin = (720 * rise(t, 0.145, 0.791) - 16 * peak(t, 0, 0.115, 0.189)) % 360;
  return { ball, held, spin, near: palm(-1, nearTrack), far: palm(1, farTrack) };
}

/** Stage-space center, radius, ground and finger contact points. Each
 * contact lies on the ball while held. Release and catch are inclusive. */
export function szarlotkaContact(t) {
  const { ball, near, far, held } = fetchBall(clamp(t));
  return {
    release: released,
    bounce,
    catch: caught,
    held,
    ball: stage(ball),
    radius: scale * radius,
    floorY: 506,
    left: stage(toPalm(near, -1, -8)),
    right: stage(toPalm(far, 1, -8)),
  };
}

function tennis(ball, angle) {
  const seam = stroke('M-29 -19 Q-4 -1 -26 22 M20 -28 Q-1 -5 26 21', paint('seam'), 3.7);
  const outline = 'M-28 0 A28 28 0 1 1 28 0 A28 28 0 1 1 -28 0Z';
  return at(
    ball,
    0,
    dot(0, 0, radius, paint('ball')) +
      cut(
        'tennis',
        outline,
        spin(P(0, 0), angle, seam) +
          path('M-27 4 Q2 33 28 3 L29 37 H-30Z', '#076a8d', 'opacity=".32"')
      ) +
      stroke('M-16 -14 Q-11 -20 -6 -20', '#c9fff5', 4.4)
  );
}

function grip(s, near) {
  const arm = near ? s.near : s.far;
  if (s.grip <= 0) return '';
  const width = n(s.grip * (near ? 1 : -1));
  return at(
    arm.hand,
    0,
    group(
      `translate(${(near ? -1 : 1) * n(12 * (1 - s.grip))} 0) scale(${width} 1)`,
      path(
        'M-20 1 Q-22 -13 -10 -19 Q-2 -23 5 -19 C16 -23 22 -17 18 -10 C25 -5 23 3 17 6 Q19 17 10 19 Q-10 27 -20 1Z',
        paint('paw')
      ) +
        path('M17 -12 Q13 -16 3 -13 Q13 -12 19 -8 M17 5 Q15 2 7 3 Q13 4 17 9', '#e49a55') +
        path('M-15 9 Q-3 21 15 13 Q13 21 3 21 Q-10 20 -15 9', '#e9a363')
    )
  );
}

function fetchArm(s, near) {
  const shoulder = s.body(near ? P(178, 220) : P(238, 214));
  const hand = near ? s.fetch.near : s.fetch.far;
  const half = length(shoulder, hand) / 2;
  const mid = blend(shoulder, hand, 0.5);
  const offset = Math.sqrt(Math.max(144, 51 ** 2 - half ** 2));
  const elbow = extend(mid, direction(shoulder, hand) + 90, offset * (near ? 1 : s.bend));
  return {
    shoulder,
    hand,
    elbow,
    angle: near ? 63 - 41 * s.spread : -63 + 36 * s.spread,
    open: s.spread,
  };
}

const jump = (t, a, b) => {
  const u = clamp((t - a) / (b - a));
  return 4 * u * (1 - u);
};
function lift(event, t) {
  if (event === 'signature') return 34 * jump(t, 0.533, 0.697);
  if (event === 'lesson_complete') return 47 * jump(t, 0.173, 0.431) + 30 * jump(t, 0.51, 0.73);
  return 0;
}

/** Positive clearance above the contact shadow, in stage pixels. */
export function szarlotkaLift(event, t) {
  return scale * lift(event, t);
}

// ---------------------------------------------------------------------------
// What she does beside an exercise. In `moves` every act sets the controls of her body and face, in
// `scenes` it puts props into her paws. She is too early and too fast in all of it.
const props = kit('sz-', '#3b86c8');
const extras = dyes({ lining: ['#f9b991', '#e58a62'] });

/** A control on its way through its keys: time, value, time, value … The last leads to the first. */
function keyed(t, keys) {
  const all = [...keys, keys[0] + 1, keys[1]];
  const u = t < keys[0] ? t + 1 : t;
  let i = 0;
  while (i < all.length - 4 && u > all[i + 2]) i += 2;
  return mix(all[i + 1], all[i + 3], rise(u, all[i], all[i + 2]));
}

/** The page and the tip of the pencil on it. The second line ends at 0.7115 of a full page. */
function writing(t) {
  const written = 0.7115 * clamp((t - 0.08) / 0.54);
  const flip = rise(t, 0.67, 0.82);
  const [end, start] = [props.nib(written), props.nib(0)];
  const at = (from, to) => mix(from, to, flip);
  return {
    written,
    flip,
    x: at(end.x, start.x),
    y: at(end.y - 16 * end.lift, start.y),
    /** The line she is in, without the ups and downs of the letters. */
    line: at(mix(-97, -67, rise(written, 0.308, 0.404)), -97),
  };
}

/** Her ball on the three dots of a thought: two short hops, and a long one back to the first dot. */
function hopping(t) {
  const back = t < 0.25 || t > 0.75;
  const hop = back ? ((t + 0.25) % 1) * 2 : (t * 4) % 1;
  return {
    x: keyed(t, [0.25, -28, 0.5, 0, 0.75, 28]),
    high: (back ? 1.25 : 1) * 4 * hop * (1 - hop),
  };
}

// x and y move her hips, hx and hy her head. eyeX and eyeY look at the prop, and `look` turns her
// eyes to the learner instead. What an act leaves out keeps breathing as it does at rest.
const moves = {
  // Her nose runs along the lines, faster and faster, for it is so exciting. She cannot wait for
  // the next page: her paws are busy, so her wet nose pushes it over. And what a story!
  read(key, t) {
    const reading = key([0, 1, 0.46, 1, 0.5, 0, 0.93, 0]);
    const thrill = key([0.2, 0, 0.24, 1, 0.33, 1, 0.39, 0]);
    const u = t > 0.9 ? t - 1 : t;
    const lines = u * (8 + 8 * u);
    const line = (swing(lines) + 0.35 * swing(lines, 2)) * reading;
    // Down on one page, across to the other one, and up again.
    const dips = key([0.47, 0, 0.535, 1, 0.635, 1, 0.69, 0]);
    const across = key([0.47, 0, 0.535, -1, 0.55, -1, 0.64, 1, 0.72, 0]);
    return {
      dips,
      x: 7 * across,
      y:
        key([0, 2, 0.46, 5, 0.6, 9, 0.69, -5, 0.78, -2, 0.9, -2]) +
        key([0.19, 0, 0.23, -6, 0.27, 3, 0.31, 0]),
      roll: 3 * across + key([0.63, 0, 0.7, -4, 0.8, 0]),
      nod:
        key([0, 14, 0.4, 18, 0.48, 18, 0.535, 13, 0.635, 26, 0.71, -9, 0.78, -4, 0.9, -3]) -
        9 * thrill +
        1.8 * line,
      hx: -4 + 6 * line + 20 * across,
      hy:
        key([0, 12, 0.4, 16, 0.47, 17, 0.535, 36, 0.635, 32, 0.7, -6, 0.78, 0, 0.9, -2]) -
        6 * thrill,
      turn: 0.3 * line + 0.5 * across,
      eyeX: 0.75 * line + 0.6 * across,
      eyeY: key([0, 1.5, 0.62, 1.5, 0.68, 0.6, 0.74, 0]),
      look: key([0.68, 0, 0.73, 1, 0.91, 1, 0.97, 0]),
      sniff: reading * (0.5 + 0.5 * swing(t, 20)) + dips,
      blink: key([
        0, 0.2, 0.19, 0.2, 0.21, 1, 0.24, 0, 0.35, 0, 0.4, 0.2, 0.5, 0.2, 0.55, 0.35, 0.62, 0.35,
        0.65, 1, 0.68, 0, 0.8, 0, 0.82, 1, 0.845, 0, 0.93, 0, 0.955, 1, 0.98, 0.2,
      ]),
      wide: thrill + key([0.64, 0, 0.7, 1.2, 0.78, 0.4, 0.88, 0]),
      gasp: 0.8 * thrill + key([0.65, 0, 0.69, 0.9, 0.73, 0.7, 0.77, 0]),
      open: key([0, 0.3, 0.47, 0.3, 0.52, 0, 0.64, 0, 0.7, 0.3, 0.78, 1.05, 0.92, 1]),
      wag:
        key([0, 6, 0.2, 5, 0.26, 20, 0.36, 16, 0.5, 10, 0.62, 10, 0.72, 24, 0.92, 18]) *
        swing(t, 12),
    };
  },
  // A paw on the headphones, she tilts her head: what is this? She knows the song! She bops, and
  // howls along like a singer in a studio.
  listen(key, t) {
    const beat = swing(t, 6);
    const bop = key([0.17, 0, 0.23, 1, 0.45, 1, 0.52, 0]);
    const howl = key([0.5, 0, 0.56, 1, 0.8, 1, 0.86, 0]);
    return {
      beat,
      howl,
      presses: 1 - key([0.14, 0, 0.25, 1, 0.42, 1, 0.53, 0]),
      x: 5 * bop * swing(t, 3) + 2 * howl,
      y: 3 + 3 * beat + 3 * key([0.45, 0, 0.51, 1, 0.56, 0]),
      roll: 3 * bop * swing(t, 3) - 3 * howl,
      nod:
        key([0, -15, 0.15, -17, 0.22, 11, 0.44, 9, 0.505, 12, 0.57, -27, 0.8, -25, 0.88, -8]) +
        2 * beat +
        5 * bop * swing(t, 3, 0.1),
      hx: key([0, -4, 0.15, -4, 0.22, 3, 0.44, 3, 0.57, -8, 0.8, -8, 0.88, -4]),
      hy: key([0, 4, 0.16, 6, 0.22, -2, 0.44, 0, 0.505, 14, 0.57, -8, 0.8, -8, 0.88, 2]) + 2 * beat,
      turn: key([0, -0.4, 0.16, -0.4, 0.24, 0.3, 0.44, 0.3, 0.57, 0.2, 0.8, 0.2, 0.88, -0.2]),
      eyeX: key([0, -0.8, 0.14, -0.8, 0.19, 0.3, 0.44, 0.3, 0.9, -0.2]),
      eyeY: key([0, -0.5, 0.14, -0.6, 0.19, 0, 0.44, 0]),
      look: key([0.2, 0, 0.26, 1, 0.42, 1, 0.47, 0, 0.82, 0, 0.87, 1, 0.94, 1, 0.99, 0]),
      wide: key([0.12, 0, 0.18, 1.2, 0.26, 0.3, 0.42, 0]),
      blink: key([
        0.05, 0, 0.065, 1, 0.08, 0, 0.28, 0, 0.31, 1, 0.36, 1, 0.385, 0, 0.47, 0, 0.51, 1, 0.82, 1,
        0.85, 0,
      ]),
      gasp: Math.max(howl, key([0.14, 0, 0.18, 0.7, 0.21, 0.5, 0.24, 0])),
      open: key([
        0, 0.2, 0.14, 0.1, 0.24, 1, 0.42, 1, 0.5, 0, 0.57, 0.55, 0.8, 0.6, 0.88, 1, 0.95, 0.6,
      ]),
      lfoot: 9 + 9 * beat,
      wag: key([0, 5, 0.16, 5, 0.24, 22, 0.46, 20, 0.56, 8, 0.8, 8, 0.88, 22]) * swing(t, 9),
    };
  },
  // The last block lands too hard and tips. She catches it, barks the word, and wants it again.
  build(key, t) {
    const barks = key([0.565, 0, 0.605, 1, 0.65, 0, 0.69, 1, 0.75, 0]);
    return {
      x: key([0, -8, 0.16, -14, 0.3, 0, 0.42, -3, 0.5, 2, 0.62, -4, 0.76, -4, 0.84, 0]),
      y:
        key([
          0, 0, 0.14, 8, 0.23, -7, 0.305, 32, 0.4, 14, 0.485, 34, 0.57, 24, 0.76, 22, 0.84, 32,
        ]) -
        8 * barks,
      roll:
        key([0, 0, 0.23, -6, 0.305, 7, 0.4, 0, 0.485, 8, 0.57, 3, 0.76, 2, 0.84, 7]) - 4 * barks,
      nod:
        key([
          0, 9, 0.14, 13, 0.23, -9, 0.305, 15, 0.38, -5, 0.43, -2, 0.485, 15, 0.57, 6, 0.76, 3,
          0.84, 14,
        ]) -
        25 * barks,
      hy:
        key([0, 4, 0.23, -5, 0.305, 12, 0.38, -4, 0.485, 10, 0.57, 6, 0.76, 2, 0.84, 8]) -
        12 * barks,
      eyeX: key([0, 0.3, 0.14, 0.4, 0.23, 0.6, 0.31, 0.6, 0.5, 0.7, 0.84, 0.4]),
      eyeY: key([0, 0.6, 0.14, 1.3, 0.23, 0.6, 0.31, 1.3, 0.8, 1.3]),
      look: key([0.54, 0, 0.59, 1, 0.75, 1, 0.8, 0]),
      wide: key([0.3, 0, 0.34, 1, 0.45, 1, 0.5, 0]) + 0.5 * barks,
      blink: key([
        0.28, 0, 0.3, 1, 0.33, 0, 0.47, 0, 0.485, 1, 0.52, 1, 0.55, 0, 0.9, 0, 0.92, 1, 0.94, 0,
      ]),
      gasp: key([0.3, 0, 0.34, 1, 0.45, 1, 0.49, 0]),
      open:
        key([0, 0.3, 0.23, 0.9, 0.31, 0, 0.5, 0, 0.57, 0.15, 0.7, 0.15, 0.78, 0.7, 0.9, 0.4]) +
        1.2 * barks,
      brow: 4 * barks,
      wag: key([0, 8, 0.3, 4, 0.5, 0, 0.6, 28, 0.78, 22]) * swing(t, 11),
    };
  },
  // The first try is too quick and bumps. The second one fits, and that goes right to her tail.
  match(key, t) {
    const joy = key([0.5, 0, 0.57, 1, 0.8, 1, 0.88, 0]);
    return {
      joy,
      x: key([0, -4, 0.2, 2, 0.26, -8, 0.5, 0, 0.62, -4]) + 3 * joy * swing(t, 6),
      y:
        key([0, 0, 0.13, -4, 0.2, 6, 0.27, -2, 0.44, 3, 0.52, 10, 0.6, -6]) +
        3 * joy * swing(t, 12),
      roll: key([0, 0, 0.2, 4, 0.26, -6, 0.42, 2, 0.6, -2]) + 2 * joy * swing(t, 6, 0.1),
      nod: key([
        0, 10, 0.13, 6, 0.2, 18, 0.26, -5, 0.31, 1, 0.38, 19, 0.5, 15, 0.6, -10, 0.8, -7, 0.9, 8,
      ]),
      hy: key([0, 4, 0.2, 11, 0.26, -3, 0.38, 8, 0.5, 10, 0.6, -6, 0.8, -4]),
      turn: key([0, 0.2, 0.38, 0.3, 0.6, -0.3, 0.8, -0.3]),
      eyeX: key([0, -0.8, 0.05, -0.8, 0.08, 0.7, 0.13, 0.7, 0.2, 0, 0.92, 0, 0.97, -0.8]),
      eyeY: 1.3,
      look: key([0.55, 0, 0.6, 1, 0.78, 1, 0.83, 0]),
      wide: key([0.2, 0, 0.24, 1, 0.32, 0.4, 0.5, 0.4, 0.54, 1, 0.6, 0]),
      gasp: key([0.2, 0, 0.24, 0.9, 0.29, 0.9, 0.33, 0]),
      blink: key([
        0.17, 0, 0.195, 1, 0.23, 0, 0.32, 0, 0.34, 1, 0.37, 0.15, 0.5, 0.15, 0.53, 0, 0.63, 0, 0.66,
        1, 0.74, 1, 0.77, 0,
      ]),
      open: key([0, 0.3, 0.2, 0, 0.48, 0, 0.55, 1.1, 0.8, 1, 0.92, 0.3]),
      lfoot: 15 * joy * Math.max(0, swing(t, 6)),
      ly: -9 * joy * Math.max(0, swing(t, 6)),
      rfoot: -12 * joy * Math.max(0, -swing(t, 6)),
      ry: -5 * joy * Math.max(0, -swing(t, 6)),
      wag: 5 * swing(t, 6) * (1 - joy) + 28 * joy * swing(t, 12),
    };
  },
  // She holds the pencil in her teeth, so her head writes, and the pad runs under it like the
  // carriage of a typewriter. Two lines are enough: a toss of her head, and the page is over.
  write(key, t) {
    const { x, line } = writing(t);
    const pen = key([0, 1, 0.62, 1, 0.68, 0, 0.94, 0]);
    return {
      y: key([0, 3, 0.62, 5, 0.665, 12, 0.73, -6, 0.88, -3]),
      roll: key([0, 1, 0.62, 2, 0.665, 5, 0.73, -4, 0.88, -2]) + 0.03 * x * pen,
      nod: key([0, 13, 0.62, 13, 0.665, 22, 0.73, -14, 0.88, -9]) - 0.05 * x * pen,
      hx: -6 + 0.14 * x * pen,
      hy: key([0, 8, 0.62, 8, 0.665, 17, 0.73, -8, 0.88, -5]) + 0.4 * (line + 97) * pen,
      turn: 0.004 * x * pen,
      eyeX: -0.45 + 0.004 * x * pen,
      eyeY: 1.5,
      look: key([0.69, 0, 0.74, 1, 0.89, 1, 0.93, 0]),
      wide: key([0.64, 0, 0.7, 1, 0.76, 0]),
      blink: key([
        0, 0.2, 0.32, 0.2, 0.345, 1, 0.37, 0.2, 0.62, 0.2, 0.655, 1, 0.69, 0, 0.8, 0, 0.82, 1,
        0.845, 0, 0.92, 0, 0.98, 0.2,
      ]),
      open: 0.42,
      wag: key([0, 7, 0.64, 7, 0.73, 26, 0.88, 20]) * swing(t, 11),
    };
  },
  // She shouts into the microphone herself, remembers whose turn it is, and stretches it out with
  // both paws. Now? She tilts her head. And now? The other way.
  mic(key, t) {
    const waits = key([0.23, 0, 0.31, 1, 0.8, 1, 0.9, 0]);
    const hop = waits * Math.max(0, swing(t, 6));
    return {
      x: key([0, -4, 0.12, -4, 0.18, -7, 0.25, 6, 0.32, 2, 0.8, 2, 0.92, -4]),
      y: key([0, 0, 0.07, 4, 0.1, -4, 0.15, 0, 0.19, 7, 0.26, 2]) - 6 * hop,
      roll: key([0, -2, 0.12, -2, 0.18, -5, 0.25, 7, 0.32, 6, 0.8, 6, 0.92, -2]),
      nod: key([
        0, 4, 0.065, 9, 0.1, -13, 0.15, 6, 0.25, -4, 0.34, -27, 0.52, -25, 0.6, 9, 0.78, 8, 0.9, 4,
      ]),
      hx: key([0.25, 0, 0.34, -5, 0.52, -5, 0.6, 0]),
      hy: 2 - 3 * hop,
      turn: key([0, 0.5, 0.16, 0.5, 0.27, 0, 0.86, 0]),
      eyeX: key([0, 0.8, 0.15, 0.8, 0.26, 0.2, 0.86, 0.2]),
      eyeY: key([0, 0.6, 0.15, 0.6, 0.26, 0, 0.86, 0]),
      look: key([0.16, 0, 0.22, 1, 0.82, 1, 0.9, 0]),
      wide: key([0.12, 0, 0.16, 1.2, 0.23, 0.7, 0.8, 0.6, 0.9, 0]),
      brow: 5 * hop,
      blink: key([0.06, 0, 0.085, 1, 0.12, 1, 0.14, 0, 0.53, 0, 0.555, 1, 0.58, 0]),
      gasp: key([0.13, 0, 0.16, 0.8, 0.2, 0.6, 0.24, 0]),
      open: key([
        0, 0.2, 0.065, 0, 0.1, 1.25, 0.14, 0, 0.26, 0.3, 0.34, 0.9, 0.52, 0.8, 0.6, 0.3, 0.68, 1,
        0.8, 0.9, 0.9, 0.2,
      ]),
      lfoot: 16 * hop,
      ly: -6 * hop,
      wag: key([0, 6, 0.2, 10, 0.3, 24, 0.8, 24, 0.95, 6]) * swing(t, 10),
    };
  },
  // She folds her heavy ear up to hear better. She nods before the word is over, so hard that the
  // ear slips out of her paw. Up with it again, quickly!
  hear(key, t) {
    const nods = key([0.3, 0, 0.35, 1, 0.4, 0, 0.45, 1, 0.5, 0, 0.56, 1.2, 0.63, 0]);
    return {
      fold: key([0, 1, 0.55, 1, 0.625, -0.1, 0.66, 0.05, 0.69, 0, 0.7, 0, 0.79, 1.06, 0.83, 1]),
      x: 11 + swing(t),
      y: 3 - 3 * nods,
      roll: 3 + swing(t),
      nod: key([0, -22, 0.24, -27, 0.3, -24, 0.55, -23, 0.65, -4, 0.7, -4, 0.8, -25]) + 13 * nods,
      hx: -8,
      hy: 14 + 5 * nods,
      turn: -0.3,
      eyeX: key([0, -0.3, 0.61, -0.3, 0.65, -0.9, 0.72, -0.9, 0.79, -0.3]),
      eyeY: key([0, 0, 0.61, 0, 0.65, 0.4, 0.72, 0.2, 0.79, 0]),
      look: key([0, 0.8, 0.6, 0.8, 0.64, 0, 0.71, 0, 0.77, 0.8]),
      wide: key([0.05, 0, 0.13, 0.8, 0.26, 0.8, 0.33, 0, 0.59, 0, 0.63, 1.1, 0.72, 0.6, 0.8, 0]),
      blink: key([0.41, 0, 0.45, 1, 0.51, 1, 0.55, 0, 0.88, 0, 0.9, 1, 0.925, 0]),
      open: key([0, 0.3, 0.12, 0.15, 0.26, 0.2, 0.34, 1, 0.56, 1, 0.61, 0, 0.72, 0, 0.82, 0.8]),
      gasp: key([0.59, 0, 0.63, 0.7, 0.68, 0.5, 0.73, 0]),
      wag: key([0, 8, 0.28, 8, 0.36, 24, 0.56, 24, 0.62, 2, 0.7, 2, 0.82, 18]) * swing(t, 9),
    };
  },
  // Waiting is hard. Her ball hops from dot to dot and her head goes with it. At the last dot she
  // hopes: now? Not yet.
  think(key, t) {
    const { x, high } = hopping(t);
    const tap = key([0, 1, 0.58, 1, 0.64, 0, 0.94, 0]) * (0.5 - 0.5 * swing(t, 9, 0.25));
    const hope = key([0.62, 0, 0.7, 1, 0.77, 1, 0.84, 0]);
    const sigh = key([0.79, 0, 0.87, 1, 0.93, 1, 1, 0]);
    const calm = 1 - sigh;
    return {
      x: -9 + 0.07 * x,
      y: 10 - 5 * high * calm - 9 * hope + 8 * sigh,
      roll: -3 + 0.05 * x + 2 * hope,
      nod: -9 + 0.1 * x - 4 * high * calm - 6 * hope + 12 * sigh,
      hx: -5 + 0.09 * x,
      hy: 4 - 4 * high * calm - 4 * hope + 7 * sigh,
      turn: 0.15 + 0.012 * x,
      eyeX: 0.62 + 0.013 * x,
      eyeY: -0.8 - 0.35 * high,
      look: key([0.83, 0, 0.87, 1, 0.94, 1, 0.98, 0]),
      blink: key([
        0.22, 0, 0.24, 1, 0.26, 0, 0.48, 0, 0.5, 1, 0.52, 0, 0.8, 0, 0.83, 1, 0.86, 0.2, 0.92, 0.2,
        0.97, 0,
      ]),
      wide: hope,
      open: 1.05 * hope,
      frown: 0.55 * sigh,
      earDrop: sigh,
      brow: 4 * hope + 2 * high,
      rfoot: -18 * tap,
      ry: -5 * tap,
      wag: (7 + 18 * hope) * calm * swing(t, 10),
    };
  },
  // An apple! She licks her nose, and turns the card before anybody could think.
  card(key, t) {
    const licks = key([0.12, 0, 0.17, 1, 0.25, 1, 0.31, 0]);
    const joy = key([0.5, 0, 0.56, 1, 0.8, 1, 0.88, 0]);
    return {
      x: key([0, 0, 0.42, -5, 0.52, 3, 0.7, 0]),
      y: key([
        0, 2, 0.3, 2, 0.42, 7, 0.51, -7, 0.58, 2, 0.64, -3, 0.7, 1, 0.84, 0, 0.89, 6, 0.96, 0,
      ]),
      roll: key([0, 1, 0.42, -3, 0.52, 3, 0.62, 0]),
      nod: key([
        0, 15, 0.12, 17, 0.19, 9, 0.25, 9, 0.32, 13, 0.42, 5, 0.52, -13, 0.8, -8, 0.92, 13,
      ]),
      hy: key([0, 8, 0.12, 9, 0.2, 4, 0.32, 7, 0.42, 4, 0.52, -6, 0.8, -3, 0.92, 8]),
      eyeX: 0.1,
      eyeY: 1.4,
      look: key([0.44, 0, 0.52, 1, 0.82, 1, 0.88, 0]),
      lick: licks,
      lickSide: key([0.12, -0.5, 0.17, -0.5, 0.25, 0.5, 0.31, 0.5, 0.6, -0.5]),
      sniff: Math.max(licks, key([0.02, 0, 0.05, 1, 0.08, 0])),
      wide: key([0.32, 0, 0.37, 1, 0.5, 0.2, 0.6, 0]),
      blink: key([0.14, 0, 0.18, 1, 0.24, 1, 0.29, 0, 0.62, 0, 0.64, 1, 0.71, 1, 0.74, 0]),
      open: key([0, 0.4, 0.1, 0, 0.31, 0, 0.38, 0.9, 0.55, 1.1, 0.8, 1]),
      wag: (7 + 20 * joy) * swing(t, 11),
    };
  },
  // Both thumbs race, and her nose presses "send". Somebody is writing back: she stares at the
  // screen and trembles. The answer is a bone!
  chat(key, t) {
    const types = key([0.7, 0, 0.75, 1, 1.05, 1, 1.09, 0]);
    const boop = key([0.1, 0, 0.16, 1, 0.19, 1, 0.24, 0]);
    const waits = key([0.23, 0, 0.27, 1, 0.395, 1, 0.425, 0]);
    const joy = key([0.425, 0, 0.465, 1, 0.62, 1, 0.7, 0]);
    return {
      types,
      boop,
      x: -4 * joy + 1.3 * waits * swing(t, 30),
      y:
        key([
          0.06, -3, 0.16, 8, 0.25, 4, 0.415, 9, 0.465, -8, 0.51, 5, 0.555, -5, 0.6, 4, 0.64, -2,
          0.7, 2, 1.04, 1,
        ]) +
        1.5 * types * swing(t, 14),
      roll: 3 * boop - 2 * joy + 2 * waits,
      nod: 13 + 11 * boop - 25 * joy + 3 * waits + 2 * types * swing(t, 7),
      hx: 3 * boop,
      hy: 8 + 22 * boop - 13 * joy + 5 * waits - key([0.08, 0, 0.105, 8, 0.13, 0]),
      eyeX: 0.1 + 0.4 * types * swing(t, 7),
      eyeY: 1.5,
      look: key([0.47, 0, 0.51, 1, 0.61, 1, 0.66, 0]),
      wide: key([0.22, 0, 0.27, 1.2, 0.39, 1.2, 0.445, 1.4, 0.51, 0]),
      blink: key([
        0.06, 0.28, 0.12, 0.3, 0.15, 1, 0.2, 1, 0.235, 0, 0.53, 0, 0.555, 1, 0.61, 1, 0.64, 0, 0.74,
        0.28,
      ]),
      lick: 0.22 * types,
      lickSide: 0.5,
      open: 1.15 * joy,
      earL: 7 * waits,
      earR: -5 * waits,
      lfoot: 14 * joy * Math.max(0, swing(t, 10)),
      ly: -7 * joy * Math.max(0, swing(t, 10)),
      wag: (5 * types + 26 * joy) * swing(t, 11) + 14 * waits,
    };
  },
  // A born sniffer dog: nose down along a trail of paws, a look through the glass, and she freezes
  // and points like a hunter at what she found.
  search(key, t) {
    const trail = key([0, 1, 0.2, 1, 0.31, 0, 0.85, 0, 0.97, 1]);
    const found = key([0.5, 0, 0.54, 1, 0.65, 1, 0.7, 0]);
    const joy = key([0.64, 0, 0.7, 1, 0.82, 1, 0.9, 0]);
    return {
      trail,
      found,
      x: key([0, -12, 0.2, 2, 0.32, -4, 0.5, -6, 0.54, 3, 0.66, 2, 0.75, -2, 0.88, -2, 0.98, -12]),
      y: 3 + 22 * trail - 3 * found + 4 * joy * swing(t, 9),
      roll: 9 * trail + 4 * found,
      nod: 5 + 18 * trail + 3 * found - 6 * joy,
      hx: key([0, -9, 0.2, 5, 0.32, 0, 0.5, 0, 0.54, 6, 0.66, 5, 0.75, 0, 0.88, 0, 0.98, -9]),
      hy: 4 + 24 * trail,
      turn: key([0, -0.2, 0.2, 0.5, 0.32, 0, 0.94, 0]),
      eyeX: key([0, 0.3, 0.2, 0.9, 0.33, 0.7, 0.37, -0.6, 0.45, -0.6, 0.5, 0.8, 0.64, 0.8]),
      eyeY: key([0, 1.5, 0.2, 1.5, 0.3, 0.3, 0.88, 0.3]),
      look: key([0.64, 0, 0.69, 1, 0.83, 1, 0.89, 0]),
      sniff: (0.5 + 0.5 * swing(t, 20)) * (1 - found) * (1 - joy),
      wide: found + key([0.3, 0, 0.36, 0.5, 0.48, 0.5, 0.54, 0]),
      gasp: key([0.5, 0, 0.54, 0.95, 0.61, 0.95, 0.65, 0]),
      blink: key([
        0, 0.1, 0.22, 0.1, 0.25, 1, 0.29, 0, 0.72, 0, 0.75, 1, 0.8, 1, 0.83, 0, 0.94, 0, 0.97, 0.1,
      ]),
      open: 1.1 * joy,
      earL: 8 * found,
      earR: -6 * found,
      wag: 16 * found + (1 - found) * (7 + 20 * joy) * swing(t, 12),
      lfoot: 10 * found,
    };
  },
  // She has sat down and fallen asleep on her ball. In her dream it rolls away: she runs, and
  // hugs it once she has got it back.
  doze(key, t) {
    const breath = 0.5 - 0.5 * swing(t, 2, 0.25);
    const run = key([0.4, 0, 0.47, 1, 0.66, 1, 0.72, 0]);
    const stride = run * swing(t, 13);
    const wuff = key([0.5, 0, 0.525, 1, 0.55, 0, 0.58, 0, 0.605, 1, 0.635, 0]);
    const hug = key([0.68, 0, 0.75, 1, 0.84, 1, 0.98, 0]);
    return {
      stride,
      hug,
      x: -8,
      y: 56 - 4 * breath + 3 * hug + 1.5 * run * swing(t, 26),
      roll: 4 + 1.5 * stride,
      nod: 10 - 5 * breath - 7 * wuff - 4 * run + 4 * hug,
      hy: 22 - 4 * breath - 4 * wuff + 6 * hug,
      eyeY: 1,
      blink: 1,
      sleepy: 1,
      wide: -1.2,
      sniff: key([0.34, 0, 0.36, 1, 0.38, 0, 0.4, 1, 0.42, 0]),
      brow: 5 * run,
      open: 0.9 * wuff + 0.25 * hug,
      wag: 12 + 20 * stride + 10 * hug * swing(t, 9),
      // Her legs are behind the soles of her feet.
      lx: 50,
      ly: -8 - 7 * stride,
      rx: 24,
      ry: -12 + 7 * stride,
    };
  },
  // Right! She hops from paw to paw, her ears fly, her tail is a blur, and her tongue does not stay
  // in. Once a round she opens her eyes: that was you!
  glad(key, t) {
    const step = swing(t, 3);
    const hop = step * step;
    const [kick, lift] = [Math.max(0, step), Math.max(0, -step)];
    const look = key([0.565, 0, 0.6, 1, 0.78, 1, 0.815, 0]);
    return {
      step,
      hop,
      x: -5 + 5.5 * step,
      y: 4 - 11 * hop,
      roll: 5 * step,
      nod: -9 + 4 * swing(t, 3, -0.07),
      hy: -3 + 3 * swing(t, 6, 0.1),
      turn: 0.25 * swing(t, 3, -0.1),
      look,
      blink: 1 - look,
      plea: look,
      wide: 0.5 * look,
      brow: 4,
      open: 1.25 + 0.15 * look,
      grin: 0.16,
      tongue: 1 + 0.2 * swing(t, 6, 0.1),
      flap: -10 * swing(t, 3, -0.13),
      // Her ears go up when she comes down.
      fold: 0.26 + 0.07 * swing(t, 6, 0.1),
      earR: -12,
      wag: 18 + 26 * swing(t, 13),
      blur: 1,
      // One paw carries her, and the other one is in the air.
      lx: 34 - 34 * kick,
      ly: 4 - 32 * kick,
      lfoot: 34 * kick,
      rx: 20 * lift,
      ry: -32 * lift,
      rfoot: -28 * lift,
    };
  },
  // Oh no. She has made herself small and holds on to her own paws. A look at the answers, with her
  // mouth behind her paws. Then she tilts her head: once more? One ear gets up, but it is too heavy.
  sorry(key, t) {
    const breath = 0.5 - 0.5 * swing(t, 2, 0.25);
    // The app cuts to the first frame from "try_again", where she stands taller and just blinks. So
    // a round begins with shut eyes on top of a deep breath, and she sinks from there.
    const sigh = key([0, 1, 0.015, 1, 0.15, 0, 0.86, 0, 0.985, 1]);
    const peek = key([0.45, 0, 0.53, 1, 0.64, 1, 0.73, 0]);
    const ask = key([0.7, 0, 0.8, 1, 0.87, 1, 0.97, 0]);
    return {
      peek,
      x: -4 + 1.5 * swing(t) + 5 * peek,
      y: 27 - 3 * breath + 4 * peek - 2 * ask - 9 * sigh,
      roll: 1 + swing(t) + 3 * peek - 3 * ask,
      nod: 13 + 5 * peek - 13 * ask - 5 * sigh,
      hx: -4 + 5 * peek - 2 * ask,
      hy: 15 - 2 * breath + 11 * peek - ask - 6 * sigh,
      turn: 0.45 * peek - 0.2 * ask,
      eyeX: 1.25,
      eyeY: 1.2,
      look: key([0.43, 1, 0.47, 0, 0.65, 0, 0.69, 1]),
      worry: 1,
      plea: 1.3,
      // Her lids hang when she shuts them. Arched like in a laugh they would smile.
      sleepy: 1,
      wide: 0.6 + 0.4 * ask,
      frown: 1,
      open: 0,
      grin: -0.16,
      blink: key([
        ...[0, 1, 0.025, 1, 0.075, 0, 0.27, 0, 0.295, 1, 0.33, 0],
        ...[0.655, 0, 0.675, 1, 0.7, 0, 0.95, 0, 0.985, 1],
      ]),
      earL: -22 + 6 * ask,
      earR: 12,
      fold: key([0.76, 0, 0.815, 0.13, 0.865, 0.1, 0.91, -0.03, 0.95, 0]),
      wag: -51,
      tip: 15,
      lx: 56,
      ly: 6,
      lfoot: -6,
      rx: 12,
    };
  },
};

/** A point of her head, wherever it is. */
const onHead = (s, x, y) => rotate(shift(s.pivot, x - 207, y - 141), s.angle, s.pivot);
/** Art drawn on her head in its first place, moved to where the head is now. */
const onto = (s, art) => at(s.pivot, s.angle, offset(-207, -141, art));

/** The place of a prop on her body. It grows while she picks it up. */
const carried = (s, on, p, angle, size) => ({
  p: s.body(p),
  angle: angle + s.roll,
  size: size * mix(0.35, 1, on),
});
const put = ({ p, angle = 0, size }, art) =>
  group(`translate(${xy(p)}) rotate(${n(angle)}) scale(${n(size)})`, art);
/** A point of a prop, in the coordinates of the rig. */
const onProp = ({ p, angle, size }, x, y) => rotate(shift(p, x * size, y * size), angle, p);

/** The pencil between her teeth. Its end is inside her mouth, and there it comes from. */
function bitten(s, tip, on) {
  const teeth = P(236 + 9 * s.turn, 124);
  const out = mix(0.35, 1, on);
  const free = shift(rotate(tip, -s.angle, s.pivot), 207 - s.pivot.x, 141 - s.pivot.y);
  const point = blend(teeth, free, out);
  const art = props.pencil();
  const pencil = put({ p: point, angle: direction(point, teeth) + 90, size: 1.05 * out }, art);
  const mouth = P(239 + 9 * s.turn, 117 + 1.6 * s.gazeY);
  const inMouth = group(`rotate(13) translate(${xy(P(-mouth.x, -mouth.y))})`, pencil);
  const bite =
    path('M-15 4Q-9 8 -4 7L-5 14Q-10 16 -14 12Z M-3 7Q3 7 8 4L8 11Q3 16 -2 14Z', '#fffdf4') +
    stroke('M-17 5Q-2 10 11 4', brown, 3);
  const below = 'M-150 0H-26Q0 15 17 0Q20 16 34 40V200H-150Z';
  return fade(rise(on, 0, 0.4), onto(s, at(mouth, -13, cut('lips', below, inMouth) + bite)));
}

/** A paw print, with its toes up, and the places of the trail on the floor. */
const print =
  path('M-18 12Q-19 -1 0 -4Q19 -1 18 12Q15 21 0 16Q-15 21 -18 12Z', '#b97c4b') +
  oval(-21, -10, 7, 9, '#b97c4b', -24) +
  oval(-8, -20, 7.5, 10, '#b97c4b', -8) +
  oval(8, -20, 7.5, 10, '#b97c4b', 8) +
  oval(21, -10, 7, 9, '#b97c4b', 24);
const tracks = [P(270, 393), P(322, 380), P(374, 393)];

/** The trail as the glass shows it at a place of the floor: one print after another goes by. */
function followed(glass, x, trail) {
  if (trail < 0.02) return '';
  const prints = tracks.map((p) => put({ p: P(1.7 * (p.x - x), 2), angle: 65, size: 1.15 }, print));
  return fade(
    trail,
    group(
      `rotate(${n(-glass.angle)}) scale(${n(1 / glass.size)})`,
      dot(0, 0, 60, '#f7e8d2') + prints.join('')
    )
  );
}

/** Her own face as the glass shows it. The clip paths of the second face need names of their own. */
function enlarged(s, glass) {
  const middle = onProp(glass, props.lens.x, props.lens.y);
  const back = `rotate(${n(-glass.angle)}) scale(${n(1.55 / glass.size)})`;
  const face = onto(s, head(s)).replaceAll('sz-cut-', 'sz-lens-');
  return group(back, offset(-middle.x, -middle.y, face));
}

const bone =
  stroke('M-13 8L13 -8', '#fff6e2', 11) +
  dot(-19, 5, 8, '#fff6e2') +
  dot(-12, 16, 8, '#fff6e2') +
  dot(12, -16, 8, '#fff6e2') +
  dot(19, -5, 8, '#fff6e2');
/** A bubble that grows from its tail: three dots on a wave, and then what a dog likes to be told. */
function message(t, word) {
  const waiting = [-1, 0, 1].map((i) =>
    dot(20 * i, -5 * Math.max(0, swing(t, 10, -0.15 * i)), 7 * (1 - word), '#fff6e2')
  );
  return (
    path(
      'M0 4Q12 -6 14 -20V-60Q14 -76 30 -76H78Q94 -76 94 -60V-22Q94 -6 78 -6H26Q14 4 0 4Z',
      paint('kit-sky')
    ) +
    stroke('M24 -56Q25 -65 34 -66', '#e6f4ff', 5) +
    at(P(54, -41), 0, word < 0.9 ? waiting.join('') : '') +
    put({ p: P(54, -41), size: word }, word > 0.05 ? bone : '')
  );
}

const star = path('M0 -34Q4 -4 34 0Q4 4 0 34Q-4 4 -34 0Q-4 -4 0 -34Z', '#fffdf4');

// Every scene gives the places of her paws, and the props layer by layer: see szarlotka() for the
// order of depth. `now` are the controls of the act, for beats that body and prop share.
const scenes = {
  read(s, on, key, t) {
    const { dips } = s.now;
    // The book comes up to her nose, until the nose is behind the upper edge of the page.
    const nose = onHead(s, 248 + 9 * s.turn, 95);
    const book = carried(s, on, P(212 + 26 * dips, 286), 2 * swing(t), 0.89);
    book.p.y = mix(book.p.y, nose.y + 107, dips * on);
    return {
      held: put(book, props.book(rise(t, 0.53, 0.655))),
      near: { p: onProp(book, -64, -4), angle: 24 },
      far: { p: onProp(book, 64, -4), angle: -24, bend: -1 },
      front: on,
    };
  },
  listen(s, on, key, t) {
    const { beat, howl, presses } = s.now;
    const ear = P(116, 104);
    const { behind, over } = props.headphones([ear.x, ear.y], [292, 66], [203, -2], 33);
    const cup = onHead(s, 104, 134);
    // She brings them along in her paw, and the band swings over her head on to the other ear.
    const worn = (art) => (rig) => {
      const way = rotate(shift(rig.near.hand, -cup.x, -cup.y), -s.angle, P(0, 0));
      const late = 1 - rise(on, 0.5, 0.95);
      const size = mix(0.5, 1, on);
      const swung = `translate(${xy(shift(ear, way.x * late, way.y * late))}) rotate(${n(-110 * (1 - rise(on, 0.35, 1)))}) scale(${n(size)}) translate(${xy(P(-ear.x, -ear.y))})`;
      return fade(rise(on, 0.05, 0.3), group(swung, art));
    };
    return {
      behind: worn(behind),
      worn: worn(over),
      near: {
        p: around(s.near.shoulder, s.body(P(204, 262 - 9 * beat)), cup, presses, -90),
        angle: mix(60, -34, presses),
        bend: mix(1, -1, presses),
        avoid: -90,
      },
      ahead: on,
      far: {
        p: s.body(P(288 + 18 * howl, 230 + 8 * beat - 30 * howl)),
        angle: 10 + 14 * howl,
        open: howl,
      },
      // A note stays where it was sung, so the notes do not turn with the head.
      air: put({ p: P(72, 92), size: 0.74 }, fade(on, props.sound(t, -1))),
    };
  },
  build(s, on, key, t) {
    const [full, floor] = [0.8, 396];
    const up = key([0, 0.62, 0.14, 0.54, 0.23, 1, 0.305, 0, 0.84, 0]);
    const jolt = 8 * jump(t, 0.305, 0.36) + 4 * jump(t, 0.36, 0.39);
    const row = (x, letter, tone, from) => {
      const size = full * rise(on, from, from + 0.5);
      return size ? put({ p: P(x, floor - jolt), size }, props.block(letter, tone)) : '';
    };
    // It rocks on its lower right corner, and would fall if she did not hold it.
    const tip = key([0.305, 0, 0.335, 11, 0.365, 5, 0.44, 19, 0.485, 0]);
    const foot = P(258 + 14 * up, floor - 158 * up);
    const last = {
      p: rotate(foot, tip, shift(foot, 46 * full, 0)),
      angle: tip - 9 * hold(t, 0.12, 0.23, 0.23, 0.3),
      size: full * mix(0.4, 1, on),
    };
    const shock = key([0.305, 0, 0.35, 1, 0.42, 1, 0.48, 0]);
    const free = shock + key([0.53, 0, 0.6, 1, 0.75, 1, 0.84, 0]);
    return {
      floor: row(104, 'H', 0, 0) + row(181, 'A', 1, 0.25),
      held: put(last, props.block('U', 2)),
      near: {
        p: blend(onProp(last, -48, -78), s.body(P(190, 246)), shock),
        angle: mix(66, 20, shock),
        open: shock,
      },
      far: {
        p: blend(onProp(last, 56, -82), s.body(P(302, 190)), free),
        angle: mix(-52, 24, free),
        open: free,
      },
    };
  },
  match(s, on, key, t) {
    const { joy } = s.now;
    // The knob is 33 long. At first it only hits the edge below the hole.
    const gap = key([
      0, 22, 0.13, 32, 0.19, 14, 0.25, 34, 0.38, 24, 0.44, 24, 0.505, 0, 0.88, 0, 0.93, 24,
    ]);
    const slip = key([0, -4, 0.13, -20, 0.19, -27, 0.25, -34, 0.31, -20, 0.42, 0, 0.95, 0]);
    const click = key([0.495, 0, 0.525, 1, 0.61, 0]);
    const middle = carried(s, on, P(214, 264 - 12 * joy), 4 * joy * swing(t, 6, 0.2), 0.76);
    const piece = (side, y) => ({ ...middle, p: onProp(middle, side * (46 + gap), 46 + y) });
    const [one, two] = [piece(-1, 0), piece(1, slip)];
    const joint = { p: onProp(middle, 0, -34), angle: 45 * click, size: click };
    const [near, far] = [onProp(one, -40, -16), onProp(two, 46, -12)];
    return {
      // Each paw brings a piece of its own.
      held: (rig, by) => {
        const brought = (piece, { hand }, goal) => {
          const own = shift(hand, -goal.x, -goal.y);
          const { x, y } = blend(own, by, on);
          return { ...piece, p: shift(piece.p, x, y) };
        };
        return (
          put(brought(one, rig.near, near), props.puzzle('left', 1)) +
          put(brought(two, rig.far, far), props.puzzle('right', 2)) +
          fade(click, put(joint, star))
        );
      },
      near: { p: near, angle: 44 },
      far: { p: far, angle: -44, bend: -1 },
      front: on,
    };
  },
  write(s, on, key, t) {
    const { written, flip, x, y, line } = writing(t);
    const away = Math.max(1 - on, key([0.62, 0, 0.7, 1, 0.9, 1, 0.99, 0]));
    // The pad slides to where its line is under the pencil, and the letters come from its tip.
    const tip = onHead(s, 197, 207);
    const pad = carried(s, on, P(0, 0), -5, 0.8);
    const under = onProp({ ...pad, p: P(0, 0) }, x, line);
    pad.p = blend(shift(tip, -under.x, -under.y), s.body(P(204, 306)), away);
    return {
      held: put(pad, props.notebook(written, flip)),
      near: { p: onProp(pad, -60, -16), angle: 50 },
      far: { p: onProp(pad, 62, -20), angle: -50, bend: -1 },
      front: on,
      over: bitten(s, blend(onProp(pad, x, y), tip, away), on),
    };
  },
  mic(s, on, key) {
    const out = key([0.15, 0, 0.19, -0.12, 0.255, 1.07, 0.31, 1, 0.8, 1, 0.92, 0]);
    // The microphone grows a little on its way to the learner.
    const [angle, size] = [mix(-20, 26, out), mix(0.89, 1.04, out) * on];
    const helps = clamp(out);
    return {
      far: { p: s.body(P(mix(306, 316, out), mix(236, 240, out))), angle: mix(-20, 20, out) },
      // The other paw helps to hold it as far out as it goes.
      near: { p: s.body(P(mix(214, 279, helps), mix(266, 257, helps))), angle: mix(70, 84, helps) },
      held: ({ far }) => put({ p: far.hand, angle, size }, props.microphone()),
    };
  },
  hear(s, on, key, t) {
    const up = clamp(s.fold);
    const open = rise(up, 0.55, 0.9);
    const hole = oval(127, 104, 13, 20, '#7a330f', 6) + oval(130, 106, 8, 14, paint('lining'), 6);
    return {
      // The ear lies on her paw.
      near: { p: onHead(s, mix(108, 97, up), mix(172, 112, up)), angle: -30, bend: -1, avoid: -90 },
      ahead: on,
      // Without the ear the side of her head is seen, and the words run into it.
      behind: oval(127, 106, 19, 46, paint('copper'), 4),
      face: fade(open, hole),
      air: put(
        { p: onHead(s, 89, 128), angle: -34, size: 0.9 },
        fade(on * open, props.waves(1 - t, -1))
      ),
    };
  },
  think(s, on, key, t) {
    const { x, high } = hopping(t);
    const ball = { p: P(58 + x, -76 - 19 * high), size: 0.58 };
    const cloud = props.thought(0) + put(ball, tennis(P(0, 0), 5 * x));
    return {
      far: { p: onHead(s, 254, 174), angle: -8 },
      // The other paw is on her hip.
      near: { p: s.body(P(146, 286)), angle: 30 },
      front: on,
      // The shadow of the paw, or cream fur would vanish on cream fur.
      face: fade(0.5 * rise(on, 0.5, 1), oval(249, 168, 25, 22, '#d9934f')),
      air: fade(on, put({ p: P(280, 78), size: mix(0.6, 1.08, on) }, cloud)),
    };
  },
  card(s, on, key, t) {
    // She slaps it round much too fast. It spins past the letter and has to come back. Two turns
    // are none again.
    const first = key([0, 0, 0.42, 0, 0.525, 1.22, 0.57, 0.94, 0.61, 1, 0.8, 1]);
    const turn = t < 0.8 ? first : 1 + rise(t, 0.85, 0.98);
    const show = key([0.45, 0, 0.55, 1, 0.8, 1, 0.9, 0]);
    const slap = key([0.33, 0, 0.395, -0.8, 0.45, 1.05, 0.53, 0]);
    const size = (0.89 + 0.09 * show) * on;
    const free = P(300 + 8 * show, 224 - 30 * show);
    return {
      near: { p: s.body(P(222, 298 - 8 * show)), angle: 16 },
      far: {
        p: s.body(blend(free, P(270, 238), slap)),
        angle: 18 * show + 9 * show * swing(t, 7) - 30 * Math.max(0, slap),
        open: Math.max(show, 0.7 * Math.abs(slap)),
      },
      // Her fingers only take the white edge, so the letter stays free.
      held: ({ near }) => put({ p: shift(near.hand, 0, -10 * on), size }, props.card(turn)),
    };
  },
  chat(s, on, key, t) {
    const { types, boop } = s.now;
    const buzz = key([0.4, 0, 0.41, 1, 0.46, 1, 0.49, 0]) * swing(t, 40);
    const phone = carried(s, on, P(224 + 2.5 * buzz, 264), 4 * buzz, 0.89);
    // Her nose is on the screen, so the upper edge of the phone hides the tip of it.
    phone.p = blend(phone.p, shift(onHead(s, 249, 104), 2, 69), boop * on);
    const press = (late) => 10 * types * Math.max(0, swing(t, 14, late));
    const news = on * key([0.21, 0, 0.25, 1.1, 0.28, 1, 0.64, 1, 0.7, 0]);
    // First the dots of somebody who is writing, then the word itself.
    const word = key([0.405, 0, 0.435, 1.25, 0.475, 1, 0.8, 1, 0.9, 0]);
    return {
      held: put(phone, props.phone(0)),
      near: { p: onProp(phone, -42, 12 - press(0)), angle: 34 },
      far: { p: onProp(phone, 40, 12 - press(0.5)), angle: -34, bend: -1 },
      front: on,
      air: news > 0.02 ? put({ p: P(304, 284), size: news }, message(t, word)) : '',
    };
  },
  search(s, on, key) {
    const { trail, found } = s.now;
    const size = 0.95;
    const grip = (lens, angle) => rotate(shift(lens, 0, 94 * size), angle, lens);
    // Along the trail the glass hangs over the floor, and then it comes up to her eye.
    const along = key([0, 262, 0.2, 322, 0.7, 262]);
    const low = grip(P(along, 338), 96);
    const high = grip(onHead(s, 184 + 8 * s.turn, 90 + 2.5 * s.gazeY), 12);
    const angle = mix(12, 96, trail);
    return {
      floor: fade(
        rise(on, 0.1, 0.6),
        tracks.map((p) => put({ p, angle: 65, size: 0.5 }, print)).join('')
      ),
      near: {
        p: around(s.near.shoulder, low, high, 1 - trail, 0),
        angle: angle - 8,
        bend: mix(-0.7, 0.8, trail),
        from: 30,
        // At her eye the glass comes up in front of her, and lower down round her side.
        avoid: trail ? 0 : -160,
      },
      // The other paw keeps out of the way of the lens.
      far: {
        p: s.body(P(300 + 26 * found + 16 * trail, 218 + 12 * found - 26 * trail)),
        angle: 4 + 76 * found,
      },
      ahead: on * rise(1 - trail, 0.35, 0.65),
      held: ({ near }) => {
        const glass = { p: near.hand, angle: angle * on, size: size * mix(0.4, 1, on) };
        return put(
          glass,
          props.magnifier(enlarged(s, glass) + followed(glass, along, rise(trail, 0.6, 1)))
        );
      },
    };
  },
  doze(s, on, key, t) {
    const { stride, hug } = s.now;
    const ball = shift(onHead(s, 222, 172), 4, 24 - 3 * hug);
    // She sits like a teddy bear and shows the soles of her feet.
    const sole = (x, angle, step) =>
      put(
        { p: P(x, 366 - 7 * step), angle: angle + 16 * step, size: mix(0.6, 1.2, on) },
        paw({ hand: P(0, 0), angle: 0, open: 1 }, false)
      );
    return {
      soles: fade(rise(on, 0.3, 0.55), sole(238, 14, -stride) + sole(166, -10, stride)),
      lap: put({ p: ball, size: mix(0.35, 1, on) }, tennis(P(0, 0), 0)),
      near: { p: shift(ball, -37 + 4 * hug, 17), angle: 62 },
      far: { p: shift(ball, 37 - 4 * hug, 17), angle: -62, bend: -1 },
      air: fade(on, put({ p: P(290, 122), size: 1 }, props.sleep(t))),
    };
  },
  glad(s, on) {
    const { step, hop } = s.now;
    const [left, right] = [P(82, 200 - 10 * step - 8 * hop), P(326, 194 + 10 * step - 8 * hop)];
    return {
      near: { p: s.body(left), angle: -50, open: 1, bend: -1, straight: true },
      far: { p: s.body(right), angle: 50, open: 1 },
      // The root of her ear, or one could look through between the ear and her cheek.
      behind: fade(on, oval(121, 104, 14, 46, '#823609', 4)),
    };
  },
  sorry(s, on, key, t) {
    const { peek } = s.now;
    // She is so nervous that she nibbles her claws.
    const nibble = peek * swing(t, 22);
    // Cream paws would vanish on her cream chin.
    const shade = ({ hand: { x, y } }) => oval(x, y - 7, 22.5, 20.5, '#a83c00');
    return {
      near: { p: s.body(P(206 + 4 * peek, 222 - 6 * peek - 2 * nibble)), angle: 16 },
      far: { p: s.body(P(246, 217 - 6 * peek)), angle: 7 * nibble - 16, up: on },
      front: on,
      hang: rise(on, 0.7, 1),
      held: ({ near, far }) => fade(0.4 * rise(on, 0.85, 1), shade(near) + shade(far)),
    };
  },
};

const still = { x: 0, y: 0, roll: 0, nod: 0, hx: 0, hy: 0, turn: 0 };
/** What goes round for as long as it is needed, and how long a round takes. */
const rounds = { ...doings, ...moods };
/** Close to v while it is small, and never beyond max. */
const limit = (v, max) => max * Math.tanh(v / max);

// A mood is in her face before her body follows. When she is sorry, the smile goes first of all.
const soon = [0, 0.6];
const first = {
  open: [0, 0.25],
  frown: [0.08, 0.5],
  worry: soon,
  plea: soon,
  wide: soon,
  blink: soon,
  grin: soon,
};

// The controls of an act replace those of the resting pose. Ears and the tip of the tail hang from
// what moves them: they trail a moment behind it, swing past and come to rest.
function perform(s, event, t, on, gaze = P(0, 0)) {
  const ago = (ms) => {
    const u = (t + 1 - ms / rounds[event]) % 1;
    return { ...still, ...moves[event]((keys) => keyed(u, keys), u) };
  };
  const [now, late, later] = [ago(0), ago(110), ago(240)];
  const trail = (of) => of(late) - of(now) + 0.35 * (of(late) - of(later));
  const tilt = (m) => m.nod + m.roll;
  const swung = trail(tilt) - 0.4 * tilt(late);
  const [dx, dy] = [trail((m) => m.x + m.hx), trail((m) => m.y + m.hy)];
  const { x, y, hy, look = 0, eyeX = 0, eyeY = 0, earL = 0, earR = 0, ...rest } = now;
  const goal = {
    ...rest,
    nod: now.nod + (0.7 + 5 * look) * gaze.y,
    turn: now.turn + (0.12 + 0.43 * look) * gaze.x,
    gazeX: mix(eyeX, 0.9 * gaze.x, look),
    gazeY: mix(eyeY, 0.9 * gaze.y, look),
    earL: earL + limit(swung - 0.6 * dx - 0.8 * dy, 34),
    earR: earR + limit(swung - 0.6 * dx + 0.8 * dy, 15),
    flutter: limit(0.3 * swung - 0.4 * dy, 14),
    tip: now.tip ?? 0.8 * late.wag,
  };
  for (const [key, value] of Object.entries(goal)) {
    const lead = isMood(event) && first[key];
    s[key] = mix(s[key] ?? 0, value, lead ? rise(on, ...lead) : on);
  }
  if (now.blur) s.wake = [112, 84, 56, 28].map((ms) => (ago(ms).wag - now.wag) * on);
  // Her ear waits for the paw that lifts it, unless it flies up by itself.
  s.fold = (now.fold ?? 0) * (isMood(event) ? on : rise(on, 0.6, 1));
  // Her paw does not slide to its new place, it steps there.
  if (isMood(event)) s.ly -= 14 * Math.sin(Math.PI * on);
  // She bobs down to pick a prop up, and once more to put it away.
  s.hip = shift(blend(s.hip, P(x, y), on), 0, 9 * Math.sin(Math.PI * on));
  s.hy += hy * on;
  s.now = now;
}

const bones = { near: [56, 53], far: [47, 50] };
/** An arm that reaches a place. Its bones keep their length, and `bend` swings the elbow round. */
function reach(shoulder, hand, [upper, fore], bend) {
  const angle = direction(shoulder, hand);
  const far = Math.min(length(shoulder, hand), upper + fore - 0.5);
  const along = (far * far + upper * upper - fore * fore) / (2 * far);
  const out = Math.sqrt(Math.max(0, upper * upper - along * along));
  return {
    shoulder,
    elbow: extend(extend(shoulder, angle, along), angle + 90, out * bend),
    hand: extend(shoulder, angle, far),
  };
}

/** A paw on its way goes round the shoulder, not through it, and not past the direction `avoid`. */
function around(shoulder, from, to, on, avoid = -135) {
  const angle = (p) => bearing(shoulder, p, avoid);
  const r = mix(length(shoulder, from), length(shoulder, to), on);
  return extend(shoulder, mix(angle(from), angle(to), on), r);
}

/** Puts her paws and her props in place. */
function play(s, event, t, on) {
  const scene = scenes[event](s, on, (keys) => keyed(t, keys), t);
  const off = {};
  for (const side of ['near', 'far']) {
    const goal = scene[side];
    if (!goal) continue;
    const arm = s[side];
    const { bend = 1, open = 0, from = side === 'near' ? -90 : -180, avoid, up } = goal;
    // An elbow changes sides without a trace while the arm is still straight.
    const bent = goal.straight ? rise(on, 0, 0.25) : on;
    const hand = around(arm.shoulder, arm.hand, goal.p, on, avoid);
    s[side] = {
      ...reach(arm.shoulder, hand, bones[side], mix(1, bend, bent)),
      from,
      up,
      angle: mix(arm.angle, goal.angle, on),
      open: mix(arm.open, open, on),
    };
    off[side] = shift(s[side].hand, -goal.p.x, -goal.p.y);
  }
  const { near = P(0, 0), far = P(0, 0) } = off;
  // The far paw brings a prop for two paws, and then it stays between them.
  const by = blend(far, blend(near, far, 0.5), on);
  for (const layer of ['behind', 'worn', 'lap', 'held']) {
    const art = scene[layer];
    if (typeof art === 'function') scene[layer] = art(s, by);
    else if (art && (layer === 'held' || layer === 'lap')) scene[layer] = offset(by.x, by.y, art);
  }
  return scene;
}

function pose(event, t, gaze, on = 1) {
  const u = clamp(t);
  // Every act starts from the resting pose of the same moment.
  const busy = isDoing(event) || isMood(event);
  const s = {
    hip: P(0, 0),
    roll: 0,
    nod: 0,
    hx: 0,
    hy: 0,
    turn: 0,
    earL: 0,
    earR: 0,
    earDrop: 0,
    wag: 0,
    tip: 0,
    tailDrop: 0,
    lx: 0,
    ly: 0,
    rx: 0,
    ry: 0,
    lfoot: 0,
    rfoot: 0,
    gazeX: 0,
    gazeY: 0,
    brow: 0,
    wide: 0,
    blink: 0,
    wink: 0,
    worry: 0,
    open: 0.96,
    frown: 0,
    gasp: 0,
    sniff: 0,
    offer: 0,
  };
  let a = 57,
    b = 41,
    r1 = 56,
    r2 = 53,
    frontAngle = 146,
    frontOpen = 0;
  let c = 47,
    d = -55,
    r3 = 47,
    r4 = 50,
    backAngle = -4,
    backOpen = 0;
  const H = (a, b, c, d) => hold(u, a, b, c, d);
  const B = (a, b, c) => peak(u, a, b, c);
  const J = (a, b) => jump(u, a, b);
  const alive = H(0, 0.15, 0.86, 1);
  const breath = (1 - Math.cos(tau * u)) * 0.5;
  const height = lift(event, u);
  const swing = (frequency, delay) => Math.sin((u - delay) * tau * frequency) * alive;
  s.wag = 11 * swing(4, 0.05);
  s.tip = 8 * swing(4, 0.074);
  s.hy = 2 * breath;
  s.earL = 1.6 * swing(2, 0.03);
  s.earR = 1.3 * swing(2, 0.12);
  s.flutter = 1.6 * swing(2.5, 0.047);
  if (event === 'signature') {
    const gather = B(0.001, 0.074, 0.16);
    const raise = B(0.066, 0.17, 0.215);
    const push = B(0.16, 0.244, 0.348);
    const watch = H(0.157, 0.308, 0.44, 0.588);
    const fold = B(0.389, 0.491, 0.533);
    const leap = J(0.533, 0.697);
    const land = B(0.662, 0.732, 0.826);
    const hug = B(0.733, 0.86, 0.992);
    const reach = H(0.5, 0.608, 0.668, 0.8);
    const follow = B(0.589, 0.645, 0.71);
    s.fetch = fetchBall(u);
    s.grip = 1 - H(released, 0.23, 0.596, caught);
    s.spread = H(0.213, 0.29, 0.562, 0.616);
    s.bend = -1 + 0.36 * raise + 2 * H(0.231, 0.283, 0.65, 0.722);
    s.hip = P(
      -8 * gather - 16 * watch + 26 * reach + 7 * land - 4 * hug,
      9 * gather - 9 * raise + 14 * push - 4 * watch + 18 * fold + 13 * land - 4 * hug - height
    );
    s.roll = 3 * gather - 5 * raise + 5 * push - 6 * watch + 4 * reach + 4 * land - 4 * hug;
    s.nod =
      5 * gather -
      6 * raise +
      11 * push -
      11 * watch -
      6 * fold -
      6 * leap +
      7 * follow +
      7 * land +
      6 * hug;
    s.hx = -5 * raise - 15 * watch - 16 * reach - 5 * push - 12 * B(0.48, 0.558, 0.625);
    s.hy += 4 * gather - 9 * raise + 3 * push - 4 * leap - 6 * reach + 6 * land + 4 * hug;
    s.turn = 0.46 * push + 0.65 * watch + 0.54 * reach - 0.32 * hug;
    s.flutter +=
      -5 * raise +
      6 * push -
      4 * fold -
      7 * B(0.537, 0.59, 0.65) +
      4 * B(0.633, 0.682, 0.725) -
      5 * land;
    s.earL += -12 * push - 5 * watch + 5 * fold - 5 * leap - 12 * land + 6 * hug;
    s.earR += -5 * push + 13 * watch - 4 * fold + 8 * leap + 10 * reach - 7 * land;
    s.wag += 11 * swing(5.5, 0.04) + 14 * fold - 20 * leap;
    s.tip += 7 * swing(5.5, 0.07);
    s.open = 0.96 - 0.77 * gather - 0.69 * push - 0.48 * watch - 0.7 * follow - 0.34 * hug;
    s.wide = 0.94 * watch + 0.49 * leap;
    s.blink = Math.max(
      B(0.081, 0.098, 0.119),
      B(0.691, 0.729, 0.77),
      H(0.806, 0.849, 0.902, 0.951)
    );
    s.brow = -2 * watch;
    s.lx = -24 * leap + 6 * gather + 12 * land;
    s.ly = -height - 20 * leap - 6 * raise + 3 * land;
    s.lfoot = 27 * leap;
    s.rx = 23 * leap;
    s.ry = -height - 3 * leap;
    s.rfoot = -9 * leap;
  } else if (event === 'welcome') {
    // She trots closer, offers a soft paw, then gives it two little shakes.
    const listen = B(0.004, 0.113, 0.258);
    const wave = H(0.085, 0.292, 0.675, 0.906);
    const first = B(0.215, 0.346, 0.464);
    const second = B(0.444, 0.568, 0.708);
    const shake = first + 0.73 * second;
    const settle = B(0.722, 0.821, 0.941);
    s.hip = P(-13 * listen + 15 * wave + 5 * shake, 6 * listen - 6 * wave + 6 * shake + 5 * settle);
    s.roll = -4 * listen + 5 * wave - 3 * shake;
    s.nod = 12 * listen - 12 * wave + 5 * shake - 4 * settle;
    s.turn = -0.5 * listen - 0.89 * wave;
    s.gazeX = -0.5 * wave;
    s.gazeY = 0.31 * listen;
    s.blink = B(0.141, 0.166, 0.188);
    s.wink = H(0.447, 0.507, 0.582, 0.665);
    s.open = 0.96 - 0.63 * listen - 0.2 * shake;
    s.flutter +=
      -6 * listen +
      6 * B(0.192, 0.268, 0.369) -
      5 * B(0.385, 0.456, 0.501) +
      5 * B(0.557, 0.652, 0.747);
    s.earL += -11 * listen + 7 * wave - 8 * shake;
    s.earR += 4 * listen + 7 * wave + 8 * shake;
    s.wag += 17 * swing(4, 0.09);
    s.tip += 12 * swing(4, 0.12);
    s.lx = -9 * wave;
    s.ly = -21 * wave - 8 * shake;
    s.lfoot = 24 * wave;
    a += 64 * wave + 9 * shake;
    b += 158 * wave + 45 * shake;
    r1 -= 5 * wave;
    r2 += 6 * wave;
    frontAngle -= 187 * wave - 21 * shake;
    frontOpen = H(0.157, 0.308, 0.673, 0.864);
    c += 14 * wave;
    d += 53 * wave + 7 * shake;
    backAngle += 57 * wave;
  } else if (event === 'correct') {
    // A nose lick and a little proud nod, one paw over the heart.
    const up = B(0.006, 0.123, 0.241);
    const proud = H(0.097, 0.257, 0.679, 0.926);
    const nod = B(0.399, 0.543, 0.704);
    const lick = H(0.14, 0.26, 0.282, 0.409);
    const grin = B(0.604, 0.753, 0.938);
    s.lick = lick;
    s.lickSide = rise(u, 0.14, 0.409) - 0.5;
    s.flutter += -6 * up + 5 * nod - 4 * grin;
    s.hip = P(-7 * up + 8 * proud + 5 * nod, 5 * up - 7 * proud + 12 * nod);
    s.roll = -2 * up + 3 * proud;
    s.nod = 6 * up - 10 * proud + 15 * nod - 4 * grin;
    s.hy += 3 * nod - 4 * up;
    s.turn = -0.64 * proud;
    s.wide = 0.35 * up;
    s.sniff = lick;
    s.gazeY = -0.69 * lick + 0.35 * nod;
    s.gazeX = 0.45 * lick - 0.18 * proud;
    s.open = 0.96 * (1 - lick) * (1 - 0.81 * nod);
    s.blink = H(0.382, 0.448, 0.549, 0.633);
    s.wink = H(0.691, 0.733, 0.769, 0.837);
    s.earL += 6 * proud - 13 * nod + 5 * grin;
    s.earR += 4 * proud + 9 * nod - 5 * grin;
    s.wag += 6 * swing(3.2, 0.03) + 14 * proud;
    a += 34 * proud + 4 * nod;
    b -= 83 * proud + 8 * nod;
    r1 -= 11 * proud;
    r2 -= 6 * proud;
    frontAngle -= 97 * proud;
    c += 29 * proud;
    d += 84 * proud - 32 * grin;
    backAngle += 61 * proud;
  } else if (event === 'try_again') {
    // Lose the spring in her ears and tail. She looks back at the learner
    // before easing out of the slump and offering a paw.
    const intake = B(0, 0.07, 0.17);
    const sink = H(0.061, 0.21, 0.537, 0.744);
    const sigh = B(0.244, 0.419, 0.547);
    const inhale = B(0.515, 0.574, 0.674);
    const offer = H(0.594, 0.742, 0.851, 0.979);
    const nod = B(0.704, 0.79, 0.875);
    s.offer = offer;
    s.worry = H(0.015, 0.172, 0.56, 0.709);
    s.frown = H(0.072, 0.173, 0.573, 0.677);
    s.gasp = H(0.025, 0.056, 0.072, 0.173);
    s.earDrop = H(0.093, 0.235, 0.574, 0.771);
    s.tailDrop = H(0.107, 0.27, 0.576, 0.763);
    s.hip = P(
      -8 * intake - 14 * sink + 4 * offer,
      -9 * intake + 20 * sink + 5 * sigh + 5 * inhale - 5 * offer + 6 * nod
    );
    s.roll = -3 * intake + 3 * sink - 2 * offer;
    s.nod = 4 * intake + 14 * sink + 3 * sigh + 5 * inhale - 5 * offer + 9 * nod;
    s.hx = -10 * sink;
    s.hy += 11 * sink + 3 * sigh + 4 * inhale - 3 * offer;
    s.turn = -0.9 * sink - 0.58 * offer;
    s.gazeY = 0.14 * intake + 0.95 * H(0.07, 0.207, 0.421, 0.553) - 0.16 * offer;
    s.gazeX = -0.12 * sink - 0.32 * H(0.39, 0.509, 0.679, 0.915);
    s.wide = 0.84 * intake + 0.53 * s.worry;
    s.blink = Math.max(B(0.093, 0.131, 0.163), H(0.534, 0.563, 0.598, 0.658));
    s.open = 0.96 * (1 - H(0, 0.032, 0.743, 0.992));
    s.flutter += -6 * intake + 6 * B(0.129, 0.222, 0.327) - 4 * B(0.574, 0.653, 0.774);
    s.earL = 4 * intake - 24 * s.earDrop + 4 * offer - 6 * nod;
    s.earR = -6 * intake - 8 * s.earDrop + 2 * offer + 6 * nod;
    s.wag = 8 * intake - 29 * s.tailDrop + 11 * offer + 12 * offer * swing(4, 0.005);
    s.tip = -15 * s.tailDrop + 9 * offer * swing(4, 0.03);
    s.ly = 6 * sink - 6 * offer;
    a += 26 * sink + 30 * offer;
    b -= 9 * sink + 80 * offer;
    r2 -= 10 * sink;
    r1 -= 5 * sink;
    frontAngle -= 19 * sink + 82 * offer;
    c += 15 * sink - 12 * offer;
    d += 97 * sink + 34 * offer + 16 * nod;
    r3 -= 7 * sink;
    r4 -= 9 * sink;
    backAngle += 146 * sink + 76 * offer;
    backOpen = H(0.631, 0.754, 0.854, 0.962);
  } else if (event === 'lesson_complete') {
    // A pair of puppy bounds. Ears are still going up as the feet come
    // down. The last beat is the classic front-paws-low play bow.
    const crouch = B(0.001, 0.119, 0.173);
    const one = J(0.173, 0.431);
    const spring = B(0.39, 0.47, 0.51);
    const two = J(0.51, 0.73);
    const reach = H(0.095, 0.237, 0.364, 0.487);
    const tuck = H(0.404, 0.554, 0.674, 0.805);
    const bow = B(0.7, 0.807, 0.969);
    const settle = B(0.852, 0.929, 0.993);
    s.flutter +=
      -7 * B(0.134, 0.211, 0.293) +
      5 * B(0.29, 0.386, 0.455) -
      6 * B(0.468, 0.555, 0.643) +
      5 * B(0.624, 0.705, 0.806) -
      6 * B(0.738, 0.82, 0.931);
    s.hip = P(
      -12 * crouch + 11 * one + 7 * spring - 13 * two + 8 * bow,
      18 * crouch + 19 * spring + 16 * bow - 5 * settle - height
    );
    s.roll = 5 * crouch - 5 * one + 3 * spring - 3 * two + 7 * bow;
    s.nod = 7 * crouch - 3 * one + 6 * spring - 5 * two + 5 * bow - 3 * settle;
    s.turn = 0.37 * one - 0.8 * two - 0.34 * bow;
    s.hy += 8 * crouch + 3 * one + 6 * spring + 3 * two + 9 * bow;
    s.gazeY = 0.33 * crouch + 0.39 * bow;
    s.gazeX = 0.51 * one - 0.59 * two;
    s.open = 0.96 - 0.63 * crouch - 0.71 * spring - 0.5 * bow;
    s.blink = Math.max(
      B(0.084, 0.114, 0.155),
      H(0.19, 0.254, 0.346, 0.393),
      B(0.434, 0.468, 0.501),
      B(0.735, 0.782, 0.84)
    );
    s.wide = 0.69 * two;
    s.earL += -8 * crouch + 8 * one + 6 * B(0.332, 0.414, 0.479) + 5 * two - 14 * bow;
    s.earR += 8 * crouch + 5 * one - 7 * B(0.337, 0.421, 0.492) - 9 * two + 8 * bow;
    s.wag += 16 * crouch - 17 * one + 19 * spring - 17 * two + 24 * bow;
    s.tip += 12 * swing(4.5, 0.05);
    s.lx = -18 * one + 32 * two + 8 * bow;
    s.ly = -height - 13 * one - 12 * two - 16 * bow;
    s.lfoot = 43 * one - 19 * two + 24 * bow;
    s.rx = 34 * one - 6 * two;
    s.ry = -height - 8 * one - 8 * two;
    s.rfoot = -19 * one + 16 * two;
    a += 75 * reach - 11 * tuck + 21 * bow;
    b += 126 * reach - 66 * tuck + 12 * bow;
    r1 -= 6 * tuck;
    r2 += 4 * reach;
    frontAngle -= 212 * reach + 104 * tuck;
    frontOpen = reach;
    c -= 37 * reach + 7 * tuck - 9 * bow;
    d += 22 * reach + 48 * tuck + 109 * bow;
    backAngle += 36 * reach + 27 * bow;
    backOpen = reach;
  } else if (busy || isPresence(event)) {
    const calm = busy ? 'rest' : event;
    const { mouth, stress, sway, hand, blink, glance, rise } = presence(calm, u, gaze);
    s.open = mouth(0.96, 0.12, 1);
    s.nod = 7 * stress - 6 * rise;
    s.roll = 2 * sway;
    s.hip = P(4 * sway, 2 * stress);
    s.blink = blink;
    s.brow = 4 * stress;
    s.gazeX = 0.9 * glance;
    s.gazeY = -0.9 * rise;
    s.turn = 0.3 * sway + 0.55 * glance;
    s.earL += 6 * stress + 5 * rise;
    s.earR += 5 * stress + 3 * rise;
    s.wag += 6 * sway;
    a += 14 * hand;
    b -= 74 * hand + 12 * stress;
    frontAngle -= 60 * hand;
    frontOpen = 0.8 * hand;
  } else {
    // A sound catches one ear, then two sniffs lead her nose to the source.
    const perk = B(0.032, 0.16, 0.297);
    const listen = H(0.119, 0.321, 0.578, 0.866);
    const sniff = B(0.269, 0.346, 0.414) + B(0.42, 0.507, 0.601);
    const look = B(0.584, 0.728, 0.943);
    s.sniff = sniff;
    s.flutter += 5 * perk - 3 * sniff + 4 * look;
    s.hip = P(-4 * perk + 5 * listen - 4 * look, 2 * perk - 3 * listen + 3 * look);
    s.roll = 2 * listen - 2 * look;
    s.nod = -8 * perk + 10 * listen - 7 * sniff - 9 * look;
    s.hx = 4 * sniff + 4 * listen;
    s.hy += 2 * listen - 4 * sniff;
    s.turn = 0.5 * listen - 0.78 * look;
    s.gazeX = 0.49 * listen - 0.76 * look;
    s.gazeY = 0.45 * listen - 0.6 * sniff - 0.55 * look;
    s.blink = Math.max(B(0.19, 0.22, 0.249), B(0.62, 0.656, 0.686));
    s.brow = 4 * perk - 3 * look;
    s.open = 0.96 - 0.47 * perk - 0.67 * listen - 0.19 * sniff;
    s.earL += 9 * perk - 6 * listen + 4 * sniff + 3 * look;
    s.earR += 2 * perk - 4 * listen + 3 * sniff + 8 * look;
    s.wag += 4 * listen - 5 * look;
    a += 3 * listen;
    b -= 6 * listen;
    d += 9 * listen - 6 * sniff;
  }

  if (busy && on > 0) perform(s, event, u % 1, on, gaze);
  s.body = (p) => shift(rotate(p, s.roll, P(192, 295)), s.hip.x, s.hip.y);
  s.pivot = s.body(P(207 + s.hx, 141 + s.hy));
  s.angle = s.roll + s.nod;
  const arm = (x, y, j, k, u, v, angle, open) => {
    const shoulder = s.body(P(x, y));
    const elbow = extend(shoulder, j + s.roll, u);
    const hand = extend(elbow, k + s.roll, v);
    return { shoulder, elbow, hand, angle: angle + s.roll, open };
  };
  s.near = s.fetch ? fetchArm(s, true) : arm(178, 220, a, b, r1, r2, frontAngle, frontOpen);
  s.far = s.fetch ? fetchArm(s, false) : arm(238, 214, c, d, r3, r4, backAngle, backOpen);
  if (s.fetch) {
    const target = s.fetch.ball;
    s.gazeX = Math.tanh((target.x - s.pivot.x - 7) / 88);
    s.gazeY = Math.tanh((target.y - s.pivot.y + 43) / 114);
  }
  if (busy && on > 0) s.scene = play(s, event, u % 1, on);
  return s;
}

/** Face and body controls sampled directly from the retry performance.
 * Head displacement is in stage pixels. Positive gazeY means looking down. */
export function szarlotkaRetry(t) {
  const { worry, frown, blink, gazeY, pivot, earDrop, tailDrop, offer } = pose('try_again', t);
  return {
    worry,
    frown,
    blink,
    gazeY,
    headDrop: scale * (pivot.y - 141),
    earDrop,
    tailDrop,
    offer,
  };
}

export function szarlotka(event, t, take, gaze, on) {
  const s = pose(event, t, gaze, on);
  const { scene } = s;
  const {
    behind = '',
    face = '',
    worn = '',
    lap = '',
    floor = '',
    soles = '',
    held = '',
    over = '',
    air = '',
  } = scene ?? {};
  const innerEar = flap(
    s,
    path('M111 99 C98 138 94 200 129 204 Q153 215 167 186 Q182 160 157 118Z', '#823609')
  );
  const near = sleeve(s.near, true),
    far = sleeve(s.far, false);
  const farSleeve = far.upper + far.lower;
  const lower = tail(s) + legs(s) + (s.fetch ? farSleeve : '') + onto(s, farEar(s) + innerEar);
  // Her far ear is behind her, or it hangs down in front of her chest.
  const hanging = scene?.hang ? fade(scene.hang, onto(s, farEar(s))) : '';
  const base =
    lower +
    (s.fetch ? '' : farSleeve) +
    jersey(s, near.upper) +
    hanging +
    lap +
    onto(s, behind + head(s) + face + nearEar(s) + worn);
  // What she holds lies on her forearms and under her paws. A far arm in front of her chest and a
  // near arm in front of her ear are drawn once more, and fade in while they get there.
  const hands = scene
    ? fade(scene.front ?? 0, far.lower) +
      fade(scene.ahead ?? 0, near.upper) +
      near.lower +
      held +
      paw(s.far, false) +
      paw(s.near, true)
    : paw(s.far, false) + near.lower + paw(s.near, true);
  const ball = s.fetch ? tennis(s.fetch.ball, s.fetch.spin) + grip(s, false) + grip(s, true) : '';
  return (
    defs +
    (scene ? props.defs + extras : '') +
    group(
      `translate(${left} ${top}) scale(${scale})`,
      base + floor + soles + hands + over + air + ball
    )
  );
}
