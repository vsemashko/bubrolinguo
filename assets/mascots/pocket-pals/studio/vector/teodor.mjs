// Teodor Mostowski. All distances use the same 500 x 540 stage, feet at y=506.
// The head is drawn level, then turns about its own pivot. The sheet, the pencil
// and each grip have independent local coordinate systems.
import { isDoing, isMood, isPresence, presence } from './presence.mjs';
import { kit } from './props.mjs';

const props = kit('te-', '#3b86c8');

const rad = Math.PI / 180;
const tau = Math.PI * 2;
const mix = (a, b, t) => a + (b - a) * t;
const clamp = (x) => Math.max(0, Math.min(1, x));
function ease(x) {
  const u = clamp(x);
  return u * u * (3 - 2 * u);
}
const ramp = (t, a, b) => ease((t - a) / (b - a));
const arch = (t, a, b, c) => ramp(t, a, b) * (1 - ramp(t, b, c));
const hold = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
const point = (x, y) => ({ x, y });
const between = (p, q, t) => point(mix(p.x, q.x, t), mix(p.y, q.y, t));
const n = (v) => Math.round(v * 100) / 100;
const xy = (p) => n(p.x) + ' ' + n(p.y);
const move = (p, x, y) => point(p.x + x, p.y + y);
const path = (d, fill, attr = '') => `<path d="${d}" fill="${fill}" ${attr}/>`;
const ink = (d, color, width = 2, attr = '') =>
  path(
    d,
    'none',
    `stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${attr}`
  );
const oval = (x, y, rx, ry, c, attr = '') =>
  `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${c}" ${attr}/>`;
const circle = (x, y, r, c) => oval(x, y, r, r, c);
const group = (s, art) => `<g transform="${s}">${art}</g>`;
const fade = (v, art) => (v < 0.001 ? '' : `<g opacity="${n(clamp(v))}">${art}</g>`);
const at = (x, y, a, art) => group(`translate(${n(x)} ${n(y)}) rotate(${n(a)})`, art);
const paint = (id) => 'url(#te-' + id + ')';
const pivot = (a, x, y) => `rotate(${n(a)} ${n(x)} ${n(y)})`;
function space(x, y, angle, cx = 0, cy = 0, sy = 1) {
  const c = Math.cos(angle * rad),
    s = Math.sin(angle * rad);
  return {
    map: (u, v) =>
      point(x + (u - cx) * c - (v - cy) * sy * s, y + (u - cx) * s + (v - cy) * sy * c),
    show: (art) =>
      at(x, y, angle, group(`scale(1 ${sy.toFixed(5)}) translate(${-cx} ${-cy})`, art)),
  };
}

const gradients = {
  fur: ['#e47a28', '#c75a19'],
  ear: ['#ca5818', '#8a360f'],
  hat: ['#4b403c', '#2c2526'],
  hatEdge: ['#352c2c', '#241e21'],
  nose: ['#703017', '#421909'],
  paw: ['#bb5718', '#84320e'],
  backPaw: ['#a94b12', '#752c0e'],
  pad: ['#ffbb64', '#f28b34'],
  vest: ['#e89938', '#bd681d'],
  cream: ['#fff1c8', '#ffd394'],
  bib: ['#b93024', '#7b1718'],
  leg: ['#853411', '#aa4b15'],
  toe: ['#813510', '#54230f'],
  wood: ['#8c5130', '#613526'],
  muzzle: ['#ffcb86', '#f5a657'],
  paper: ['#3589cd', '#215697'],
  curl: ['#72c6f3', '#2e75bb'],
  lacquer: ['#ffdb54', '#f4a91d'],
  eye: ['#3a170d', '#632508'],
};
const defs =
  '<defs>' +
  Object.entries(gradients)
    .map(
      ([id, [a, b]]) =>
        `<linearGradient id="te-${id}" x1="20%" y1="0%" x2="53%" y2="100%"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`
    )
    .join('') +
  '</defs>';

function eye(x, y, side, s) {
  const closed = Math.max(s.blink, side < 0 ? s.leftWink : s.rightWink);
  const worry = s.worry;
  const w = (side < 0 ? 16.5 : 15) + (1.9 + 6 * s.joy) * closed + 4 * worry;
  const h = mix(20.7 + 2.6 * worry, 2.55 + 0.9 * s.sleepy + 2.9 * s.joy, closed);
  const brow = side * (s.thought * 6 - s.surprise * 3);
  const lid = y + 1 + s.lookY * 1.6;
  const cx = x + (s.lookX * (side < 0 ? 9 : 7) - 2 * side * worry) * (1 - closed);
  const cy = lid + (s.lookY * 7.9 + 2 * s.joy) * (1 - closed);
  const gleam = side < 0 ? 4 : 3;
  // The eye closes to a single curved lash. The glint stays behind the
  // upper lid and disappears when it passes over the light.
  const arc = closed * (-6.3 + 3.5 * s.thought + 14 * worry + 13 * s.sleepy - 11.5 * s.joy);
  const a = 0.5523 * w,
    b = 0.5523 * h;
  const outer = arc * 0.48 + closed;
  // A lowered lid flattens the upper half. Its lashes keep the eye wide.
  const lowered = s.lid * (1 - closed);
  const top = 1 - 1.6 * lowered;
  const upper = `M${-w} ${closed}
    C${-w} ${outer - b * top} ${-a} ${arc - h * top} 0 ${arc - h * top}
    S${w} ${outer - b * top} ${w} ${closed}`;
  const contour = `${upper}
    C${w} ${outer + b} ${a} ${arc + h} 0 ${arc + h}
    S${-w} ${outer + b} ${-w} ${closed}Z`;
  const mask = side < 0 ? 'te-lid-l' : 'te-lid-r';
  const shine =
    closed < 0.76
      ? `<clipPath id="${mask}">${path(contour, '#000')}</clipPath><g clip-path="url(#${mask})">` +
        oval(
          gleam,
          -7 + closed * 4 + 19 * lowered,
          5.65 + worry,
          (5.65 + worry) * (1 - ramp(closed, 0.22, 0.76)),
          '#fff9df'
        ) +
        fade(worry, circle(-6, 4, 3.55, '#fff6dd') + ink('M-10 15 Q-2 21 9 15', '#c07338', 3.3)) +
        // The cheek of a laughing face rises in front of the eye.
        fade(s.joy, oval(0, 27, 25, 14, '#d9691f') + ink('M-19 19Q0 7 19 19', '#a34a12', 3)) +
        '</g>'
      : '';
  const hairs =
    side < 0
      ? 'M-16 5 Q-11 -7 2 -8 Q11 -8 16 -1 C7 -3 -5 0 -16 5'
      : 'M-14 -1 Q-7 -10 4 -7 Q14 -4 16 6 Q4 -2 -14 -1';
  const eyebrow = path(hairs, '#78300b') + fade(s.grief, path(hairs, '#4a1b0c'));
  // That hurts: once the near eye is shut, it folds into a sharp bend.
  const wince = side < 0 ? s.wince * ramp(s.leftWink, 0.85, 1) : 0;
  const ball = wince
    ? ink(`M-15 ${3 - 13 * wince}L${17 - 6 * wince} 3L-15 ${3 + 9 * wince}`, '#4a1b0c', 7.4)
    : path(contour, paint('eye')) +
      shine +
      (lowered > 0.02 ? ink(upper, '#3a170d', 5 * Math.min(1, 6 * lowered)) : '');
  return (
    at(cx, cy, 0, ball) +
    at(
      x - 4 * side * worry,
      y - 48 + s.brow + brow,
      side * (3 + s.thought * 13 + 24 * worry),
      worry === 0
        ? eyebrow
        : group(`scale(${1 + 0.47 * worry} ${1 + 0.38 * worry + 0.3 * s.grief})`, eyebrow)
    )
  );
}
function glasses(s) {
  const L = point(217, 171),
    R = point(338, 170);
  const wire = '#552008';
  const rim = (q, r) =>
    oval(q.x, q.y, r, r, 'none', `stroke="${wire}" stroke-width="5.8"`) +
    ink(`M${q.x - r + 7} ${q.y - 14} q 6 -14 22 -20`, '#ffecb3', 2, 'opacity=".24"');
  // Light that runs over the lenses: two bars, cut off at the rims.
  const shine = (id, q, r) =>
    `<clipPath id="te-lens-${id}">${circle(q.x, q.y, r, '#000')}</clipPath><g clip-path="${paint('lens-' + id)}">` +
    at(
      q.x + mix(-80, 80, s.sweep),
      q.y,
      28,
      path('M-14 -60H6V60H-14Z M13 -60H20V60H13Z', '#fffbe8')
    ) +
    '</g>';
  return group(
    `translate(0 ${n(s.frames)})`,
    (s.glint > 0.01 ? fade(0.75 * s.glint, shine('l', L, 40) + shine('r', R, 37)) : '') +
      path('M177 175 Q144 183 130 193 L134 193 L179 183Z', wire) +
      ink('M378 174 L389 178', wire, 6) +
      rim(L, 42.4) +
      rim(R, 39.6) +
      ink('M259 168 Q275 157 299 166', wire, 6)
  );
}
function mouth(s) {
  const open = s.open;
  const f = s.frown;
  const puff = s.startle * (1 - f);
  const relax = Math.max(f, puff);
  const tuck = ramp(relax, 0, 0.32);
  // A laugh is wider and deeper than a smile, and the tongue shows.
  const teeth = mix(mix(241 + open * 22 - 7 * s.joy, 231, s.gasp), 228, tuck);
  const low = mix(mix(242 + open * 26 + 12 * s.joy, 271, s.gasp), 218, tuck);
  const lip = 15 * s.gasp,
    wide = 13 * s.joy;
  const contour = `M${244 - wide} 228 C${251 - lip - wide} ${low} ${294 + lip * 2 + wide} ${low + 10 * (1 - s.gasp)} ${313 + wide} 226 L302 205 L267 206 Z`;
  const smile =
    path(contour, '#511b0b') +
    path(`M264 229 L269 ${teeth - 2} Q280 ${teeth + 2} 296 ${teeth - 1} L304 226Z`, '#fffefa') +
    ink(`M284 226 L282 ${teeth - 1}`, '#efcaab', 1.6) +
    fade(
      s.gasp * (1 - tuck),
      `<clipPath id="te-mouth">${path(contour, '#000')}</clipPath><g clip-path="url(#te-mouth)">` +
        oval(281, 254, 17, 4.1, '#e58a66') +
        '</g>'
    ) +
    fade(
      s.joy,
      `<clipPath id="te-laugh">${path(contour, '#000')}</clipPath><g clip-path="${paint('laugh')}">` +
        oval(283, 277, 25, 14, '#e8775f') +
        '</g>'
    );
  const m = 1 - s.purse * 0.35 - s.gasp * 0.58;
  // The incisors draw in, the two muzzle pads relax and the corners of
  // the lower lip drop. Keep the nose and philtrum attached throughout.
  const muzzle = `M287 192 C300 180 327 181 335 202 C345 ${227 + 20 * relax} ${316 + 8 * relax} ${250 + 13 * relax} 288 ${229 + 34 * relax} C${270 - 20 * relax} ${247 + 16 * relax} ${232 - 8 * relax} ${240 + 11 * relax} 226 222 C219 201 254 178 287 192Z`;
  const lipLine = ink(
    'M228 225 C240 242 270 244 288 228 C299 241 322 242 332 225 M288 228 L288 204',
    '#65250b',
    2.9
  );
  const pout =
    relax === 0
      ? lipLine
      : fade(1 - tuck, lipLine) +
        ink('M288 228 L288 204', '#65250b', 2.9) +
        at(
          286,
          227,
          0,
          group(
            `scale(${(f + 0.42 * puff) * (1 - 0.36 * s.small)} ${relax * (1 - 0.24 * s.small)})`,
            path(
              `M-39 ${17 - 6 * puff} C${-24 - 15 * puff} -11 ${22 + 14 * puff} -13 36 ${16 - 5 * puff}
        Q${41 - 5 * puff} ${26 - 8 * puff} 31 24 C12 ${5 + 29 * puff} -11 ${4 + 30 * puff} -33 24
        Q${-43 + 4 * puff} ${27 - 9 * puff} -39 ${17 - 6 * puff}Z`,
              '#52200b'
            ) + fade(f, ink('M-12 21 Q-2 16 9 20', '#e78e4d', 3))
          )
        );
  return (
    at(282, 228, 0, group(`scale(${m} 1) translate(-282 -228)`, smile)) +
    path(muzzle, paint('muzzle')) +
    pout +
    path(
      'M263 190 C269 179 292 177 306 184 C321 191 302 211 289 212 C281 212 256 202 263 190Z',
      paint('nose')
    ) +
    path(
      'M265 197 Q277 194 282 209 Q270 206 265 197 M302 205 Q306 194 311 196 Q312 200 302 205',
      '#381607'
    ) +
    circle(250, 206, 2.7, '#aa4b19') +
    circle(239, 216, 2.3, '#9b4216') +
    circle(258, 215, 2.6, '#a04a1a') +
    circle(315, 205, 2.4, '#a04a1a') +
    circle(307, 214, 2.3, '#a04a1a') +
    circle(326, 215, 2.4, '#a04a1a')
  );
}
/** The muzzle while two paws push the cheeks together. */
const squeezed = (k, art) =>
  at(286, 222, 0, group(`scale(${n(1 - 0.17 * k)} ${n(1 + 0.08 * k)}) translate(-286 -222)`, art));
const skin =
  'M155 118 C202 83 293 71 341 103 C373 123 375 161 385 188 C409 238 377 281 314 291 C269 299 179 291 144 264 C103 245 110 194 136 166 C147 151 151 142 155 118Z';
/** What the beret has to hide: hair that no comb has ever got straight. */
const hair =
  path(
    'M150 140 C132 138 126 118 143 108 C134 101 138 87 150 81 C150 88 154 94 161 95 C160 84 171 74 184 74 C180 80 181 85 186 88 C196 81 214 77 236 79 L284 84 L286 126 Q197 73 150 140Z',
    '#a54410'
  ) + ink('M148 126 Q149 109 161 95 M171 108 Q174 96 186 88', '#8a360f', 3.4);
