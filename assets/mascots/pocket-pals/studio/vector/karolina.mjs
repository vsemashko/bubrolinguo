// Karolina. The drawing is modeled in artwork coordinates, with x=105 at the
// left edge of the 500 × 540 stage. All anchors below use those same units.
import { beat, doings, isDoing, isMood, isPresence, moods, presence, swing } from './presence.mjs';
import { kit } from './props.mjs';

const origin = 105;
const rad = Math.PI / 180;
const tau = 2 * Math.PI;
const release = 0.25;
const caught = 0.74;
const P = (x, y) => ({ x, y });
const n = (v) => Math.round(v * 100) / 100;
const xy = (p) => n(p.x) + ' ' + n(p.y);
const add = (p, x, y) => P(p.x + x, p.y + y);
const lerp = (a, b, t) => a + (b - a) * t;
const bound = (x) => Math.max(0, Math.min(1, x));
const length = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const direction = (a, b) => Math.atan2(b.y - a.y, b.x - a.x) / rad;
const eased = (q) => {
  const t = bound(q);
  return t * t * (3 - 2 * t);
};
const ramp = (t, a, b) => eased((t - a) / (b - a));
const peak = (t, a, b, c) => ramp(t, a, b) * (1 - ramp(t, b, c));
const hold = (t, a, b, c, d) => ramp(t, a, b) * (1 - ramp(t, c, d));
const turn = (p, angle, cx, cy) => {
  const a = angle * rad,
    dx = p.x - cx,
    dy = p.y - cy;
  return P(cx + Math.cos(a) * dx - Math.sin(a) * dy, cy + Math.sin(a) * dx + Math.cos(a) * dy);
};
const path = (d, fill, attr = '') => '<path d="' + d + '" fill="' + fill + '" ' + attr + '/>';
const stroke = (d, color, width, attr = '') =>
  path(
    d,
    'none',
    'stroke="' +
      color +
      '" stroke-width="' +
      n(width) +
      '" stroke-linecap="round" stroke-linejoin="round" ' +
      attr
  );
const ellipse = (x, y, rx, ry, c, attr = '') =>
  '<ellipse cx="' +
  n(x) +
  '" cy="' +
  n(y) +
  '" rx="' +
  n(rx) +
  '" ry="' +
  n(ry) +
  '" fill="' +
  c +
  '" ' +
  attr +
  '/>';
const disk = (x, y, r, c) => ellipse(x, y, r, r, c);
const group = (tr, art) => '<g transform="' + tr + '">' + art + '</g>';
const rotate = (a, x, y, art) => group('rotate(' + n(a) + ' ' + n(x) + ' ' + n(y) + ')', art);
const offset = (x, y, art) => group('translate(' + n(x) + ' ' + n(y) + ')', art);
const at = (p, a, art) => offset(p.x, p.y, rotate(a, 0, 0, art));
const fade = (v, art) => (v < 0.001 ? '' : '<g opacity="' + n(bound(v)) + '">' + art + '</g>');
const swatch = (id) => 'url(#ka-' + id + ')';
const clip = (id, d, art) =>
  '<defs><clipPath id="ka-cut-' +
  id +
  '">' +
  path(d, 'black') +
  '</clipPath></defs><g clip-path="url(#ka-cut-' +
  id +
  ')">' +
  art +
  '</g>';
const inks = {
  head: ['#9e5028', '#bd6735'],
  fringe: ['#6d351a', '#93481f'],
  ear: ['#974b24', '#713217'],
  chin: ['#ffddb1', '#ffca93'],
  nose: ['#643119', '#3d170a'],
  tongue: ['#ff9465', '#ee694d'],
  shirt: ['#ffedcb', '#ffe1b5'],
  cuff: ['#fff1d2', '#ffe0b0'],
  pine: ['#435432', '#303b25'],
  paw: ['#984c26', '#7a381b'],
  mitten: ['#a4582c', '#7d381c'],
  hind: ['#642c14', '#8b4321'],
  thigh: ['#994b22', '#af5e31'],
  toes: ['#864120', '#582410'],
  tail: ['#914923', '#7d3e1f'],
  scarf: ['#e7553e', '#d13829'],
  fold: ['#c23524', '#ac271a'],
  wing: ['#fffefa', '#d1edff'],
  paper: ['#83bfeb', '#4891d5'],
  crease: ['#307bbc', '#245a9c'],
};
const defs =
  '<defs>' +
  Object.entries(inks)
    .map(
      ([k, [a, b]]) =>
        '<linearGradient id="ka-' +
        k +
        '" x1="30%" y1="0%" x2="48%" y2="100%"><stop stop-color="' +
        a +
        '"/><stop offset="1" stop-color="' +
        b +
        '"/></linearGradient>'
    )
    .join('') +
  '</defs>';
const cream = '#ffe5bc';
const ink = '#461d0e';
const props = kit('ka-', '#3b86c8');
/** What goes round for as long as it is needed: an act beside an exercise, a mood after an answer. */
const rounds = { ...doings, ...moods };
const lasts = (event) => isDoing(event) || isMood(event);

/** A path on its way to another one with the same commands. */
function morph(from, to, t) {
  if (!t) return from;
  const goals = to.match(/[\d.]+/g).map(Number);
  let i = 0;
  return from.replace(/[\d.]+/g, (v) => n(lerp(Number(v), goals[i++], t)));
}

function bow(s) {
  const spot = (x, y, r = 6.9) => disk(x, y, r, cream);
  // The loops stand up like ears. When she is sorry they hang down on both sides of her head.
  const limp = s.droop || 0;
  const cut = (up, down) => morph(up, down, limp);
  const dot = (x, y, u, v) => spot(lerp(x, u, limp), lerp(y, v, limp));
  const leftLoop = cut(
    'M337 120 Q300 84 242 119 Q239 121 244 123 C275 139 296 161 338 130Z',
    'M337 119 Q278 78 222 192 Q221 199 229 197 C256 174 296 168 338 131Z'
  );
  const rightLoop = cut(
    'M334 119 C329 85 364 57 403 61 Q394 118 344 126Z',
    'M334 119 C360 73 446 84 475 160 Q416 133 344 128Z'
  );
  const strip =
    'M287 292 C246 284 238 249 250 204 C263 151 324 111 389 112 Q423 112 435 140 C389 112 320 137 299 190 C290 213 275 234 260 245 Q267 251 280 250 Q259 276 287 292Z';
  const band =
    path(strip, swatch('scarf')) +
    clip(
      'dots',
      strip,
      spot(259, 266) +
        spot(261, 224) +
        spot(270, 189) +
        spot(293, 161) +
        spot(325, 142) +
        spot(365, 126) +
        spot(404, 128) +
        // Red on red: only their shade keeps the hanging loops apart from the band.
        fade(0.42 * limp, offset(3, 7, path(leftLoop + rightLoop, '#7d1a10')))
    );
  const left = rotate(
    s.bowLeft,
    333,
    130,
    path(leftLoop, swatch('scarf')) +
      path(
        cut(
          'M242 120 C284 141 300 102 334 130 C307 131 299 152 249 126Z',
          'M225 192 C255 137 292 116 334 130 C312 146 272 158 232 192Z'
        ),
        swatch('fold'),
        'opacity=".59"'
      ) +
      path(
        cut(
          'M298 120 Q316 115 331 131 Q318 123 298 120',
          'M294 124 Q314 116 331 131 Q314 124 294 124'
        ),
        '#aa261a'
      ) +
      dot(272, 117, 250, 160) +
      dot(300, 127, 286, 123)
  );
  const right = rotate(
    s.bowRight,
    341,
    122,
    path(rightLoop, swatch('scarf')) +
      path(
        cut(
          'M340 119 Q350 106 372 89 Q364 105 341 125Z',
          'M340 119 Q354 103 384 100 Q362 110 341 125Z'
        ),
        '#b72f20'
      ) +
      path(
        cut(
          'M350 119 Q389 109 401 70 Q389 118 350 119',
          'M350 122 Q424 110 464 146 Q412 130 350 122'
        ),
        '#b82e1c',
        'opacity=".46"'
      ) +
      dot(352, 94, 376, 102) +
      dot(380, 81, 431, 116)
  );
  const knot =
    path('M322 123 Q338 103 350 122 Q348 127 343 132 L333 137Z', swatch('scarf')) +
    path('M327 119 A7 7 0 0 1 338 128L333 129Z', cream);
  return { band, loops: right + left + knot };
}

// Sweep the inner brow tips up and together, leaving the outer ends low.
// The same outline changes curvature continuously as she recovers.
function worriedBrow(far, w) {
  const b = (x, y, u, v) => xy(P(lerp(x, u, w), lerp(y, v, w)));
  const start = far ? P(-11, -1) : P(-18, 4);
  const end = far ? P(13, 0) : P(18, -5);
  const line =
    'M' +
    b(start.x, start.y, -22, 8) +
    ' C' +
    (far
      ? b(-1 / 3, -13, -10, 7) + ' ' + b(23 / 3, -38 / 3, 1, 1)
      : b(-11, -10, -10, 7) + ' ' + b(12, -16, 1, 1)) +
    ' ' +
    b(end.x, end.y, 10, -11) +
    ' C' +
    b(end.x, end.y, 15, -17) +
    ' ' +
    b(end.x, end.y, 22, -12) +
    ' ' +
    b(end.x, end.y, 17, -5) +
    ' C' +
    (far
      ? b(5, -16 / 3, 8, 7) + ' ' + b(-3, -17 / 3, -8, 12)
      : b(16 / 3, -5, 8, 7) + ' ' + b(-20 / 3, -2, -8, 12)) +
    ' ' +
    b(start.x, start.y, -21, 11) +
    ' Q' +
    b(start.x, start.y, -24, 10) +
    ' ' +
    b(start.x, start.y, -22, 8) +
    'Z';
  return group('scale(' + n(far ? -1 + 0.16 * w : 1) + ' 1)', path(line, '#391507'));
}

/** Two teeth on a lower lip that bulges under them. */
const bitten =
  path('M-13 14 C-12 25 12 25 13 13 Q0 9 -13 14Z', '#f0a06e') +
  stroke('M-12 19 C-8 25 8 25 12 18', '#b8622f', 2.4) +
  path('M-9.5 3V12.5Q-9 16 -5 16Q-.6 16 -.6 12.5V2Z', '#fffaf0') +
  path('M.6 2V12.5Q.6 16 5 16Q9 16 9.5 12.5V3Z', '#fffaf0');

// Close the smile, catch a small breath, and pull the same mouth corners
// down. The open oval narrows to a high arch over a trembling lower lip.
function uncertainMouth(s) {
  const { frown: f, gasp: g, bite = 0 } = s;
  const intensity = f + g;
  const half = 25 * f + 9.5 * g;
  const left = -23 * (1 - intensity) - half,
    right = 15 * (1 - intensity) + half;
  const bottom = 14 * intensity + 3 * f;
  const a = P(left, bottom - 1 + intensity);
  const b = P(right, bottom - 2 + 2 * intensity);
  const control = P(-3 + 3 * intensity, 10 - 21 * intensity - 2 * f);
  const tangent = (end) =>
    xy(P(lerp(end.x, control.x, 2 / 3) + Math.sign(end.x) * g * 6, lerp(end.y, control.y, 2 / 3)));
  const arch = ` C${tangent(a)} ${tangent(b)} ${xy(b)}`;
  const opening = `M${xy(a)}${arch} C${n(right + 2 * g)} ${n(34 * g + 6 * f)} ${n(left - 2 * g)} ${n(34 * g + 6 * f)} ${xy(a)}Z`;
  const corner = (x, y, target) =>
    xy(P(lerp(x, target.x, intensity), lerp(y, target.y, intensity)));
  const lip = `M${corner(-27, 1, a)} Q${corner(-25, -3, a)} ${xy(a)}${arch} Q${corner(24, 4, b)} ${corner(29, -3, b)}`;
  return at(
    P(410 + s.turn * 11, 231 + s.lookY * 2 + intensity),
    -12 - 10 * f,
    fade(intensity, path(opening, '#401608')) +
      stroke(lip, ink, 2.65 + 4.4 * f) +
      fade(f * (1 - bite), stroke('M-7 18 Q0 14 7 18', '#c5733d', 2.4)) +
      // The teeth slip out from under the lip and back.
      fade(5 * bite, group('scale(1 ' + n(bite) + ')', bitten))
  );
}

