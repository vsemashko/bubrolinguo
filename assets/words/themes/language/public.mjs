import { props } from '../city/props.mjs';

/** Small scenes from public life. An object uses the same scale on a desk and in a thought. */
export function civic(s, name, x, y, size = 144, angle = 0, detail) {
  return s.at(x, y, props[name](s, s.t, detail), { scale: size / 160, angle });
}

export function crowd(
  s,
  characters,
  y = 304,
  h = 133,
  span = 315,
  x = 240,
  pose = 'rest',
  mood = 'smile'
) {
  return characters
    .map((who, i) =>
      s.pal(who, mood, x + span * (i / (characters.length - 1) - 0.5), y, h, {
        pose,
        phase: i / 6,
        side: i < characters.length / 2 ? 1 : -1,
      })
    )
    .join('');
}

/** The pans stay level as the beam pivots. A full pan and an empty one can never be mistaken. */
export function balance(s, tilt, left, right) {
  const angle = (tilt * Math.PI) / 180;
  const pan = (d, load) =>
    s.at(
      240 + d * 127 * Math.cos(angle),
      116 + d * 127 * Math.sin(angle),
      s.line('M-80 126L0 0L80 126', '#75617b', 5) +
        load +
        s.raised('M-83 124H83C57 179-55 181-83 124Z', 'gold', 7) +
        s.line('M-60 133h25', '#fff5c3', 6)
    );
  return (
    s.shadow(241, 317, 147) +
    s.raised('M186 304L230 111H250L294 304Z', 'navy', 6) +
    s.raised(s.pill(240, 304, 186, 25, 11), 'teal', 6) +
    s.at(240, 116, s.line('M-130 0H130', 'navy', 14) + s.line('M-126-4H118', '#7a85a7', 4), {
      angle: tilt,
    }) +
    s.oval(240, 116, 23, 23, 'orange') +
    s.oval(238, 114, 19, 19, 'gold') +
    s.oval(240, 116, 7, 7, 'navy') +
    pan(-1, left) +
    pan(1, right)
  );
}

export function lecture(s, speaker, mood, thought, pose = 'show', other = '') {
  return (
    s.pal(speaker, mood, 114, 311, 210, { pose, look: 1, head: 3 * s.wave }) +
    s.say(thought, 314, 117, 222, 193, 148, { angle: 4 * s.bob }) +
    other
  );
}

export function barrier(s, x = 241, y = 221, scale = 1) {
  return s.at(
    x,
    y,
    s.line('M-70 3L-80 57M70 3L80 57', 'navy', 14) +
      s.raised(s.pill(0, 0, 202, 50, 5), 'paper', 5) +
      s.repeat(4, (i) => s.at(-74 + i * 45, 0, s.path('M-24 24L-1-24H23L0 24Z', 'coral'))) +
      s.oval(-76, -35, 12, 12, 'orange') +
      s.oval(76, -35, 12, 12, 'orange') +
      s.glint(76, -37, 21),
    { scale }
  );
}

export function columns(s, x, y, size, tone = 'cream') {
  return s.at(
    x,
    y,
    s.shadow(0, 9, 135) +
      s.path('M-98-126H98V-20H-98Z', '#8a6571') +
      s.repeat(4, (i) =>
        s.at(
          47 * (i - 1.5),
          -66,
          s.box(0, 0, 26, 99, 4, tone) +
            s.line('M-7-39v77', '#fff8ee', 5) +
            s.box(0, -47, 39, 14, 4, 'paper') +
            s.box(0, 46, 39, 14, 4, 'paper')
        )
      ) +
      s.box(0, -14, 211, 15, 3, tone) +
      s.box(0, 0, 243, 15, 4, 'wood') +
      s.raised('M-122-122L0-192L122-122Z', 'navy', 6) +
      s.oval(0, -144, 18, 18, 'gold'),
    { scale: size / 240 }
  );
}