/** A point of the beret on the head. It is tipped at its near end and stays put at the far one. */
const onBeret = (s, x, y) => {
  const p = space(259, 99, s.cap, 259, 99).map(x, y);
  return space(368, 100, s.tip, 368, 100).map(p.x, p.y);
};
function head(s) {
  const droop = s.slump;
  const up = 6 * s.joy + 5 * s.squeeze;
  const face = at(
    s.yaw,
    s.pitch,
    0,
    oval(184 + 9 * s.squeeze, 216 - up, 18 + 4 * s.blush, 16 + 3 * s.blush, '#fc8c53') +
      oval(362 - 7 * s.squeeze, 214 - up, 14 + 3 * s.blush, 15 + 3 * s.blush, '#fc8c53') +
      eye(220, 172, -1, s) +
      eye(328, 170, 1, s) +
      glasses(s) +
      (s.squeeze ? squeezed(s.squeeze, mouth(s)) : mouth(s))
  );
  const whisker = path(
    'M145 201Q113 194 94 212Q116 203 145 201 M150 210Q108 219 103 240Q123 219 150 210 M375 201 Q397 189 416 200Q394 197 375 201 M377 208 Q401 208 411 224 Q393 214 377 208',
    '#833610'
  );
  const wool =
    group(
      pivot(s.stem, 264, 42),
      path('M265 46 C264 15 247 6 236 16 C218 33 254 35 265 46', paint('hat'))
    ) +
    path(
      'M144 131 C100 137 95 95 132 64 C172 30 220 26 264 41 C302 33 368 42 376 77 C386 117 348 119 330 110 C243 100 181 113 144 131Z',
      paint('hat')
    ) +
    path(
      'M108 101 C157 111 345 59 374 85 Q352 80 325 84 C225 90 163 131 137 131 Q111 130 108 101',
      paint('hatEdge')
    );
  const worn = group(pivot(s.cap, 259, 99), wool);
  const hat = s.tip ? hair + group(pivot(s.tip, 368, 100), worn) : worn;
  const ear =
    oval(137, 163 + droop * 16, 32, 31, paint('ear')) +
    oval(134, 165 + droop * 16, 21, 19, '#9b3c10');
  return (
    (s.perk ? at(-9 * s.perk, -6 * s.perk, 0, ear) : ear) +
    oval(366, 139 + droop * 15, 29, 30, paint('ear')) +
    oval(366, 143 + droop * 15, 18, 20, '#993e11') +
    path(skin, paint('fur')) +
    path('M150 140 Q197 73 286 126Q325 92 353 117Q336 88 281 81 L170 91 L133 133Z', '#a54410') +
    path(
      'M145 264 Q122 242 140 222 Q130 247 156 272 M375 258 Q391 233 377 220 Q397 239 375 258',
      '#b24511',
      'opacity=".54"'
    ) +
    hat +
    whisker +
    face
  );
}

function paddle(s) {
  const outline = 'M211 402 Q177 359 106 355 C29 350 -5 430 65 466 Q119 495 216 460Z';
  return group(
    pivot(s.tail, 197, 433),
    '<defs><clipPath id="te-tail">' +
      path(outline, '#000') +
      '</clipPath></defs>' +
      path(outline, paint('wood')) +
      '<g clip-path="url(#te-tail)" opacity=".37">' +
      ink(
        'M16 382 L164 478 M30 351 L198 461 M74 340 L212 430 M28 441 L106 330 M48 474 L133 350 M87 488 L165 368 M132 496 L198 393',
        '#ac7150',
        5
      ) +
      '</g>' +
      path('M50 447 Q82 484 162 464 L192 453 L180 469 Q84 496 50 447', '#532815', 'opacity=".3"')
  );
}

function foot(x, y, side, hip, s) {
  const knee = (side < 0 ? -1 : 1) * (s.dip * 0.75 + 4);
  const bend = side < 0 ? -9 : 9;
  return (
    path(
      `M ${hip.x - 43} ${hip.y - 48} Q${x - 32 + knee} ${y - 56} ${x - 26} ${y - 13} Q${x - 18} ${y + 3} ${x + 24} ${y - 6} Q${x + 32 + knee} ${y - 43} ${hip.x + 42} ${hip.y - 49}Z`,
      paint('leg')
    ) +
    group(
      pivot(bend * s.tuck, x, y - 10),
      path(
        `M${x - 29} ${y - 3} C${x - 38} ${y - 12} ${x - 20} ${y - 31} ${x - 3} ${y - 23} C${x + 12} ${y - 30} ${x + 34} ${y - 22} ${x + 35} ${y - 5} Q${x + 27} ${y + 3} ${x - 29} ${y - 3}`,
        paint('toe')
      ) +
        path(
          `M${x - 11} ${y - 1} Q${x - 16} ${y - 13} ${x - 3} ${y - 23} Q${x - 12} ${y - 10} ${x - 9} ${y - 1}`,
          '#55220a'
        )
    ) +
    // Still flat, the sole hides at the edge of the toes.
    fade(5 * s.toes, sole(x + 3, y + 3 - 8 * (1 - s.toes), side, 0.56 * s.toes))
  );
}

function torso(s, suit, farSleeve) {
  const scarf =
    path('M177 268 Q230 215 354 226 L366 251 C388 310 228 354 177 274Z', paint('bib')) +
    group(
      pivot(s.tie, 323, 295),
      path(
        'M315 293 Q279 309 291 361 Q326 354 326 307 Q324 353 371 358 Q378 306 331 292Z',
        paint('bib')
      ) + path('M323 299 L304 334 L321 316 L326 303 L351 335 L344 315Z', '#701617')
    ) +
    oval(317, 296, 15, 12, '#95221d');
  const vest =
    path('M187 388 Q185 458 239 465 Q334 475 386 416 L364 352Z', paint('leg')) +
    path(
      'M184 413 Q170 300 210 274 L343 254 C377 267 399 344 407 405 L340 444 L315 429 L279 452Z',
      '#8a400f'
    ) +
    path(
      'M179 397 C183 282 205 283 229 277 L345 253 Q397 286 407 399 Q382 417 341 438 L315 422 L276 444 Q205 422 179 397Z',
      paint('vest')
    ) +
    path('M219 292 Q236 321 278 346 L310 278Z', paint('cream')) +
    path(
      'M314 331 L315 420 L340 437 Q358 430 378 418 L379 412 L346 427 L321 414Z',
      '#ac5613',
      'opacity=".37"'
    ) +
    circle(325, 369, 7.4, '#602509') +
    circle(325, 401, 7.4, '#602509') +
    path('M193 357 Q194 396 234 412 L202 407 Q181 402 193 357', '#a65010');
  return suit.show(vest) + farSleeve + suit.show(scarf);
}

// A foreshortened two-link arm. Project the outside pole onto the elbow
// plane with some depth, including when a paw passes in front of a shoulder.
function elbow(a, b, side) {
  const x = b.x - a.x,
    y = b.y - a.y;
  const d2 = x * x + y * y,
    span = Math.sqrt(Math.max(0, 72 * 72 - d2 / 4));
  const px = side,
    py = 0.53;
  const towards = (px * x + py * y) / (d2 + 32 * 32);
  const mid = between(a, b, 0.5);
  return move(mid, (px - x * towards) * span * 0.86, (py - y * towards) * span * 0.86);
}
const heading = (a, b, cut = -180) => {
  const angle = Math.atan2(b.y - a.y, b.x - a.x) / rad;
  return angle < cut ? angle + 360 : angle;
};
function segment(a, b, r, s, color, cut) {
  const x = b.x - a.x,
    y = b.y - a.y,
    d = Math.hypot(x, y);
  return at(
    a.x,
    a.y,
    heading(a, b, cut),
    path(
      `M0 ${-r} C${0.4 * d} ${-r - 1} ${0.85 * d} ${-s} ${d} ${-s} A${s} ${s} 0 0 1 ${d} ${s} Q${d * 0.6} ${r + 1} 0 ${r} A${r} ${r} 0 0 1 0 ${-r}`,
      color
    )
  );
}
function arm(a, w, side, s, event, writing = false) {
  const e = elbow(a, w, side);
  if (!writing) {
    // Measured bend guides keep the wrist clear of the elbow through the
    // middle of the arc, even where a straight IK projection would flip.
    const u = side > 0 ? s.rightLift : s.leftLift;
    const arc = Math.sin(Math.PI * u);
    if (side > 0) {
      e.x = a.x + 52 + 5 * u - 12 * arc;
      e.y = a.y + 21 - 17 * u - 17 * arc * (1 - u);
    } else {
      e.x = a.x - 56 - 10 * u + 14 * arc;
      e.y = a.y + 35 - 41 * u - 17 * arc;
      if (s.highFive > 0) {
        e.x = mix(e.x, a.x - 61, s.highFive);
        e.y = mix(e.y, a.y + 2, s.highFive);
      }
      if (s.contact > 0) {
        const c = s.contact,
          swing = Math.sin(Math.PI * c);
        e.x += 5 * c - 9 * swing;
        e.y += -50 * c + 18 * swing;
      }
    }
    if (event === 'try_again') {
      // With the paws hanging, the elbows relax outward. On the way
      // back to the frames, keep each elbow on the outside of its wrist.
      const down = s.slump * (1 - u);
      e.x = mix(
        a.x + side * ((side < 0 ? 56 : 52) - 7 * down),
        a.x + side * 58 + 0.2 * (w.x - a.x),
        u
      );
      e.y = mix(a.y + mix(side < 0 ? 35 : 21, 57, down), a.y + 9 + 0.46 * (w.y - a.y), u);
      if (side > 0) {
        e.x = mix(e.x, a.x + 21, s.heart);
        e.y = mix(e.y, a.y + 54, s.heart);
        e.x = mix(e.x, a.x + 33, s.offer) - 8 * s.lower;
        e.y = mix(e.y, a.y + 53, s.offer) + 14 * s.extend - 9 * s.lower;
      }
    }
  }
  if (writing && side > 0) {
    // The elbow comes forwards over the page as the point travels to the
    // left eave. This guide keeps the wrist on the same side of the joint.
    e.x = (a.x + w.x) * 0.5 + 12 + 33 * ease((w.x - a.x + 115) / 140);
    e.y = a.y + Math.sqrt(76 ** 2 - (e.x - a.x) ** 2);
  }
  return sleeved(a, e, w, side);
}
// The cuts say where the angles of the two links start again from below.
function sleeved(a, e, w, side, cuts = []) {
  const sleeve = between(a, e, 0.54);
  const d = Math.hypot(sleeve.x - a.x, sleeve.y - a.y);
  const angle = heading(a, e, cuts[0]);
  const far = side > 0;
  const color = far ? '#9e4411' : '#c35c18';
  const cuff = at(
    a.x,
    a.y,
    angle,
    path(
      `M-8 -31 Q${d * 0.52} -34 ${d + 6} -32 C${d - 9} -17 ${d - 9} 15 ${d + 6} 32 Q${d * 0.48} 34 -8 32 C-42 28 -43 -27 -8 -31`,
      far ? '#efb86e' : paint('cream')
    ) +
      path(
        `M-8 32 Q${d * 0.35} 35 ${d + 6} 32 Q${d - 1} 24 ${d - 3} 13 Q${d * 0.25} 24 -25 22 Q-17 32 -8 32`,
        '#ba6b29',
        'opacity=".16"'
      )
  );
  return {
    upper: segment(a, e, 29, 25, color, cuts[0]) + cuff,
    lower: segment(e, w, 24.8, 20.5, far ? paint('backPaw') : paint('paw'), cuts[1]),
    e,
    w,
  };
}

// A closed paw reads from the knuckle side. Expose the pads only when
// Teodor opens his fingers and turns his wrist toward the viewer.
function paw(w, angle, spread, side = 1) {
  const open = clamp(spread);
  const digits = [
    [-16, -12, -35],
    [0, -19, -7],
    [16, -12, 28],
  ];
  const fingers =
    open === 0
      ? ''
      : digits
          .map(([x, y, a], i) => {
            const l = 7 + open * (i === 1 ? 10 : 8);
            return at(
              x * (0.66 + 0.34 * open),
              y * open - 6,
              a * open,
              oval(0, 0, 8 + 3 * open, l, paint('paw')) +
                oval(0, -5, 5.4 * open, 6.8 * open, paint('pad'))
            );
          })
          .join('');
  const thumb =
    open === 0
      ? ''
      : at(
          -10 - open * 17,
          4 - 9 * open,
          open * -27,
          oval(0, 0, 10, 14, paint('backPaw')) + circle(-1, -3, 5 * open, '#e48b35')
        );
  const palm =
    path(
      'M-24 -10 C-28 -29 1 -31 17 -18 Q30 -10 23 5 C20 15 11 20 1 21 Q-24 20 -24 -10',
      paint('backPaw')
    ) +
    path(
      'M-22 -13 C-37 -2 -22 14 -14 15 C-11 24 0 26 6 19 C14 21 22 14 20 7 Q18 -9 -1 -17Z',
      paint('paw')
    ) +
    fade(
      1 - open,
      path('M-14 15 Q-16 8 -11 4 Q-14 10 -14 15 M6 19 Q9 12 6 10 Q12 12 6 19', '#9a410f')
    );
  return at(
    w.x,
    w.y,
    angle,
    group(
      `scale(${side} 1)`,
      thumb +
        group(`scale(${1 + 0.075 * open} ${1 + 0.1 * open})`, palm) +
        fade(ramp(open, 0, 0.33), fingers) +
        (open > 0 ? oval(1, 3, 14 * open, 11 * open, paint('pad')) : '')
    )
  );
}

// The index fingertip is local (0,0). Its target travels with the rim.
function fingertip(w, angle, k, side = -1) {
  // Curl the index back into the fist on the way down. There is no
  // switch to a different hand when the contact ends.
  const length = 11 + 38 * ramp(k, 0, 0.83);
  const rot = mix(side < 0 ? 11 : -17, angle, k);
  return at(
    w.x,
    w.y,
    rot,
    path(
      `M-12 -4 C-11 -10 -12 ${-length} -5 ${-length - 3} Q8 ${-length - 9} 9 ${-length + 7} L6 -2 Z`,
      paint('paw')
    ) +
      fade(k, ink(`M-7 ${-length + 5} Q-6 ${-length - 1} 0 ${-length - 1}`, '#e9883e', 1.7)) +
      paw(point(0, 0), 0, 0, side) +
      fade(k, ink('M-9 -5 Q6 -13 16 -2', '#85320e', 2.4))
  );
}

// On landing the far paw settles first. The near forearm swings in,
// foreshortens and turns palm out towards the viewer for a high-five.
function highFive(w, s) {
  const h = s.highFive;
  const angle = mix(11, -16, h) + 6 * s.slap;
  const close = 1 + 0.64 * h + 0.12 * s.slap;
  const palm = move(w, -19 * h, -27 * h);
  const rays = [-114, -144, -178]
    .map((a, i) => {
      const r = 64 + s.burst * 27;
      return at(
        0,
        0,
        a,
        ink(
          `M${r} 0h${(i === 1 ? 20 : 13) * (1 - s.burst * 0.55)}`,
          i === 1 ? '#de6a25' : '#eea936',
          7.4
        )
      );
    })
    .join('');
  return at(
    palm.x,
    palm.y,
    0,
    fade(s.slap, rays) + group(`scale(${close})`, paw(point(0, 0), angle, ramp(h, 0.08, 0.73), -1))
  );
}

// Each index finger pushes under the outer quarter of the corresponding
// rim. The contact follows the glasses rather than a fixed point in space.
function reachForGlasses(s, skull, suit, base, side) {
  const near = side < 0;
  const amount = near ? s.leftLift : s.rightLift;
  const r = near ? 42.4 : 39.6;
  const rim = skull.map(
    (near ? 217 : 338) + s.yaw + side * r * Math.cos(0.53),
    (near ? 171 : 170) + s.pitch + s.frames + r * Math.sin(0.53)
  );
  const angle = near ? 19 : -16;
  const goal = space(rim.x, rim.y, angle).map(0, 49);
  let rest = between(base, near ? suit.map(131, 432) : suit.map(410, 421), s.slump);
  if (!near) {
    rest = between(rest, suit.map(319, 341), s.heart);
    rest = between(rest, suit.map(429, 321), s.offer);
    rest = move(rest, 22 * s.lower, 20 * s.lower - 18 * s.extend);
  }
  const arc = Math.sin(Math.PI * amount);
  const wrist = move(between(rest, goal, amount), -side * 13 * arc, 6 * arc);
  return { wrist, angle, amount, rim };
}

const roofStart = point(-63, -8),
  roofPeak = point(-8, -46),
  roofEnd = point(48, -8);