// Each eyelid closes along a curved lash. Gaze travels under the lid.
function eye(p, far, s) {
  // The near eye can peek while the other one stays shut.
  const closed = far ? s.blink : Math.max(s.blink * (1 - (s.peek || 0)), s.wink);
  const gap = 1 - closed;
  const concern = s.worry || 0;
  // A laughing eye closes upwards, a sleeping one lets its lid hang.
  const asleep = s.asleep || 0;
  // Close to the glass the iris narrows, so there is white around it.
  const narrow = far ? 1 : 1 - 0.3 * (s.peer || 0);
  const w = (far ? 16 : 21) + 2.4 * concern;
  const top = 5 - 22 * gap - s.wide * 4 * gap;
  const bottom = top + gap * (32 + 5 * s.wide);
  const edge = 5 - 2 * gap;
  const line =
    'M-' +
    w +
    ' ' +
    n(edge) +
    ' C-' +
    n(w * 0.65) +
    ' ' +
    n(top - 7 * gap - 11 * closed + (far ? -3 : 6) * gap * concern + 21 * closed * asleep) +
    ' ' +
    n(w * 0.5) +
    ' ' +
    n(top - 7 * gap - 10 * closed + (far ? 6 : -3) * gap * concern + 21 * closed * asleep) +
    ' ' +
    w +
    ' ' +
    n(edge);
  const lid =
    line +
    ' Q' +
    n(w * 0.73) +
    ' ' +
    n(bottom + 5) +
    ' 0 ' +
    n(bottom) +
    ' Q-' +
    n(0.95 * w) +
    ' ' +
    n(bottom) +
    ' -' +
    w +
    ' ' +
    n(edge) +
    'Z';
  const irisX = s.lookX * 8.6 + (far ? -3 : -4);
  const irisY = 1 + s.lookY * 6;
  const eyeWhite = '#ffedcd';
  const lash = far
    ? path('M10 0 Q17 1 22 -6 Q21 6 14 7Z', '#411c0b')
    : path('M-16 0 Q-24 6 -39 -1 Q-33 10 -16 7Z', '#411c0b');
  const paint = clip(
    far ? 'farEye' : 'nearEye',
    lid,
    path(lid, eyeWhite) +
      ellipse(
        irisX,
        irisY,
        ((far ? 11.8 : 15) + 2 * concern) * narrow,
        ((far ? 16.5 : 18) + 3 * concern) * narrow,
        '#37170b'
      ) +
      disk(irisX + 5, irisY - 6 - 3 * concern, (far ? 3.5 : 4.7) + 1.4 * concern, '#fffae5') +
      fade(concern, disk(irisX - 4, irisY + 1, far ? 2 : 2.4, '#ffecbd'))
  );
  const brow = far
    ? path('M-13 0 Q-5 -19 11 -1 Q-1 -8 -13 0Z', ink)
    : path('M-18 4 C-11 -10 12 -16 18 -5 Q-1 -5 -18 4Z', ink);
  const sign = far ? 1 : -1;
  // A big voice pulls the brows down and together, a small one lifts them apart.
  const stern = s.stern || 0;
  const baseY = -39 - 5 * s.wide + 5 * closed + sign * s.brow + 9 * stern;
  const wry = far ? 0 : 8 * (s.wry || 0);
  const browPosition = P(
    lerp(far ? 4 : -6, far ? 3 : -5, concern),
    lerp(baseY, -32, concern) - wry
  );
  const browAngle = lerp(sign * (s.brow * 1.45 - 20 * stern), far ? 1 : -2, concern);
  return at(
    p,
    far ? -31 : -16,
    fade(ramp(gap, 0.14, 0.56), paint) +
      stroke(line, ink, 2.1 + (2.6 + 1.5 * (s.beam || 0)) * closed) +
      offset(0, closed * 1.6, lash) +
      at(browPosition, browAngle, concern ? worriedBrow(far, concern) : brow)
  );
}

function mouth(s) {
  if (s.frown || s.gasp) return uncertainMouth(s);
  const open = s.open;
  const big = 1 + 0.2 * (s.beam || 0);
  const span = big * (1 - 0.49 * s.o);
  const x = 410 + s.turn * 11;
  const lip = 'M-24 0 Q-4 ' + n(6 - 7 * s.o) + ' 17 0';
  const low = 1 + open * 29;
  const silhouette =
    lip +
    ' C15 ' +
    n(low * 0.7) +
    ' 12 ' +
    n(low + 1) +
    ' 0 ' +
    n(low) +
    ' C-12 ' +
    n(low) +
    ' -16 ' +
    n(low * 0.54) +
    ' -24 0Z';
  return at(
    P(x, 231 + s.lookY * 2),
    -12,
    group(
      'scale(' + n(span) + ' ' + n(big) + ')',
      fade(
        ramp(open, 0.025, 0.18),
        path(silhouette, '#411709') +
          clip(
            'tongue',
            silhouette,
            path(
              'M-18 ' +
                n(low - 5) +
                ' Q-14 ' +
                n(low - 17) +
                ' -1 ' +
                n(low - 12) +
                ' Q10 ' +
                n(low - 16) +
                ' 14 ' +
                n(low - 4) +
                ' L14 34 L-18 34Z',
              swatch('tongue')
            )
          ) +
          stroke(silhouette, '#50200c', 2.2)
      ) +
        // The tip of her tongue shows while she takes pains.
        (s.tongue
          ? group(
              'scale(1 ' + n(s.tongue) + ')',
              path('M-1 3 Q-2 17 8 17 Q18 16 15 -2Z', swatch('tongue'))
            )
          : '') +
        stroke('M-27 1 Q-25 -3 -23 -1 Q-3 ' + n(10 - 8 * s.o) + ' 15 -2 Q24 4 29 -3', ink, 2.65)
    )
  );
}

/** The headphones come out from behind the bow, and their cups slide down to her ears. */
function headphones(on) {
  if (!on) return { behind: '', over: '' };
  const crown = P(325, 108);
  const slide = (x, y, u, v) => P(lerp(u, x, on), lerp(v, y, on));
  const [near, far] = [slide(240, 230, 275, 124), slide(446, 146, 385, 86)];
  const { behind, over } = props.headphones(near, far, crown, 37);
  const grown = (art) =>
    offset(crown.x, crown.y, scaled(ramp(on, 0, 0.45), offset(-crown.x, -crown.y, art)));
  return { behind: grown(behind), over: grown(over) };
}

function head(s) {
  const side = s.turn;
  const eyeTrack = side * 10;
  const cheeks = offset(
    side * 5,
    s.lookY * 2,
    path(
      'M297 263 C304 231 345 243 366 226 Q386 211 427 199 L444 205 C460 181 479 176 485 193 C502 250 422 298 358 300 Q290 298 297 263Z',
      swatch('chin')
    ) +
      path(
        'M323 293 C376 312 476 275 486 212 Q471 293 363 301 Q337 300 323 293',
        '#e79d5d',
        'opacity=".56"'
      )
  );
  const nose = offset(
    side * 12,
    s.lookY * 2,
    path(
      'M401 210 C402 202 425 190 432 199 Q437 206 426 217 C420 224 398 217 401 210Z',
      swatch('nose')
    ) +
      path(
        'M403 214 Q411 207 417 219 Q406 219 403 214 M425 201 Q433 201 431 207 Q425 206 425 201',
        '#341008'
      ) +
      stroke('M423 219 Q424 222 425 225', '#aa6235', 1.8)
  );
  const whiskers = offset(
    side * 6,
    s.lookY * 1.5,
    path(
      'M315 268 Q326 251 351 248 Q327 256 315 270Z M331 282 Q335 264 354 255 Q339 267 331 284Z',
      ink
    ) +
      path(
        'M457 206 Q484 190 506 205 Q481 199 457 207Z M459 213 Q488 207 504 227 Q481 214 459 214Z',
        ink
      )
  );
  const main =
    path(
      'M262 246 C270 210 290 150 343 134 C390 117 431 133 452 158 Q460 158 467 155 Q470 164 464 169 L477 183 Q488 194 488 211 C490 261 422 300 357 304 Q274 311 262 246Z',
      swatch('head')
    ) +
    path(
      'M270 236 C287 183 319 132 352 132 Q379 122 410 131 Q394 134 388 164 C324 144 313 190 270 236Z',
      swatch('fringe')
    ) +
    path('M351 132 L369 126 Q392 124 410 131 Q395 136 388 164Z', '#572914', 'opacity=".23"') +
    path('M455 159 Q466 159 467 155 Q470 164 464 169Z', '#753416');
  const ears =
    ellipse(240, 229, 24, 27, swatch('ear')) +
    ellipse(241, 229, 15, 15, '#632b14') +
    ellipse(436, 148, 18, 20, swatch('ear')) +
    ellipse(436, 148, 11, 11, '#5e2712');
  const fringe = path(
    'M260 244 C271 244 279 243 293 236 C271 249 268 272 283 290 Q265 281 273 255 Q258 251 260 244Z',
    '#6e3014'
  );
  // The headband and forehead overlap under the brow even at thumbnail resolution.
  const hairline = path('M351 135 Q392 102 434 142 L422 147 Q387 124 355 137Z', '#7e3b1a');
  const { band, loops } = bow(s);
  const { behind, over } = headphones(s.phones);
  return (
    ears +
    behind +
    hairline +
    main +
    // The headphones lie on the band, and the scarf ears stand up in front of them.
    (over ? band + fringe + over + loops : band + loops + fringe) +
    cheeks +
    fade(
      Math.max((s.worry || 0) * 0.43, s.blush || 0),
      ellipse(345, 243, 15, 7, '#e78152', 'transform="rotate(-20 345 243)"') +
        ellipse(455, 205, 13, 6, '#ed8758', 'transform="rotate(-22 455 205)"')
    ) +
    eye(P(353 + eyeTrack, 220 + s.lookY * 2.7), false, s) +
    eye(P(438 + side * 7, 180 + s.lookY * 2.7), true, s) +
    mouth(s) +
    nose +
    whiskers
  );
}

function tail(s) {
  const wave = s.tail,
    root = s.tailRoot;
  const sweep = s.trail || 0;
  const sag = s.tailDrop || 0;
  const tx = 248 - 29 * wave - 83 * sweep - 96 * sag,
    ty = 329 + 22 * wave + 10 * root - 53 * sweep + 121 * sag;
  const x = 340 + s.hip.x,
    y = 434 + s.hip.y;
  const shape =
    'M' +
    n(x) +
    ' ' +
    n(y - 31) +
    ' C' +
    n(279 + root * 14 + s.hip.x) +
    ' ' +
    n(432 + s.hip.y) +
    ' ' +
    n(tx - 28 + 80 * sag) +
    ' ' +
    n(380 + 28 * wave + s.hip.y + 55 * sag) +
    ' ' +
    n(tx + 2) +
    ' ' +
    n(ty + 6) +
    ' Q' +
    n(tx + 7 - 28 * sag) +
    ' ' +
    n(ty - 9 + 16 * sag) +
    ' ' +
    n(tx - 9) +
    ' ' +
    n(ty - 2 + 17 * sag) +
    ' C' +
    n(tx - 71 + 25 * sweep + 89 * sag) +
    ' ' +
    n(ty + 18 + 18 * sag) +
    ' ' +
    n(183 - 19 * wave - 42 * sweep + 45 * sag) +
    ' ' +
    n(475 + s.hip.y) +
    ' ' +
    n(x - 49) +
    ' ' +
    n(y + 40) +
    ' Q' +
    n(x - 6) +
    ' ' +
    n(y + 40) +
    ' ' +
    n(x + 14) +
    ' ' +
    n(y - 21) +
    'Z';
  const edge =
    'M' +
    n(187 - 20 * wave - 25 * sweep - 49 * sag) +
    ' ' +
    n(397 + s.hip.y + 43 * sag) +
    ' Q' +
    n(228 + root * 10) +
    ' ' +
    n(508 + s.hip.y - 22 * sag) +
    ' ' +
    n(x) +
    ' ' +
    n(y - 22) +
    ' L' +
    n(x + 6) +
    ' ' +
    n(y + 67) +
    ' H138V390Z';
  return path(shape, swatch('tail')) + clip('tail', shape, path(edge, '#5f2a13', 'opacity=".71"'));
}

function legs(s) {
  const a = s.hip;
  const l = P(294 + s.lx, 506 + s.ly);
  const r = P(399 + s.rx, 497 + s.ry);
  const upper = (x, y) => add(a, x, y);
  // The heel follows the foot when the toe kicks up.
  const sweep = s.trail || 0;
  const raised = bound((s.lfoot || 0) / 27);
  const turned = Math.max(raised, s.kick || 0);
  // In an act the thigh follows the hem, which rises when she leans over.
  const { waist = 0, tailDrop = 0 } = s;
  const hip = upper(
    312 + 9 * sweep + 0.5 * waist,
    388 - 9 * raised - 6 * sweep - 8 * tailDrop - 1.15 * waist
  );
  const ankle = (x, y) => turn(add(r, x, y), s.rfoot, r.x, r.y);
  const far =
    path(
      'M' +
        xy(upper(377, 410)) +
        ' L' +
        xy(upper(449, 395)) +
        ' Q' +
        xy(upper(450 + 37 * (s.kick || 0), 428 - 31 * (s.kick || 0))) +
        ' ' +
        xy(ankle(8, -17)) +
        ' L' +
        xy(ankle(-29 + turned, -14 - 14 * turned)) +
        ' Q' +
        xy(
          upper(
            371 + 34 * (s.kick || 0) + 8 * (s.tailDrop || 0),
            466 - 6 * (s.kick || 0) - 12 * (s.tailDrop || 0)
          )
        ) +
        ' ' +
        xy(upper(377, 410)) +
        'Z',
      swatch('hind')
    ) +
    at(
      r,
      s.rfoot,
      path(
        'M-28 -28 Q-2 -31 9 -20 Q35 -20 29 -3 Q24 4 ' +
          n(-28 + 14 * turned) +
          ' 0 Q-33 -2 -28 -28Z',
        '#89431f'
      ) + path('M10 -15 Q23 -14 24 -1 Q23 -12 10 -15Z', ink)
    );
  const toe = (x, y) => turn(add(l, x, y), s.lfoot, l.x, l.y);
  const near =
    path(
      'M' +
        xy(hip) +
        ' Q' +
        xy(upper(344, 414)) +
        ' ' +
        xy(upper(439, 411)) +
        ' C' +
        xy(upper(409 - 26 * sweep, 465 - 6 * sweep)) +
        ' ' +
        xy(toe(65, -51)) +
        ' ' +
        xy(toe(47, -36)) +
        ' L' +
        xy(toe(14, -3)) +
        ' L' +
        xy(toe(-14 + 3 * raised, -13 - 13 * raised)) +
        ' L' +
        xy(hip) +
        'Z',
      swatch('thigh')
    ) +
    at(
      l,
      s.lfoot,
      path('M-11 -26 Q1 -21 23 -25 L16 -5 Q7 3 -20 0 Q-31 -5 -11 -26Z', '#ab592d') +
        path('M-15 0 C-11 -19 12 -26 18 -11 Q15 2 -15 0', swatch('toes')) +
        path('M-24 -3 Q-19 -15 -10 -17 Q-19 -9 -19 -1Z', '#743414')
    );
  return far + near;
}

