import { teodor, teodorLift } from './teodor.mjs';
import { rudek } from './rudek.mjs';
import { karolina, karolinaLift } from './karolina.mjs';
import { dzejson, dzejsonLift } from './dzejson.mjs';
import { profesor, profesorLift } from './profesor.mjs';
import { szarlotka, szarlotkaLift } from './szarlotka.mjs';
import { bociana, bocianaLift } from './bociana.mjs';

// Each shot has a full start and end pose. The three beats are real moments
// in the motion, also used to inspect contact and select a reduced-motion still.
export const durations = {
  signature: 3500,
  welcome: 1900,
  correct: 1800,
  try_again: 2400,
  lesson_complete: 2600,
  idle: 3000,
};

export const trio = [
  {
    id: 'teodor-mostowski',
    short: 'Teodor',
    name: 'Teodor Mostowski',
    draw: teodor,
    lift: teodorLift,
    prefix: 'te-',
    floor: [262, 155],
    color: '#fbedd2',
    shots: {
      signature: [
        'The pop-up cottage',
        'Mam plan!',
        ['Draw', 0.32],
        ['Fold', 0.647],
        ['Reveal', 0.766],
      ],
      welcome: ['A shy hello', 'Cześć!', ['Glance', 0.12], ['Wave', 0.42], ['Settle', 0.86]],
      correct: [
        'A little adjustment',
        'Zgadza się!',
        ['Reach', 0.21],
        ['Adjust', 0.375],
        ['Smile', 0.61],
      ],
      try_again: [
        'A reassuring nod',
        'Jeszcze raz!',
        ['Gasp', 0.066],
        ['Sigh', 0.42],
        ['Nod', 0.805],
      ],
      lesson_complete: [
        'Jump and high-five',
        'Przybij piątkę!',
        ['Crouch', 0.205],
        ['Leap', 0.425],
        ['High-five', 0.768],
      ],
      idle: ['Lost in thought', 'Hmm…', ['Look', 0.23], ['Wonder', 0.44], ['Return', 0.73]],
    },
  },
  {
    id: 'pan-rudek',
    short: 'Pan Rudek',
    name: 'Pan Rudek',
    draw: rudek,
    prefix: 'ru-',
    floor: [232, 135],
    color: '#fbecd9',
    posters: { correct: 0.73, lesson_complete: 0.783 },
    shots: {
      signature: [
        'A quiet coffee break',
        'Najpierw kawa.',
        ['Lift', 0.236],
        ['Sip', 0.485],
        ['Savour', 0.737],
      ],
      welcome: [
        'A wink and a wave',
        'No, hej.',
        ['Flick', 0.16],
        ['Wink', 0.553],
        ['Lower', 0.785],
      ],
      correct: [
        'A round of applause',
        'No, brawo.',
        ['Clap', 0.223],
        ['Again', 0.438],
        ['Bow', 0.73],
      ],
      try_again: [
        'A gentle head shake',
        'Spokojnie.',
        ['Droop', 0.235],
        ['Not quite', 0.408],
        ['Invite', 0.815],
      ],
      lesson_complete: [
        'A grand finale',
        'Ta-dam!',
        ['Stretch', 0.424],
        ['Present', 0.664],
        ['Wink', 0.783],
      ],
      idle: ['One more yawn', 'Jeszcze chwilkę…', ['Inhale', 0.26], ['Yawn', 0.48], ['Sigh', 0.74]],
    },
  },
  {
    id: 'wydra-karolina',
    short: 'Karolina',
    name: 'Karolina',
    draw: karolina,
    lift: karolinaLift,
    prefix: 'ka-',
    floor: [253, 134],
    color: '#dfefe6',
    shots: {
      signature: [
        'The returning paper plane',
        'Łap!',
        ['Release', 0.25],
        ['Flight', 0.49],
        ['Catch', 0.74],
      ],
      welcome: [
        'A mischievous hello',
        'Hej, hej!',
        ['Swing', 0.226],
        ['Wink', 0.552],
        ['Return', 0.805],
      ],
      correct: [
        'A playful salute',
        'W punkt!',
        ['Raise', 0.2],
        ['Salute', 0.425],
        ['Release', 0.625],
      ],
      try_again: [
        'A fresh start',
        'Damy radę!',
        ['Gasp', 0.073],
        ['Worry', 0.42],
        ['Offer', 0.765],
      ],
      lesson_complete: [
        'A skater’s finish',
        'Tak jest!',
        ['Kick', 0.181],
        ['Hop', 0.455],
        ['Glide', 0.738],
      ],
      idle: [
        'An inquisitive glance',
        'Co tam?',
        ['Glance', 0.22],
        ['Wink', 0.554],
        ['Turn', 0.746],
      ],
    },
  },
];