function drafting(t, s) {
  const lean = hold(t, 0.035, 0.224, 0.52, 0.708);
  const present = hold(t, 0.535, 0.683, 0.839, 0.976);
  const pageAngle = -5 + 6 * lean + 5 * present;
  const pitch = 0.96 - 0.11 * lean - 0.5 * present;
  const sheet = space(
    247 + s.x - 5 * lean + 14 * present,
    393 + s.dip - 8 * lean + 8 * present,
    pageAngle,
    0,
    0,
    pitch
  );
  const u = ramp(t, 0.19, 0.346),
    v = ramp(t, 0.359, 0.52);
  const stroke = u < 1 ? between(roofStart, roofPeak, u) : between(roofPeak, roofEnd, v);
  const approach = ramp(t, 0.038, 0.19),
    leave = ramp(t, 0.52, 0.684);
  const hover = point(66 + 17 * present, -10 - 90 * present);
  // A true pencil-point contact for both segments, including the pause
  // at the roof peak. The pen lifts from the paper on a separate return arc.
  const penLocal = move(
    between(hover, stroke, approach * (1 - leave)),
    0,
    -26 * arch(t, 0.047, 0.12, 0.19) - 30 * arch(t, 0.52, 0.59, 0.68)
  );
  const tip = sheet.map(penLocal.x, penLocal.y);
  const angle = -49 + 11 * lean + 6 * (v - u) - 11 * present + 2 * s.breath;
  const pencil = space(tip.x, tip.y, angle);
  const rightGrip = pencil.map(49, 0);
  const leftGrip = sheet.map(-99, -9);
  const paperHand = space(leftGrip.x, leftGrip.y, pageAngle, -99, -9, mix(pitch, 0.91, present));
  const leftWrist = paperHand.map(-118, 20),
    rightWrist = pencil.map(58, 27);
  const penHand = space(rightWrist.x, rightWrist.y, angle, 58, 27);
  return {
    sheet,
    pitch,
    unfold: hold(t, 0.554, 0.7, 0.831, 0.957),
    bounce: arch(t, 0.665, 0.703, 0.757),
    light: hold(t, 0.67, 0.769, 0.82, 0.894),
    pencil,
    leftGrip,
    rightGrip,
    stroke,
    u,
    v,
    ink: 1 - ramp(t, 0.83, 0.975),
    leftWrist,
    rightWrist,
    penHand,
    paperHand,
  };
}

// A paper model hinged along the bottom of the blueprint's front elevation.
// The page pitches towards the viewer as the front swings up and the side
// panel unfolds behind it. Project the card back into the sheet's coordinates.
function cottage({ pitch, unfold, bounce, light }) {
  if (unfold === 0) return '';
  const angle = (unfold * Math.PI) / 2 + bounce * 0.12;
  const yaw = 0.49 * unfold;
  const across = point(Math.cos(yaw), Math.sin(yaw));
  const depth = point(across.y, -across.x);
  const up = point(
    depth.x * Math.cos(angle),
    depth.y * Math.cos(angle) - (Math.sin(angle) * Math.sqrt(1 - pitch * pitch)) / pitch
  );
  const spread = ease(unfold / 0.88);
  const height = 1 + 0.22 * unfold;
  const project = (x, d, h) =>
    point(
      -8 + x * across.x + d * depth.x * spread + h * up.x * height,
      34 - 10 * spread + x * across.y + d * depth.y * spread + h * up.y * height
    );
  const polygon = (fill, ...corners) =>
    path('M' + corners.map((p) => xy(project(...p))).join(' L') + 'Z', fill);
  const panel = (x, d, h, side, art) => {
    const axis = side ? point(depth.x * spread, depth.y * spread) : across;
    return group(
      `matrix(${axis.x} ${axis.y} ${-up.x * height} ${-up.y * height} ${xy(project(x, d, h))})`,
      art
    );
  };
  const pane = (x, y, start) =>
    at(
      x,
      y,
      0,
      path('M-9 -10H9V10H-9Z', '#fff7cf') +
        path('M-7 -8H7V8H-7Z', '#21657b') +
        fade(ramp(light, start, start + 0.38), path('M-5 -6H5V6H-5Z', '#ffae31')) +
        ink('M-7 0H7M0 -8V8', '#fcf1c0', 1.8) +
        ink('M-10 10H10', '#996949', 2.4)
    );
  const walls =
    panel(
      42,
      0,
      0,
      true,
      path('M0 0H48V-49H0Z', '#de8b38') + path('M0 -49H48V-36H0Z', '#b96529') + pane(23, -22, 0.62)
    ) +
    panel(
      0,
      0,
      0,
      false,
      path('M-42 0H42V-48L0 -80L-42 -48Z', '#ffdf92') +
        path('M-42 -40L0 -70L42 -40V-47L0 -80L-42 -47Z', '#dc9045') +
        path('M-42 -4H42V0H-42Z', '#f4bd63') +
        path('M-11 0V-22A11 11 0 0 1 11 -22V0Z', '#fff6cf') +
        path('M-8.5 0V-21A8.5 8.5 0 0 1 8.5 -21V0Z', '#ab4028') +
        circle(5, -11, 1.8, '#ffec92') +
        pane(-27, -22, 0) +
        pane(27, -22, 0.31) +
        circle(0, -49, 9, '#fff7ce') +
        circle(0, -49, 6.6, '#21657b') +
        ink('M-6 -49H6M0 -55V-43', '#fff7ce', 1.8)
    );
  const roof =
    polygon('#fa7745', [-55, 0, 42], [0, 0, 80], [0, 53, 80], [-55, 53, 42]) +
    polygon('#c84326', [0, 0, 80], [55, 0, 42], [55, 53, 42], [0, 53, 80]) +
    [13, 28, 43]
      .map((x) =>
        ink(
          'M' +
            xy(project(x, 1, 80 - (x * 38) / 55)) +
            ' L' +
            xy(project(x, 52, 80 - (x * 38) / 55)),
          '#f47b41',
          2.5
        )
      )
      .join('') +
    panel(
      0,
      0,
      0,
      false,
      ink('M-55 -42L0 -80L55 -42', '#983024', 10) + ink('M-55 -44L0 -82L55 -44', '#f55b33', 7.5)
    );
  const chimney = panel(
    -22,
    34,
    65,
    false,
    path('M-6 10V-19H6V10Z', '#ba5433') + path('M-9 -16H9V-22H-9Z', '#fff3d4')
  );
  const shade = fade(
    0.27 * unfold,
    polygon('#112e50', [-47, 0, 0], [56, 0, 0], [62, 56, 0], [-46, 54, 0])
  );
  return fade(ramp(unfold, 0, 0.24), shade + chimney + walls + roof);
}

function blueprint(p) {
  const grid =
    Array.from({ length: 11 }, (_, i) => 'M' + (i * 18 - 90) + ' -63v126').join(' ') +
    ' M-96 -45H100 M-96 -27H100 M-96 -9H100 M-96 9H100 M-96 27H100 M-96 45H100';
  const roof =
    p.u < 1
      ? `M${xy(roofStart)} L${xy(p.stroke)}`
      : `M${xy(roofStart)} L${xy(roofPeak)} L${xy(p.stroke)}`;
  return p.sheet.show(
    path(
      'M-108 -65 Q-32 -62 39 -66 Q70 -69 91 -65 Q106 -61 105 -46 L102 52 Q109 69 93 71 L-104 70 Q-115 70 -114 54Z',
      '#66300a',
      'opacity=".19"'
    ) +
      path(
        'M-101 -70 Q-28 -65 41 -69 C84 -71 100 -73 102 -58 L101 61 C100 42 87 60 81 63 Q-22 60 -103 64Z',
        paint('paper')
      ) +
      path('M-101 -66 Q-98 -71 -89 -69 L-86 63 L-104 64Z', '#225691') +
      ink(grid, '#a8defa', 0.9, 'opacity=".32"') +
      ink('M-82 -54 Q-32 -51 53 -55 L90 -55 L89 50 H-82Z', '#aadaef', 1.45, 'opacity=".82"') +
      fade(
        1 - ramp(p.unfold, 0, 0.32),
        ink(
          'M-50 -16 V34 H34 V-16 M-66 35H70 M-17 32 V9 Q-9 -4 0 9 V33 M-40 1 h14v13h-14Z M10 1h14v13H10Z',
          '#f4f9e9',
          3.3
        ) +
          ink(
            'M-63 -8 L-8 -46 L48 -8 M-8 -49 V-35 M-57 -9H45',
            '#c3e8fa',
            2,
            'stroke-dasharray="4 5" opacity=".8"'
          ) +
          oval(-8, -15, 8.5, 8.5, 'none', 'stroke="#f1faf3" stroke-width="2.7"') +
          ink('M-16 -15H0 M-8 -23V-7', '#f4f9e9', 1.8) +
          (p.u > 0 ? fade(p.ink, ink(roof, '#fffdf3', 5)) : '')
      ) +
      ink('M57 17H80 M57 24H73 M57 31H82', '#f4f9e9', 1.8) +
      path('M-111 -57 Q-110 -77 -91 -70 L-93 56 Q-91 70 -105 67 Q-116 65 -114 52Z', paint('curl')) +
      oval(-102, -68, 11, 5.4, '#2367ab') +
      oval(-103, -67, 6, 2.1, '#153e79') +
      path(
        'M90 47 Q113 48 107 62 Q104 71 91 67 L-93 67 Q-102 65 -100 58 Q-98 53 -88 54 Q12 51 90 47',
        paint('curl')
      ) +
      oval(99, 58, 8, 9, '#285995') +
      path('M98 60 Q89 55 95 51 Q103 47 106 54 Q97 50 98 60', '#77c1f3') +
      cottage(p)
  );
}

function paperGrip(p) {
  // The heel sits behind the rolled edge. Three curled digits cross it,
  // and a thumb presses the front face of the sheet.
  return p.paperHand.show(
    path('M-115 -9 Q-82 -26 -80 -9 Q-76 9 -114 13Z', '#112f53', 'opacity=".21"') +
      path(
        'M-116 -16 C-110 -24 -94 -26 -85 -17 Q-79 -12 -86 -4 Q-92 0 -103 1 L-101 20 Q-122 32 -134 13 Q-143 -8 -116 -16',
        paint('paw')
      ) +
      path('M-111 -11 Q-98 -21 -86 -15 Q-79 -10 -86 -5 Q-94 1 -104 1Z', '#d56b23') +
      path(
        'M-129 -9 Q-136 -6 -135 2 C-141 9 -139 18 -133 20 Q-134 29 -123 30 C-115 33 -102 26 -108 17 Q-102 12 -107 5 C-101 -6 -115 -15 -129 -9',
        paint('paw')
      ) +
      ink('M-132 2 Q-116 -2 -108 6 M-132 14 Q-119 11 -109 18', '#88320d', 2.2)
  );
}

function pencilGrip(p) {
  const wood = 'M0 0 L19 -8 L22 -2 L19 7Z';
  return (
    p.penHand.show(
      path('M36 -12 C53 -26 81 -13 83 9 C89 27 68 45 45 31 Q18 17 36 -12', paint('paw'))
    ) +
    p.pencil.show(
      path(wood, '#ffd895') +
        path('M0 0 L8 -3 L8 3Z', '#3c2630') +
        path('M19 -8 H99 V8 H19 L23 3 L19 0 L23 -4Z', paint('lacquer')) +
        path('M19 -8 H96 V-3 H22Z', '#ffe983') +
        path('M94 -8 H107 Q118 -7 118 0 Q118 8 107 8 H94Z', '#e4584b') +
        path('M90 -8 H101 V8 H90Z', '#f7ce9e') +
        ink('M93 -6V7 M98 -6V7', '#ca976a', 1.3)
    ) +
    p.penHand.show(
      path('M44 -5 C35 -9 36 -20 47 -21 Q64 -22 72 -14 Q80 -4 67 5 Q62 7 55 3Z', '#c7611e') +
        path('M43 13 Q30 11 32 1 Q33 -6 47 -6 Q65 -3 65 6 C65 16 53 18 43 13', paint('paw')) +
        path('M33 1 Q39 -7 54 -3 Q38 -1 33 5', '#dc7830') +
        ink('M35 9 Q46 19 59 14 M43 22 Q55 29 66 20 M63 -14 Q68 -11 68 -6', '#85320c', 2.15)
    )
  );
}