function shirt(s) {
  const frame =
    'M308 390 Q321 365 318 336 Q311 312 367 304 Q419 270 443 301 C467 349 462 405 443 424 Q383 446 308 390Z';
  const seam = s.breath * 2;
  const torso =
    path(frame, swatch('shirt')) +
    clip(
      'bands',
      frame,
      offset(
        0,
        seam,
        path(
          'M340 291 Q393 310 395 314 Q442 328 442 301 L449 313 Q432 338 396 324 Q390 308 339 304Z' +
            ' M321 313 C363 338 404 355 459 329 L463 342 Q411 372 323 330Z' +
            ' M317 349 C365 369 411 386 466 359 V374 C422 393 367 379 317 362Z' +
            ' M305 372 C360 398 406 411 469 387 L464 402 Q400 429 305 386Z',
          swatch('pine')
        )
      ) +
        path(
          'M444 293 C468 346 457 411 439 426 C451 383 452 328 433 305Z',
          '#69280e',
          'opacity=".08"'
        )
    );
  return (
    torso +
    path(
      'M368 287 L417 272 Q445 289 439 308 C430 326 404 318 390 308 Q373 309 368 287Z',
      swatch('chin')
    ) +
    path('M372 295 L424 277 L437 298 Q409 305 387 306Z', '#bd652f', 'opacity=".32"')
  );
}

// A rounded tapered segment spans two joint centres. The sleeve, elbow and
// wrist are separate sections so a bend never pivots around an exposed seam.
function links({ shoulder, elbow, hand, turns, lit }, near) {
  // An act brings its own directions. They run on past 180°, so no frame turns the other way.
  const [upperAngle, foreAngle] = turns ?? [direction(shoulder, elbow), direction(elbow, hand)];
  const upperLength = length(shoulder, elbow),
    fore = length(elbow, hand);
  const material = near ? swatch('paw') : swatch('hind');
  const upper = at(
    shoulder,
    upperAngle,
    path(
      'M0 -22 Q' +
        n(upperLength * 0.5) +
        ' -24 ' +
        n(upperLength) +
        ' -19.5 a19.5 19.5 0 0 1 0 39 Q' +
        n(upperLength * 0.5) +
        ' 21 0 22 a22 22 0 0 1 0 -44Z',
      material
    )
  );
  const reach = at(
    elbow,
    foreAngle,
    path(
      'M0 -19 Q' +
        n(fore * 0.36) +
        ' -19 ' +
        n(fore) +
        ' -15 a15 15 0 0 1 0 30 Q' +
        n(fore * 0.5) +
        ' 19 0 19.5 a19.5 19.5 0 1 1 0 -38.5Z',
      material
    ) +
      path(
        'M-16 11 Q-7 21 ' + n(fore) + ' 13 L' + n(fore) + ' 16 Q-6 28 -16 11Z',
        '#582311',
        // On a raised arm this side is up, in the light.
        lit ? 'opacity="' + n(0.16 * (1 - lit)) + '"' : 'opacity=".16"'
      )
  );
  const cuff = Math.min(24, upperLength * 0.54);
  const sleeve = at(
    shoulder,
    upperAngle,
    path(
      'M' +
        n(cuff) +
        ' -22 Q' +
        n(cuff - 14) +
        ' -24 -2 -23 C-33 -20 -34 22 -2 23 L' +
        n(cuff) +
        ' 22 C' +
        n(cuff + 7) +
        ' 12 ' +
        n(cuff + 7) +
        ' -12 ' +
        n(cuff) +
        ' -22Z',
      swatch('cuff')
    ) +
      path('M-13 -19 Q-3 0 -13 19 Q-9 22 -2 23 Q7 0 -2 -23Q-10 -23 -13 -19Z', swatch('pine')) +
      path(
        'M' +
          n(cuff) +
          ' -22 C' +
          n(cuff + 7) +
          ' -9 ' +
          n(cuff + 7) +
          ' 13 ' +
          n(cuff) +
          ' 22 L' +
          n(cuff - 7) +
          ' 23 Q' +
          n(cuff + 2) +
          ' 0 ' +
          n(cuff - 7) +
          ' -22Z',
        swatch('pine')
      )
  );
  return { upper: upper + sleeve, lower: reach };
}

function arm(limb, near) {
  const { upper, lower } = links(limb, near);
  return upper + lower;
}

function paw(a, near) {
  const open = a.open;
  const f = near ? 1 : -1;
  let fingers = '';
  for (let i = -1; i <= 1; i++) {
    const x = i * (10 + open * 4 + 2.4 * (a.cup || 0));
    const y = -8 - (12 - 4 * Math.abs(i)) * open - (11 - 3 * Math.abs(i)) * (a.cup || 0);
    fingers += at(
      P(x, y),
      i * (open * 14 + 10 * (a.cup || 0)),
      ellipse(0, 0, 8.2, 8 + open * 5.2 + 3 * (a.cup || 0), swatch('mitten')) +
        fade(open, ellipse(0, -2.8, 4, 5.6, '#eaa064')) +
        fade((a.cup || 0) * 0.46, path('M-6 -1 Q-5 -9 1 -8 Q-4 -5 -6 -1', '#d78849'))
    );
  }
  // The finger beside the thumb stretches to point.
  if (a.point)
    fingers += rotate(
      -7,
      -9,
      0,
      path('M-17 2V' + n(-8 - 24 * a.point) + 'a7.7 7.7 0 0 1 15.4 0V2Z', swatch('mitten'))
    );
  return at(
    a.hand,
    a.angle,
    group(
      'scale(' + f + ' 1)',
      ellipse(0, 2, 20, 17, swatch('paw')) +
        ellipse(
          -15 - open * 4,
          -1 - 2 * open,
          8,
          11,
          swatch('mitten'),
          'transform="rotate(-38 -15 -3)"'
        ) +
        fingers +
        path('M-17 1 C-15 -13 17 -16 19 0 Q20 19 0 20 Q-14 18 -17 1Z', swatch('paw')) +
        fade(open, ellipse(0, 3, 11, 9, '#edac71')) +
        fade(
          1 - open,
          path(
            'M-18 5 Q-16 13 -8 12 Q0 20 9 13 Q13 12 16 6 Q15 19 -1 20 Q-16 19 -18 5Z',
            '#6a2c15',
            'opacity=".66"'
          ) + path('M-8 -8 Q-12 -4 -9 1 Q-16 -3 -12 -9Z', '#743218', 'opacity=".74"')
        )
    )
  );
}

// The grip is behind the keel. The thumb curls across its visible side and
// opens ahead of launch, with the other digits following in a small fan.
function throwingPaw(s) {
  const { grip: hand, open, angle } = s.front;
  const palm = at(
    hand,
    angle,
    ellipse(0, 16, 19, 17, swatch('paw')) +
      ellipse(12 + 4 * open, 6 - 4 * open, 7.5, 12, swatch('paw'), 'transform="rotate(42 14 8)"') +
      ellipse(5 + 3 * open, 0 - 4 * open, 8.5, 14, swatch('mitten'), 'transform="rotate(21 5 1)"') +
      ellipse(-4 - 2 * open, -2 - 3 * open, 8, 12, swatch('mitten')) +
      ellipse(
        -12 - 2 * open,
        5 - open * 5,
        7.5,
        11,
        swatch('paw'),
        'transform="rotate(-28 -12 7)"'
      ) +
      fade(open, ellipse(0, 15, 10, 8, '#e8995a'))
  );
  const thumb = at(
    hand,
    angle,
    rotate(
      -74 * open,
      -16,
      15,
      path(
        'M-19 18 C-19 9 -15 3 -8 -2 C-2 -8 8 -6 8 1 C8 7 0 12 -3 16 Q-10 26 -19 18Z',
        swatch('mitten')
      ) + path('M-2 14 Q7 9 7 4 Q10 9 -2 17Z', '#672612', 'opacity=".62"')
    )
  );
  return { palm, thumb };
}

// Cubic Hermite spans in normalized scene time. Derivatives on the throw
// and receive keys are shared between the free-flight and wrist tracks.
function hermite(t, keys) {
  let index = 0;
  while (index < keys.length - 2 && t >= keys[index + 1][0]) index++;
  const [a, x, y, u, v] = keys[index];
  const [b, j, k, r, s] = keys[index + 1];
  const dt = b - a,
    q = bound((t - a) / dt);
  const v0 = 1 - 3 * q * q + 2 * q * q * q,
    v1 = 1 - v0;
  const tangent0 = q * (1 - q) * (1 - q),
    tangent1 = q * q * (q - 1);
  const component = (p, o, d, h) => v0 * p + v1 * o + dt * (tangent0 * d + tangent1 * h);
  const rate = (p, o, d, h) =>
    (6 * q * (q - 1) * (p - o)) / dt + (3 * q * q - 4 * q + 1) * d + (3 * q * q - 2 * q) * h;
  return {
    x: component(x, j, u, r),
    y: component(y, k, v, s),
    dx: rate(x, j, u, r),
    dy: rate(y, k, v, s),
  };
}

const outKey = [release, 444, 320, 1740, -700];
const inKey = [caught, 245, 316, 1250, 170];
const flight = [
  outKey,
  [0.312, 535, 239, 975, -1800],
  [0.38, 545, 115, -705, -1440],
  [0.449, 452, 52, -1670, -475],
  [0.512, 342, 36, -1810, 75],
  [0.59, 208, 79, -1330, 1090],
  [0.65, 151, 184, -130, 1820],
  [0.707, 197, 295, 1440, 1010],
  inKey,
];
const handKeys = [
  [0, 382, 353, 0, 0],
  [0.065, 391, 346, 0, 0],
  [0.155, 313, 365, -375, 96],
  [0.177, 309, 366, 0, 0],
  [0.211, 360, 346, 2350, -680],
  outKey,
  [0.282, 466, 307, 0, 0],
  [0.338, 431, 343, -980, 570],
  [0.428, 350, 380, -660, 100],
  [0.483, 333, 384, -400, 26],
  [0.53, 305, 382, -925, -54],
  [0.56, 272, 382, -1080, -126],
  [0.606, 236, 369, -450, -230],
  [0.65, 225, 368, -135, 76],
  [0.688, 222, 368, 0, -229],
  [0.716, 224, 340, 382, -1580],
  inKey,
  [0.777, 279, 334, 680, 391],
  [0.82, 303, 342, 520, 81],
  [0.885, 349, 354, 798, 104],
  [0.936, 385, 357, 260, -142],
  [0.967, 388, 352, -128, -25],
  [1, 382, 353, 0, 0],
];
const elbowKeys = [
  [0, 321, 387, 0, 0],
  [0.065, 327, 381, 0, 0],
  [0.175, 270, 361, 0, 0],
  [0.207, 308, 394, 1780, 120],
  [0.25, 391, 354, 1650, -1120],
  [0.285, 414, 324, 0, 0],
  [0.335, 377, 380, -1090, 710],
  [0.43, 301, 371, -267, -175],
  [0.482, 295, 358, -153, -220],
  [0.53, 288, 346, -128, -210],
  [0.56, 284, 341, -103, -89],
  [0.6, 278, 339, -120, -50],
  [0.637, 273, 339, -115, 40],
  [0.688, 269, 351, 26, 277],
  [0.716, 274, 360, 382, 204],
  [0.74, 287, 366, 455, 413],
  [0.777, 307, 393, 155, 241],
  [0.83, 313, 394, 31, -13],
  [0.89, 317, 390, 98, -84],
  [0.964, 322, 386, 0, 0],
  [1, 321, 387, 0, 0],
];

function paper(t, hand) {
  const held = t <= release || t >= caught;
  const p = held ? hand : hermite(t, flight);
  const phase = bound((t - release) / (caught - release));
  const away = Math.sin(Math.PI * phase);
  const heading = (v) => Math.atan2(v[4], v[3]) / rad + 9;
  let angle;
  if (t <= release)
    angle = lerp(-4, heading(outKey), ramp(t, 0.155, release)) + 11 * peak(t, 0.062, 0.157, 0.21);
  else if (t >= caught)
    angle = lerp(heading(inKey), -4, ramp(t, caught, 0.93)) - 7 * peak(t, 0.79, 0.87, 0.96);
  else angle = Math.atan2(p.dy, p.dx) / rad + 9;
  return {
    p: P(p.x, p.y),
    held,
    angle,
    scale: 1 - 0.34 * away,
    bank: Math.sin(phase * Math.PI * 2) * away,
  };
}

function airplane({ p, angle, scale, bank }) {
  // Fold, far wing, near wing and keel share the same origin. This is the
  // point touched by the thumb. The dihedral reads differently as it banks.
  const tip = P(79, -12);
  const far = P(-55, -43 + 18 * bank);
  const back = P(-35, -15 - 4 * bank);
  const near = P(-46, -2 - 19 * bank);
  const fin = P(-11, 11);
  const fold = P(-8, -11);
  const line = (...points) => 'M' + points.map(xy).join('L') + 'Z';
  return at(
    p,
    angle,
    group(
      'scale(' + n(scale) + ')',
      path(
        line(far, tip, back),
        '#b5daf9',
        'stroke="#518eba" stroke-width="1.25" stroke-linejoin="round"'
      ) +
        path(line(back, fin, tip), swatch('crease')) +
        path(line(fold, fin, tip), swatch('paper')) +
        path(
          line(near, tip, far),
          swatch('wing'),
          'stroke="#679dcc" stroke-width="1.35" stroke-linejoin="round"'
        ) +
        path(line(near, tip, fold), '#9ccff5') +
        stroke('M' + xy(fold) + 'L' + xy(tip), '#4187c2', 1.65)
    )
  );
}