export const newcomers = [
  {
    id: 'dzejson-kabanos',
    short: 'Dzejson',
    name: 'Dzejson Kabanos',
    draw: dzejson,
    lift: dzejsonLift,
    prefix: 'dz-',
    floor: [248, 139],
    crop: '69 12 360 360',
    color: '#e5ecf5',
    shots: {
      signature: [
        'Too cool for school',
        'Bułka z masłem!',
        ['Lift', 0.221],
        ['Shine', 0.437],
        ['Peek', 0.682],
      ],
      welcome: ['A fist bump', 'Siema!', ['Wind up', 0.143], ['Bump', 0.505], ['Settle', 0.823]],
      correct: [
        'A confident thumbs-up',
        'Tak jest!',
        ['Unfold', 0.223],
        ['Approve', 0.512],
        ['Wink', 0.625],
      ],
      try_again: [
        'A change of heart',
        'Jeszcze raz!',
        ['Pause', 0.099],
        ['Slump', 0.42],
        ['Nod', 0.791],
      ],
      lesson_complete: [
        'A victory flex',
        'Mamy to!',
        ['Bend', 0.143],
        ['Leap', 0.352],
        ['Flex', 0.615],
      ],
      idle: [
        'A scent on the breeze',
        'Co to?',
        ['Glance', 0.158],
        ['Sniff', 0.406],
        ['Twitch', 0.66],
      ],
    },
  },
  {
    id: 'profesor-zubrowski',
    short: 'Profesor',
    name: 'Profesor Żubrowski',
    draw: profesor,
    lift: profesorLift,
    prefix: 'pr-',
    floor: [250, 126],
    crop: '83 40 334 334',
    color: '#e2edd6',
    posters: { welcome: 0.66 },
    shots: {
      signature: [
        'An atlas of the stars',
        'Eureka!',
        ['Turn', 0.245],
        ['Discover', 0.593],
        ['Delight', 0.695],
      ],
      welcome: ['A formal greeting', 'Witaj!', ['Reach', 0.18], ['Bow', 0.395], ['Wave', 0.66]],
      correct: [
        'A bow tie in place',
        'Otóż to!',
        ['Adjust', 0.285],
        ['Nod', 0.54],
        ['Wink', 0.649],
      ],
      try_again: [
        'A moment of doubt',
        'Spróbujmy razem.',
        ['Gasp', 0.056],
        ['Sigh', 0.42],
        ['Reassure', 0.81],
      ],
      lesson_complete: [
        'A victory jig',
        'Znakomicie!',
        ['Step', 0.217],
        ['Leap', 0.42],
        ['Kick', 0.737],
      ],
      idle: ['A thoughtful pause', 'Hmm…', ['Listen', 0.11], ['Ponder', 0.379], ['Stroke', 0.62]],
    },
  },
  {
    id: 'szarlotka',
    short: 'Szarlotka',
    name: 'Szarlotka',
    draw: szarlotka,
    lift: szarlotkaLift,
    prefix: 'sz-',
    floor: [235, 143],
    crop: '36 0 428 428',
    color: '#ffe9d9',
    posters: { lesson_complete: 0.307 },
    shots: {
      signature: [
        'Bounce and catch',
        'Łap!',
        ['Bounce', 0.242],
        ['Track', 0.463],
        ['Catch', 0.624],
      ],
      welcome: ['A friendly paw', 'Hej!', ['Tilt', 0.113], ['Shake', 0.346], ['Wink', 0.557]],
      correct: [
        'A happy little lick',
        'Świetnie!',
        ['Lick', 0.272],
        ['Nod', 0.54],
        ['Wink', 0.751],
      ],
      try_again: ['A paw to help', 'Damy radę!', ['Gasp', 0.067], ['Droop', 0.42], ['Offer', 0.81]],
      lesson_complete: [
        'A skip and a bow',
        'Hurra!',
        ['Bound', 0.307],
        ['Skip', 0.61],
        ['Bow', 0.801],
      ],
      idle: ['An ear to the wind', 'Słucham!', ['Perk', 0.16], ['Sniff', 0.506], ['Listen', 0.728]],
    },
  },
  {
    id: 'bociana',
    short: 'Bociana',
    name: 'Bociana',
    draw: bociana,
    lift: bocianaLift,
    prefix: 'bo-',
    floor: [208, 110],
    crop: '99 14 266 266',
    color: '#eee6f4',
    shots: {
      signature: [
        'An aria in flight',
        'La, la, la!',
        ['Inhale', 0.109],
        ['High note', 0.666],
        ['Release', 0.812],
      ],
      welcome: [
        'A fan of feathers',
        'Dzień dobry!',
        ['Peek', 0.14],
        ['Wink', 0.558],
        ['Lower', 0.802],
      ],
      correct: [
        'A conductor’s curtsy',
        'Brawo!',
        ['Upbeat', 0.126],
        ['Curtsy', 0.686],
        ['Rise', 0.875],
      ],
      try_again: ['A sympathetic nod', 'To nic!', ['Gasp', 0.067], ['Worry', 0.42], ['Nod', 0.808]],
      lesson_complete: [
        'A grand jeté',
        'Bis!',
        ['Bend', 0.188],
        ['Leap', 0.376],
        ['Extend', 0.746],
      ],
      idle: [
        'A ruffled feather',
        'Chwileczkę…',
        ['Look', 0.115],
        ['Preen', 0.393],
        ['Lift', 0.818],
      ],
    },
  },
];