const scale = 0.925;
function acting(event, t, take, gaze) {
  const pulse = (a, b, c) => arch(t, a, b, c);
  const stay = (a, b, c, d) => hold(t, a, b, c, d);
  const sin = (freq = 1, phase = 0) => Math.sin((t * freq + phase) * tau);
  const breath = sin() * stay(0, 0.15, 0.82, 1);
  const s = {
    breath,
    x: 0,
    dip: 1.55 * breath,
    lift: 0,
    tuck: 0,
    turn: 0,
    nod: 0,
    tilt: -9,
    cap: -0.5 * breath,
    worry: 0,
    frown: 0,
    slump: 0,
    heart: 0,
    startle: 0,
    offer: 0,
    palm: 0,
    extend: 0,
    lower: 0,
    stem: 0,
    tie: 1.9 * breath,
    tail: 1.85 * breath,
    blink: 0,
    leftWink: 0,
    rightWink: 0,
    yaw: 0,
    pitch: 0,
    lookX: 0,
    lookY: 0,
    brow: 0,
    frames: 0,
    open: 0.23,
    gasp: 0,
    purse: 0,
    surprise: 0,
    thought: 0,
    leftLift: 0,
    rightLift: 0,
    wave: 0,
    contact: 0,
    highFive: 0,
    lid: 0,
    sleepy: 0,
    blush: 0,
    perk: 0,
    glint: 0,
    sweep: 0,
    joy: 0,
    grief: 0,
    wince: 0,
    small: 0,
    squeeze: 0,
    tip: 0,
    shrug: 0,
    toes: 0,
  };
  if (event === 'signature') {
    const study = stay(0.064, 0.196, 0.521, 0.69),
      inspect = pulse(0.49, 0.572, 0.687);
    const proud = stay(0.595, 0.705, 0.779, 0.953);
    const trace = ramp(t, 0.19, 0.52);
    s.x = -5 * study + 3 * proud + 4 * study * trace;
    s.dip += 8 * study + 4 * inspect - 1.6 * proud;
    s.turn = 3 * study - 2 * proud;
    s.nod = 6 * study + 4 * inspect;
    s.tilt += 13 * study - 5 * study * trace - 6.2 * proud;
    s.yaw = study * (-17 + 20 * trace) - 6 * proud;
    s.pitch = 5.8 * study - 2 * proud;
    s.lookX = stay(0.017, 0.168, 0.52, 0.65) * (-0.96 + 1.23 * ramp(t, 0.168, 0.5)) - 0.55 * proud;
    s.lookY = stay(0.012, 0.13, 0.61, 0.746) * 1.25 - 0.27 * proud;
    s.thought = 0.62 * study;
    s.purse = 0.7 * study;
    s.brow = -6 * inspect - 2 * proud + 2 * study;
    s.frames = 3.5 * study;
    s.open += 0.74 * proud - 0.17 * study;
    s.gasp = 0.86 * pulse(0.539, 0.63, 0.706);
    s.cap += -1.6 * inspect + 1.8 * proud;
    s.tie += -6 * study + 4 * proud;
    s.tail += 4 * study - 5 * proud;
    s.blink = Math.max(
      pulse(0.047, 0.069, 0.096),
      pulse(0.553, 0.574, 0.602),
      pulse(0.865, 0.885, 0.915)
    );
  } else if (event === 'welcome') {
    const wind = pulse(0.014, 0.127, 0.267);
    const hi = stay(0.115, 0.36, 0.71, 0.936);
    const glance = stay(0.014, 0.125, 0.246, 0.432);
    const wave = sin(take === 1 ? 4 : take === 2 ? 3 : 5.25, -0.11);
    s.x = -5 * hi + 4 * wind;
    s.turn = -3 * hi;
    s.tilt -= (take === 2 ? 3.5 : 7) * hi - 6 * wind + 1.25 * wave * hi;
    s.dip += 6 * wind + 3 * pulse(0.748, 0.845, 0.967);
    s.lookX = -0.64 * glance + 0.19 * hi;
    s.yaw = -6 * glance;
    s.frames = wind;
    s.cap += 1.9 * pulse(0.12, 0.25, 0.38) - 2 * hi;
    s.blink = Math.max(pulse(0.09, 0.132, 0.178), pulse(0.742, 0.782, 0.841));
    s.brow = -4 * hi;
    s.open += 0.62 * hi;
    s.tail += 5 * hi * sin(1.7, 0.58);
    s.tie += 6 * hi * wave;
    s.rightLift = hi;
    s.wave = hi * wave;
    if (take === 2) s.leftLift = 0.7 * stay(0.23, 0.44, 0.67, 0.835);
    if (take === 3) s.nod = 5 * pulse(0.25, 0.32, 0.49);
  } else if (event === 'try_again') {
    // Notice the miss, lose heart, then lift the spectacles and meet the
    // learner's gaze again. Let the expression lead the shoulders.
    const startle = pulse(0.002, 0.066, 0.153);
    const sink = stay(0.064, 0.239, 0.447, 0.72);
    const settle = pulse(0.149, 0.248, 0.347);
    const breathIn = pulse(0.397, 0.493, 0.639);
    const refocus = stay(0.517, 0.707, 0.816, 0.986);
    const nod = pulse(0.71, 0.801, 0.907);
    const reverse = take === 2 ? -1 : 1;
    const shake = take === 3 ? 9 * (pulse(0.2, 0.284, 0.371) - pulse(0.345, 0.437, 0.54)) : 0;
    s.worry = stay(0.008, 0.144, 0.579, 0.765);
    s.frown = stay(0.073, 0.178, 0.548, 0.725);
    s.slump = sink;
    s.startle = startle;
    s.open += 0.21 * refocus - 0.19 * s.frown;
    s.blink = Math.max(pulse(0.112, 0.147, 0.207), pulse(0.559, 0.61, 0.68));
    s.brow = -6 * startle + 3.1 * s.worry + 0.75 * settle;
    s.heart = take === 2 ? stay(0.082, 0.27, 0.754, 0.963) : 0;
    s.frames = 16 * stay(0.064, 0.292, 0.595, 0.686) + 2.4 * settle - 1.6 * nod;
    s.x = -7 * startle - 4 * sink + 4 * nod;
    s.dip += -7 * startle + 11 * sink + 4 * settle - 3 * breathIn + 6 * nod;
    s.turn = reverse * (-2 * startle + 1.6 * sink - 2 * refocus);
    s.tilt +=
      3 * startle +
      (take === 2 ? 3 : 12) * sink +
      reverse * (2 * settle - 2 * refocus + 4 * nod) +
      0.41 * shake;
    s.nod = -5 * startle + 18 * sink + 5 * settle - 2 * breathIn - 3 * refocus + 6 * nod;
    s.yaw = -9 * sink + shake;
    s.pitch = 6 * sink - 3 * startle + 2 * nod;
    s.lookX =
      -0.43 * startle - reverse * 0.57 * stay(0.091, 0.236, 0.32, 0.49) + (0.39 * shake) / 9;
    s.lookY = -0.28 * startle + 1.05 * stay(0.081, 0.223, 0.48, 0.625) - 0.19 * refocus;
    s.stem = 12 * startle - 18 * settle + 6 * refocus;
    s.cap += -3 * startle + 4 * settle - 2 * breathIn + 2.7 * nod;
    s.tie += 9 * startle - 9 * settle + 6 * nod;
    s.tail += 6 * startle - 4.1 * sink + 6 * refocus - 5 * nod;
    s.leftLift = stay(0.436, 0.57, 0.694, take === 3 ? 0.894 : 0.843);
    s.rightLift = take === 2 ? 0 : stay(0.468, 0.584, 0.694, take === 3 ? 0.782 : 0.873);
    if (take === 3) {
      s.offer = stay(0.699, 0.823, 0.866, 0.988);
      s.palm = stay(0.782, 0.842, 0.878, 0.977);
      // Lift over the elbow, turn the palm out, then arc under on the return.
      s.extend = pulse(0.704, 0.762, 0.823);
      s.lower = pulse(0.866, 0.929, 0.988);
    }
  } else if (event === 'correct') {
    const think = stay(0.082, 0.308, 0.461, 0.653);
    const aha = pulse(0.465, 0.624, 0.81);
    const bend = pulse(0.086, 0.308, 0.568);
    s.contact = think;
    s.frames = 2.3 * stay(0.005, 0.238, 0.286, 0.406) - 2 * pulse(0.289, 0.411, 0.584);
    s.x = -6 * think + 3 * aha;
    s.turn = 2.5 * think - 2.6 * aha;
    s.dip += 5 * bend + 4 * pulse(0.699, 0.805, 0.929);
    s.tilt += 7 * think - 5.8 * aha;
    s.nod = 3 * bend - 3 * aha;
    s.lookY = 0.25 * think - 0.19 * aha;
    s.lookX = -0.4 * think - 0.42 * aha;
    s.surprise = 0.8 * think;
    s.brow = think - 4 * aha;
    s.thought = 0.24 * think;
    s.open += 0.76 * aha - 0.2 * think;
    s.blink = Math.max(pulse(0.068, 0.102, 0.164), stay(0.409, 0.452, 0.625, 0.7));
    s.tail += 4 * bend - 6 * aha;
    if (take === 2) {
      s.rightLift = 0.58 * aha;
      s.tilt += 5 * bend;
    }
    if (take === 3) {
      s.rightLift = 0.91 * aha;
      s.tilt -= 4 * aha;
    }
  } else if (event === 'lesson_complete') {
    const jump = (a, b) => {
      const u = clamp((t - a) / (b - a));
      return 4 * u * (1 - u);
    };
    const load = pulse(0.068, 0.209, 0.31);
    const air = jump(0.308, 0.536);
    const land = pulse(0.536, 0.583, 0.722);
    const second = take === 3 ? jump(0.635, 0.804) : 0;
    const up = stay(0.196, 0.354, 0.489, 0.707);
    const cheer = stay(0.26, 0.356, 0.493, 0.627);
    s.lift = (take === 2 ? 0 : 42 * air) + 24 * second;
    s.tuck = take === 2 ? 0 : air + second;
    s.dip += 21 * load + 16 * land - 3 * pulse(0.59, 0.708, 0.79) + 6 * pulse(0.804, 0.844, 0.9);
    s.x = -4 * load + 5 * air - 2 * land;
    s.turn = -2.4 * air + 3 * land;
    s.nod = 6 * load - 4 * air + 6 * land;
    s.tilt += 10 * load - 3 * air + 7 * land - 4 * pulse(0.612, 0.78, 0.95);
    s.blink = Math.max(pulse(0.145, 0.208, 0.282), cheer, pulse(0.778, 0.829, 0.906));
    s.open += 0.75 * up + 0.25 * second;
    s.pitch = -4 * air + 4 * land;
    s.lookY = -0.8 * up;
    s.cap += 4 * load - 2 * air + 4 * land - 2 * pulse(0.58, 0.68, 0.79);
    s.brow = -5 * up;
    s.tie += 12 * load - 22 * air + 11 * land;
    s.tail += 7 * load - 14 * air + 5 * land;
    s.rightLift = up + (take === 3 ? 0.48 * pulse(0.602, 0.728, 0.898) : 0);
    s.leftLift =
      stay(0.221, 0.376, 0.493, 0.728) + (take === 3 ? 0.45 * pulse(0.596, 0.748, 0.964) : 0);
    s.wave = 0.5 * up;
    if (take === 2) s.wave += 0.8 * up * sin(3);
    if (take === 1) {
      s.leftLift = stay(0.221, 0.376, 0.493, 0.634);
      const five = stay(0.633, 0.755, 0.807, 0.973);
      const windup = pulse(0.542, 0.649, 0.746);
      s.highFive = five;
      s.slap = pulse(0.726, 0.766, 0.832);
      s.burst = ramp(t, 0.723, 0.832);
      s.x += 6 * windup - 10 * five;
      s.turn += 2 * windup - 3 * five;
      s.nod += 4 * windup - 4 * five;
      s.tilt += 6 * windup - 4 * five;
      s.cap += 2 * five + 2 * s.slap;
      s.open += 0.8 * five;
      s.lookX = -0.65 * windup + 0.1 * five;
      s.lookY += 0.66 * windup;
      s.tie += 9 * five - 12 * s.slap;
      s.tail += 10 * windup - 8 * five;
      s.blink = Math.max(pulse(0.145, 0.208, 0.282), cheer);
      s.leftWink = stay(0.736, 0.766, 0.809, 0.872);
    }
  } else if (isPresence(event)) {
    const { mouth, stress, sway, hand, blink, glance, rise } = presence(event, t, gaze);
    s.open = mouth(0.23, 0.05, 1);
    s.nod = 5 * stress + 1.5 * breath - 3 * rise;
    s.tilt += 3 * sway + 2 * glance;
    s.x = 3 * sway;
    s.turn = 1.2 * sway;
    s.blink = blink;
    s.brow = -4 * stress;
    s.lookX = glance;
    s.lookY = -0.9 * rise;
    s.pitch = -6 * rise;
    s.yaw = 9 * glance;
    s.tail += 5 * sway;
    s.tie += 3 * sway;
    s.rightLift = 0.34 * hand;
  } else {
    const scan = stay(0.06, 0.274, 0.427, 0.75);
    s.blink = Math.max(pulse(0.193, 0.221, 0.263), pulse(0.636, 0.66, 0.702));
    s.lookX = -0.95 * scan + 0.52 * pulse(0.52, 0.707, 0.909);
    s.lookY = -0.49 * scan;
    s.yaw = -9 * scan;
    s.brow = -3 * scan;
    s.x = -4 * scan;
    s.nod = 2 * breath;
    s.tilt += 6 * pulse(0.277, 0.505, 0.878);
    s.tail += 4 * stay(0.084, 0.294, 0.668, 0.88) * sin(2.2);
  }
  return s;
}

/** The frames of the body and the head. */
const stand = (s) => ({
  suit: space(276 + s.x, 429 + s.dip - s.lift, s.turn, 276, 429),
  skull: space(253 + s.x + s.turn * 1.65, 180 + s.dip + s.nod - s.lift, s.tilt, 255, 180),
});

function layout(event, t, take, gaze) {
  const s = acting(event, t, take, gaze);
  const { suit, skull } = stand(s);
  const draftingPose = event === 'signature' ? drafting(t, s) : null;
  const leftShoulder = suit.map(182, 322);
  const rightShoulder = draftingPose ? suit.map(352, 306) : suit.map(358, 309);
  const l = s.leftLift,
    r = s.rightLift;
  let left = suit.map(180, 383),
    right = suit.map(377, 368);
  if (event === 'try_again' && (s.slump > 0 || l > 0 || r > 0 || s.heart > 0 || s.offer > 0)) {
    const near = reachForGlasses(s, skull, suit, left, -1);
    const far = reachForGlasses(s, skull, suit, right, 1);
    return {
      s,
      suit,
      skull,
      leftShoulder,
      rightShoulder,
      left: near.wrist,
      right: far.wrist,
      near,
      far,
    };
  }
  if (l > 0)
    left = move(
      between(left, point(105, 241 - s.lift), l),
      -49 * Math.sin(Math.PI * l),
      22 * Math.sin(Math.PI * l)
    );
  if (r > 0)
    right = move(
      between(right, point(425, 242 - s.lift), r),
      51 * Math.sin(Math.PI * r) + 10 * s.wave,
      19 * Math.sin(Math.PI * r) * (1 - r) - 4 * s.wave
    );
  if (s.highFive > 0) {
    const h = s.highFive;
    left = move(between(left, point(136, 266), h), 15 * Math.sin(Math.PI * h), -5 * s.slap);
  }
  if (s.contact > 0) {
    const press = s.contact;
    const touch = skull.map(178 + s.yaw, 188 + s.pitch + s.frames);
    const touchWrist = space(touch.x, touch.y, 19).map(0, 49);
    left = move(
      between(left, touchWrist, press),
      -18 * Math.sin(press * Math.PI),
      -18 * Math.sin(press * Math.PI)
    );
  }
  if (draftingPose) {
    left = draftingPose.leftWrist;
    right = draftingPose.rightWrist;
  }
  return { s, suit, skull, leftShoulder, rightShoulder, left, right, draftingPose };
}

const world = (p) => point(250 + scale * (p.x - 250), 506 + scale * (p.y - 506));
export function teodorLift(event, t, take = 1) {
  return acting(event, t, take).lift * scale;
}

/** The same expression weights and grip positions used in the retry drawing. */
export function teodorRetry(t, take = 1) {
  const { s, near, far } = layout('try_again', t, take);
  const contact = (hand) =>
    hand?.amount === 1
      ? {
          rim: world(hand.rim),
          finger: world(space(hand.wrist.x, hand.wrist.y, hand.angle).map(0, -49)),
        }
      : null;
  return {
    worry: s.worry,
    frown: s.frown,
    blink: s.blink,
    slump: s.slump,
    glasses: s.frames,
    gazeY: s.lookY,
    left: contact(near),
    right: contact(far),
  };
}

export function teodorContact(t) {
  const { draftingPose: p, left, right } = layout('signature', t, 1);
  return {
    left: { wrist: world(left), grip: world(p.paperHand.map(-99, -9)), paper: world(p.leftGrip) },
    right: { wrist: world(right), grip: world(p.penHand.map(49, 0)), pencil: world(p.rightGrip) },
    tip: world(p.pencil.map(0, 0)),
    ink: world(p.sheet.map(p.stroke.x, p.stroke.y)),
    drawing: t >= 0.19 && t <= 0.52,
    fold: p.unfold,
    light: p.light,
  };
}

const legs = (s, suit) =>
  foot(351 + s.x * 0.11 - 11 * s.tuck, 503 - s.lift - 14 * s.tuck, 1, suit.map(334, 448), s) +
  foot(210 + s.x * 0.11 + 18 * s.tuck, 506 - s.lift - 9 * s.tuck, -1, suit.map(242, 448), s);
const onStage = (art) => group(`translate(250 506) scale(${scale}) translate(-250 -506)`, art);

// What he does while the learner works on an exercise, and how he feels after the answer. An act
// starts from the resting pose of the same phase, and `on` brings in what it adds. He takes his props
// from behind his back. They are placed in the frames of the body and the head, so nothing loses
// touch while he sways.

/**
 * The pose of each act. The groups (body, lean, face, lids, glasses, mouth and loose) are added to
 * the resting pose. `look` is where the prop is, and `glance` turns the eyes from there to the
 * learner. All other numbers move the props.
 */