// Both wrists settle against points on the cheeks, then follow her head
// through the sigh. The elbows fold outward to keep the forearms rounded.
function cupCheeks(s) {
  const { pivot, angle } = s.head;
  const nest = ramp(s.cup, 0.24, 1);
  function cup(limb, x, y, side) {
    const target = turn(add(pivot, x - 371, y - 253), angle, pivot.x, pivot.y);
    const { shoulder, hand, elbow } = limb;
    const half = P((target.x - shoulder.x) / 2, (target.y - shoulder.y) / 2);
    const reach = Math.hypot(half.x, half.y);
    const bend = (side * Math.sqrt(Math.max(0, 54 ** 2 - reach ** 2))) / reach;
    const hinge = add(shoulder, half.x - half.y * bend, half.y + half.x * bend);
    const blend = (from, to) => P(lerp(from.x, to.x, nest), lerp(from.y, to.y, nest));
    limb.hand = blend(hand, target);
    limb.elbow = blend(elbow, hinge);
    limb.angle = lerp(limb.angle, angle - 21 - side * 19, nest);
    limb.cup = s.cup;
  }
  cup(s.front, 319, 284, -1);
  cup(s.back, 466, 230, 1);
}

/** Retry expression channels in [0,1], signed vertical gaze (down is positive)
 * and the distance the head pivot has dropped from rest in stage pixels. */
export function karolinaRetry(t) {
  const { worry, frown, blink, lookY, head, tailDrop, cup, resolve } = poseAt('try_again', t);
  return {
    worry,
    frown,
    blink,
    gazeY: lookY,
    headDrop: head.pivot.y - 253,
    tailDrop,
    cup,
    resolve,
  };
}

function bounce(t) {
  const u = bound((t - 0.337) / 0.25);
  return 4 * u * (1 - u);
}

/** Positive body elevation in stage pixels for the compositor's contact shadow. */
export function karolinaLift(event, t) {
  return event === 'lesson_complete' ? 32 * bounce(t) : 0;
}

function poseAt(event, t, gaze, on = 1) {
  const u = bound(t),
    early = hold(u, 0, 0.13, 0.86, 1);
  const H = (a, b, c, d) => hold(u, a, b, c, d);
  const B = (a, b, c) => peak(u, a, b, c);
  const s = {
    hip: P(0, 0),
    roll: 0,
    nod: 0,
    hx: 0,
    hy: 0,
    brow: 0,
    turn: 0,
    wide: 0,
    lookX: 0,
    lookY: 0,
    blink: 0,
    wink: 0,
    open: 0.88,
    o: 0,
    breath: (1 - Math.cos(tau * u)) * 0.5,
    tail: 0,
    tailRoot: 0,
    bowLeft: 0,
    bowRight: 0,
    lx: 0,
    ly: 0,
    rx: 0,
    ry: 0,
    lfoot: 0,
    rfoot: 0,
    flutter: 0,
    flap: 0,
  };
  // Rotating the two links on independent arcs preserves volume as a paw
  // swings past the elbow. Lengths are foreshortened as the arm turns in.
  let upper = 153,
    lower = 56,
    upperLength = 43,
    lowerLength = 39,
    open = 0,
    angle = 15;
  let farUpper = 40,
    farLower = 128,
    farOpen = 0,
    farAngle = 12;
  let farUpperLength = 47,
    farLowerLength = 40;

  let follow = 0;
  if (event === 'signature') {
    const wind = B(0.05, 0.178, 0.244),
      toss = B(0.179, 0.277, 0.409),
      snap = B(0.245, 0.309, 0.39);
    const watch = H(0.285, 0.405, 0.54, 0.67),
      receive = B(0.51, 0.705, 0.806),
      absorb = B(0.724, 0.793, 0.9);
    const show = B(0.82, 0.92, 1);
    const air = H(0.25, 0.28, 0.711, 0.74);
    s.hip = P(
      -10 * wind + 10 * toss - 8 * receive + 7 * absorb,
      11 * wind - 5 * toss + 8 * receive + 13 * absorb - 3 * show
    );
    s.roll = -6 * wind + 9 * toss - 3 * watch - 8 * receive + 6 * absorb;
    s.nod = 7 * wind - 13 * toss - 5 * watch + 10 * receive + 7 * absorb - 4 * show;
    s.hx = 8 * toss - 12 * receive;
    s.hy = 4 * wind - 2 * toss + 10 * watch + 4 * absorb;
    s.turn = -0.44 * wind + 0.51 * toss - 0.95 * receive + 0.22 * show;
    s.blink = Math.max(B(0.058, 0.071, 0.084), B(0.769, 0.783, 0.801));
    s.wink = H(0.828, 0.854, 0.892, 0.918);
    s.wide = 0.94 * air;
    s.brow = -3 * wind + 2 * receive + 6 * s.wink;
    s.open = 0.88 - 0.57 * wind - 0.25 * watch - 0.46 * receive + 0.08 * show;
    s.o = 0.6 * wind + 0.7 * receive;
    s.tail = 0.43 * wind - 0.47 * toss + 0.4 * watch + 0.84 * receive - 0.5 * absorb + 0.28 * show;
    s.tailRoot = 0.8 * wind - 0.58 * toss + 0.4 * air + 0.78 * receive;
    follow = wind - 1.6 * snap + 0.8 * B(0.31, 0.398, 0.48) + receive - 0.93 * absorb + 0.35 * show;
    const grip = hermite(u, handKeys);
    const wristAngle = 5 * wind - 34 * toss + 36 * receive - 12 * absorb;
    const wrist = turn(add(grip, 0, 16), wristAngle, grip.x, grip.y);
    s.front = { hand: wrist, grip, elbow: hermite(u, elbowKeys), open: air, angle: wristAngle };
    s.plane = paper(u, grip);
    const aim = paper(Math.min(1, u + 0.019), hermite(Math.min(1, u + 0.019), handKeys));
    const interest = H(0.012, 0.068, 0.771, 0.837);
    s.lookX = Math.tanh((aim.p.x - 373) / 96) * interest;
    s.lookY = Math.tanh((aim.p.y - 206) / 107) * interest;
    farUpper += 8 * wind + 10 * toss - 26 * receive;
    farLower -= 72 * toss + 40 * air + 105 * receive;
    farOpen = 0.69 * receive;
    farAngle += 46 * receive;
  } else if (event === 'welcome') {
    const prep = B(0, 0.12, 0.257),
      greet = H(0.102, 0.31, 0.681, 0.917);
    const wave = Math.sin((u - 0.28) * tau * 4.25) * greet;
    s.hip = P(7 * prep + 12 * greet, 5 * prep - 4 * greet + 3 * B(0.72, 0.86, 0.98));
    s.roll = 3 * prep + 4 * greet + 1.6 * wave;
    s.nod = 2 * prep - 9 * greet - 2 * wave;
    s.blink = B(0.102, 0.129, 0.171);
    s.wink = H(0.482, 0.512, 0.571, 0.614);
    s.brow = 4 * greet;
    s.lookX = -0.45 * greet;
    s.turn = -0.52 * greet;
    s.open += 0.1 * greet;
    s.tail = 0.23 * prep - 0.58 * greet + greet * 0.24 * Math.sin(tau * u * 2.7);
    s.tailRoot = wave;
    follow = 0.7 * prep + 0.52 * wave - 0.6 * greet;
    upper += 39 * greet + 4 * wave;
    upperLength += 20 * greet;
    lower += 192 * greet + 15 * wave;
    lowerLength += 27 * greet;
    open = H(0.12, 0.25, 0.71, 0.874);
    angle += -36 * greet + 25 * wave;
    farUpper += 3 * greet;
    farLower += 6 * greet;
  } else if (event === 'correct') {
    const salute = H(0.04, 0.31, 0.52, 0.79),
      nod = B(0.27, 0.445, 0.64),
      smile = B(0.56, 0.74, 0.97);
    s.hip = P(12 * salute - 4 * smile, -4 * salute + 6 * nod);
    s.roll = 4 * salute - 3 * smile;
    s.nod = -4 * salute + 9 * nod - 3 * smile;
    s.lookX = -0.5 * salute;
    s.wink = H(0.285, 0.348, 0.47, 0.544);
    s.brow = 5 * salute;
    s.open = 0.88 - 0.67 * nod + 0.02 * smile;
    s.tail = -0.75 * salute + 0.5 * smile;
    s.tailRoot = 0.6 * salute;
    s.turn = -0.4 * salute;
    follow = 0.72 * salute - 1.02 * nod + 0.75 * smile;
    upper += 48 * salute - 3 * nod;
    lower += 210 * salute + 6 * nod;
    upperLength += 20 * salute;
    lowerLength += 22 * salute;
    open = 0.71 * salute;
    angle += 21 * salute;
  } else if (event === 'try_again') {
    // The scarf and tail keep falling for a beat after the shoulders sink.
    // Her eyes find the learner again before she lifts her head.
    const catchBreath = B(0, 0.068, 0.18);
    const sink = H(0.075, 0.238, 0.531, 0.722);
    const sigh = B(0.227, 0.403, 0.548);
    const inhale = B(0.502, 0.584, 0.672);
    const ready = H(0.6, 0.716, 0.85, 0.98);
    const first = B(0.661, 0.742, 0.822);
    const second = B(0.787, 0.858, 0.94);
    const reset = first + 0.68 * second;
    const cradle = H(0.062, 0.204, 0.54, 0.745);
    const reach = H(0.032, 0.2, 0.554, 0.746);
    s.worry = H(0.012, 0.153, 0.553, 0.719);
    s.frown = H(0.072, 0.166, 0.572, 0.67);
    s.gasp = H(0.026, 0.06, 0.072, 0.166);
    s.cup = H(0.09, 0.218, 0.549, 0.692);
    s.resolve = ready;
    s.tailDrop = H(0.106, 0.29, 0.585, 0.794);
    s.hip = P(
      4 * catchBreath - 13 * sink + 7 * ready,
      -8 * catchBreath + 21 * sink + 5 * sigh + 8 * inhale + 5 * reset - 2 * ready
    );
    s.roll = -2 * catchBreath + 4 * sink + 1.5 * inhale - ready;
    s.nod = 6 * catchBreath + 18 * sink + 3 * sigh + 6 * inhale - 4 * ready + 7 * reset;
    s.hx = -7 * catchBreath - 14 * sink - 2 * sigh + 3 * ready;
    s.hy = -4 * catchBreath + 13 * sink + 4 * sigh + 5 * inhale - 5 * ready + 3 * reset;
    s.turn = -0.5 * catchBreath - 0.9 * sink - 0.16 * ready;
    s.lookX = 0.24 * catchBreath + 0.18 * sink - 0.38 * H(0.392, 0.521, 0.646, 0.912);
    s.lookY =
      0.18 * catchBreath + 0.94 * H(0.063, 0.188, 0.414, 0.552) + 0.21 * sink - 0.16 * ready;
    s.wide = 0.96 * catchBreath + 0.55 * s.worry;
    s.blink = Math.max(
      B(0.113, 0.143, 0.171),
      H(0.53, 0.568, 0.598, 0.649),
      0.28 * B(0.721, 0.75, 0.784)
    );
    s.open = 0.88 * (1 - H(0, 0.026, 0.713, 0.985));
    s.tail = -0.58 * catchBreath + 0.16 * sigh - 0.7 * ready + 0.44 * B(0.729, 0.82, 0.929);
    s.tailRoot = -0.45 * catchBreath + 0.52 * sink + 0.46 * reset;
    follow =
      -0.88 * catchBreath +
      1.1 * B(0.137, 0.237, 0.33) -
      0.51 * sigh +
      0.61 * inhale -
      0.81 * ready +
      0.92 * reset;
    upper += 17 * cradle - 12 * ready - 12 * reset;
    lower = lerp(56 - 124 * cradle, -38 - 26 * reset, ready);
    upperLength += 10 * cradle + 5 * ready;
    lowerLength += 14 * cradle + 15 * ready;
    angle += 13 * cradle + 25 * ready - 17 * reset;
    farUpper -= 32 * reach + 13 * ready - 13 * reset;
    farLower = lerp(128 - 232 * reach, -15 - 29 * reset, ready);
    farAngle += -28 * reach + 59 * ready;
    farOpen = H(0.592, 0.694, 0.834, 0.94);
    farUpperLength += 8 * reach;
    farLowerLength += 15 * reach + 4 * ready;
    // At half reach the far paw is completely clear of the cheek and
    // shirt in both directions. Change depth there, before contact.
    s.farPawVisible = reach > 0.5;
  } else if (event === 'lesson_complete') {
    // Rock onto the near foot, flick the free toe, and pull both arms
    // through before the jump. Land on the other foot, counterbalancing a
    // trailing skate with a bowed torso and a tail that swings wide.
    const lead = B(0.01, 0.076, 0.156);
    const kick = B(0.047, 0.181, 0.305);
    const prep = B(0.183, 0.286, 0.337),
      jump = bounce(u);
    const reach = H(0.272, 0.409, 0.533, 0.704);
    const land = B(0.56, 0.64, 0.741);
    const glide = H(0.555, 0.709, 0.777, 0.932);
    const trail = H(0.5, 0.688, 0.777, 0.935);
    const recover = B(0.811, 0.887, 0.989);
    const scale = H(0.048, 0.167, 0.208, 0.309);
    s.hip = P(
      -8 * lead - 25 * kick - 12 * prep + 18 * jump + 31 * glide + 5 * land - 3 * recover,
      8 * lead - 6 * kick + 23 * prep - 32 * jump + 17 * land - 4 * glide + 4 * recover
    );
    s.roll = -9 * kick - 4 * prep + 3 * jump + 6 * glide - 2 * recover;
    s.nod = 4 * lead - 3 * kick + 10 * prep - 3 * jump + 6 * land + 3 * glide - 3 * recover;
    s.blink = Math.max(
      B(0.037, 0.068, 0.091),
      B(0.23, 0.281, 0.314),
      H(0.359, 0.411, 0.534, 0.606)
    );
    s.wink = H(0.679, 0.72, 0.765, 0.832);
    s.open = 0.88 - 0.65 * lead - 0.67 * prep + 0.09 * jump - 0.44 * land - 0.19 * recover;
    s.lookX = 0.52 * kick - 0.4 * reach - 0.61 * glide;
    s.lookY = 0.3 * kick;
    s.wide = 0.35 * kick;
    s.tail = -0.83 * kick + 0.71 * prep - 0.5 * jump + 0.8 * land - 1.11 * glide + 0.56 * recover;
    s.tailRoot = -0.5 * kick + 0.68 * prep + 0.78 * land - 1.17 * glide;
    follow = -1.24 * kick + 1.12 * prep - 0.95 * jump + 0.95 * land + 0.66 * glide - 0.91 * recover;
    s.lx = -29 * jump - 50 * trail;
    s.ly = -65 * jump - 58 * trail * (1 - jump);
    s.lfoot = 27 * jump + 31 * trail * (1 - jump);
    s.trail = trail;
    s.kick = kick;
    s.rx = 77 * kick + 18 * H(0.337, 0.587, 0.792, 0.945);
    s.ry = -76 * kick - 37 * jump;
    s.rfoot = -46 * kick + 9 * jump;
    upper += 33 * scale - 13 * prep + 53 * reach + 12 * jump + 19 * glide;
    lower += 129 * scale - 13 * prep + 149 * reach + 18 * jump + 85 * glide;
    upperLength += 16 * scale + 21 * reach + 12 * glide;
    lowerLength += 15 * scale + 21 * reach + 15 * glide;
    open = Math.max(scale, reach, glide);
    angle -= 66 * scale + 54 * reach + 73 * glide;
    farUpper += -32 * scale + 18 * prep - 67 * reach + 17 * land - 39 * glide;
    farLower += -67 * scale - 19 * prep - 169 * reach - 130 * glide;
    farOpen = Math.max(reach, glide);
    farAngle += 39 * reach + 55 * glide;
    farUpperLength += 8 * reach - 4 * glide;
    farLowerLength += 17 * reach + 8 * glide;
  } else if (isPresence(event) || lasts(event)) {
    const { mouth, stress, sway, hand, blink, glance, rise } = presence(event, u, gaze);
    s.open = mouth(0.88, 0.1, 0.95);
    s.o = 0.3 * hand * (1 - s.open);
    s.nod = 5 * stress - 5 * rise;
    s.roll = 1.6 * sway;
    s.hip = P(3 * sway, 1.5 * stress);
    s.blink = blink;
    s.brow = 4 * stress;
    s.lookX = glance;
    s.lookY = -rise;
    s.turn = 0.3 * sway + 0.5 * glance;
    s.tail = 0.5 * sway;
    s.tailRoot = 0.3 * sway;
    follow = 0.7 * sway - 0.5 * stress;
    upper += 16 * hand;
    lower += 96 * hand + 14 * stress;
    lowerLength += 12 * hand;
    open = 0.8 * hand;
    angle += 14 * hand;
  } else {
    const sway = B(0, 0.36, 0.91),
      side = B(0.38, 0.69, 0.97);
    s.hip = P(-7 * sway + 3 * side, 2 * sway - 5 * side);
    s.roll = 2 * sway - 3 * side;
    s.nod = 5 * sway - 7 * side;
    s.lookX = -0.9 * H(0.104, 0.178, 0.466, 0.595) + 0.7 * H(0.614, 0.678, 0.75, 0.853);
    s.blink = Math.max(B(0.22, 0.239, 0.267), B(0.776, 0.798, 0.83));
    s.wink = H(0.5, 0.53, 0.588, 0.626);
    s.brow = 4 * side;
    s.open = 0.88 - 0.56 * sway + 0.06 * side;
    s.tail = 0.54 * sway - 0.43 * side;
    s.tailRoot = 0.38 * sway - 0.42 * side;
    follow = sway - 0.55 * side;
  }

  const act = on > 0 && lasts(event) ? perform(event, u % 1, gaze) : undefined;
  if (act) blend(s, act, on);
  s.hy -= 2.2 * s.breath;
  s.bowLeft = follow * 7 + 1.8 * Math.sin(tau * 2.5 * u) * early + s.flutter + s.flap;
  s.bowRight = -follow * 8 + 1.7 * Math.sin(tau * 2.5 * u + 0.65) * early + s.flutter - s.flap;
  const body = (q) => onBody(s, q.x, q.y);
  const pivot = body(P(371 + s.hx, 253 + s.hy));
  s.head = { pivot, angle: s.nod + s.roll };
  const extend = (p, angle, dist) =>
    add(p, dist * Math.cos(angle * rad), dist * Math.sin(angle * rad));
  function limb(x, y, a, b, r1, r2, open, pose) {
    const shoulder = body(P(x, y - (s.shoulders || 0)));
    const elbow = extend(shoulder, a + s.roll, r1);
    const hand = extend(elbow, b + s.roll, r2);
    return { shoulder, elbow, hand, angle: pose + s.roll, open };
  }
  if (s.front) s.front.shoulder = body(P(347, 333));
  else s.front = limb(347, 333, upper, lower, upperLength, lowerLength, open, angle);
  s.back = limb(428, 328, farUpper, farLower, farUpperLength, farLowerLength, farOpen, farAngle);
  if (s.cup) cupCheeks(s);
  if (act?.near) s.front = reach(s.front, act.near(s), on);
  if (act?.far) s.back = reach(s.back, act.far(s), on);
  return s;
}

