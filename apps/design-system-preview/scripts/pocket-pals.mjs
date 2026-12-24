import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const assets = resolve(import.meta.dirname, '../../../assets/mascots/pocket-pals');
const read = (name) => JSON.parse(readFileSync(join(assets, name + '.json'), 'utf8'));
const actions = read('actions'),
  rigs = read('rigs'),
  performances = read('performances');

const labels = {
  blueprint: 'Draft a plan',
  pencil: 'Pencil flip',
  measure: 'Line it up',
  hesitate: 'Shy hello',
  bow: 'Bow',
  nod: 'Nod',
  check: 'Double check',
  puzzle: 'Head tilt',
  offer: 'Here you go',
  pump: 'Fist pump',
  hop: 'Leap',
  fireworks: 'Starburst',
  light: 'Light bulb',
  startle: 'Startle',
  peek: 'Peek',
  lean: 'Lean in',
  ponder: 'Think',
  medal: 'Gold medal',
  wave: 'Wave',
  heart: 'Send love',
  blink: 'Slow blink',
  shades: 'Cool shades',
  crown: 'Crowning',
  flex: 'Flex',
  salute: 'Salute',
  strut: 'Strut',
  snap: 'Snap',
  shrug: 'Shrug',
  charge: 'Charge',
  double: 'Double hop',
  recoil: 'Double take',
  book: 'Page turn',
  lecture: 'A lesson',
  discovery: 'Discovery',
  doze: 'Catnap',
  fetch: 'Play fetch',
  sniff: 'On the trail',
  zoom: 'Zoomies',
  pounce: 'Pounce',
  bounce: 'Bounce',
  rose: 'A rose',
  aria: 'Solo',
  curtain: 'Curtain call',
  sweep: 'Wing sweep',
  flourish: 'Flourish',
  swoon: 'Swoon',
  plane: 'Paper plane',
  splash: 'Splash',
  juggle: 'Juggle',
  coffee: 'Coffee break',
  slowClap: 'Slow clap',
  tinyWave: 'Half a wave',
  yawn: 'Yawn',
  stretch: 'Stretch',
};

/** Keep the seven casts' shared reaction keys stable across character switches. */
export function exportPocketPals(characters, output) {
  mkdirSync(join(output, 'pals'), { recursive: true });
  copyFileSync(join(assets, 'props.png'), join(output, 'pals/props.png'));
  const cast = characters.map(({ id, name }) => {
    if (!Object.hasOwn(rigs, id)) throw Error('Missing animation settings for ' + id);
    const dir = 'pals/' + id;
    mkdirSync(join(output, dir), { recursive: true });
    const copied = new Set();
    function copy(file) {
      if (!copied.has(file)) {
        copyFileSync(join(assets, id, file), join(output, dir, file));
        copied.add(file);
      }
      return dir + '/' + file;
    }
    const atlas = copy('rig.png');
    const actor = performances[id];
    const rig = { ...rigs[id], voice: actor.voice };
    const clips = Object.entries(actions).flatMap(([event, takes]) =>
      takes.map(({ still, durationMs, line }, index) => {
        const gesture = actor[event][index];
        if (!labels[gesture]) throw Error('Unknown gesture for ' + id + ' / ' + event);
        return {
          id: id + '.' + event + '.' + String(index + 1).padStart(2, '0'),
          event,
          variant: index + 1,
          gesture,
          label: labels[gesture],
          line: event === 'signature' ? actor.lines[index] : line,
          posterTime:
            {
              plane: 0.47,
              fetch: 0.42,
              measure: 0.56,
              discovery: 0.63,
              shades: 0.55,
              rose: 0.44,
              slowClap: 0.56,
              doze: 0.58,
            }[gesture] ?? 0.48,
          atlas,
          still: copy('pose-' + still + '.png'),
          durationMs: Math.round(durationMs * rig.pace),
        };
      })
    );
    return { id, name, rig, personality: actor.personality, avatar: copy('avatar.png'), clips };
  });
  writeFileSync(join(output, 'pocket-pals.json'), JSON.stringify(cast));
  return cast;
}
