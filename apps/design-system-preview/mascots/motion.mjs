// A joint maps a point in one 320 px drawing to its attachment on its parent.
// The returned transforms can be sampled at any time, including while scrubbing.
function joint(layer, parent, [x, y], [px, py], degrees, flip = false) {
  const rad = (degrees * Math.PI) / 180;
  const c = Math.cos(rad),
    s = Math.sin(rad);
  const a = (flip ? -1 : 1) * (parent.a * c + parent.c * s);
  const b = (flip ? -1 : 1) * (parent.b * c + parent.d * s);
  const u = parent.c * c - parent.a * s;
  const v = parent.d * c - parent.b * s;
  return {
    layer,
    a,
    b,
    c: u,
    d: v,
    x: parent.x + parent.a * x + parent.c * y - a * px - u * py,
    y: parent.y + parent.b * x + parent.d * y - b * px - v * py,
  };
}

const clamp = (x) => Math.min(1, Math.max(0, x));
const tau = 2 * Math.PI;
function smooth(x) {
  const u = clamp(x);
  return u * u * (3 - 2 * u);
}

// Prop indices follow the four rows in props.png. Each drawing uses its own
// local coordinate frame so a hat, a flying ball and a pencil can move independently.
const items = {
  plan: 9,
  pencil: 10,
  shades: 11,
  crown: 12,
  book: 13,
  bulb: 14,
  ball: 15,
  medal: 16,
  rose: 17,
  notes: 18,
  plane: 19,
  drop: 20,
  cup: 21,
  sleep: 22,
  spark: 23,
  heart: 24,
};

function object(layer, x, y, size, angle, opacity) {
  const radians = (angle * Math.PI) / 180;
  const a = (size / 320) * Math.cos(radians);
  const b = (size / 320) * Math.sin(radians);
  return { layer, a, b, c: -b, d: a, x: x - 160 * (a - b), y: y - 160 * (b + a), opacity };
}