// ---- Beside an exercise ------------------------------------------------------------------------

const onBody = (s, x, y) => turn(add(s.hip, x, y), s.roll, 380 + s.hip.x, 413 + s.hip.y);
const onHead = (s, x, y) =>
  turn(add(s.head.pivot, x - 371, y - 253), s.head.angle, s.head.pivot.x, s.head.pivot.y);
const between = (a, b, t) => P(lerp(a.x, b.x, t), lerp(a.y, b.y, t));
/** Opens and closes n times between a and b, like a mouth or a tapping foot. */
const flaps = (t, a, b, n) => Math.abs(Math.sin(n * Math.PI * bound((t - a) / (b - a))));
/** One throw between a and b: 0 in the paw, 1 at the top. */
const thrown = (t, a, b) => 1 - (2 * bound((t - a) / (b - a)) - 1) ** 2;
const scaled = (size, art) => group('scale(' + n(size) + ')', art);
const pieceSize = 1.02;
/** The notebook and the point on its edge where she holds it. */
const pad = { size: 0.86, x: 58, y: -52 };
/** A block turns over the corner it tips to. */
const onBlock = ({ x, y, turned }, dx, dy) =>
  turn(P(x + dx, y + dy), turned, x + Math.sign(turned) * 37, y);

// The ways of an arm. The far paw rests behind her, so it swings out into the open before it comes
// in across the front of her body. If the forearm is to lie there too, the elbow swings out as well.
const across = { side: -1, out: [-10, -90], front: true };
const folded = { ...across, out: [-34, -90], over: true };
const aside = { way: [0, -100], front: true };
const toEar = { side: -1, way: [30, 170] };