function doing(act, t) {
  const pulse = (a, b, c) => arch(t, a, b, c);
  const stay = (a, b, c, d) => hold(t, a, b, c, d);
  const sin = (freq = 1, phase = 0) => Math.sin((t * freq + phase) * tau);
  const blinks = (...at) => Math.max(...at.map((b) => pulse(b - 0.028, b, b + 0.03)));
  if (act === 'read') {
    // Three lines and a page. He reads from his left to his right, for us the other way round.
    // The new page has a surprise, and he has to tell somebody.
    const line = (a) => ramp(t, a + 0.11, a + 0.14) - ramp(t, a, a + 0.11);
    const along = line(0) + line(0.14) + line(0.28) + ramp(t, 0.6, 0.66) - ramp(t, 0.42, 0.46);
    const news = pulse(0.55, 0.63, 0.74);
    const tell = stay(0.68, 0.76, 0.87, 0.97);
    return {
      leaf: ramp(t, 0.45, 0.6),
      pinch: stay(0.4, 0.45, 0.52, 0.62),
      push: stay(0.7, 0.79, 0.87, 0.95),
      look: point(0.6 + 1.2 * along, 1.3 - 0.5 * news),
      glance: tell,
      blink: blinks(0.435, 0.68),
      body: { dip: 3 - 3 * tell, nod: 8 - 5 * news - 8 * tell, tilt: 6 - 3 * tell + 1.2 * along },
      lean: { x: 3 * along },
      face: { brow: -5 * news - 3 * tell, lid: 0.38 * (1 - tell) * (1 - 0.8 * news) },
      glasses: { frames: 10 * ramp(t, 0.04, 0.42) * (1 - ramp(t, 0.8, 0.85)) },
      mouth: { open: 0.75 * tell - 0.18, gasp: 0.7 * news, purse: 0.4 * (1 - tell) },
      loose: { cap: 2 * news - 2 * tell, tail: 6 * news + 4 * sin(2) * tell, tie: 3 * sin() },
    };
  }
  if (act === 'listen') {
    // Music can be measured too: his ruler is the metronome, and the tail slaps every beat. Then the
    // best bit makes him dance, and he hopes that nobody saw it.
    const tick = sin(2);
    const beat = (0.5 + 0.5 * sin(4)) ** 2;
    const love = stay(0.3, 0.39, 0.7, 0.79);
    const dance = love * sin(4, 0.1);
    const shy = stay(0.74, 0.82, 0.93, 1);
    return {
      love,
      ruler: tick + 0.5 * dance,
      look: point(0.75 + 0.15 * tick, -0.1),
      glance: Math.max(0.15, shy),
      blink: Math.max(love, blinks(0.16, 0.89)),
      body: { dip: (3 + 5 * love) * beat, nod: (2 + 5 * love) * beat - 5 * love - 3 * shy },
      lean: { x: 2 * tick + 9 * dance, tilt: 6 * dance + 3 * love, turn: 2.5 * dance },
      face: { brow: -4 * love - 3 * shy, thought: 0.5 - 0.5 * love, blush: 0.6 * love + 1.2 * shy },
      mouth: { open: 0.7 * love + 0.2 * shy - 0.16, purse: 0.6 - 0.6 * love },
      loose: { stem: 9 * dance, tail: 1 - 6 * sin(4, 0.12), tie: 2 * tick + 6 * dance },
    };
  }
  if (act === 'build') {
    // DOM, a house. He sets the missing block straight by eye, lowers it into the gap and presses
    // it home. The others jump, and he moves one of them that has never stood crooked.
    const check = stay(0.06, 0.13, 0.26, 0.33);
    const press = pulse(0.44, 0.52, 0.6);
    const oops = pulse(0.51, 0.56, 0.66);
    const fuss = stay(0.6, 0.67, 0.75, 0.82);
    const proud = stay(0.7, 0.78, 0.88, 0.96);
    return {
      down: ramp(t, 0.3, 0.5) * (1 - ramp(t, 0.9, 1)),
      askew: 6 * pulse(0.15, 0.21, 0.28) - 9 * pulse(0, 0.1, 0.19),
      rock: stay(0.505, 0.52, 0.53, 0.66) * sin(12),
      nudge: fuss * sin(10, 0.2),
      press,
      fuss,
      look: point(-0.1 - 0.75 * fuss, 1.2),
      glance: Math.max(0.1, proud),
      blink: blinks(0.65, 0.9),
      body: { dip: 4 + 8 * press - 4 * proud + 5 * fuss, nod: 6 + 5 * press - 8 * proud },
      lean: { tilt: 5 - 9 * check + 3 * press - 4 * fuss, turn: -1.5 * fuss },
      face: { brow: -3 * proud - 2 * check - 6 * oops, thought: 0.8 * check, blush: proud },
      lids: { leftWink: check, lid: 0.2 * (1 - proud) * (1 - check) * (1 - oops) },
      mouth: { open: 0.7 * proud - 0.18, gasp: 0.8 * oops, purse: 0.8 * check + 0.5 * fuss },
      loose: { cap: 3 * press - 2 * proud, tail: 7 * press - 6 * proud, tie: 6 * press },
    };
  }
  if (act === 'match') {
    // It does not fit at first. He shuts one eye, turns the piece straight, and then it clicks. That
    // he has to show to somebody.
    const near = ramp(t, 0.12, 0.27) - 0.5 * pulse(0.27, 0.31, 0.38);
    const bump = pulse(0.25, 0.28, 0.35);
    const aim = stay(0.33, 0.39, 0.46, 0.51);
    const joy = stay(0.55, 0.63, 0.82, 0.9);
    const apart = ramp(t, 0.86, 0.99);
    const click = pulse(0.525, 0.555, 0.67);
    return {
      gap: mix(74 - 57 * near - 17 * ramp(t, 0.46, 0.54), 74, apart),
      skew: mix(17 - 17 * ramp(t, 0.35, 0.47), 17, apart) - 5 * bump,
      spark: ramp(t, 0.525, 0.67),
      click,
      joy,
      // From one piece to the other and back.
      look: point(0.8 * stay(0.02, 0.05, 0.08, 0.11) - 0.8 * pulse(0.08, 0.12, 0.17), 1.05),
      glance: Math.max(0.1, stay(0.58, 0.66, 0.8, 0.88)),
      blink: Math.max(blinks(0.29, 0.92), stay(0.66, 0.69, 0.74, 0.77)),
      body: { dip: 3 + 5 * pulse(0.42, 0.5, 0.56) - 9 * pulse(0.52, 0.58, 0.68), nod: 6 - 9 * joy },
      lean: { tilt: 5 - 11 * aim - 2 * joy + 3 * bump, x: -3 * bump },
      face: { brow: -5 * bump - 3 * joy - 2 * aim, thought: 0.9 * aim, blush: 1.3 * joy },
      lids: { leftWink: aim, lid: 0.25 * (1 - joy) * (1 - aim) * (1 - bump) },
      mouth: { open: 0.85 * joy - 0.18, gasp: 0.6 * bump, purse: 0.7 * aim + 0.3 * bump },
      loose: { stem: 14 * click, tail: 5 * joy * sin(3) - 6 * click, tie: 8 * click },
    };
  }
  if (act === 'write') {
    // A thought, three rows and a firm full stop. Then he measures the learner over his pencil, as
    // architects do, and turns the sheet while the hand is away.
    const written = 0.35 * ramp(t, 0.09, 0.54) + 0.65 * clamp((t - 0.09) / 0.45);
    const nib = props.nib(written);
    const muse = 1 - ramp(t, 0.05, 0.1) + ramp(t, 0.94, 1);
    const hop = pulse(0.54, 0.56, 0.585);
    const stop = pulse(0.575, 0.595, 0.65);
    const end = between(nib, point(26, -36), ramp(t, 0.54, 0.58));
    // Afterwards the pencil, the eyes and the head go back to where the first row begins.
    const next = between(end, props.nib(0), ramp(t, 0.7, 0.86));
    const measure = stay(0.625, 0.715, 0.85, 0.95);
    return {
      written,
      flip: ramp(t, 0.77, 0.88),
      stop: ramp(t, 0.58, 0.596),
      tip: move(next, 0, 3 * stop - 15 * hop - 16 * nib.lift - 12 * muse),
      measure,
      slide: measure * sin(4, 0.1),
      look: point(next.x / 60 - 0.25 + 0.5 * muse, 1.25 - 1.5 * muse),
      glance: Math.max(0.1, measure),
      blink: blinks(0.28, 0.64, 0.95),
      body: { dip: 4 + 5 * stop - 5 * measure, nod: 7 + 6 * stop - 9 * measure - 3 * muse },
      lean: { tilt: 6 + 0.04 * next.x - 7 * measure, x: -3 * measure, turn: -2 * measure },
      face: { brow: 2 * stop - 3 * measure - 2 * muse, thought: 0.5 + 0.4 * measure },
      lids: { leftWink: measure, lid: 0.36 * (1 - measure) * (1 - muse) },
      glasses: { frames: 4 * (1 - measure) },
      mouth: { open: 0.5 * measure - 0.16, purse: 0.7 - 0.7 * measure },
      loose: { stem: 6 * stop - 4 * measure, tail: 4 * sin() + 5 * measure, tie: 3 * sin(2) },
    };
  }
  if (act === 'mic') {
    // Raz, dwa: he knocks at the microphone to hear that it works. Then it is the learner's turn.
    const offer = stay(0.27, 0.39, 0.84, 0.96);
    const nods = pulse(0.48, 0.54, 0.61) + 0.8 * pulse(0.63, 0.69, 0.76);
    const knock = pulse(0.13, 0.15, 0.19) + pulse(0.215, 0.235, 0.275);
    return {
      offer,
      nods,
      knock,
      tap: pulse(0.09, 0.14, 0.18) + pulse(0.18, 0.225, 0.265),
      invite: ramp(t, 0.26, 0.41) * (1 - ramp(t, 0.82, 0.97)),
      look: point(mix(0.35, 0.5, offer), mix(1.1, 0.2, offer)),
      glance: 0.85 * offer,
      blink: blinks(0.15, 0.32, 0.79),
      body: { dip: 3 + 5 * nods, nod: 5 - 5 * offer + 11 * nods + 2 * knock, tilt: 5 + 3 * offer },
      lean: { x: 5 * offer, turn: 2 * offer },
      face: { brow: 3 * nods - 5 * offer - 2 * knock, lid: 0.25 * (1 - offer) },
      mouth: { open: 0.6 * offer + 0.25 * nods - 0.2, purse: 0.5 * (1 - offer) },
      loose: { cap: -3 * offer - 2 * nods, tail: 6 * offer * sin(2), tie: 5 * nods - 3 * offer },
    };
  }
  if (act === 'hear') {
    // He has built a telephone from two tins and a string. A word runs along the string into his
    // ear, and he nods. One is hard: he presses the tin closer. Then he has it, and is glad.
    const word = (from) => clamp((t - from) / 0.17);
    const nods =
      pulse(0.21, 0.27, 0.36) + 0.8 * pulse(0.36, 0.42, 0.5) + 1.3 * pulse(0.77, 0.83, 0.94);
    const hard = stay(0.5, 0.57, 0.66, 0.73);
    const glad = stay(0.76, 0.83, 0.92, 1);
    return {
      words: [word(0.08), word(0.23), word(0.4), word(0.63)],
      nods,
      hard,
      look: point(-0.35, 0.05),
      glance: 0.9 - 0.5 * hard,
      blink: Math.max(blinks(0.1, 0.45), stay(0.8, 0.83, 0.9, 0.93)),
      body: { dip: 4 + 5 * nods, nod: 2 + 10 * nods + 3 * hard, tilt: 2 * nods - 4 - 5 * hard },
      lean: { x: 2 - 5 * hard, turn: -3 - 1.5 * hard },
      face: { brow: 3 * nods - 2 + 2 * hard, thought: 0.9 * hard, blush: glad, perk: 1 },
      lids: { leftWink: hard, lid: 0.25 * hard },
      mouth: { open: 0.1 + 0.35 * nods + 0.3 * glad - 0.25 * hard, purse: 0.8 * hard },
      loose: { cap: 1.5 * nods - 2, tail: 9 + 6 * nods, tie: 3 + 5 * nods },
    };
  }
  if (act === 'think') {
    // A finger taps at the chin. Something looks odd, so he pushes his glasses up and looks again.
    const tap = pulse(0.05, 0.09, 0.13) + pulse(0.14, 0.18, 0.22) + pulse(0.3, 0.34, 0.38);
    const sharp = stay(0.52, 0.6, 0.8, 0.92);
    const slip = ramp(t, 0.05, 0.4) * (1 - ramp(t, 0.53, 0.59));
    return {
      tap,
      push: stay(0.4, 0.51, 0.62, 0.74),
      look: point(0.85, -0.85),
      glance: Math.max(0.12, stay(0.52, 0.6, 0.76, 0.86)),
      blink: blinks(0.27, 0.52, 0.91),
      body: { dip: 3 + 2 * sharp, nod: 1 + 4 * sharp - 2 * tap },
      lean: { x: 3 * sin() + 3 * sharp, tilt: 8 * stay(0.18, 0.28, 0.4, 0.5) - 3 + 5 * sharp },
      face: { brow: 2 * sharp - 2, thought: 0.9, lid: 0.22 * sharp },
      glasses: { frames: 8 * slip, glint: stay(0.56, 0.6, 0.66, 0.72), sweep: ramp(t, 0.55, 0.73) },
      mouth: { open: 0.3 * sharp - 0.2, purse: 0.9 - 0.5 * sharp },
      loose: { stem: 8 * pulse(0.52, 0.58, 0.67), tail: 5 * sin() + 5 * sharp, tie: 3 * sin() },
    };
  }
  if (act === 'card') {
    // The card hangs askew, which nobody else would see. Once it is level he asks, then flicks it.
    const level = stay(0.02, 0.08, 0.16, 0.23);
    const ask = stay(0.2, 0.28, 0.43, 0.49);
    const flick = pulse(0.44, 0.5, 0.57) + pulse(0.84, 0.9, 0.98);
    const proud = stay(0.62, 0.7, 0.82, 0.9);
    return {
      level,
      flick,
      reach: Math.max(level, stay(0.4, 0.48, 0.52, 0.6), stay(0.8, 0.88, 0.92, 1)),
      askew: -8 * (1 - ramp(t, 0.07, 0.16) + ramp(t, 0.9, 1)),
      turned: ramp(t, 0.495, 0.63) + ramp(t, 0.895, 1),
      look: point(0.25, 1.15),
      glance: Math.max(0.1, ask, proud),
      blink: blinks(0.21, 0.58, 0.95),
      body: { dip: 3 + 3 * flick - 2 * proud, tilt: 5 - 10 * level + 7 * ask - 4 * proud },
      lean: { nod: 6 - 6 * ask - 5 * proud + 7 * pulse(0.68, 0.74, 0.81), x: 2 * ask - 3 * proud },
      face: { brow: -5 * ask - 3 * proud, thought: 0.8 * level, blush: proud },
      lids: { leftWink: level, lid: 0.26 * (1 - ask) * (1 - proud) * (1 - level) },
      mouth: { open: 0.12 * ask + 0.8 * proud - 0.18, purse: 0.7 * level + 0.6 * ask },
      loose: { cap: -2 * ask, tail: 5 * flick + 5 * proud * sin(3), tie: 5 * flick + 3 * sin() },
    };
  }
  if (act === 'chat') {
    // He sends a drawing of a house, of course not before the roof is straight. He waits while the
    // dots hop, and then there is a heart. That goes to his own heart, and he turns red.
    const [walls, door, roof, mend] = [0.1, 0.155, 0.21, 0.295];
    const tap = (at) => pulse(at - 0.03, at, at + 0.03);
    const doubt = stay(0.23, 0.26, 0.29, 0.34);
    const send = pulse(0.34, 0.37, 0.42);
    const wait = stay(0.41, 0.46, 0.55, 0.59);
    const hug = stay(0.59, 0.69, 0.86, 0.96);
    return {
      type: tap(walls) - tap(door) + tap(roof) - tap(mend),
      send,
      buzz: stay(0.55, 0.56, 0.58, 0.6) * sin(20),
      light: stay(0.55, 0.58, 0.67, 0.75),
      drawn: [walls, door, roof].map((at) => ramp(t, at - 0.01, at + 0.035)),
      askew: 17 * (1 - ramp(t, mend - 0.01, mend + 0.03)),
      mine: ramp(t, 0.05, 0.1) * (1 - ramp(t, 0.9, 0.96)) * (1 + 0.14 * send),
      bubble: ramp(t, 0.41, 0.47) * (1 - ramp(t, 0.89, 0.95)),
      answer: ramp(t, 0.55, 0.61),
      hug,
      look: point(0.1 - 0.5 * doubt, 1.2),
      glance: Math.max(0.1, 0.8 * wait * (1 - hug)),
      blink: Math.max(blinks(0.04, 0.43), stay(0.63, 0.67, 0.84, 0.88)),
      body: { dip: 3 + 2 * send + 2 * hug, nod: 7 + 4 * send - 3 * wait + hug },
      lean: { tilt: 5 + 3 * wait - 5 * doubt + 7 * hug * sin(3, 0.1), x: 4 * hug * sin(3) },
      face: { brow: -5 * wait - 2 * hug - 2 * doubt, thought: 0.8 * doubt, blush: 1.7 * hug },
      lids: { lid: 0.32 * (1 - hug) * (1 - 0.8 * wait) },
      glasses: { glint: 0.36 * (1 - hug), sweep: 0.33 + 0.1 * sin(2) },
      mouth: { open: 0.35 * hug - 0.18, purse: 0.7 * (1 - hug) },
      loose: { stem: 6 * hug * sin(3), tail: 8 * hug * sin(6) + 3 * wait, tie: 3 * hug * sin(3) },
    };
  }
  if (act === 'search') {
    // Glasses are not enough for him. He goes along his plan, finds a crooked window and has to look
    // at the learner through the lens: did you see that?
    const up = stay(0.285, 0.38, 0.69, 0.81);
    const found = pulse(0.22, 0.27, 0.36);
    const along = ramp(t, 0.08, 0.23) - ramp(t, 0.78, 0.9);
    const peer = up * sin(2, -0.2);
    return {
      up,
      peer,
      spot: point(52 * along - 104, 6 - 10 * along),
      alarm: stay(0.23, 0.27, 0.74, 0.83),
      look: point((0.15 + 0.5 * along) * (1 - up), 1.3 * (1 - up)),
      glance: 0.85 * up,
      blink: blinks(0.07, 0.49, 0.56, 0.79),
      body: { dip: 7 - 5 * up - 4 * found, nod: 8 - 8 * up - 7 * found },
      lean: { tilt: 8 + 2 * along - 6 * up, x: 4 - 4 * up + 3 * peer, turn: 1.5 - 1.5 * up },
      face: { brow: -3 * up - 5 * found, thought: 0.7 * (1 - found) },
      lids: { lid: 0.34 * (1 - up) * (1 - found) },
      mouth: { open: -0.12, gasp: found + 0.35 * up, purse: 0.7 * (1 - found) },
      loose: { cap: -2 * found, stem: 10 * found, tail: 8 * found + 4 * sin(), tie: 5 * found },
    };
  }
  if (act === 'glad') {
    // Chapeau bas! He is too shy to cheer, so a finger holds up the brim of his beret while he beams
    // and rocks on his heels, and his tail pats the floor for him. Once a round he takes heart: the
    // beret goes up as far as it can, and he looks out from under it.
    const rock = sin(2, 0.35); // 1 is on his toes, -1 on his heels.
    const pats = [
      [0.2, 15],
      [0.31, 6],
      [0.7, 15],
      [0.81, 6],
    ];
    // Slowly up, and down with a slap.
    const pat = ([at, high]) =>
      high * ramp(t, at - 0.13, at - 0.035) * (1 - clamp((t - at) / 0.035 + 1) ** 2);
    const jolt = pulse(0.19, 0.215, 0.29) + pulse(0.69, 0.715, 0.79);
    const salute = stay(0.47, 0.59, 0.74, 0.88);
    const see = stay(0.5, 0.555, 0.8, 0.865);
    return {
      pat: pats.reduce((sum, one) => sum + pat(one), 0),
      wave: sin(2, 0.1),
      salute,
      look: point(0, 0),
      glance: 1,
      blink: 1 - see,
      body: {
        dip: 4 * salute - 3 - 3 * rock - 1.5 * jolt,
        nod: 12 + 6 * salute - rock,
        tilt: 2 * sin(1, 0.1) - 9 - 7 * salute,
        toes: ramp(-rock, 0.1, 0.9),
        shrug: 16 + 2 * rock + 3 * salute,
        tip: 8 + rock + 9 * salute,
      },
      lean: { x: 4.5 * rock, turn: 2 * rock },
      face: { joy: 1, blush: 1.4, brow: -1 - 2 * see, perk: 0.5 },
      mouth: { open: 0.7 },
      loose: { stem: 14 * salute + 6 * jolt, tie: 5 * rock + 3 * jolt },
    };
  }
  if (act === 'sorry') {
    // Oh dear. He holds his cheeks, and nothing is straight on him any more: the beret, the hair, the
    // glasses. He dares to look at the answers, and that one hurts. Then he shakes his head with you.
    const answers = stay(0.405, 0.455, 0.585, 0.65);
    const ouch = stay(0.45, 0.49, 0.555, 0.6);
    const no = stay(0.67, 0.74, 0.92, 1) * sin(5, 0.15);
    // The app cuts to the first frame from "try_again", where he stands taller and just blinks. So a
    // round begins with shut eyes on top of a deep breath, and he sinks from there.
    const sigh = 1 - stay(0.015, 0.14, 0.84, 0.985);
    const shut = 1 - stay(0.02, 0.065, 0.95, 0.985);
    return {
      pat: 0,
      look: point(1.15, 1),
      glance: 1 - answers,
      blink: Math.max(shut, blinks(0.27, 0.67)),
      body: {
        dip: 18 - 8 * sigh + 3 * ouch,
        nod: 27 - 12 * sigh + 3 * ouch,
        shrug: 10 + 3 * sigh + 4 * ouch,
      },
      lean: {
        x: 2 * sin() + 2 * no + 2 * answers,
        turn: 1 + answers,
        tilt: 5 + 2.4 * sin() + 3 * no + 3 * answers,
        yaw: 3 * no,
      },
      face: { worry: 1, grief: 1, brow: 2 * ouch - 3, slump: 0.8, squeeze: 0.4 + 0.6 * ouch },
      lids: { leftWink: ouch, wince: 1 },
      glasses: { frames: 14 - 5 * sigh },
      mouth: { open: -0.2, frown: 1, small: 1 },
      loose: { cap: -8, tip: 5 + 2 * ouch, stem: 100 - 50 * ouch, tie: 2 * sin() + 2 * no },
    };
  }
  // Doze: he sits with his plans in his arms. The head sinks, he starts up, and nods off again.
  const sink = ramp(t, 0.02, 0.5) * (1 - ramp(t, 0.6, 0.655));
  const start = pulse(0.58, 0.64, 0.74);
  const snug = pulse(0.78, 0.86, 0.96);
  const breath = sin(3, -0.25) * (1 - start);
  return {
    breath,
    look: point(0, 0.8),
    glance: 0,
    blink: 1 - 0.55 * stay(0.62, 0.66, 0.72, 0.8),
    body: { dip: 44 - 2 * breath - 3 * start + 2 * snug, turn: 1.5 + 1.5 * sink },
    lean: {
      nod: 6 + 10 * sink - 8 * start + 3 * breath,
      tilt: 13 + 8 * sink - 9 * start + 3 * snug,
    },
    face: { sleepy: 1, brow: 3 - 6 * start, frames: 9 + 4 * sink - 5 * start },
    mouth: { open: -0.2, gasp: (0.14 + 0.14 * breath) * (1 - start), purse: 0.4 },
    loose: {
      cap: 6 * start - 5 - 4 * sink,
      stem: 20 * start - 14 - 8 * sink,
      tail: 14 + 3 * breath,
    },
  };
}