// The engine samples the performance from absolute time. No random numbers
// or previous-frame state, so scrubbing, thumbnails and native playback agree.
export function sampleMotion(rig, clip, ms) {
  const { event, gesture, variant } = clip;
  const clock = clamp(ms / clip.durationMs);
  // Change the lead-in and follow-through without altering the endpoint poses.
  const bias = variant === 1 ? 0.09 : variant === 2 ? -0.16 : 0.19;
  const t = clock + bias * clock * (1 - clock);
  const ramp = (a, b) => smooth((t - a) / (b - a));
  const hold = (a, b, c, d) => ramp(a, b) * (1 - ramp(c, d));
  const beat = (a, b, c) => hold(a, b, b, c);
  const during = (a, b) => t >= a && t < b;
  const cycle = (n, offset = 0) => Math.sin(tau * (n * t + offset));
  const weight = hold(0, 0.17, 0.8, 1);
  const main = hold(0.09, 0.32, 0.65, 0.92);
  const wind = beat(0, 0.13, 0.28);
  const settle = beat(0.7, 0.85, 1);
  const glance = beat(0.14, 0.36, 0.66);
  const later = beat(0.4, 0.66, 0.94);
  let roll = 0,
    tilt = 0,
    dip = 0,
    shift = 0,
    lift = 0,
    tuck = 0;
  let reach = 0,
    other = 0,
    face = 0,
    tail = 0;
  const props = [];
  const place = (name, x, y, size, angle = 0, visibility = main) => {
    if (visibility <= 0.001 || size <= 0) return;
    const w = size * (0.35 + 0.65 * visibility);
    props.push(object(items[name], x, y, w, angle, clamp(visibility * 2)));
  };
  const sparkle = (x, y, start, size = 27) => {
    const glow = beat(start, start + 0.105, start + 0.26);
    place('spark', x, y - 7 * glow, size, 34 * (1 - glow), glow);
  };
  // Anticipation and landing bend the upper body over planted feet.
  // Horizontal travel only happens in the air or in a sliding gesture.
  function jump(start, end, height = 1, distance = 0) {
    const u = clamp((t - start) / (end - start));
    const arc = 4 * u * (1 - u);
    const bend =
      beat(start - 0.17, start - 0.073, start) + 0.77 * beat(end, end + 0.067, end + 0.175);
    dip += 9 * bend;
    tilt += 5 * bend - 4 * arc;
    tuck += arc;
    lift += rig.height * height * arc;
    shift += distance * smooth(u);
  }

  // Distinct poses, lead limbs and rhythms, even when two characters use
  // the same gesture. Keep the arms and head at rest at both loop endpoints.
  switch (gesture) {
    case 'blueprint':
    case 'measure': {
      const sketch = gesture === 'blueprint';
      const scan = cycle(sketch ? 3 : 1.75, -0.12);
      roll = main * scan * 2.7;
      tilt = 9 * main + 4 * scan * main - 5 * later;
      dip = 4 * glance + 2 * later;
      reach = -0.5 * main + 0.17 * scan * main + 0.7 * settle;
      other = -0.44 * main;
      face = during(0.19, 0.42) ? 4 : during(0.62, 0.85) ? 2 : 0;
      const paper = hold(0.03, 0.24, 0.71, 0.91);
      if (sketch) place('plan', 154, 221 + 43 * (1 - paper) + dip, 117, -7 + 4 * scan, paper);
      place(
        'pencil',
        sketch ? 189 + 18 * scan : 172 + 32 * scan,
        205 + 7 * cycle(6),
        sketch ? 74 : 109,
        sketch ? 27 + 11 * scan : 89 + 3 * scan,
        hold(0.12, 0.28, 0.7, 0.84)
      );
      if (sketch) {
        sparkle(226, 162, 0.56);
        sparkle(249, 138, 0.63, 19);
      }
      break;
    }
    case 'pencil': {
      const u = clamp((t - 0.22) / 0.48),
        arc = 4 * u * (1 - u);
      tilt = 9 * wind - 9 * arc + 6 * beat(0.67, 0.75, 0.9);
      reach = 0.52 * weight + 0.43 * beat(0.13, 0.25, 0.49) + 0.39 * beat(0.54, 0.69, 0.8);
      other = 0.15 * main;
      dip = 5 * wind + 6 * beat(0.69, 0.78, 0.9);
      face = during(0.25, 0.55) ? 4 : during(0.69, 0.88) ? 3 : 0;
      place(
        'pencil',
        257 + 12 * arc,
        195 - 123 * arc,
        79,
        16 + 360 * smooth(u),
        hold(0.025, 0.16, 0.79, 0.93)
      );
      sparkle(226, 44, 0.39, 23);
      break;
    }
    case 'shades': {
      tilt = 6 * beat(0.15, 0.35, 0.47) - 7 * later;
      roll = -4 * main;
      reach = 1.02 * beat(0.07, 0.28, 0.5);
      other = 0.32 * later;
      face = during(0.37, 0.75) ? 2 : 0;
      break;
    }
    case 'flex':
    case 'salute':
    case 'crown': {
      const flex = gesture === 'flex',
        salute = gesture === 'salute';
      const power = hold(0.115, 0.32, 0.67, 0.91);
      const pulse = beat(0.34, 0.44, 0.55) + beat(0.53, 0.63, 0.74);
      dip = 7 * wind + 3 * settle;
      roll = salute ? -3 * main : 2.4 * cycle(1.7) * main;
      tilt = 7 * wind - 8 * main + 4 * pulse;
      reach = salute ? 1.18 * power : power * (0.86 + 0.25 * pulse);
      other = salute ? -0.16 * main : flex ? 0.96 * power + 0.15 * pulse : 0.56 * later;
      face = during(0.24, 0.75) ? (flex ? 3 : 2) : 0;
      if (gesture === 'crown') {
        const land = hold(0.12, 0.39, 0.69, 0.9);
        place('crown', 151, 28 + 13 * land + 3 * pulse, 66, -16 + 10 * land, land);
        sparkle(100, 50, 0.34);
        sparkle(205, 41, 0.43);
      }
      break;
    }
    case 'strut':
    case 'charge':
    case 'zoom': {
      const eager = gesture === 'zoom',
        dash = gesture === 'charge';
      const stride = cycle(eager ? 3 : 2);
      const run = weight * stride;
      roll = 5 * run;
      tilt = (dash ? -6 : 4) * main - 6 * run;
      reach = 0.38 * main + 0.46 * run;
      other = 0.39 * main - 0.48 * run;
      face = during(0.21, 0.81) ? (eager ? 3 : 2) : 0;
      if (eager || dash) {
        jump(0.19, 0.46, 0.49, 20);
        jump(0.55, 0.82, eager ? 0.77 : 0.45, -20);
        if (eager) shift -= 11 * weight;
      } else {
        shift += 13 * run;
        dip = 6 * stride * stride * weight;
      }
      break;
    }
    case 'book':
    case 'lecture':
    case 'discovery': {
      const read = gesture === 'book',
        find = gesture === 'discovery';
      const study = hold(0.075, 0.24, 0.51, 0.73);
      const point = hold(0.34, 0.55, 0.72, 0.91);
      const scan = cycle(2.4);
      roll = 2 * scan * study - 4 * point;
      tilt = study * (8 + 5 * scan) - (find ? 12 : 6) * point + 4 * settle;
      dip = 4 * wind + 5 * study;
      reach = read ? -0.43 * main : 1.08 * point + 0.1 * study;
      other = read ? -0.48 * main : -0.27 * study + 0.3 * point;
      face = during(0.18, 0.49) ? 4 : during(0.5, 0.8) ? (find ? 3 : 2) : 0;
      if (read || find) {
        const open = hold(0.05, 0.24, find ? 0.49 : 0.71, find ? 0.68 : 0.94);
        place('book', 151 + 5 * scan, 237 + 23 * (1 - open), 117, scan * 4, open);
      }
      if (find) {
        place('bulb', 244, 92 - 23 * point, 60, 12 * point, point);
        sparkle(275, 45, 0.51);
      }
      if (gesture === 'lecture') sparkle(267, 146, 0.49);
      break;
    }
    case 'sniff': {
      const scent = hold(0.1, 0.3, 0.65, 0.9);
      const nose = cycle(4, 0.05) * scent;
      tilt = 10 * scent + 3 * nose - 6 * settle;
      roll = 5 * scent;
      dip = 8 * scent + 2 * nose;
      reach = 0.23 * scent;
      other = 0.5 * scent - 0.17 * nose;
      face = during(0.22, 0.62) ? 1 : during(0.64, 0.88) ? 2 : 0;
      place('ball', 267, 272 + 3 * cycle(2), 45, 80 * (1 - scent), weight);
      break;
    }
    case 'fetch': {
      const throwTime = clamp((t - 0.19) / 0.49);
      const flight = 4 * throwTime * (1 - throwTime);
      const grab = beat(0.52, 0.67, 0.82);
      reach = 0.48 * main + 0.39 * beat(0.08, 0.23, 0.42) + 0.28 * grab;
      other = 0.69 * glance + 0.31 * grab;
      roll = -4 * glance + 3 * grab;
      tilt = 7 * wind - 10 * flight + 6 * grab;
      dip = 6 * wind + 5 * grab;
      face = during(0.23, 0.48) ? 4 : during(0.56, 0.82) ? 3 : 0;
      place(
        'ball',
        241 + 47 * flight,
        197 - 142 * flight + 10 * grab,
        44,
        380 * throwTime,
        hold(0.04, 0.17, 0.76, 0.93)
      );
      break;
    }
    case 'rose':
    case 'curtain':
    case 'swoon':
    case 'bow': {
      const drama = gesture === 'curtain' || gesture === 'rose';
      const bend = beat(0.13, 0.51, 0.78);
      const swoon = gesture === 'swoon';
      tilt = (swoon ? -14 : 13) * bend - 5 * settle;
      roll = (swoon ? -4 : 5) * bend;
      dip = (drama ? 12 : 7) * bend;
      reach = (drama ? 1.12 : 0.23) * main - 0.29 * bend;
      other = (drama ? 1.24 : 0.28) * main;
      face = during(0.26, 0.64) ? 1 : during(0.68, 0.85) ? 2 : 0;
      if (gesture === 'rose') {
        const bloom = hold(0.08, 0.34, 0.69, 0.93);
        place('rose', 228 + 16 * bend, 174 + 28 * (1 - bloom) + dip, 87, 38 - 24 * bend, bloom);
      }
      break;
    }
    case 'aria':
    case 'flourish':
    case 'sweep': {
      const sing = gesture === 'aria',
        swing = cycle(1.45, -0.08);
      roll = 4.5 * swing * main;
      tilt = -8 * main + 3 * cycle(3) * weight;
      dip = 4 * wind + 4 * settle;
      reach = hold(0.06, 0.32, 0.68, 0.88) * (1 + 0.22 * swing);
      other = hold(0.19, 0.45, 0.75, 0.98) * (0.96 - 0.22 * swing);
      face = during(0.28, 0.65) ? 3 : during(0.15, 0.85) ? 2 : 0;
      if (sing)
        for (let i = 0; i < 3; i++) {
          const u = clamp((t - 0.2 - 0.15 * i) / 0.42);
          place(
            'notes',
            227 + 52 * u,
            88 - 62 * u + 9 * i,
            29 + i * 6,
            15 * cycle(2, i / 3),
            Math.sin(u * Math.PI)
          );
        }
      if (gesture === 'flourish') {
        sparkle(60, 78, 0.18);
        sparkle(255, 87, 0.43);
        sparkle(185, 32, 0.58);
      }
      break;
    }
    case 'plane': {
      const u = clamp((t - 0.23) / 0.59);
      tilt = -7 * main + 8 * wind;
      roll = 4 * glance - 5 * later;
      reach = 1.03 * hold(0.21, 0.41, 0.69, 0.85);
      other = 0.65 * beat(0.07, 0.27, 0.54);
      face = during(0.24, 0.76) ? 2 : 0;
      place(
        'plane',
        53 + 217 * u,
        183 - 151 * Math.sin(Math.PI * u * 0.68),
        79,
        -30 + 52 * u,
        hold(0.07, 0.21, 0.69, 0.86)
      );
      break;
    }
    case 'splash':
    case 'juggle': {
      const toss = gesture === 'juggle';
      const sway = cycle(toss ? 2 : 1.15);
      tilt = 6 * sway * weight;
      roll = -4 * sway * weight;
      reach = main * (0.68 + 0.37 * sway);
      other = main * (0.68 - 0.37 * sway);
      dip = 6 * wind + 4 * settle;
      face = during(0.16, 0.76) ? (toss ? 2 : 3) : 0;
      if (toss)
        for (let i = 0; i < 3; i++) {
          const p = tau * (t + i / 3),
            k = Math.cos(p);
          place(
            i === 1 ? 'heart' : 'ball',
            160 + 111 * k,
            42 + 154 * k * k,
            32,
            360 * t,
            hold(0.08, 0.24, 0.72, 0.93)
          );
        }
      else
        for (const side of [-1, 1])
          for (let i = 0; i < 3; i++) {
            const u = clamp((t - 0.14 - 0.08 * i) / 0.5);
            place(
              'drop',
              160 + side * (78 + 54 * u),
              222 - 115 * 4 * u * (1 - u) - 17 * i,
              30 - i * 4,
              side * (15 + 80 * u),
              Math.sin(Math.PI * u)
            );
          }
      break;
    }
    case 'coffee': {
      const sip = hold(0.22, 0.48, 0.59, 0.79);
      tilt = 8 * wind - 6 * sip + 4 * settle;
      roll = 2 * glance;
      dip = 4 * wind + 3 * settle;
      reach = -0.71 * main - 0.71 * sip;
      other = -0.74 * main - 0.76 * sip;
      face = during(0.39, 0.66) ? 1 : during(0.68, 0.84) ? 2 : 0;
      place('cup', 154 + 9 * sip, 235 - 60 * sip + dip, 77, -13 * sip, hold(0.03, 0.23, 0.8, 0.98));
      break;
    }
    case 'slowClap': {
      const apart = hold(0.1, 0.27, 0.74, 0.9);
      const clap = beat(0.25, 0.385, 0.56) + beat(0.56, 0.69, 0.83);
      reach = -0.35 * apart - 0.6 * clap;
      other = reach;
      tilt = -5 * glance + 6 * clap;
      dip = 3 * clap;
      roll = -2 * main;
      face = during(0.33, 0.46) || during(0.64, 0.77) ? 1 : 0;
      sparkle(159, 222, 0.32, 19);
      sparkle(159, 221, 0.62, 19);
      break;
    }
    case 'doze':
    case 'yawn':
    case 'stretch': {
      const nap = gesture === 'doze';
      const curl = hold(0.09, 0.39, 0.67, 0.89);
      tilt = nap ? 13 * curl - 6 * settle : -11 * curl + 4 * settle;
      roll = nap ? -4 * curl : 4 * curl;
      dip = nap ? 9 * curl : 6 * wind + 6 * settle;
      reach = nap ? -0.18 * main : 1.02 * curl;
      other = nap ? -0.15 * main : gesture === 'stretch' ? 1.1 * curl : 0.46 * glance;
      face = during(0.24, 0.78) ? (gesture === 'yawn' ? 4 : 1) : 0;
      if (nap)
        for (let i = 0; i < 3; i++) {
          const u = clamp((t - 0.2 - 0.135 * i) / 0.44);
          place(
            'sleep',
            229 + 38 * u,
            100 - 65 * u + i * 4,
            19 + 22 * u,
            14 * u - 6,
            Math.sin(Math.PI * u)
          );
        }
      break;
    }
    case 'hesitate':
    case 'tinyWave':
    case 'wave': {
      const shy = gesture === 'hesitate',
        lazy = gesture === 'tinyWave';
      const hello = hold(shy ? 0.25 : 0.08, shy ? 0.47 : 0.32, 0.71, 0.94);
      const paw = cycle(lazy ? 1.5 : 3.3, 0.13);
      reach = hello * (lazy ? 0.49 : 1.04) + hello * (lazy ? 0.11 : 0.18) * paw;
      other = shy ? -0.34 * glance : 0.14 * main;
      tilt = shy ? 9 * glance - 6 * later : lazy ? 6 * main : -6 * hello;
      dip = (shy ? 7 : 3) * wind + 3 * settle;
      roll = -3 * hello + 2 * wind;
      face = shy && during(0.1, 0.26) ? 4 : during(0.32, 0.68) ? (lazy ? 1 : 2) : 0;
      break;
    }
    case 'nod':
    case 'check':
    case 'pump':
    case 'snap': {
      const once = gesture === 'nod',
        snap = gesture === 'snap';
      const first = beat(0.045, 0.255, 0.47),
        second = beat(0.43, 0.64, 0.89);
      const power = first + (once ? 0.32 : 1) * second;
      tilt = 10 * first + 6 * second - 4 * main;
      dip = 5 * power;
      reach = once
        ? 0.19 * glance
        : snap
          ? 0.92 * beat(0.13, 0.41, 0.76)
          : 0.46 * main + 0.64 * power;
      other = gesture === 'pump' ? 0.61 * second : 0.14 * main;
      roll = gesture === 'check' ? 4 * (first - second) : -3 * power;
      face = during(0.19, 0.36) || during(0.56, 0.74) ? (once ? 1 : 3) : during(0.36, 0.56) ? 2 : 0;
      if (snap || gesture === 'check') sparkle(244, 119, snap ? 0.31 : 0.51, 37);
      break;
    }
    case 'puzzle':
    case 'lean':
    case 'peek':
    case 'ponder': {
      const switchSide = gesture === 'puzzle' || gesture === 'peek';
      const side = switchSide ? glance - 0.76 * later : main;
      roll = (gesture === 'peek' ? 6 : 3) * side;
      tilt = (gesture === 'lean' ? -13 : 12) * side;
      dip = 5 * glance + 3 * settle;
      reach = gesture === 'ponder' ? -0.43 * main : 0.49 * later;
      other = gesture === 'lean' ? 0.8 * main : 0.22 * glance;
      face = during(0.13, 0.44) ? 4 : during(0.48, 0.56) ? 1 : during(0.56, 0.78) ? 2 : 0;
      break;
    }
    case 'offer':
    case 'shrug':
    case 'heart': {
      const both = gesture !== 'offer';
      const open = hold(0.1, 0.38, 0.65, 0.92);
      tilt = 7 * wind - 9 * open + 4 * settle;
      roll = both ? -2 * main : 4 * glance;
      reach = 0.85 * open;
      other = both ? 0.8 * hold(0.17, 0.43, 0.68, 0.96) : -0.28 * glance;
      face = during(0.24, 0.68) ? (gesture === 'shrug' ? 4 : 3) : 0;
      if (gesture === 'heart') {
        const send = ramp(0.36, 0.84);
        place(
          'heart',
          155 + 86 * send,
          232 - 164 * send,
          54 + 10 * cycle(3),
          11 * cycle(1.7),
          hold(0.08, 0.27, 0.68, 0.94)
        );
      }
      break;
    }
    case 'hop':
    case 'double':
    case 'pounce':
    case 'bounce':
    case 'fireworks': {
      const twice = gesture === 'double' || gesture === 'bounce';
      if (twice) {
        jump(0.19, 0.4, 0.52, 10);
        jump(0.56, 0.805, gesture === 'double' ? 1 : 0.58, -10);
      } else jump(0.29, 0.69, gesture === 'pounce' ? 0.65 : 0.96);
      const up = hold(0.16, 0.36, 0.63, 0.85);
      reach = 0.93 * up + 0.22 * tuck;
      other = gesture === 'pounce' ? -0.28 * main : reach * 0.95;
      roll = 4 * wind - 3 * tuck;
      face = tuck > 0.23 ? 3 : dip > 2 ? 1 : during(0.74, 0.87) ? 2 : 0;
      if (gesture === 'fireworks')
        for (let i = 0; i < 6; i++)
          sparkle(i % 2 ? 277 : 38, 36 + (i % 3) * 49, 0.23 + i * 0.059, 26 + i);
      break;
    }
    case 'light':
    case 'startle':
    case 'recoil': {
      const surprise = beat(0.085, 0.29, 0.69),
        repeat = beat(0.49, 0.65, 0.88);
      const shock = surprise + (gesture === 'recoil' ? 0.87 : 0.1) * repeat;
      tilt = 7 * wind - 14 * shock + 7 * settle;
      dip = 6 * wind + 5 * repeat;
      roll = -4 * shock;
      reach = gesture === 'light' ? 1.1 * later : 0.97 * shock;
      other = 0.7 * shock;
      face = during(0.17, 0.43) ? 4 : during(0.49, 0.76) ? 2 : 0;
      if (gesture === 'light')
        place('bulb', 246, 70 + 16 * (1 - later), 58, 11 * cycle(1.3), hold(0.25, 0.42, 0.71, 0.9));
      break;
    }
    case 'medal': {
      const bow = beat(0.04, 0.28, 0.54);
      tilt = 11 * bow - 6 * later;
      dip = 9 * bow;
      reach = 0.83 * later;
      other = 0.54 * later;
      face = during(0.14, 0.41) ? 1 : during(0.52, 0.81) ? 3 : 0;
      place(
        'medal',
        165,
        229 - 70 * (1 - ramp(0.14, 0.4)),
        73,
        11 * cycle(2) * main,
        hold(0.17, 0.35, 0.76, 0.95)
      );
      break;
    }
    case 'blink':
      tilt = 4 * main * cycle(1);
      dip = 3 * glance;
      face = during(0.24, 0.32) || during(0.58, 0.68) ? 1 : 0;
      break;
    default:
      throw Error('Unknown mascot gesture: ' + gesture);
  }

  // Character acting runs on its own beat, so repeated gestures have
  // a recognizable rhythm even when viewed without a prop or a caption.
  switch (rig.voice) {
    case 'architect':
      tilt += 3.8 * beat(0.04, 0.21, 0.36) - 2.5 * later;
      other -= 0.14 * glance;
      tail = rig.swing * 0.34 * weight * cycle(1.6, -0.2);
      break;
    case 'showoff':
      roll += -2.7 * glance + 2.2 * later;
      tilt -= 4.2 * main;
      other += 0.19 * beat(0.3, 0.56, 0.82);
      tail = rig.swing * 0.64 * weight * cycle(2.6, 0.15);
      break;
    case 'scholar':
      tilt += 6 * beat(0.41, 0.59, 0.78);
      dip += 3 * beat(0.38, 0.56, 0.81);
      reach += 0.12 * later;
      break;
    case 'helper':
      dip += 3.1 * weight * (1 + cycle(3.2));
      tilt += 4.5 * weight * cycle(2);
      tail = rig.swing * 0.58 * weight * cycle(3.65);
      break;
    case 'diva':
      roll += 2.6 * main * cycle(1);
      tilt -= 5 * main;
      other += 0.26 * later;
      tail = rig.swing * 0.46 * weight * cycle(1.8);
      break;
    case 'trickster':
      roll += 3.4 * weight * cycle(1.2);
      tilt += 4 * weight * cycle(1.35, 0.2);
      tail = rig.swing * 0.36 * weight * cycle(2.2);
      break;
    case 'skeptic':
      tilt += 4.2 * beat(0.38, 0.65, 0.95);
      tail = rig.swing * 0.42 * weight * cycle(1.1, -0.15);
      if (during(0.68, 0.754) && face === 0) face = 1;
      break;
  }

  // An event supplies the context for the gesture. A wave goodbye trails
  // off, an idea starts with a pause, a streak ends on a confident accent.
  switch (event) {
    case 'welcome':
      roll -= 1.8 * later;
      other += 0.12 * wind;
      break;
    case 'correct':
      tilt += 5 * beat(0.53, 0.71, 0.89);
      sparkle(68, 64, 0.55, 30);
      break;
    case 'try_again':
      tilt += 5 * glance;
      reach += 0.15 * later;
      break;
    case 'encourage':
      other += 0.24 * glance;
      dip += 3 * beat(0.6, 0.72, 0.84);
      break;
    case 'lesson_complete':
      if (gesture !== 'fireworks') {
        sparkle(45, 76, 0.26);
        sparkle(269, 41, 0.52, 31);
      }
      other += 0.16 * main;
      break;
    case 'idea':
      if (gesture !== 'light' && gesture !== 'discovery')
        place('bulb', 63, 66 - 11 * later, 48, -16, hold(0.31, 0.48, 0.68, 0.86));
      tilt -= 4 * later;
      break;
    case 'surprise':
      if (during(0.09, 0.27)) face = 4;
      other += 0.19 * wind;
      tilt -= 5 * wind;
      break;
    case 'listen':
      tilt += 5.5 * beat(0.1, 0.4, 0.78);
      if (gesture !== 'aria') place('notes', 54, 91 - 26 * glance, 32, -13, glance);
      break;
    case 'streak':
      for (let i = 0; i < 3; i++) sparkle(80 + 80 * i, 24, 0.29 + 0.105 * i, 25);
      reach += 0.18 * later;
      break;
    case 'goodbye':
      reach += 0.2 * settle;
      tilt -= 4 * settle;
      break;
    case 'idle':
      dip += 3 * weight;
      tilt += 2.8 * cycle(1.5) * weight;
      break;
  }

  const root = { a: 1, b: 0, c: 0, d: 1, x: shift, y: -lift };
  const hip = [rig.hip[0], rig.hip[1] + Math.min(14, dip)];
  const body = joint(2, root, hip, rig.hip, Math.max(-6, Math.min(6, roll)));
  const legs = joint(1, root, rig.hip, rig.hip, 8 * tuck);
  const layers = [];
  if (rig.tail) layers.push(joint(0, root, rig.tail, rig.tail, tail));
  layers.push(legs);
  const far = joint(3, body, rig.far, rig.arm, rig.rest * (0.88 - reach * 0.79));
  const near = joint(3, body, rig.near, rig.arm, -rig.rest * (0.86 - other * 0.74), true);
  const head = joint(4 + face, body, rig.neck, rig.neck, Math.min(15, Math.max(-16, tilt)));
  // Objects mid-flight pass behind ears and faces. A held plan or book sits
  // between the torso and the paws instead of hiding the entire gesture.
  const behind = gesture === 'plane' || gesture === 'juggle';
  if (behind) layers.unshift(...props.splice(0, gesture === 'juggle' ? 3 : 1));
  const front = ['architect', 'scholar', 'skeptic'].includes(rig.voice);
  if (!rig.floppy && !front) layers.push(far);
  layers.push(body);
  if (props[0]?.layer === items.plan || props[0]?.layer === items.book) layers.push(props.shift());
  if (front && !rig.floppy) layers.push(far);
  if (!rig.floppy) layers.push(near);
  layers.push(head);
  if (rig.floppy) layers.push(far, near);

  if (gesture === 'shades') {
    const cool = hold(0.085, 0.35, 0.72, 0.92);
    const x = 175,
      y = 111 - 62 * (1 - cool);
    place(
      'shades',
      head.a * x + head.c * y + head.x,
      head.b * x + head.d * y + head.y,
      119,
      -12 + (Math.atan2(head.b, head.a) * 360) / tau,
      cool
    );
    sparkle(206, 93, 0.39, 23);
  }
  return { layers: layers.concat(props), lift, shift };
}