// An act gets the phase of its round and returns what is different from rest: the channels of
// poseAt, where the head leans, where she looks and how much she heeds the learner instead, a foot
// that taps, and what the prop needs. Her paws are asked for once the body and the head have their
// places. A paw that holds something has the angle of that thing.
const acts = {
  /** A radio play: the voice of a bear, the voice of a mouse, and a page turned with a flourish. */
  read(t) {
    const bear = hold(t, 0.03, 0.07, 0.19, 0.23);
    const mouse = hold(t, 0.23, 0.27, 0.41, 0.45);
    const laugh = hold(t, 0.44, 0.48, 0.55, 0.6);
    const giggle = laugh * flaps(t, 0.45, 0.59, 5);
    const share = hold(t, 0.58, 0.63, 0.7, 0.75);
    const swept = hold(t, 0.74, 0.85, 0.88, 0.99);
    // The eyes run along a line for each voice, then they go with the page.
    const line = (from) => bound((t - from) / 0.18) - ramp(t, from + 0.18, from + 0.21);
    const along = (1 - 2 * (line(0.04) + line(0.25))) * (1 - Math.max(laugh, share, swept));
    const down = 1 - Math.max(laugh, share);
    return {
      hip: P(-6 + 3 * swing(t) - 3 * bear, 3 + 11 * bear - 11 * mouse - 5 * giggle),
      roll: -2 - 2 * bear + 4 * mouse + share,
      lean: P(3 * bear, 6 + 7 * bear - 6 * mouse - 5 * laugh + 3 * giggle),
      nod: 8 + 7 * bear - (12 - swing(t, 14)) * mouse - 8 * laugh - 5 * share + 4 * giggle,
      turn: 0.1 + 0.2 * along,
      look: P(0.6 * along + 0.2 * swept, 1.4 * down),
      heed: 0.12 + 0.88 * share,
      wide: 0.8 * mouse + 0.3 * share,
      brow: 4 * laugh + 6 * share,
      stern: bear - 0.8 * mouse,
      blink: Math.max(0.34 * bear, hold(t, 0.45, 0.48, 0.54, 0.58), beat(t, 0.73, 0.78)),
      wink: hold(t, 0.63, 0.655, 0.69, 0.715),
      open:
        bear * (0.25 + 0.75 * flaps(t, 0.05, 0.21, 3)) +
        mouse * (0.1 + 0.35 * flaps(t, 0.25, 0.43, 7)) +
        laugh * (0.45 + 0.5 * giggle),
      o: 0.2 * bear + 0.95 * mouse,
      prop: { page: ramp(t, 0.86, 0.96) },
      near: (s) => ({
        hand: onBody(s, 338, 392),
        angle: s.roll,
        grip: 55,
        // Round the outside to the top of the page, a flick, and back the same way.
        then: {
          hand: onBody(s, 300 + 46 * ramp(t, 0.84, 0.89), 294 - 12 * beat(t, 0.84, 0.93)),
          angle: s.roll + 30 * ramp(t, 0.84, 0.89),
          open: 0.7,
          side: -1,
          way: [0, 250],
          by: swept,
          behind: t > 0.79 && t < 0.94,
        },
      }),
      far: (s) => ({ ...across, hand: onBody(s, 458, 392), angle: s.roll + 3 * swept, grip: -55 }),
    };
  },

  /** On air: the beat is in her foot and her head, and a favourite bit closes her eyes. */
  listen(t) {
    const tap = 0.5 - 0.5 * Math.cos(6 * tau * t);
    // On the beat the foot comes down, and her head and hips with it.
    const beatDown = (1 - tap) ** 2;
    const side = swing(t, 3);
    const bit = hold(t, 0.22, 0.34, 0.68, 0.79);
    return {
      hip: P((5 + 5 * bit) * side, 5 * beatDown),
      roll: (1.6 + 2 * bit) * side,
      lean: P(-3 * bit, 3 * beatDown - 3 * bit),
      nod: 6 * beatDown - 6 * bit - 2 * bit * side,
      turn: 0.25 * side,
      look: P(0.5, -0.3),
      heed: 0.6,
      brow: 6 * bit,
      blink: Math.max(hold(t, 0.24, 0.29, 0.7, 0.75), beat(t, 0.08, 0.14)),
      wink: hold(t, 0.82, 0.85, 0.9, 0.94),
      open: 0.35 + bit * (0.1 + 0.6 * flaps(t, 0.3, 0.7, 5)),
      o: 0.35 * bit,
      tail: 0.55 * swing(t, 3, -0.12),
      tap,
      phones: 1,
      near: (s) => ({ ...toEar, hand: onHead(s, 236, 262), angle: s.head.angle - 4, cup: 0.6 }),
      // The other paw leaves her hip only for that bit.
      far: (s) => ({
        hand: onBody(s, 508, 294 - 9 * tap),
        angle: s.roll + 26 + 10 * side,
        open: 0.9,
        way: [0, -180],
        by: bit,
      }),
    };
  },

  /** The last block goes in its place, tips over and is saved. Then the word gets three beats. */
  build(t) {
    const carried = 1 - hold(t, 0.09, 0.22, 0.85, 0.97);
    const proud = hold(t, 0.72, 0.77, 0.83, 0.9);
    const gasp = hold(t, 0.26, 0.3, 0.37, 0.42);
    // The paw lets go, the block tips over its corner, and the paw pushes it back.
    const away = hold(t, 0.23, 0.29, 0.31, 0.37);
    const tip = 15 * hold(t, 0.25, 0.35, 0.36, 0.42) - 5 * beat(t, 0.4, 0.46);
    const hits = [0.53, 0.61, 0.69].map((at) => beat(t, at - 0.02, at + 0.06));
    const drum = hits[0] + hits[1] + hits[2];
    const over = (a, b) => 26 * beat(t, a, b);
    const block = {
      x: lerp(438, 498, carried),
      y: lerp(512, 444, carried) - 12 * beat(t, 0.03, 0.15),
      turned: 10 * carried + tip,
    };
    return {
      hip: P(
        2 - 6 * carried - 5 * gasp - 4 * proud,
        15 - 5 * carried - 6 * gasp + 5 * drum - 6 * proud
      ),
      roll: 5 - 4 * carried - 3 * gasp - 4 * proud,
      lean: P(6 - 8 * gasp, 6 - 6 * gasp + 4 * drum - 5 * proud),
      nod: 6 - 9 * gasp + 7 * drum - 7 * proud,
      turn: 0.3 - 0.3 * hold(t, 0.48, 0.52, 0.62, 0.68),
      look: P(0.7 - 1.3 * hold(t, 0.46, 0.5, 0.58, 0.68), 1.2 - proud),
      heed: 0.1 + 0.8 * proud,
      wide: 0.9 * gasp,
      brow: 4 * proud,
      stern: -0.9 * gasp,
      blink: Math.max(beat(t, 0.41, 0.47), beat(t, 0.9, 0.96)),
      wink: hold(t, 0.77, 0.79, 0.83, 0.86),
      open: 0.85 * hold(t, 0.47, 0.53, 0.82, 0.88),
      gasp,
      prop: { block, hits, carried },
      near: () => ({
        hand: P(
          266 + 88 * hold(t, 0.54, 0.6, 0.63, 0.75),
          416 - over(0.45, 0.53) - over(0.54, 0.62) - over(0.64, 0.75)
        ),
        angle: 14,
      }),
      far: () => ({
        ...aside,
        // From the floor the paw goes round her hip.
        out: [-30 * (1 - carried), -60 * (1 - carried)],
        hand: add(onBlock(block, 8, -96), 14 * away, -40 * away - over(0.6, 0.7)),
        angle: -10,
        open: 0.8 * away,
      }),
    };
  },

  /** Cymbals. The wrong way round the pieces only knock. One gets a turn, and now they ring. */
  match(t) {
    const turned = 1 - hold(t, 0.18, 0.27, 0.88, 0.98);
    const knock = hold(t, 0.05, 0.08, 0.085, 0.11) + hold(t, 0.115, 0.14, 0.145, 0.18);
    const wide = hold(t, 0.25, 0.33, 0.345, 0.375);
    const joined = hold(t, 0.345, 0.375, 0.83, 0.88);
    const ring = hold(t, 0.36, 0.375, 0.39, 0.52);
    const show = hold(t, 0.44, 0.52, 0.74, 0.82);
    const tug = hold(t, 0.76, 0.8, 0.83, 0.86);
    const [land, hop, pop] = [beat(t, 0.355, 0.44), beat(t, 0.41, 0.5), beat(t, 0.84, 0.95)];
    const shiver = 4 * ring * swing(t, 24) + 2 * tug * swing(t, 20);
    // The paws hold the lower corners of the pair, and `apart` is how far each piece is from it.
    const open = (1 - joined) * (1 - knock);
    const apart = 16.6 * (1 - joined) + 24 * open + 14 * wide + 10 * pop;
    const height = 416 - 8 * (1 - joined) - 20 * wide - 16 * show;
    const piece = (s, side) => ({
      hand: onBody(s, 398 + side * (84 * pieceSize + apart) + shiver, height),
      angle: s.roll + side * (6 * open + 14 * wide),
      grip: -50 * side,
    });
    return {
      hip: P(3 * swing(t) - 6 * pop + 4 * show * swing(t, 5), 4 - 10 * wide + 9 * land - 6 * hop),
      roll: 2 * swing(t, 2) * (1 - joined) - 3 * wide - 3 * pop + 2 * show * swing(t, 5),
      lean: P(2 * wide, 4 * knock - 8 * wide + 5 * land - 3 * show),
      nod: 6 + 5 * knock - 10 * wide + 6 * land - 9 * show - 5 * pop,
      turn: 0.1,
      look: P(lerp(0.6, 0.1, joined), 1.2 - 0.4 * wide),
      heed: 0.12 + 0.7 * wide + 0.75 * show,
      wide: 0.5 * wide + 0.6 * pop,
      brow: 7 * hold(t, 0.13, 0.17, 0.24, 0.3) + 6 * wide + 4 * show,
      // She squeezes her eyes shut before it rings, and then one of them has a look.
      blink: Math.max(
        beat(t, 0.15, 0.21),
        hold(t, 0.335, 0.355, 0.375, 0.395),
        beat(t, 0.75, 0.81)
      ),
      wink: Math.max(hold(t, 0.335, 0.355, 0.42, 0.45), hold(t, 0.58, 0.61, 0.65, 0.68)),
      open: 0.25 * wide + 0.95 * hold(t, 0.38, 0.4, 0.72, 0.78) + 0.35 * pop,
      tap: flaps(t, 0.25, 0.37, 2),
      prop: { ring, burst: ramp(t, 0.36, 0.52), turned },
      near: (s) => piece(s, -1),
      far: (s) => ({ ...across, ...piece(s, 1) }),
    };
  },

  /** Two lines in one go. The rubber drums on her chin until the last words come. Next sheet! */
  write(t) {
    const written = Math.min(1, 0.68 * bound((t - 0.03) / 0.28) + 0.32 * bound((t - 0.48) / 0.12));
    const flip = eased((t - 0.77) / 0.15);
    const busy = hold(t, 0.03, 0.06, 0.3, 0.33) + hold(t, 0.47, 0.5, 0.58, 0.61);
    const idea = hold(t, 0.31, 0.355, 0.44, 0.485);
    const drum = idea * flaps(t, 0.335, 0.455, 4);
    const proud = hold(t, 0.59, 0.63, 0.7, 0.76);
    // To turn the sheet the tip goes under its lower edge and flicks it over the rings.
    const [text, start] = [props.nib(written), props.nib(0)];
    const edge = P(-20, -6 - 136 * ramp(t, 0.78, 0.885));
    const tip = between(between(text, edge, ramp(t, 0.7, 0.77)), start, ramp(t, 0.86, 0.98));
    const up = 14 * text.lift + 12 * proud + 8 * beat(t, 0.83, 1);
    return {
      hip: P(-10 + 3 * busy * swing(t, 8), 3 - 3 * proud),
      roll: -3 + 1.5 * busy * swing(t, 8) + 2 * proud,
      lean: P(2, 6 - 5 * idea - 5 * proud),
      nod: 9 + 2 * busy * swing(t, 16) - 14 * idea + 3 * drum - 8 * proud,
      turn: 0.35,
      look: P(lerp(0.4 + tip.x / 110, 0.6, idea), lerp(1.4, -1.1, idea)),
      heed: 0.1 + 0.8 * proud,
      brow: 6 * idea + 3 * proud,
      blink: Math.max(0.32 * (1 - idea) * (1 - proud), beat(t, 0.45, 0.51), beat(t, 0.8, 0.86)),
      open: 0.75 * proud,
      tongue: 1 - Math.max(idea, hold(t, 0.56, 0.6, 0.94, 1)),
      tap: drum,
      prop: { written, flip },
      near: (s) => {
        // From the paw that holds the pad to the tip, and up the pencil to the fingers.
        const { x, y } = onBody(s, 503, 418);
        const spot = P(x + pad.size * (tip.x - pad.x), y + pad.size * (tip.y - pad.y) - up);
        const angle = s.roll - 42;
        const chin = onHead(s, 392, 266);
        const point = between(
          turn(spot, s.roll + 7, x, y),
          turn(add(chin, 0, 118 + 10 * drum), angle, chin.x, chin.y),
          idea
        );
        return { hand: turn(add(point, 0, -45), angle, point.x, point.y), angle, grip: 80 };
      },
      far: (s) => ({ ...across, hand: onBody(s, 503, 418), angle: s.roll + 7, grip: -60 }),
    };
  },

  /** She says the word herself, throws the microphone in the air and holds it out: your turn. */
  mic(t) {
    const out = hold(t, 0.155, 0.24, 0.84, 0.97);
    const fly = thrown(t, 0.23, 0.4);
    const speak = hold(t, 0, 0.02, 0.13, 0.16);
    const urge = beat(t, 0.48, 0.6) + beat(t, 0.64, 0.76);
    const dip = beat(t, 0.18, 0.26) + beat(t, 0.375, 0.46);
    return {
      hip: P(-18 + 16 * out + 5 * urge, 7 * dip - 5 * fly),
      roll: -4 + 8 * out + 2 * urge - 3 * fly,
      lean: P(8 * out + 4 * urge - 8 * fly, 3 * urge),
      nod: 5 - 9 * out - 8 * fly + 6 * urge,
      turn: 0.2 + 0.3 * out,
      look: P(lerp(0.5, 0.8, out), 0.5 - 0.4 * out - 1.5 * fly),
      heed: 0.15 + 0.65 * out * (1 - fly),
      wide: 0.45 * out,
      brow: 5 * out,
      blink: Math.max(beat(t, 0.14, 0.2), beat(t, 0.44, 0.5), beat(t, 0.86, 0.92)),
      wink: hold(t, 0.62, 0.65, 0.71, 0.75),
      open: 0.5 * out + speak * (0.15 + 0.75 * flaps(t, 0.01, 0.15, 4)),
      o: 0.25 * speak,
      tap: flaps(t, 0.52, 0.82, 3),
      prop: { fly, spin: 360 * bound((t - 0.23) / 0.17) },
      far: (s) => {
        const hand = between(onHead(s, 494, 330), onBody(s, 514 + 6 * urge, 338), out);
        const angle = lerp(-28 + s.head.angle, 34, out);
        return { ...aside, hand: add(hand, 0, 9 * dip), angle, open: 0.8 * fly };
      },
    };
  },

  /** On air with a guest: a paw on the headphones, the microphone where the learner is, and nods. */
  hear(t) {
    const nods = beat(t, 0.06, 0.2) + 0.7 * beat(t, 0.18, 0.31) + 0.8 * beat(t, 0.8, 0.95);
    const wow = hold(t, 0.38, 0.47, 0.68, 0.82);
    return {
      hip: P(2 + 6 * wow, 5 * nods + 2 * wow),
      roll: 5 + 3 * wow + 0.8 * swing(t, 2),
      lean: P(8 + 8 * wow, 4 + 5 * nods + 2 * wow),
      nod: -9 + 14 * nods - 3 * wow,
      turn: 0.15,
      look: P(0.6, 0.05),
      heed: 0.85,
      wide: 0.2 + 0.7 * wow,
      brow: 3 + 4 * wow,
      blink: Math.max(beat(t, 0.12, 0.19), beat(t, 0.33, 0.39), beat(t, 0.84, 0.9)),
      open: 0.2 * nods + 0.45 * wow,
      o: 0.7 * wow,
      tap: flaps(t, 0.02, 0.34, 2),
      phones: 1,
      near: (s) => ({ ...toEar, hand: onHead(s, 236, 262), angle: s.head.angle - 4, cup: 0.6 }),
      far: (s) => ({ ...aside, hand: onBody(s, 486 - 8 * wow, 358 - 6 * nods), angle: 24 }),
    };
  },

  /** Silence on the radio? Never. She whistles and taps along. She knows, but she does not tell. */
  think(t) {
    const whistle = hold(t, 0, 0.04, 0.5, 0.56);
    const tap = whistle * flaps(t, 0.02, 0.5, 4);
    const dream = hold(t, 0.24, 0.33, 0.5, 0.58);
    const sly = hold(t, 0.56, 0.64, 0.84, 0.94);
    return {
      hip: P(-4 + 8 * sly - 4 * dream + 2 * swing(t, 2), 2),
      roll: -2 + 4 * sly - 2 * dream + swing(t, 2),
      lean: P(0, 3 - 4 * dream),
      nod: 3 + 3 * tap - 9 * dream + 5 * sly,
      turn: 0.2 + 0.3 * dream - 0.3 * sly,
      look: P(lerp(0.2, 0.9, dream), lerp(-0.4, -1.1, dream)),
      heed: 0.12 + 0.88 * sly,
      wide: 0.3 * dream,
      brow: -2 + 7 * dream + 6 * sly,
      blink: Math.max(beat(t, 0.2, 0.26), beat(t, 0.53, 0.6), 0.18 * sly),
      wink: hold(t, 0.7, 0.725, 0.78, 0.81),
      open: 0,
      gasp: 0.8 * whistle,
      tap,
      near: (s) => ({
        hand: onHead(s, 379, 304 + 5 * tap),
        angle: s.head.angle - 4 - 12 * tap,
        point: 1,
      }),
      far: (s) => ({ ...folded, hand: onBody(s, 402, 396), angle: s.roll - 80 }),
    };
  },

  /** She peeks at the back of the card, asks with her eyebrows and spins it to the answer. */
  card(t) {
    const peek = hold(t, 0.05, 0.11, 0.19, 0.25);
    const ask = hold(t, 0.24, 0.31, 0.4, 0.45);
    const fly = thrown(t, 0.43, 0.64);
    const tada = hold(t, 0.62, 0.68, 0.85, 0.92);
    const dip = beat(t, 0.38, 0.46) + beat(t, 0.62, 0.7);
    return {
      hip: P(-14 + 6 * ask + 5 * tada - 5 * peek, 11 * dip - 7 * fly),
      roll: -3 + 3 * ask + 4 * tada - 3 * peek + swing(t, 3) * tada,
      lean: P(8 * peek + 4 * ask, 3 * peek + 4 * dip),
      nod: 5 * peek - 5 * ask + 4 * dip - 11 * fly - 7 * tada,
      turn: 0.3 + 0.2 * peek,
      look: P(0.95, 0.6 - 1.7 * fly),
      heed: 0.12 + 0.8 * ask + 0.7 * hold(t, 0.7, 0.75, 0.85, 0.9),
      wide: 0.5 * ask + 0.4 * fly,
      brow: 7 * ask + 4 * tada,
      blink: Math.max(beat(t, 0.24, 0.3), beat(t, 0.9, 0.96), 0.25 * peek),
      wink: hold(t, 0.72, 0.75, 0.81, 0.85),
      open: 0.3 * peek + 0.2 * ask + 0.4 * fly + 0.85 * tada,
      o: 0.5 * ask + 0.5 * fly,
      // Three half turns in the air and one in the paw bring the picture back.
      prop: { fly, turned: -0.3 * peek + 3 * bound((t - 0.43) / 0.21) + ramp(t, 0.87, 0.98) },
      far: (s) => ({
        ...aside,
        hand: onBody(s, 532 - 8 * peek, 342 + 10 * dip - 16 * fly - 10 * tada),
        angle: 6 + s.roll - 10 * peek,
        open: 0.8 * fly,
      }),
    };
  },

  /** Why type? She records her message like a radio host, and the answer makes her giggle. */
  chat(t) {
    const speak = hold(t, 0.12, 0.2, 0.41, 0.48);
    const syllable = speak * flaps(t, 0.17, 0.45, 8);
    const point = speak * flaps(t, 0.17, 0.45, 3) ** 2;
    const send = beat(t, 0.46, 0.53);
    const pling = hold(t, 0.62, 0.64, 0.67, 0.7);
    const laugh = hold(t, 0.67, 0.71, 0.81, 0.86);
    const giggle = laugh * flaps(t, 0.68, 0.85, 5);
    const share = hold(t, 0.84, 0.88, 0.94, 0.99);
    return {
      hip: P(-5 + 3 * swing(t) - 5 * speak, 2 - 5 * giggle - 3 * speak),
      roll: -2 + 2 * swing(t) - 2 * speak,
      lean: P(0, 7 - 7 * speak - 5 * laugh - 4 * share + 3 * giggle),
      nod: 10 - 12 * speak + 5 * point - 9 * laugh - 7 * share - 4 * pling + 4 * giggle + 4 * send,
      turn: 0.1 + 0.2 * speak - 0.2 * share,
      look: P(lerp(0.2, 0.8, speak), lerp(1.5, 0.3, speak)),
      heed: 0.1 + 0.9 * share + 0.4 * speak,
      wide: 0.7 * pling,
      brow: 5 * speak + 6 * pling + 4 * laugh + 6 * share,
      blink: Math.max(
        0.3 * (1 - share) * (1 - speak),
        beat(t, 0.27, 0.33),
        beat(t, 0.54, 0.6),
        hold(t, 0.69, 0.72, 0.8, 0.83)
      ),
      open: 0.25 * speak + 0.6 * syllable + laugh * (0.45 + 0.5 * giggle) + 0.12 * pling,
      tap: flaps(t, 0.5, 0.62, 2),
      prop: { pling, syllable },
      // One paw takes the phone to her mouth, and the other one talks along.
      near: (s) => ({
        hand: onBody(s, 384, 398),
        angle: s.roll,
        grip: 40,
        then: {
          hand: onBody(s, 288 - 12 * point, 344 - 18 * point),
          angle: s.roll - 14 - 24 * point,
          open: 0.8,
          side: -1,
          way: [0, -140],
          by: speak,
        },
      }),
      far: (s) => ({
        ...folded,
        // The way to her mouth is longer, so the paw needs a wider swing to clear her body.
        out: [-34, -90 - 50 * speak],
        hand: onBody(s, 440, 398 + 9 * send),
        angle: s.roll,
        grip: -40,
        then: {
          front: true,
          over: true,
          way: [0, 140],
          hand: onHead(s, 486, 292),
          angle: s.head.angle + 58,
          grip: -58,
          by: speak,
        },
      }),
    };
  },

  /** The glass wanders along a line. Then it finds one enormous eye, and one enormous grin. */
  search(t) {
    const close = hold(t, 0.16, 0.26, 0.8, 0.9);
    const grin = hold(t, 0.5, 0.6, 0.8, 0.9);
    const eye = close - grin;
    const joke = hold(t, 0.55, 0.61, 0.79, 0.85);
    const scan = Math.cos(tau * bound(((t + 0.1) % 1) / 0.28));
    // Where the paw is when the middle of the glass is at a point.
    const glass = (p, angle) => ({ hand: turn(add(p, 0, 85), angle, p.x, p.y), angle });
    return {
      hip: P(6 - 4 * close, 6 - 5 * close - 4 * joke),
      roll: 6 - 4 * close - 2 * joke,
      lean: P(9 - 7 * close, 6 - 6 * close),
      nod: 7 - 9 * close + 3 * beat(t, 0.6, 0.7) + 3 * beat(t, 0.68, 0.78),
      turn: 0.2 - 0.2 * joke,
      look: P(lerp(0.6 - 0.4 * scan, 0.5 * swing(t, 4), close), lerp(1.1, 0.1, close)),
      heed: 0.12 + 0.5 * close + 0.3 * joke,
      wide: 0.7 * eye,
      brow: 3 * close + 4 * joke,
      blink: Math.max(
        beat(t, 0.13, 0.19),
        beat(t, 0.31, 0.37),
        beat(t, 0.5, 0.56),
        beat(t, 0.86, 0.92)
      ),
      wink: hold(t, 0.66, 0.68, 0.73, 0.75),
      open: 0.25 * eye + joke,
      o: 0.8 * eye,
      peer: eye,
      near: (s) => ({
        ...glass(onBody(s, 486 - 26 * scan, 322), s.roll + 50),
        then: {
          ...glass(onHead(s, 352, 217), s.head.angle + 34),
          side: -1,
          by: close,
          then: { ...glass(onHead(s, 410, 251), s.head.angle - 8), by: grin },
        },
      }),
    };
  },

  /** Asleep on her feet with the music on. She sinks, catches herself, and her foot never stops. */
  doze(t) {
    const breath = 0.5 - 0.5 * Math.cos(2 * tau * t);
    const sink = hold(t, 0, 0.62, 0.66, 0.71);
    const start = hold(t, 0.66, 0.7, 0.76, 0.94);
    const belly = (s, x) => onBody(s, x, 398 - 4 * breath);
    return {
      hip: P(-6 - 11 * sink, 24 + 5 * sink - 4 * breath - 7 * start),
      roll: -3 - 6 * sink + 2 * start,
      lean: P(-7 - 8 * sink, 14 + 11 * sink - 4 * breath - 9 * start),
      nod: 10 + 12 * sink - 7 * start,
      turn: -0.3,
      look: P(-0.2, 0.7),
      heed: 0,
      blink: 1 - 0.5 * hold(t, 0.68, 0.71, 0.76, 0.86),
      asleep: 1,
      open: 0.12 + 0.24 * breath,
      o: 1,
      tap: 0.6 * Math.sin(8 * Math.PI * t) ** 2 * (1 - start),
      tail: 0.4 * flaps(t, 0.26, 0.46, 2),
      tailDrop: 0.85,
      phones: 1,
      near: (s) => ({ hand: belly(s, 384), angle: s.roll + 62, under: true }),
      far: (s) => ({ ...folded, hand: belly(s, 410), angle: s.roll - 62 }),
    };
  },

  // The last two are moods: how she feels after an answer. They need no prop.

  /** That was her song! She dances on the spot, both paws up, and one eye looks who dances along. */
  glad(t) {
    const side = swing(t, 3);
    const dip = 1 - side * side;
    const peek = hold(t, 0.55, 0.59, 0.71, 0.76);
    return {
      hip: P(10 * side, -8 + 10 * dip),
      roll: -4.5 * side,
      lean: P(4, -8 + 4 * dip),
      nod: 1 - 3 * side + 4 * dip,
      look: P(0, 0),
      heed: 0.7,
      brow: 6 + 3 * peek,
      blink: 1,
      peek,
      // Her lids arch higher than in a blink.
      asleep: -0.35,
      open: 1 - 0.1 * dip,
      o: -0.12,
      beam: 1,
      blush: 0.5,
      shoulders: 8,
      tail: -0.4 - 0.7 * swing(t, 3, -0.08),
      // The foot without her weight taps.
      tap: Math.max(0, -side) ** 2,
      lfoot: 16 * Math.max(0, side) ** 2,
      ly: -6 * Math.max(0, side) ** 2,
      near: (s) => ({
        ...toEar,
        hand: onBody(s, 223, 270 + 18 * side),
        angle: s.roll - 30,
        open: 1,
        lit: 1,
      }),
      far: (s) => ({
        way: [-60, -180],
        hand: onBody(s, 526, 244 - 18 * side),
        angle: s.roll + 28,
        open: 1,
        lit: 1,
      }),
    };
  },

  /** Oops. She bites her lip, then one paw opens towards the answers and drops: well, it happens. */
  sorry(t) {
    const shrug = hold(t, 0.3, 0.385, 0.6, 0.69);
    const answers = hold(t, 0.33, 0.37, 0.46, 0.5);
    const wry = hold(t, 0.48, 0.53, 0.6, 0.67);
    const breath = 0.5 - 0.5 * Math.cos(2 * tau * t);
    // The app cuts to the first frame from the blink of "try_again", where her scarf is still up. So
    // a round begins with shut eyes, and the ears of the scarf rise with a sigh and flop down again.
    const sigh = 1 - hold(t, 0.015, 0.13, 0.88, 0.985);
    const shut = 1 - hold(t, 0.025, 0.075, 0.95, 0.985);
    // The paw falls back to her side and swings there.
    const flop = beat(t, 0.66, 0.74) - 0.5 * beat(t, 0.73, 0.81);
    return {
      hip: P(-12 + 2 * swing(t), 24 - 3 * breath - 3 * shrug),
      roll: 5 + swing(t),
      lean: P(-6, 17 - 2 * breath + 2 * shrug),
      nod: 15 + 2 * answers - 5 * wry,
      turn: -0.7 + 0.3 * answers,
      look: P(answers, lerp(-0.4, 1.1, answers)),
      heed: lerp(0.8, 0.1, answers),
      wide: 0.4,
      blink: Math.max(shut, beat(t, 0.22, 0.28), beat(t, 0.47, 0.53), beat(t, 0.77, 0.83)),
      // Her lids sink. Arched like in a laugh they would smile.
      asleep: 1,
      worry: 1,
      wry,
      open: 0,
      frown: 0.75,
      bite: 1 - shrug,
      shoulders: 9 * shrug,
      // The ears of her scarf and the tail rise a little with the paw and flop down after it.
      droop: 1 - 0.2 * hold(t, 0.34, 0.42, 0.6, 0.71) + 0.08 * beat(t, 0.7, 0.79) - 0.45 * sigh,
      tail: -0.5 * hold(t, 0.35, 0.44, 0.62, 0.7) + 0.2 * beat(t, 0.68, 0.78),
      tailDrop: 1,
      lx: 14,
      rx: -8,
      near: (s) => ({
        side: -1,
        hand: onHead(s, 350, 299),
        angle: s.head.angle + 18,
        cup: 1,
        under: true,
      }),
      far: (s) => ({
        side: -1,
        hand: onBody(s, 464 - 10 * flop, 422),
        angle: s.roll + 178 + 8 * flop,
        then: {
          way: [0, -115],
          hand: onBody(s, 512, 350),
          angle: s.roll + 63,
          open: ramp(shrug, 0.4, 1),
          lit: 1,
          by: shrug,
        },
      }),
    };
  },
};

