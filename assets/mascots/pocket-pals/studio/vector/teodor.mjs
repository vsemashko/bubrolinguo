// Teodor Mostowski. All distances use the same 500 x 540 stage, feet at y=506.
// The head is drawn level, then turns about its own pivot. The sheet, the pencil
// and each grip have independent local coordinate systems.
import { isPresence, presence } from './presence.mjs';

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
  const w = (side < 0 ? 16.5 : 15) + 1.9 * closed + 4 * worry;
  const h = mix(20.7 + 2.6 * worry, 2.55, closed);
  const brow = side * (s.thought * 6 - s.surprise * 3);
  const lid = y + 1 + s.lookY * 1.6;
  const cx = x + (s.lookX * (side < 0 ? 9 : 7) - 2 * side * worry) * (1 - closed);
  const cy = lid + s.lookY * 7.9 * (1 - closed);
  const gleam = side < 0 ? 4 : 3;
  // The eye closes to a single curved lash. The glint stays behind the
  // upper lid and disappears when it passes over the light.
  const arc = closed * (-6.3 + 3.5 * s.thought + 14 * worry);
  const a = 0.5523 * w,
    b = 0.5523 * h;
  const outer = arc * 0.48 + closed;
  const contour = `M${-w} ${closed}
    C${-w} ${outer - b} ${-a} ${arc - h} 0 ${arc - h}
    S${w} ${outer - b} ${w} ${closed}
    C${w} ${outer + b} ${a} ${arc + h} 0 ${arc + h}
    S${-w} ${outer + b} ${-w} ${closed}Z`;
  const mask = side < 0 ? 'te-lid-l' : 'te-lid-r';
  const shine =
    closed < 0.76
      ? `<clipPath id="${mask}">${path(contour, '#000')}</clipPath><g clip-path="url(#${mask})">` +
        oval(
          gleam,
          -7 + closed * 4,
          5.65 + worry,
          (5.65 + worry) * (1 - ramp(closed, 0.22, 0.76)),
          '#fff9df'
        ) +
        fade(worry, circle(-6, 4, 3.55, '#fff6dd') + ink('M-10 15 Q-2 21 9 15', '#c07338', 3.3)) +
        '</g>'
      : '';
  const eyebrow =
    side < 0
      ? path('M-16 5 Q-11 -7 2 -8 Q11 -8 16 -1 C7 -3 -5 0 -16 5', '#78300b')
      : path('M-14 -1 Q-7 -10 4 -7 Q14 -4 16 6 Q4 -2 -14 -1', '#78300b');
  return (
    at(cx, cy, 0, path(contour, paint('eye')) + shine) +
    at(
      x - 4 * side * worry,
      y - 48 + s.brow + brow,
      side * (3 + s.thought * 13 + 24 * worry),
      worry === 0 ? eyebrow : group(`scale(${1 + 0.47 * worry} ${1 + 0.38 * worry})`, eyebrow)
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
  return group(
    `translate(0 ${n(s.frames)})`,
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
  const teeth = mix(mix(241 + open * 22, 231, s.gasp), 228, tuck);
  const low = mix(mix(242 + open * 26, 271, s.gasp), 218, tuck);
  const lip = 15 * s.gasp;
  const contour = `M244 228 C${251 - lip} ${low} ${294 + lip * 2} ${low + 10 * (1 - s.gasp)} 313 226 L302 205 L267 206 Z`;
  const smile =
    path(contour, '#511b0b') +
    path(`M264 229 L269 ${teeth - 2} Q280 ${teeth + 2} 296 ${teeth - 1} L304 226Z`, '#fffefa') +
    ink(`M284 226 L282 ${teeth - 1}`, '#efcaab', 1.6) +
    fade(
      s.gasp * (1 - tuck),
      `<clipPath id="te-mouth">${path(contour, '#000')}</clipPath><g clip-path="url(#te-mouth)">` +
        oval(281, 254, 17, 4.1, '#e58a66') +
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
            `scale(${f + 0.42 * puff} ${relax})`,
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
function head(s) {
  const droop = s.slump;
  const face = at(
    s.yaw,
    s.pitch,
    0,
    oval(184, 216, 18, 16, '#fc8c53') +
      oval(362, 214, 14, 15, '#fc8c53') +
      eye(220, 172, -1, s) +
      eye(328, 170, 1, s) +
      glasses(s) +
      mouth(s)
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
  const hat = group(pivot(s.cap, 259, 99), wool);
  return (
    oval(137, 163 + droop * 16, 32, 31, paint('ear')) +
    oval(134, 165 + droop * 16, 21, 19, '#9b3c10') +
    oval(366, 139 + droop * 15, 29, 30, paint('ear')) +
    oval(366, 143 + droop * 15, 18, 20, '#993e11') +
    path(
      'M155 118 C202 83 293 71 341 103 C373 123 375 161 385 188 C409 238 377 281 314 291 C269 299 179 291 144 264 C103 245 110 194 136 166 C147 151 151 142 155 118Z',
      paint('fur')
    ) +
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
    )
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
function segment(a, b, r, s, color) {
  const x = b.x - a.x,
    y = b.y - a.y,
    d = Math.hypot(x, y);
  return at(
    a.x,
    a.y,
    Math.atan2(y, x) / rad,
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
  const sleeve = between(a, e, 0.54);
  const d = Math.hypot(sleeve.x - a.x, sleeve.y - a.y);
  const angle = Math.atan2(e.y - a.y, e.x - a.x) / rad;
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
    upper: segment(a, e, 29, 25, color) + cuff,
    lower: segment(e, w, 24.8, 20.5, far ? paint('backPaw') : paint('paw')),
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

function layout(event, t, take, gaze) {
  const s = acting(event, t, take, gaze);
  const suit = space(276 + s.x, 429 + s.dip - s.lift, s.turn, 276, 429);
  const skull = space(253 + s.x + s.turn * 1.65, 180 + s.dip + s.nod - s.lift, s.tilt, 255, 180);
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

export function teodor(event, t, take = 1, gaze = undefined) {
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
  const footL = foot(
    210 + s.x * 0.11 + 18 * s.tuck,
    506 - s.lift - 9 * s.tuck,
    -1,
    suit.map(242, 448),
    s
  );
  const footR = foot(
    351 + s.x * 0.11 - 11 * s.tuck,
    503 - s.lift - 14 * s.tuck,
    1,
    suit.map(334, 448),
    s
  );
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
  const main = suit.show(paddle(s)) + footR + footL + torso(s, suit, p ? '' : R.upper) + mid;
  return group(
    `translate(250 506) scale(${scale}) translate(-250 -506)`,
    defs + main + skull.show(head(s)) + front
  );
}