export const castMembers = [...trio, ...newcomers];
const topRow = [trio[2], trio[0], trio[1]];

/** Match the selected concept. A narrow player can wrap the four into pairs. */
export function arrangement(group, compact = false) {
  const rows =
    group === 'all'
      ? [topRow, newcomers]
      : group === 'four'
        ? compact
          ? [newcomers.slice(0, 2), newcomers.slice(2)]
          : [newcomers]
        : [topRow];
  return {
    rows,
    width: 500 * Math.max(...rows.map((row) => row.length)),
    height: 540 * rows.length,
  };
}

/** Keep still poses consistent between the learner, playground and offline player. */
export function stillPhase(actor, event) {
  return actor.posters?.[event] ?? actor.shots[event][3][1];
}

/** Return the contents of a 500 × 540 stage, with unique paint IDs per instance. */
export function pose(
  actor,
  event,
  t,
  {
    scope = '',
    shadow = true,
    take = 1,
    gaze,
    /** How deep the character is in what it is doing. Only the acts from presence.mjs use it. */
    on = 1,
  } = {}
) {
  const phase = Math.max(0, Math.min(1, t));
  const art = actor.draw(event, phase, take, gaze, on);
  const height = actor.lift?.(event, phase, take) ?? 0;
  const [x, width] = actor.floor;
  const floor = shadow
    ? `<ellipse cx="${x}" cy="505" rx="${width - height * 0.65}" ry="${17 - height * 0.09}" fill="#1f130a" opacity="${0.2 - height * 0.002}"/>`
    : '';
  return floor + (scope ? art.replaceAll(actor.prefix, scope + '-' + actor.prefix) : art);
}

/** Each actor uses its own 500 × 540 stage, including the shared ground. */
export function groupPose(
  event,
  t,
  { scope = '', background = true, group = 'trio', compact = false } = {}
) {
  const { rows, width, height } = arrangement(group, compact);
  const paper = background ? `<rect width="${width}" height="${height}" fill="#fff6e8"/>` : '';
  return (
    paper +
    rows
      .map((row, i) => {
        const start = (width - 500 * row.length) / 2;
        return row
          .map(
            (actor, j) =>
              `<g transform="translate(${start + j * 500} ${i * 540})">${pose(actor, event, t, { scope })}</g>`
          )
          .join('');
      })
      .join('')
  );
}