/** What an act may leave out. */
const calm = { turn: 0, wide: 0, brow: 0, blink: 0, wink: 0, o: 0, gasp: 0, frown: 0, tap: 0 };

/** The act at a phase as channels of poseAt. The scarf ears and the tail follow a moment later. */
function perform(event, t, gaze = P(0, 0)) {
  const { look, heed, lean, tap, ...act } = { ...calm, ...acts[event](t) };
  const late = acts[event]((t + 1 - 190 / rounds[event]) % 1);
  const spin = act.nod + act.roll - late.nod - late.roll;
  const drop = act.hip.y + lean.y - late.hip.y - late.lean.y;
  return {
    tailRoot: 0.25 * swing(t, 2),
    ...act,
    hx: lean.x,
    hy: lean.y,
    lookX: lerp(look.x, gaze.x, heed),
    lookY: lerp(look.y, gaze.y, heed),
    turn: act.turn + 0.5 * gaze.x * heed,
    nod: act.nod + 5 * gaze.y * heed,
    waist: Math.max(0, act.roll),
    rfoot: -16 * tap,
    ry: -6 * tap,
    // The ears turn back when the head turns, and fly up when it drops.
    flutter: -0.8 * spin,
    flap: 0.7 * drop,
    tail: (act.tail ?? 0.4 * swing(t, 2, -0.1)) + 0.04 * (act.hip.x - late.hip.x),
  };
}

/** Moves the resting pose towards the act. */
function blend(s, act, on) {
  const { open, blink } = s;
  for (const [key, goal] of Object.entries(act))
    if (typeof goal === 'number') s[key] = lerp(s[key] ?? 0, goal, on);
  s.hip = between(s.hip, act.hip, on);
  s.prop = act.prop;
  // Her smile closes before her lips go round.
  if (s.gasp) [s.open, s.gasp] = [Math.max(0, s.open - s.gasp), Math.max(0, s.gasp - s.open)];
  // A mood is in her face first: half shut her eyes would look sleepy, and no smile may linger.
  if (act.beam) s.blink = lerp(blink, act.blink, ramp(on, 0.3, 0.62));
  if (act.frown) {
    s.open = lerp(open, 0, ramp(on, 0, 0.2));
    s.frown = act.frown * ramp(on, 0.14, 0.5);
    s.bite = act.bite * ramp(on, 0.5, 0.85);
  }
}