// Both links of an arm are 72 px long. A link that looks shorter points at the viewer, so the depth
// of the wrist decides how far the elbow goes out, and `drop` how far down.
function bend(a, w, side, depth, drop = 0.6) {
  const [x, y] = [w.x - a.x, w.y - a.y];
  const z = Math.min(depth, Math.sqrt(Math.max(1, 143 ** 2 - x * x - y * y)));
  const d2 = x * x + y * y + z * z;
  const k = (side * x + drop * y - 0.4 * z) / d2;
  const out = [side - k * x, drop - k * y, -0.4 - k * z];
  const h = Math.sqrt(Math.max(0, 72 * 72 - d2 / 4)) / Math.hypot(...out);
  return move(a, x / 2 + out[0] * h, y / 2 + out[1] * h);
}

/** Three fingers that come over the edge of a prop. The rest of the paw is behind the prop. */
function fingers(p, angle, k) {
  // A finger that is hardly out has no light on its tip yet.
  const finger = (x, long) =>
    oval(x, 6 - long * k, 8.6, long * k, paint('paw')) +
    fade(ramp(k, 0.3, 0.7), ink(`M${x - 3} ${n(10 - 2 * long * k)}q3 -3 6 -1`, '#d2712c', 1.6));
  return k < 0.02 ? '' : at(p.x, p.y, angle, finger(-14, 14) + finger(14, 14) + finger(0, 16));
}

/** The back of a paw that lies on a cheek. At k = 0 it is still the closed one. */
function holding(w, angle, side, k) {
  const finger = (x, y, a) =>
    at(
      x * (0.7 + 0.3 * k),
      y * k,
      a * k,
      oval(0, 0, 9.4, 9 + 8 * k, paint('paw')) + fade(k, ink('M-3 -12q3 -3 6 -1', '#d2712c', 1.8))
    );
  const three = finger(-17, -23, -19) + finger(0, -30, 0) + finger(17, -23, 19);
  return at(w.x, w.y, angle, three) + paw(w, angle, 0, side);
}

/** The shadow of a paw on the fur of the face. */
const shade =
  '<radialGradient id="te-shade"><stop offset=".45" stop-color="#7d2a08" stop-opacity=".7"/><stop offset="1" stop-color="#7d2a08" stop-opacity="0"/></radialGradient>' +
  `<clipPath id="te-skin">${path(skin, '#000')}</clipPath>`;

/** The wrist and the angle of a paw whose finger pushes the glasses up at their outer rim. */
function pushing(s, skull, side) {
  const rim = skull.map((side < 0 ? 178 : 372) + s.yaw, 188 + s.pitch + s.frames);
  const angle = side < 0 ? 19 : -16;
  return { ...space(rim.x, rim.y, angle).map(0, 49), angle };
}

/** A gilt house on the cover of his book. */
const gable = ink('M-64 -44L-48 -60L-32 -44M-59 -48V-31H-37V-48', '#ffd778', 4.5);

/** A wooden ruler that stands upright in his paw. */
const ruler =
  path(
    'M-17 -116Q-17 -121 -12 -121H14Q19 -121 19 -116V31Q19 36 14 36H-12Q-17 36 -17 31Z',
    '#cf8a22'
  ) +
  path('M-17 -116Q-17 -121 -12 -121H13V36H-12Q-17 36 -17 31Z', '#ffd974') +
  ink('M-15 -104H2 M-15 -88H-6 M-15 -72H2 M-15 -56H-6 M-15 -40H2 M-15 -24H-6', '#7a3410', 5);

/** The plan of a house, held at its right edge. One window is crooked, and he will find it. */
function plan(alarm) {
  const house =
    'M-118 -8L-74 -42L-30 -8 M-108 -14V38H-40V-14 M-84 38V14H-66V38 M-100 -2h16v14h-16Z';
  const crooked = ink('M-62 -3h18v16h-18Z', alarm > 0.5 ? '#ff8f73' : '#f4f9e9', 4.6 + 2 * alarm);
  return (
    path('M-146 -58Q-70 -52 6 -58L8 56Q-70 62 -144 56Z', paint('paper')) +
    path('M-150 -56Q-152 -66 -142 -65L-138 62Q-150 62 -148 52Z', paint('curl')) +
    ink(house, '#f4f9e9', 4.6) +
    group('rotate(17 -52 6)', crooked)
  );
}

/** The same plans rolled up, held at 0 0. */
const roll =
  path('M-21 -128V62Q0 74 21 62V-128Z', paint('paper')) +
  path('M-21 -128V62Q-15 67 -9 68V-128Z', paint('curl')) +
  path('M-21 -48V-31Q0 -19 21 -31V-48Q0 -36 -21 -48Z', '#e7553e') +
  oval(0, -128, 21, 10, '#a8d8f5') +
  oval(0, -128, 13, 6, '#2367ab') +
  oval(2, -127, 6, 2.6, '#153e79');

/** The sole of a foot that points at the viewer. It rises from the toes as he sits down. */
const sole = (x, y, side, k) =>
  group(
    `translate(${x} ${y}) rotate(${n(9 * side * k)}) scale(1 ${n(k)})`,
    oval(0, -31, 27, 33, paint('toe')) +
      oval(0, -22, 15, 14, '#c56a2c') +
      oval(-13, -47, 5, 6, '#c56a2c') +
      oval(0, -51, 5, 6, '#c56a2c') +
      oval(13, -47, 5, 6, '#c56a2c')
  );

/** A tin with a blue label. Its open end is at 0 0, and the string is tied to its bottom. */
const tin =
  path('M-28 62V0A28 8 0 0 1 28 0V62Z', paint('kit-steel')) +
  path('M-28 10A28 8 0 0 1 28 10V50A28 8 0 0 0 -28 50Z', paint('kit-accent')) +
  path('M-28 24A28 8 0 0 1 28 24V36A28 8 0 0 0 -28 36Z', '#fff1d2') +
  path('M12 4Q22 5 28 9V59Q22 56 12 55Z', '#2b2f45', 'opacity=".2"') +
  ink('M-18 8V50', '#fffdf6', 4, 'opacity=".55"') +
  oval(0, 62, 28, 8.5, '#c4ccd2') +
  oval(0, 62, 21, 5.6, '#eef1f1') +
  circle(0, 62, 4.6, '#7e241b');

/** The other tin, seen from its open end. */
const tinMouth =
  ink('M-15 13L-6 5', '#2f6fae', 52) +
  ink('M-19 9L-10 1', '#4b93d2', 44) +
  circle(0, 0, 32, paint('kit-steel')) +
  circle(0, 0, 25.5, '#4b5170') +
  circle(-4, 4, 18, '#2b2f45') +
  ink('M-27 -9Q-22 -23 -8 -28', '#ffffff', 4.5);

