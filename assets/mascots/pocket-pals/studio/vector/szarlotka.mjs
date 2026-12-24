// Szarlotka. Draw in the coordinate system of the approved spaniel, then
// place the whole rig once on the same 500 × 540 stage as the other actors.
import { isPresence, presence } from './presence.mjs';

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
const defs =
  '<defs>' +
  Object.entries(colors)
    .map(
      ([id, [a, b]]) =>
        `<linearGradient id="sz-${id}" x1="25%" y1="0%" x2="53%" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
    )
    .join('') +
  '</defs>';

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
  return offset(
    0,
    6 * s.earDrop,
    spin(P(131, 61), s.earL, path(outline, paint('ear')) + cut('ear', outline, sweep + edge + tuft))
  );
}

// A lid and two curls share control points so that the highlights stay
// behind the moving eyelid. The outer lashes fold with the blinks.
function eye(s, far) {
  const shut = far ? s.blink : Math.max(s.blink, s.wink);
  const gap = 1 - shut;
  const w = (far ? 13.5 : 20.8) + s.wide * 1.6;
  const worry = s.worry;
  const upper = -(far ? 19 : 24) * gap - 11 * shut - 3 * s.wide * gap;
  const lower = (far ? 16 : 20) * gap;
  const bias = (far ? -1 : 1) * worry * 6;
  const line = `M${n(-w)} 3 C${n(-w * 0.86)} ${n(upper + bias * gap)} ${n(w * 0.61)} ${n(upper - bias * gap)} ${n(w)} 3`;
  const white = `${line} C${n(w * (1 - 0.39 * shut))} ${n(lower * 1.48 - 11 * shut)} ${n(-0.86 * w)} ${n(lower * 1.42 - 11 * shut)} ${n(-w)} 3Z`;
  const irisX = (far ? -3 : -5) + s.gazeX * (far ? 5 : 7);
  const irisY = 3 + s.gazeY * 6;
  const iris =
    path(white, '#fff2dd') +
    oval(irisX, irisY, (far ? 10.7 : 16.5) + worry, (far ? 17.2 : 18.8) + worry, paint('iris')) +
    dot(irisX + 5, irisY - 7 - worry * 2, (far ? 4 : 5) + worry * 0.65, '#fffdf4') +
    fade(worry, dot(irisX - 4, irisY + 1, 2.4, '#ffecbb'));
  const lash = far
    ? path('M7 -6 Q17 1 19 -7 Q21 0 12 6Z', '#371508')
    : path('M-16 -5 Q-19 2 -31 5 Q-26 8 -16 5Z', '#371508');
  const shape =
    fade(rise(gap, 0.002, 0.07), cut(far ? 'far' : 'near', white, iris)) +
    stroke(line, '#381708', 2.4 + 2.6 * shut) +
    offset(0, shut, lash);
  const arch = (x, y, u, v) => xy(P(mix(x, u, worry), mix(y, v, worry)));
  const brow = path(
    `M${arch(-16, 7, -17, 9)} C${arch(-13, -12, -5, 9)} ${arch(5, -19, 4, 0)} ${arch(14, -6, 9, -10)} Q${arch(-2, -6, 14, -16)} ${arch(-16, 7, 17, -8)} Q${arch(-16, 7, 10, 9)} ${arch(-16, 7, -17, 9)}Z`,
    brown
  );
  const browAngle = mix(far ? -2 : -8, far ? 0 : -9, worry);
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
  const lip = `${ridge} Q${q(b + 6 * tail, y + 5 * tail)} ${q(b + 13 * tail, y - tail)}`;
  const smile = fade(
    rise(s.open + gasp, 0.04, 0.32),
    path(silhouette, '#541d0d') +
      cut('tongue', silhouette, fade((1 - gasp) * (1 - mood), tongue)) +
      stroke(silhouette, brown, 1.9)
  );
  const pout = fade(
    mood,
    path(`${ridge} Q0 ${n(y - 14)} ${q(-a, y)}Z`, brown) +
      stroke('M-6 15 Q0 12 6 15', '#ce7945', 2.4)
  );
  return at(
    P(239 + 9 * s.turn, 117 + 1.6 * s.gazeY),
    -13 - 5 * mood,
    smile +
      pout +
      stroke(lip, brown, 2.6 + 3.6 * mood) +
      fade(tail, stroke('M-28 1 L-25 -2', brown, 1.9))
  );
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
  return at(s.body(root), s.wag + s.roll, offset(-126, -292, fluff + rootFur));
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
  return attach(panels) + upperSleeve + attach(neck);
}

// Both sleeve halves end in rounded caps. A fitted ribbed cuff keeps
// the joint between paw and sweater curved as the wrist turns.
function sleeve(a, near) {
  const { shoulder, elbow, hand } = a;
  const upper = length(shoulder, elbow),
    fore = length(elbow, hand);
  const a1 = direction(shoulder, elbow),
    a2 = direction(elbow, hand);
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
  const creases = near
    ? path('M-12 -24 Q-14 -15 -10 -10 Q-11 -18 -9 -25 M4 -26 Q1 -15 6 -9 Q4 -18 8 -25', '#df934f')
    : path(
        'M-21 -10 Q-21 -4 -11 -4 Q-19 -3 -22 2 M-21 -5 Q-17 -12 -10 -13 Q-21 -13 -22 -10',
        '#efad69'
      );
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

function tennis(s) {
  const { ball, spin: angle } = s.fetch;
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

function pose(event, t, gaze) {
  const u = clamp(t);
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
  } else if (isPresence(event)) {
    const { mouth, stress, sway, hand, blink, glance, rise } = presence(event, u, gaze);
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

export function szarlotka(event, t, take, gaze) {
  const s = pose(event, t, gaze);
  const cranial = (art) => at(s.pivot, s.angle, offset(-207, -141, art));
  const innerEar = offset(
    0,
    6 * s.earDrop,
    spin(
      P(131, 61),
      s.earL,
      path('M111 99 C98 138 94 200 129 204 Q153 215 167 186 Q182 160 157 118Z', '#823609')
    )
  );
  const near = sleeve(s.near, true),
    far = sleeve(s.far, false);
  const farSleeve = far.upper + far.lower;
  const lower = tail(s) + legs(s) + (s.fetch ? farSleeve : '') + cranial(farEar(s) + innerEar);
  const base =
    lower + (s.fetch ? '' : farSleeve) + jersey(s, near.upper) + cranial(head(s) + nearEar(s));
  const hands = paw(s.far, false) + near.lower + paw(s.near, true);
  const prop = s.fetch ? tennis(s) + grip(s, false) + grip(s, true) : '';
  return defs + group(`translate(${left} ${top}) scale(${scale})`, base + hands + prop);
}