/** Where the elbow is when the paw is at a point. The links stretch only if that is too far. */
function bend(shoulder, hand, side) {
  const [upper, lower] = [58, 61];
  const far = length(shoulder, hand);
  const stretch = Math.max(1, far / (upper + lower - 0.1));
  const [a, b] = [upper * stretch, lower * stretch];
  const along = (a * a - b * b + far * far) / (2 * far);
  const out = side * Math.sqrt(Math.max(0, a * a - along * along));
  const [x, y] = [(hand.x - shoulder.x) / far, (hand.y - shoulder.y) / far];
  return add(shoulder, x * along - y * out, y * along + x * out);
}

/** An arm as the directions of its two links, their lengths, and what the paw does. */
function armTo(shoulder, { hand, side = 1, elbow = bend(shoulder, hand, side), ...rest }) {
  const turns = [direction(shoulder, elbow), direction(elbow, hand)];
  return { ...rest, turns, links: [length(shoulder, elbow), length(elbow, hand)] };
}

/**
 * From one arm to another the links turn, so they keep their length. `way` tells roughly how far
 * round they go, and `out` how far they swing out in the middle.
 */
function swingArm(a, b, t) {
  const { way = [0, 0], out = [0, 0] } = b;
  const middle = 4 * t * (1 - t);
  const arm = {
    ...b,
    turns: a.turns.map((start, i) => {
      const turned = b.turns[i] - start;
      const whole = turned - 360 * Math.round((turned - way[i]) / 360);
      return start + whole * t + middle * out[i];
    }),
    links: a.links.map((long, i) => lerp(long, b.links[i], t) + 3 * middle),
  };
  for (const key of ['angle', 'grip', 'open', 'cup', 'point', 'lit'])
    arm[key] = lerp(a[key] ?? 0, b[key] ?? 0, t);
  return arm;
}

/** Takes a paw from its resting place to its goal, and `then` to the next. `by` is how far. */
function reach({ shoulder, elbow, hand, angle, open }, goal, on) {
  const rest = armTo(shoulder, { hand, elbow, angle, open });
  // First where the arm is at this moment of the act, then how much of the way there it has gone.
  let arm = rest;
  for (let step = goal; step; step = step.then)
    arm = swingArm(arm, armTo(shoulder, step), step.by ?? 1);
  const way = arm.turns.map((turned, i) => turned - rest.turns[i]);
  arm = swingArm(rest, { ...arm, way, out: goal.out }, on);
  const [a, b] = arm.turns.map((turned) => turned * rad);
  const [upper, lower] = arm.links;
  const joint = add(shoulder, upper * Math.cos(a), upper * Math.sin(a));
  const end = add(joint, lower * Math.cos(b), lower * Math.sin(b));
  // The far paw comes to the front while it is out in the open, clear of her body.
  return { ...arm, shoulder, elbow: joint, hand: end, front: goal.front && on > 0.34 };
}

/** A prop grows while the paw takes it out from behind her. */
const taken = (on) => ramp(on, 0.18, 0.76);
/** Art in a paw: x y is the point of it that she holds. */
function inPaw(limb, on, art, size, x = 0, y = 0) {
  const grown = size * taken(on);
  return grown ? at(limb.hand, limb.angle, scaled(grown, offset(-x, -y, art))) : '';
}
/** Something for two paws. Until the far one is in the open it stays behind her, and so does this. */
const withPaw = ({ front }, art) => (front ? { both: art } : { far: art });
/** A place over the paw, for what she has thrown. */
const above = (limb, x, y) => ({ ...limb, hand: add(limb.hand, x, y) });
/** What is in the air comes last and leaves first: no note before the headphones are on. */
const airy = (on) => ramp(on, 0.55, 1);
const inAir = (p, v, art) => fade(v, offset(p.x, p.y, art));

/** A message on its way. */
function bubble(x, y, size, fill, art) {
  const shape =
    'M-22 -28H22A15 15 0 0 1 37 -13V9A15 15 0 0 1 22 24H-12L-34 38L-28 23A15 15 0 0 1 -37 9V-13A15 15 0 0 1 -22 -28Z';
  return size < 0.01 ? '' : offset(x, y, scaled(size, path(shape, fill) + art));
}
/** A note that she whistles. */
const note = (i) =>
  path(
    'M4 16V-20Q4 -25 9 -22C13 -13 27 -13 20 6Q18 9 17 5Q16 -4 9 -6V16A13 9 0 1 1 4 9Z',
    ['#e7553e', '#2f5a46', '#3b86c8'][i]
  );
const pale = '#fff1d2';
const heart = path('M0 15C-24 -3 -15 -19 -7 -17Q-2 -16 0 -10Q2 -16 7 -17C15 -19 24 -3 0 15Z', pale);

// What she holds, by depth: `far` and `near` lie in their paws, `both` between her arms and her
// paws, and `air` in front of everything.
const holds = {
  read: (s, on) => withPaw(s.back, inPaw(s.back, on, props.book(s.prop.page), 0.94, 64, 0)),
  listen: (s, on, t) => ({
    air: inAir(onHead(s, 232, 210), airy(on), scaled(0.92, props.sound(t, -1))),
  }),
  build(s, on) {
    const { block, hits, carried } = s.prop;
    // Each block pops up a little later than the one before, and gives way under a beat.
    const size = (i) => ramp(on, 0.17 * i, 0.66 + 0.15 * i);
    const put = (letter, i, place, turned = 0) => {
      const grown = 0.92 * size(i);
      const [wide, high] = [grown * (1 + 0.05 * hits[i]), grown * (1 - 0.09 * hits[i])];
      const art = group('scale(' + n(wide) + ' ' + n(high) + ')', props.block(letter, i));
      return grown ? at(place, turned, art) : '';
    };
    // While she takes out the last one it hangs from her paw.
    const { hand } = s.back;
    const held = turn(add(hand, -8 * size(2), 96 * size(2)), block.turned, hand.x, hand.y);
    const last = between(onBlock(block, 0, 0), held, carried);
    return {
      both: put('H', 0, P(262, 512)) + put('E', 1, P(350, 512)) + put('J', 2, last, block.turned),
    };
  },
  match(s, on) {
    const { ring, burst, turned } = s.prop;
    const right = rotate(90 * turned, 0, -46, props.puzzle('right'));
    const rays =
      'M-104 -52L-126 -69M104 -52L126 -69M-114 4H-142M140 4H168M-98 60L-118 80M98 60L118 80';
    return {
      both: inPaw(s.front, on, props.puzzle('left'), pieceSize, -38, -16),
      far: inPaw(s.back, on, right, pieceSize, 38, -16),
      air: inAir(
        onBody(s, 398, 372),
        airy(on) * ring,
        scaled(0.94 + 0.16 * burst, stroke(rays, '#efb33d', 10))
      ),
    };
  },
  write(s, on) {
    const { written, flip } = s.prop;
    return {
      far: inPaw(s.back, on, props.notebook(written, flip), pad.size, pad.x, pad.y),
      near: inPaw(s.front, on, props.pencil(), 0.9, 0, -50),
    };
  },
  mic(s, on) {
    const { fly, spin } = s.prop;
    const mic = fly ? rotate(spin, 0, -32, props.microphone()) : props.microphone();
    // Farther up it is farther away, and it keeps clear of her face.
    return { far: inPaw(above(s.back, 14 * fly, -165 * fly), on, mic, 0.95 - 0.15 * fly) };
  },
  hear(s, on, t) {
    // The voice comes from the learner's side and disappears in the microphone.
    const { hand, angle } = s.back;
    const voice = rotate(-26, 0, 0, scaled(1.1, props.waves(2 - 2 * t)));
    return {
      far:
        inAir(turn(add(hand, 0, -72), angle, hand.x, hand.y), airy(on), voice) +
        inPaw(s.back, on, props.microphone(), 0.95),
    };
  },
  think(s, on, t) {
    // The notes leave her lips and pass below the thought.
    const tune = [0.03, 0.17, 0.31].map((start, i) => {
      const u = bound((t - start) / 0.25);
      const way = onHead(s, 462 + 112 * u ** 0.7, 244 - 26 * u - 9 * Math.sin(tau * u));
      return inAir(way, airy(on) * hold(u, 0, 0.2, 0.7, 1), scaled(0.3 + 0.7 * u ** 0.7, note(i)));
    });
    const cloud = scaled(ramp(on, 0.2, 1), props.thought(t));
    return { air: offset(484, 150 + 3 * swing(t), cloud) + tune.join('') };
  },
  card(s, on) {
    const { fly, turned } = s.prop;
    return { far: inPaw(above(s.back, 0, -120 * fly), on, props.card(turned), 0.9) };
  },
  chat(s, on, t) {
    const { pling, syllable } = s.prop;
    const phone = rotate(3 * pling * swing(t, 40), 0, -30, props.phone(0.5 * pling));
    // Her voice is in the bubble from the first word on. It leaves when she sends it.
    const sent = ramp(t, 0.48, 0.58);
    const bars = stroke('M-22 -4V4M-11 -11V11M0 -5V5M11 -13V13M22 -4V4', pale, 6);
    const said = offset(0, -2, group('scale(1 ' + n(0.6 + 0.5 * syllable) + ')', bars));
    const [mine, answer] = [ramp(t, 0.19, 0.25) * (1 - sent), hold(t, 0.61, 0.66, 0.84, 0.92)];
    const messages =
      bubble(544 + 20 * sent, 140 - 60 * sent, mine, '#3b86c8', said) +
      bubble(548, 236 - 6 * answer, answer, '#e7553e', heart);
    return {
      ...withPaw(s.back, inPaw(s.back, on, phone, 0.95, 29.5, 10)),
      air: fade(airy(on), messages),
    };
  },
  search(s, on) {
    const { hand, angle } = s.front;
    const size = 0.9 * taken(on);
    if (!size) return {};
    // The glass shows what is behind it, larger and upright.
    const { x, y } = turn(add(hand, 0, size * props.lens.y), angle, hand.x, hand.y);
    const larger = `rotate(${n(-angle)}) scale(${n(1.7 / size)}) translate(${n(-x)} ${n(-y)})`;
    const view = disk(0, 0, 46, '#e9f5fb') + `<use href="#ka-self" transform="${larger}"/>`;
    return { near: inPaw(s.front, on, props.magnifier(view), 0.9) };
  },
  doze: (s, on, t) => ({ air: inAir(P(478, 200), airy(on), props.sleep(t)) }),
};

/** Puts a part in the first of two layers, or else in the second. */
const layer = (first, art) => (first ? [art, ''] : ['', art]);

/** The drawing during an act. */
function busy(event, t, gaze, on) {
  const s = poseAt(event, t, gaze, on);
  const { far = '', near = '', both, air = '' } = holds[event]?.(s, on, t % 1) ?? {};
  // `grip` turns a paw around what it holds.
  const holding = (limb, side) => paw({ ...limb, angle: limb.angle + (limb.grip ?? 0) }, side);
  const { front, over } = s.back;
  const [farArm, nearArm] = [links(s.back, false), links(s.front, true)];
  const [backForearm, forearm] = layer(!front || !over, farArm.lower);
  const [backPaw, farPaw] = layer(!front, far + holding(s.back, false));
  const [sleeveUnderChin, sleeve] = layer(s.front.under, nearArm.upper);
  const [pawBehind, nearPaw] = layer(s.front.behind, holding(s.front, true));
  const self =
    tail(s) +
    legs(s) +
    farArm.upper +
    backForearm +
    backPaw +
    offset(s.hip.x, s.hip.y, rotate(s.roll, 380, 413, shirt(s))) +
    sleeveUnderChin +
    at(s.head.pivot, s.head.angle, offset(-371, -253, head(s)));
  const arm = sleeve + nearArm.lower;
  const art =
    // The glass repeats this part.
    (event === 'search' ? '<g id="ka-self">' + self + '</g>' : self) +
    forearm +
    (both ? arm + pawBehind + both + farPaw : farPaw + arm + near) +
    nearPaw +
    air;
  return defs + (holds[event] ? props.defs : '') + offset(-origin, 0, art);
}

/**
 * The palm pivot sits 16 drawing units below the pinched fin. Project that
 * offset through the wrist to compare with the airplane's own local origin.
 * Returns hand and plane {x,y} points on the 500 × 540 stage, a held flag,
 * and the normalized release and catch times, inclusive at contact.
 */
export function karolinaContact(t) {
  const s = poseAt('signature', t);
  const stage = (p) => P(p.x - origin, p.y);
  const { hand: wrist, angle } = s.front;
  const pinch = turn(add(wrist, 0, -16), angle, wrist.x, wrist.y);
  return {
    hand: stage(pinch),
    plane: stage(s.plane.p),
    held: s.plane.held,
    release,
    catch: caught,
  };
}

/**
 * One continuous drawing of Karolina, with normalized scene time in [0,1]. `gaze` is where the
 * learner points, and `on` from 0 to 1 how deep she is in an act beside an exercise or in a mood.
 */
export function karolina(event, t, take, gaze, on = 1) {
  if (on > 0 && lasts(event)) return busy(event, t, gaze, on);
  const s = poseAt(event, t, gaze, on);
  const behind = arm(s.back, false) + (s.farPawVisible ? '' : paw(s.back, false));
  const body = offset(s.hip.x, s.hip.y, rotate(s.roll, 380, 413, shirt(s)));
  const face = at(s.head.pivot, s.head.angle, offset(-371, -253, head(s)));
  let front = arm(s.front, true);
  if (s.plane) {
    const { palm, thumb } = throwingPaw(s);
    front += palm + airplane(s.plane) + thumb;
  } else front += paw(s.front, true);

  const cheek = s.farPawVisible ? paw(s.back, false) : '';
  const art = tail(s) + legs(s) + behind + body + face + cheek + front;
  return defs + offset(-origin, 0, art);
}