/**
 * The string between the tins hangs down from a in the direction of `down` and ends at b. A word is
 * a bundle of waves that runs along it from b to a: 0 has not started yet, 1 has arrived.
 */
function twine(a, down, b, words, t) {
  const from = move(down, 0, 70),
    to = move(b, -110, 78);
  const curve = (u) => {
    const v = 1 - u;
    const sum = (i) =>
      v ** 3 * a[i] + 3 * v * v * u * from[i] + 3 * v * u * u * to[i] + u ** 3 * b[i];
    return point(sum('x'), sum('y'));
  };
  const count = 26;
  const dots = Array.from({ length: count + 1 }, (_, i) => {
    const u = i / count;
    const p = curve(u),
      q = curve(u + 0.01);
    const size = words.reduce((sum, word) => {
      const off = (u - 1.25 + 1.5 * word) / 0.24;
      return Math.abs(off) < 1 ? sum + Math.cos((Math.PI * off) / 2) ** 2 : sum;
    }, 0);
    // Both ends are tied.
    const free = Math.min(1, 7 * u, 7 * (1 - u));
    const swing =
      (14 * free * size * Math.sin(tau * (6 * u + 16 * t))) / Math.hypot(q.x - p.x, q.y - p.y);
    return move(p, (p.y - q.y) * swing, (q.x - p.x) * swing);
  });
  const line = dots.slice(1, -1).map((p, i) => `Q${xy(p)} ${xy(between(p, dots[i + 2], 0.5))}`);
  const d = `M${xy(dots[0])}${line.join('')}L${xy(dots[count])}`;
  return ink(d, '#7a4a26', 9.5) + ink(d, '#ffe9bd', 5.6);
}

/**
 * The stem and the ball of a microphone. With near = 1 it points at the viewer, so the ball is
 * larger and hides more of the stem. The paw lies between the two.
 */
function microphone(near) {
  const mesh =
    'M-23 -23L23 23M-8 -31Q19 -19 31 8M-31 -8Q-19 19 8 31M23 -23L-23 23M8 -31Q-19 -19 -31 8M31 -8Q19 19 -8 31';
  const up = mix(-76, -58, near);
  return [
    path('M-15 -36H15L11 54Q11 64 0 64Q-11 64 -11 54Z', paint('kit-grip')) +
      ink('M-7 -26L-5 50', '#8c94b5', 4) +
      at(
        0,
        mix(-34, -22, near),
        0,
        path(
          'M-23 -9Q-23 -17 -15 -17H15Q23 -17 23 -9V0Q23 8 15 8H-15Q-23 8 -23 0Z',
          paint('kit-accent')
        )
      ),
    at(
      0,
      up,
      0,
      group(
        `scale(${n(mix(1, 1.36, near))})`,
        circle(0, 0, 37, paint('kit-steel')) +
          ink(mesh, '#6f7b8b', 3, 'opacity=".6"') +
          ink('M-24 -16Q-18 -27 -8 -29', '#ffffff', 6)
      )
    ),
  ];
}

/** The rays of a click, above and below the joint of two pieces. They fly out while u goes to 1. */
const burst = (p, u) =>
  [-88, -52, 60, 90, 120]
    .map((a) => at(p.x, p.y, a, ink(`M${n(66 + 14 * u)} 0h${n(32 - 18 * u)}`, '#fff1d2', 11)))
    .join('');

/** The last full stop. It turns over together with the sheet. */
const fullStop = (size, flip) => {
  const up = Math.cos(Math.PI * flip);
  return size && up > 0.02
    ? group(
        `translate(0 -130) scale(1 ${n(up)}) translate(0 130)`,
        circle(26, -37, 5.5 * size, '#2b2f45')
      )
    : '';
};

/** His own message is a drawing: a house on blue paper, line by line. The tip is at 0 0. */
function sketch([walls, door, roof], askew) {
  const line = (k, d) => (k > 0.01 ? ink(d, '#fffaf0', 6.5) : '');
  return (
    path(
      'M-8 -88H-84Q-100 -88 -100 -72V-34Q-100 -18 -84 -18H-26L0 0L-8 -18Q8 -20 8 -34V-72Q8 -88 -8 -88Z',
      paint('paper')
    ) +
    ink('M-91 -68Q-91 -78 -80 -79', '#8cc4f0', 5) +
    at(
      -46,
      -50,
      0,
      fade(walls, line(walls, `M-19 ${n(24 - 28 * walls)}V24H19V${n(24 - 28 * walls)}`)) +
        fade(door, line(door, 'M0 24V12')) +
        fade(
          roof,
          group(`rotate(${n(askew)} 28 -4) scale(${n(roof)})`, line(roof, 'M-28 -4L0 -26L28 -4'))
        )
    )
  );
}

/** Somebody is writing, then there is an answer. The tip of the bubble is at 0 0. */
function message(t, answer) {
  const hop = (i) => 5 * Math.max(0, Math.sin(tau * (6 * t - i / 5)));
  const dots = [0, 1, 2].map((i) => circle(15 + 19 * i, -46 - hop(i), 6.5, '#fff1d2')).join('');
  const heart = path('M0 17C-30-2-17-22 0-10C17-22 30-2 0 17Z', '#ff8f73');
  return (
    path('M8-78H60Q76-78 76-62V-34Q76-18 60-18H24L0 0L6-18Q-8-20-8-34V-62Q-8-78 8-78Z', '#246e51') +
    ink('M3-58Q3-67 12-67', '#8cc0a4', 5) +
    fade(1 - 2.5 * answer, dots) +
    // It beats once, when it comes.
    group(
      `translate(34 -46) scale(${n(1.1 * ramp(answer, 0.3, 1) + 0.4 * arch(answer, 0.4, 0.75, 1))})`,
      heart
    )
  );
}

/** Draws an act: the limbs and the props in the order of their depth. */
function perform(act, t, gaze, on) {
  // Asleep he sees nobody.
  const seen = act === 'doze' ? 1 - on : 1;
  const s = acting('rest', t, 1, { x: gaze.x * seen, y: gaze.y * seen });
  const p = doing(act, t);
  // The eyes are at the prop before the paws are.
  const aside = ramp(on, 0, 0.75) * (1 - p.glance);
  s.lookX = mix(s.lookX, p.look.x, aside);
  s.lookY = mix(s.lookY, p.look.y, aside);
  s.yaw = mix(s.yaw, 7 * p.look.x, aside);
  s.pitch = mix(s.pitch, 5 * p.look.y, aside);
  s.blink = mix(s.blink, p.blink, on);
  // The head leads. The beret, the scarf and the tail follow a moment later.
  const { loose } = doing(act, (t + 0.97) % 1);
  const more = { ...p.body, ...p.lean, ...p.face, ...p.lids, ...p.glasses, ...p.mouth, ...loose };
  for (const key in more) s[key] += on * more[key];
  const { suit, skull } = stand(s);
  // In a mood the tail lies on the floor, wherever the body carries its root, and rises from there.
  // One pixel at the root is 0.73 degrees.
  if (isMood(act)) s.tail = mix(s.tail, 0.73 * (suit.map(197, 433).y - 437) - s.turn + p.pat, on);

  const hipL = suit.map(180, 383),
    hipR = suit.map(377, 368);
  // The forearm and the paw. The sleeve is kept apart, because it lies behind the head. `away` says
  // how far the paw has left the hip, where the elbow has a place of its own.
  const sleeves = {};
  const limb = (side, w, hand, depth, drop, away = ramp(on, 0, 0.5)) => {
    const a = side < 0 ? suit.map(182, 322 - s.shrug) : suit.map(358, 309 - s.shrug);
    const e = side < 0 ? move(a, -56, 35) : move(a, 52, 21);
    const cuts = side < 0 ? [-90, -180] : [-180, -30];
    const elbow = between(e, bend(a, w, side, depth, drop), away);
    const { upper, lower } = sleeved(a, elbow, w, side, cuts);
    sleeves[side] = upper;
    return lower + hand;
  };
  const pawL = (w, angle) => paw(w, mix(11, angle, on), 0, -1);
  const pawR = (w, angle) => paw(w, mix(-17, angle, on), 0);

  // He keeps his things behind his back. The empty paw slips there around the edge of the body, comes
  // out beside it with the prop and swings to the front. Where it changes its depth, it is clear of
  // the body. `k` is the size of the prop, `lag` turns it, and `open` unfolds it on the way.
  const reached = 0.26,
    beside = 0.42;
  // The fingers close as soon as the paw has the prop.
  const closed = ramp(on, reached, 0.4);
  // Which paws are behind the body at the moment, with everything they hold.
  const hidden = {};
  const fetch = (side, goal) => {
    const near = side < 0;
    const back = suit.map(near ? 222 : 345, 398);
    hidden[side] = on > 0.11 && on < reached + beside * (1 - reached);
    if (on < reached) {
      const u = ease(on / reached);
      const w = move(between(near ? hipL : hipR, back, u), side * 56 * Math.sin(Math.PI * u), 0);
      return { w, k: 0, lag: 0, open: 0 };
    }
    const u = (on - reached) / (1 - reached);
    const v = 1 - u;
    const out = suit.map(near ? 116 : 444, 366);
    const curve = (a, m, b) => {
      const pull = (m - (1 - beside) ** 2 * a - beside ** 2 * b) / (2 * beside * (1 - beside));
      return v * v * a + 2 * u * v * pull + u * u * b;
    };
    return {
      w: point(curve(back.x, out.x, goal.x), curve(back.y, out.y, goal.y)),
      k: mix(0.5, 1, ramp(u, 0, 0.85)),
      lag: side * 30 * v,
      open: mix(0.3, 1, ramp(u, 0.35, 1)),
    };
  };
  // The frame of a prop that the paw at w holds by its point x y.
  const carry = (w, angle, x, y, k, open = 1) => {
    const f = space(w.x, w.y, angle);
    return {
      map: (u, v) => f.map((u - x) * k * open, (v - y) * k),
      show: (art) =>
        k
          ? at(
              w.x,
              w.y,
              angle,
              group(`scale(${n(k * open)} ${n(k)}) translate(${n(-x)} ${n(-y)})`, art)
            )
          : '',
    };
  };

  let behind = '',
    back = '',
    face = head(s),
    front = '';
  // Draws what belongs to a paw, on the side where the paw is. 0 is for what no paw holds.
  const put = (side, ...art) => {
    if (hidden[side]) behind += art.join('');
    else front += art.join('');
  };
  if (act === 'read') {
    const tilt = 1.5 * Math.sin(t * tau);
    const c = suit.map(268, 432);
    const lies = space(c.x, c.y, tilt);
    const { w, k, lag, open } = fetch(-1, lies.map(-64, 4));
    const book = carry(w, tilt + lag, -64, 4, k, open);
    // The near paw leads the page over. The free edge stays behind the fold, as in the kit.
    const fold = Math.PI * p.leaf - 0.55 * Math.sin(Math.PI * p.leaf);
    const page = book.map(-84 * Math.cos(fold) - 4, -104 - 34 * Math.sin(fold));
    const left = between(w, page, p.pinch * ramp(on, 0.6, 1));
    // The far paw swings out from behind the book, and passes to the front where it is beside it.
    const goal = pushing(s, skull, 1);
    const out = move(between(lies.map(64, 4), goal, p.push), 46 * Math.sin(Math.PI * p.push), 0);
    const right = between(hipR, out, on);
    const hand = limb(1, right, fingertip(right, goal.angle, on * ramp(p.push, 0.38, 1), 1), 40);
    put(-1, limb(-1, left, pawL(left, 4 + 20 * p.pinch), 40, mix(0.6, 1.6, p.pinch)));
    if (p.push < 0.38) put(1, hand);
    put(-1, book.show(props.book(p.leaf) + gable));
    put(-1, fingers(w, 4, closed * (1 - ramp(p.pinch, 0, 0.3))));
    if (p.push >= 0.38) put(1, hand);
    put(1, fingers(lies.map(64, 4), -4, ramp(on, 0.75, 1) * (1 - ramp(p.push, 0, 0.12))));
  }
  if (act === 'listen') {
    // The headphones come up from behind the head, a little too wide, and close over the ears. There
    // the band fades from behind the beret to its front.
    const phones = props.headphones([120, 167], [389, 158], [262, 33], 40);
    const size = 0.66 + 0.5 * ramp(on, 0, 0.5) - 0.16 * ramp(on, 0.55, 1);
    const worn = (art) => group(`translate(255 165) scale(${n(size)}) translate(-255 -165)`, art);
    const over = ramp(on, 0.38, 0.62);
    face =
      worn(phones.behind + (over < 1 ? phones.over : '')) + face + fade(over, worn(phones.over));
    const cup = skull.map(101, 216),
      tips = skull.map(111, 203),
      ear = skull.map(112, 142);
    const left = between(hipL, cup, on);
    const { w, k, lag } = fetch(1, suit.map(420 + 7 * p.ruler, 322 - 12 * p.love));
    put(-1, limb(-1, left, pawL(left, 20), 20));
    put(-1, fingers(move(left, tips.x - cup.x, tips.y - cup.y), 24 + s.tilt, ramp(on, 0.5, 1)));
    put(1, limb(1, w, carry(w, 14 + 10 * p.ruler + lag, 0, 0, k).show(ruler), 30));
    put(1, pawR(w, 10 + 9 * p.ruler));
    put(0, fade(ramp(on, 0.6, 1), at(ear.x, ear.y, 0, props.sound(t, -1))));
  }
  if (act === 'build') {
    // The blocks come up from the floor.
    const floor = 513 + 150 * (1 - on);
    const chest = suit.map(278, 446 + 218 * (1 - on));
    const o = between(chest, point(278, floor), p.down);
    const block = space(o.x, o.y + 2 * p.press, p.askew);
    const stands = (x, a, art) => at(x, floor - 0.8 * Math.abs(a), a, art);
    // Held at its sides, it is let go at the top, so the paws fit into the row.
    const slip = ramp(p.down, 0.3, 0.75);
    const grip = (side, x) => block.map(side * mix(x, 30, slip), mix(-50, -112, slip));
    const left = between(hipL, between(grip(-1, 52), point(178, floor - 112), p.fuss), on);
    const right = between(hipR, grip(1, 62), on);
    front =
      stands(178, 3 * p.nudge - 4 * p.rock, props.block('D', 0)) +
      block.show(props.block('O', 1)) +
      stands(378, 4 * p.rock, props.block('M', 2)) +
      limb(-1, left, '', 50) +
      limb(1, right, '', 50) +
      pawL(left, 24 - 10 * slip) +
      pawR(right, 8 * slip - 20);
  }
  if (act === 'match') {
    // The pieces fit where they are 92 px apart and have the same angle.
    const y = 436 - 26 * p.joy;
    const big = 1 + 0.1 * p.joy + 0.06 * p.click;
    const a = suit.map(276 - (46 + p.gap / 2) * big, y),
      b = suit.map(276 + (46 + p.gap / 2) * big, y - 0.4 * p.skew),
      joint = suit.map(276, y - 46 * big);
    const lean = s.turn - 0.35 * p.skew,
      skew = s.turn + p.skew;
    const one = fetch(-1, space(a.x, a.y, lean).map(-24 * big, 2 * big));
    const other = fetch(1, space(b.x, b.y, skew).map(28 * big, 2 * big));
    put(-1, limb(-1, one.w, '', 45), pawL(one.w, 6));
    put(1, limb(1, other.w, '', 45), pawR(other.w, -6));
    put(0, fade(ramp(on, 0.95, 1) * p.click, burst(joint, p.spark)));
    put(-1, carry(one.w, lean + one.lag, -24, 2, one.k * big).show(props.puzzle('left')));
    put(1, carry(other.w, skew + other.lag, 28, 2, other.k * big).show(props.puzzle('right')));
    put(-1, fingers(one.w, 6, closed));
    put(1, fingers(other.w, 0.5 * p.skew - 6, closed));
  }
  if (act === 'write') {
    const c = suit.map(244, 454);
    const tilt = s.turn - 4 - 12 * p.flip * (1 - p.flip);
    const lies = space(c.x, c.y, tilt);
    const { w, k, lag } = fetch(-1, lies.map(-34, 2));
    const pad = carry(w, tilt + lag, -34, 2, k);
    // The point follows the line. To measure, he holds the pencil upright at arm's length.
    const air = suit.map(428, 338 + 9 * p.slide);
    const tip = move(
      between(lies.map(p.tip.x, p.tip.y), air, p.measure),
      0,
      16 * Math.sin(Math.PI * p.measure)
    );
    const slant = mix(52, 4, p.measure);
    const other = fetch(1, space(tip.x, tip.y, slant).map(1, -54));
    const pen = carry(other.w, slant + other.lag, 1, -54, other.k);
    put(-1, limb(-1, w, pawL(w, 6), 45));
    put(-1, pad.show(props.notebook(p.written, p.flip) + fullStop(p.stop, p.flip)));
    put(-1, fingers(w, 4, closed));
    put(1, limb(1, other.w, '', 45));
    put(1, pen.show(props.pencil()));
    put(1, pawR(other.w, slant - 40));
  }
  if (act === 'mic') {
    // Held out to the learner, the microphone points at him: its head comes near and grows.
    const way = between(suit.map(322, 398), suit.map(386, 408 - 6 * p.nods), p.offer);
    const goal = move(way, 0, -20 * Math.sin(Math.PI * p.offer));
    const angle = mix(-7, 9, p.offer) + 4 * p.knock;
    const { w, k, lag } = fetch(1, goal);
    const mic = carry(w, angle + lag, 0, 0, k);
    const fist = group(
      `scale(${n(mix(1, 1 + 0.16 * p.offer, on))})`,
      pawR(point(0, 0), 20 * p.offer - 3)
    );
    // A finger knocks at it. Then the paw opens: please, you.
    const skin = space(goal.x, goal.y, angle).map(-36, -72);
    const knocks = space(skin.x, skin.y, 40).map(0, 49 + 24 * (1 - p.tap));
    const asks = suit.map(120, 352 - 8 * p.nods);
    const left = between(hipL, between(knocks, asks, p.invite), on);
    const [stem, ball] = microphone(p.offer);
    put(1, limb(1, w, mic.show(stem) + at(w.x, w.y, 0, fist), 45, mix(0.6, 2, p.offer)));
    put(1, mic.show(ball));
    const open = on * ramp(p.invite, 0.5, 1);
    put(
      -1,
      limb(
        -1,
        left,
        open
          ? paw(move(left, -8 * open, -14 * open), mix(11, 18 * p.nods - 44, open), open, -1)
          : fingertip(left, 40, on * (1 - ramp(p.invite, 0, 0.5)), -1),
        40,
        mix(0.6, 2, p.invite)
      )
    );
  }
  if (act === 'hear') {
    // One tin is at his ear, and the other one waits for the learner's words.
    const ear = skull.map(124, 168);
    const out = 90 + s.tilt;
    const rests = space(ear.x, ear.y, out);
    const one = fetch(-1, rests.map(42, 30));
    const tinA = carry(one.w, out + one.lag, 42, 30, one.k);
    const far = suit.map(400 + 8 * p.hard, 384 - 4 * p.nods);
    const other = fetch(1, far);
    const tinB = carry(other.w, 6 + other.lag, 2, 34, other.k * (1 + 0.1 * p.hard));
    const mouth = tinB.map(0, 0);
    put(-1, limb(-1, one.w, pawL(one.w, 14), 20));
    put(-1, tinA.show(tin));
    put(-1, fingers(tinA.map(24, 32), s.tilt + one.lag, closed));
    put(1, limb(1, other.w, pawR(other.w, 4), 45));
    const string = twine(tinA.map(0, 62), tinA.map(0, 130), tinB.map(-34, 30), p.words, t);
    put(0, fade(ramp(on, 0.6, 0.85), string));
    put(1, tinB.show(tinMouth), fingers(other.w, -4, closed));
    put(
      0,
      fade(
        ramp(on, 0.6, 1),
        at(mouth.x + 24, mouth.y - 3, -14, group('scale(.8)', props.waves(1 - t, 1)))
      )
    );
  }
  if (act === 'think') {
    const chin = skull.map(228 + s.yaw, 264 + 5 * p.tap);
    const goal = pushing(s, skull, -1);
    const left = between(hipL, between(space(chin.x, chin.y, 14).map(0, 49), goal, p.push), on);
    front =
      limb(1, hipR, pawR(hipR, -17), 40, 0.6, 0) +
      limb(-1, left, fingertip(left, mix(14, goal.angle, p.push), on, -1), 45, 1.3) +
      fade(on, at(376, 130, 0, group(`scale(${n(0.4 + 0.6 * on)})`, props.thought(t))));
  }
  if (act === 'card') {
    // One paw holds the lower edge. A finger of the other one pushes the side, and round it goes.
    const lies = suit.map(262, 434);
    const { w, k, lag } = fetch(-1, lies);
    const card = carry(w, p.askew + lag, 0, 0, k);
    const side = space(lies.x, lies.y, p.askew).map(58 - 12 * p.flick, 10 * p.level - 78);
    const reach = p.reach * ramp(on, 0.4, 1);
    const right = between(hipR, space(side.x, side.y, -52).map(0, 49), reach);
    put(-1, limb(-1, w, pawL(w, 2), 45));
    put(-1, card.show(props.card(p.turned, 'house')));
    put(-1, fingers(move(w, 0, 2), 2, closed));
    put(1, limb(1, right, fingertip(right, -52, reach, 1), 45, 0.6, reach));
  }
  if (act === 'chat') {
    // In the end he presses the phone to his heart with both paws.
    const c = suit.map(274 - 4 * p.hug + 2 * p.buzz, 404 - 30 * p.hug);
    const tilt = 2 * p.buzz + p.type - 4 - 8 * p.hug;
    const lies = space(c.x, c.y, tilt);
    const grip = between(point(-38, 20 - 5 * p.type), point(14, -14), p.hug);
    const { w, k, lag } = fetch(-1, lies.map(grip.x, grip.y));
    const phone = carry(w, tilt + lag, grip.x, grip.y, k);
    const right = between(
      hipR,
      lies.map(mix(34, -8, p.hug), mix(20 + 5 * p.type + 6 * p.send, 24, p.hug)),
      on
    );
    put(-1, phone.show(props.phone(0.3 + 0.4 * p.light)));
    put(1, limb(1, right, pawR(right, -20), 50));
    put(-1, limb(-1, w, pawL(w, 20), 50));
    // The bubbles come when the phone is in its place.
    const bubble = (x, y, size, art) =>
      at(x, y, 0, group(`scale(${n(ramp(on, 0.75, 1) * size)})`, art));
    put(0, bubble(158, 356, p.mine, sketch(p.drawn, p.askew)));
    put(0, bubble(402, 366, 1.05 * p.bubble, message(t, p.answer)));
  }
  if (act === 'search') {
    // The plan unrolls on the way.
    const slope = 5 + s.turn;
    const other = fetch(1, suit.map(392, 392));
    const sheet = carry(other.w, slope + other.lag, 0, 0, other.k, other.open);
    const spot = sheet.map(p.spot.x, p.spot.y);
    const pupil = point(220 + s.yaw + 9 * s.lookX, 173 + s.pitch + 9 * s.lookY);
    const eyeAt = skull.map(pupil.x, pupil.y);
    // The paw goes where the lens has to be: over the plan, or over his eye. On the way it swings
    // out, past the cheek, so the lens does not cover the mouth.
    const { y } = props.lens;
    const low = space(spot.x, spot.y, 72).map(0, -y),
      high = space(eyeAt.x, eyeAt.y, p.peer - 14).map(0, -y);
    const raised = move(between(low, high, p.up), -56 * Math.sin(Math.PI * p.up), 0);
    const one = fetch(-1, raised);
    const angle = mix(72, p.peer - 14, p.up) + one.lag;
    const loupe = carry(one.w, angle, 0, 0, one.k);
    const middle = loupe.map(0, y);
    const shows = (q) => clamp(1.6 - Math.hypot(middle.x - q.x, middle.y - q.y) / 40);
    const larger = (tilt, by, q, art) =>
      group(`rotate(${n(tilt - angle)}) scale(${by}) translate(${n(-q.x)} ${n(-q.y)})`, art);
    const big = eye(220 + s.yaw, 172 + s.pitch, -1, s).replaceAll('te-lid', 'te-large-lid');
    const eyeball = larger(s.tilt, 1.75, pupil, big);
    const glass = props.magnifier(
      fade(shows(eyeAt), circle(0, 0, 60, '#d9691f')) +
        fade(on * shows(spot), larger(slope, 1.6, p.spot, plan(p.alarm)))
    );
    // The eye lies over the glass, which would dull it.
    const clear =
      `<clipPath id="te-loupe">${circle(0, y, 44, '#000')}</clipPath>` +
      `<g clip-path="${paint('loupe')}">${at(0, y, 0, eyeball)}</g>`;
    put(1, limb(1, other.w, pawR(other.w, -8), 40));
    put(1, sheet.show(plan(p.alarm)));
    put(1, fingers(other.w, -84, closed));
    put(-1, limb(-1, one.w, loupe.show(glass + fade(shows(eyeAt), clear)), 40, 1.4));
    put(-1, pawL(one.w, 8 + angle));
  }
  if (act === 'glad') {
    // The arms swing out and up. The near paw goes to the beret, one finger under its rim, and the
    // far one opens to the side: all this is for you.
    const out = Math.sin(Math.PI * on);
    const swung = (hip, to, side) => move(between(hip, to, on), side * 34 * out, 14 * out);
    const edge = onBeret(s, 113, 120);
    const rim = skull.map(edge.x, edge.y);
    const left = swung(hipL, space(rim.x, rim.y, 13).map(0, 52), -1);
    const right = swung(hipR, suit.map(450 + 5 * p.salute, 280 + 5 * p.wave), 1);
    const open = ramp(on, 0.25, 1);
    const palm = paw(move(right, 13 * open, -26 * open), mix(-17, 50 - 4 * p.wave, open), open, 1);
    put(1, limb(1, right, palm, 40, 0.9));
    put(-1, limb(-1, left, fingertip(left, 13, ramp(on, 0.5, 0.95), -1), 40, 1.2));
  }
  if (act === 'sorry') {
    // The paws give way a little when the face turns between them.
    const cheeks = [122 + 12 * s.squeeze, 394 - 12 * s.squeeze].map((x) => x + 0.5 * s.yaw);
    const [left, right] = [hipL, hipR].map((hip, i) => between(hip, skull.map(cheeks[i], 252), on));
    const press = ramp(on, 0.6, 1);
    const shades = cheeks.map((x, i) => oval(x + 6 - 12 * i, 234, 48, 56, paint('shade'))).join('');
    face += fade(press, `<defs>${shade}</defs><g clip-path="${paint('skin')}">${shades}</g>`);
    // The fur wrinkles where a paw pushes it.
    const wrinkle = (w, side) =>
      fade(
        s.squeeze * press,
        at(w.x, w.y, s.tilt, group(`scale(${side} 1)`, ink('M28 -36Q40 -16 32 8', '#a54410', 4.5)))
      );
    const hand = (w, side, angle) =>
      holding(w, mix(side < 0 ? 11 : -17, angle + s.tilt, on), side, press);
    put(1, wrinkle(right, -1), limb(1, right, hand(right, 1, -14), 30, 2.4));
    put(-1, wrinkle(left, 1), limb(-1, left, hand(left, -1, 14), 30, 2.4));
  }
  if (act === 'doze') {
    // The roll lies across his chest, and his cheek rests on its upper end.
    const lies = suit.map(278, 388 - 2 * p.breath);
    const { w, k, lag } = fetch(-1, lies);
    const right = between(hipR, space(lies.x, lies.y, 38).map(6, -76), ramp(on, 0.3, 1));
    const rolled = carry(w, 38 + lag, 0, 0, k).show(roll);
    if (hidden[-1]) behind += rolled;
    else back = rolled;
    put(1, limb(1, right, pawR(right, -60), 50));
    put(-1, limb(-1, w, pawL(w, 40), 45));
    front +=
      sole(204, 509, -1, ramp(on, 0.2, 1)) +
      sole(357, 507, 1, ramp(on, 0.2, 1)) +
      fade(ramp(on, 0.6, 1), at(380, 232, 0, props.sleep(t)));
  }
  const body = legs(s, suit) + torso(s, suit, sleeves[1]) + sleeves[-1];
  return onStage(
    defs + props.defs + suit.show(paddle(s)) + behind + body + back + skull.show(face) + front
  );
}

export function teodor(event, t, take = 1, gaze = undefined, on = 1) {
  if (isDoing(event) || isMood(event)) {
    if (!on) return teodor('rest', t, take, gaze);
    return perform(event, t % 1, gaze ?? point(0, 0), on);
  }
  const {
    s,
    suit,
    skull,
    leftShoulder,
    rightShoulder,
    left,
    right,
    draftingPose: p,
    near,
    far,
  } = layout(event, t, take, gaze);
  const L = arm(leftShoulder, left, -1, s, event, !!p);
  const R = arm(rightShoulder, right, 1, s, event, !!p);
  let front = '',
    mid = '';
  if (p) {
    mid =
      L.upper +
      L.lower +
      oval(left.x, left.y, 27, 25, paint('backPaw')) +
      blueprint(p) +
      paperGrip(p) +
      R.upper;
    front =
      fade(0.14, segment(move(R.e, -2, 4), move(right, -4, 6), 24, 19, '#552004')) +
      R.lower +
      pencilGrip(p);
  } else if (near) {
    mid = L.upper;
    front =
      R.lower +
      (s.palm > 0
        ? paw(move(right, 13 * s.palm, -9 * s.palm), mix(-17, 68, s.palm), 0.86 * s.palm)
        : fingertip(right, far.angle, far.amount, 1)) +
      L.lower +
      fingertip(left, near.angle, near.amount, -1);
  } else {
    const r = s.rightLift,
      l = s.leftLift;
    const pad = ramp(r, 0.13, 0.75);
    const waveAngle = mix(-17, 19 + 25 * s.wave, r);
    mid = R.lower + paw(move(right, 13 * r, -26 * r), waveAngle, pad) + L.upper;
    front = L.lower;
    if (s.contact > 0) {
      front += fingertip(left, 19, s.contact);
    } else if (s.highFive > 0) {
      front += highFive(left, s);
    } else {
      front += paw(move(left, -15 * l, -26 * l), mix(11, -30, l), ramp(l, 0.13, 0.75), -1);
    }
  }
  const main = suit.show(paddle(s)) + legs(s, suit) + torso(s, suit, p ? '' : R.upper) + mid;
  return onStage(defs + main + skull.show(head(s)) + front);
}
