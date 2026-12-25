// Things of a Polish town that stand beside the road, drawn by hand in code. In winter there is snow
// on them. Three kinds move: trees sway, a pigeon pecks, somebody looks out of the nest.
import { box, brush, disc } from './brush.mjs';

const range = (count) => Array.from({ length: count }, (_, i) => i);

function lime(b) {
  const crown =
    disc(-34, -74, 26) +
    disc(33, -72, 26) +
    disc(0, -94, 36) +
    disc(-24, -110, 23) +
    disc(22, -112, 24);
  const clumps =
    'M-52-70q8 12 22 5M-20-60q12 9 25-1M18-58q14 6 25-4M-38-98q8 11 21 6M-4-86q12 10 26 1M14-116q9 9 21 3M-16-122q9 8 20 3';
  const flowers =
    disc(-44, -80, 3.2) +
    disc(-36, -85, 2.8) +
    disc(-6, -104, 3.4) +
    disc(2, -99, 2.8) +
    disc(38, -84, 3.2) +
    disc(30, -79, 2.8) +
    disc(24, -126, 3) +
    disc(-20, -74, 3);
  return (
    b.ground(52) +
    b.solid('M-10 0C-6-18-7-34-11-62H11C7-36 7-18 11 0Q0 3-10 0Z', 'bark', 5) +
    b.alive(
      'sway',
      0,
      -36,
      b.solid(crown, 'leaf', 9) +
        b.fill(disc(-27, -114, 12) + disc(-43, -79, 9) + disc(8, -114, 14), '#d3f3b4', 0.26) +
        b.line(clumps, '#2f7d5c', 3.2, 0.32) +
        b.fill(flowers, '#fff3c4')
    ) +
    b.solid('M-13-52L0-63L13-52Z', 'coral', 2) +
    b.solid(box(-9, -53, 18, 21, 2.5), 'cream', 2.5) +
    b.fill(disc(0, -44, 4), '#5f3826')
  );
}

function spruce(b) {
  const tier = (y, half, high) =>
    `M0 ${y - high}C6 ${y - high + 6} ${half * 0.7} ${y - 10} ${half} ${y - 5}Q${half + 3} ${y + 3} ${half - 8} ${y + 3}H${8 - half}Q${-half - 3} ${y + 3} ${-half} ${y - 5}C${-half * 0.7} ${y - 10}-6 ${y - high + 6} 0 ${y - high}Z`;
  const snow = (y, half, high) =>
    `M0 ${y - high}C6 ${y - high + 6} ${half * 0.5} ${y - high * 0.52} ${half * 0.62} ${y - high * 0.4}Q${half * 0.42} ${y - high * 0.26} ${half * 0.28} ${y - high * 0.42}T${-half * 0.06} ${y - high * 0.38}T${-half * 0.36} ${y - high * 0.4}T${-half * 0.62} ${y - high * 0.4}C${-half * 0.5} ${y - high * 0.52}-6 ${y - high + 6} 0 ${y - high}Z`;
  const tiers = [
    [-14, 46, 58],
    [-44, 38, 52],
    [-72, 29, 50],
  ];
  const lights = [
    [-26, -22, '#ff8f78'],
    [4, -24, '#ffcb52'],
    [28, -23, '#8cc5f2'],
    [-16, -52, '#ffcb52'],
    [14, -54, '#ff8f78'],
    [-6, -80, '#8cc5f2'],
    [11, -82, '#ffcb52'],
  ];
  return (
    b.ground(48) +
    b.solid(box(-7, -16, 14, 17, 3), 'bark', 4) +
    b.alive(
      'sway',
      0,
      0,
      tiers.map((t) => b.solid(tier(...t), 'pine', 6) + b.fill(snow(...t), 'snow')).join('') +
        lights.map(([x, y, color]) => b.fill(disc(x, y, 3.6), color)).join('') +
        b.lit(lights.map(([x, y, color]) => b.glow(x, y, 13, color, 0.9)).join('')) +
        b.at(
          0,
          -124,
          b.solid('M0-11L3.4-3.6L11-3L5.2 2.4L7 10L0 6L-7 10L-5.2 2.4L-11-3L-3.4-3.6Z', 'gold', 2)
        )
    )
  );
}

function lamp(b, { winter }) {
  const basket = (x) =>
    b.line(`M${x} -92V-84`, 'iron', 2.5) +
    b.solid(
      `M${x - 12}-80H${x + 12}C${x + 11}-70 ${x + 6}-66 ${x}-66S${x - 11}-70 ${x - 12}-80Z`,
      'wood',
      3
    ) +
    (winter
      ? b.fill(disc(x, -81, 12, 5), 'snow')
      : b.fill(disc(x - 8, -82, 6) + disc(x + 8, -82, 6) + disc(x, -85, 7), 'leaf') +
        b.fill(disc(x - 8, -84, 3.4) + disc(x + 3, -88, 3.6) + disc(x + 9, -81, 3), 'pink') +
        b.fill(disc(x - 2, -81, 2.8), 'gold'));
  return (
    b.lit(b.glow(0, -118, 62) + b.fill('M-9-104L-44 0H44L9-104Z', '#ffd98a', 0.1)) +
    b.ground(34) +
    b.solid('M-13 0C-13-8-7-8-6-16H6C7-8 13-8 13 0Z', 'iron', 4) +
    b.solid(box(-3.5, -100, 7, 90, 3), 'iron', 2.5) +
    b.solid(disc(0, -40, 6, 4), 'iron', 2) +
    b.line('M-22-92Q0-100 22-92', 'iron', 4) +
    basket(-22) +
    basket(22) +
    b.solid('M-13-132H13L9-104H-9Z', '#ffe9ad', 3) +
    b.fill('M-8-128H-3L-4-108H-6Z', '#fffdf0', 0.8) +
    b.lit(b.fill('M-13-132H13L9-104H-9Z', '#ffd166')) +
    b.line('M0-132V-104', 'iron', 2) +
    b.solid(box(-11, -106, 22, 5, 2.5), 'iron', 2) +
    b.solid('M-18-131C-14-140-6-144 0-144S14-140 18-131Q0-127-18-131Z', 'iron', 4) +
    (winter
      ? b.fill(
          'M-17-133C-13-141-6-146 0-146S13-141 17-133Q12-137 8-134T-2-135T-10-134T-17-133Z',
          'snow'
        )
      : '') +
    b.fill(disc(0, -146, 3.4), 'gold')
  );
}

function bench(b, { winter }) {
  const plank = (y, high) => b.solid(box(-56, y, 112, high, 4), 'wood', 2.5);
  const leg = (x) => b.line(`M${x}-56V-1M${x - 7} 0H${x + 7}`, 'iron', 5);
  return (
    b.ground(64) +
    leg(-42) +
    leg(42) +
    plank(-60, 11) +
    plank(-45, 11) +
    b.fill(box(-52, -20, 104, 6, 2), '#4a1533', 0.22) +
    plank(-29, 11) +
    (winter
      ? b.fill('M-56-58C-54-68 -20-65 0-66S54-68 56-58Q44-55 34-58T8-57T-20-58T-56-58Z', 'snow') +
        b.fill('M-55-28C-50-37-20-34 0-35S50-37 55-28Q40-24 24-27T-10-26T-34-27T-55-28Z', 'snow') +
        // Somebody has made a little one and left it here.
        b.fill(disc(-26, -40, 8) + disc(-26, -51, 5.6), 'snow') +
        b.fill(disc(-28, -52, 0.9) + disc(-24.6, -52, 0.9), '#33202a') +
        b.line('M-26-50L-21-49', '#f39235', 2)
      : // A coffee and a paper that nobody has finished.
        b.solid('M20-29L23-44H36L39-29Z', 'cream', 2.5) +
        b.fill('M21.4-36H37.6L39-29H20Z', 'coral') +
        b.solid(box(21, -47, 17, 4, 2), 'wood', 1) +
        b.at(
          -22,
          -30,
          b.solid(box(-20, -8, 40, 8, 2), 'cream', 2) +
            b.line('M-14-4.5H4M-14-1.8H-2', '#929fb0', 1.4),
          {
            angle: -3,
          }
        ))
  );
}

function stop(b, { winter, hour = 10, minute = 10 }) {
  const turn = (part, far) => {
    const a = part * 2 * Math.PI;
    return `M0 0L${(far * Math.sin(a)).toFixed(1)} ${(-far * Math.cos(a)).toFixed(1)}`;
  };
  const clock =
    b.solid(disc(0, 0, 18), 'coral', 3) +
    b.fill(disc(0, 0, 14), '#fffaf0') +
    b.line('M0-11.4V-10M0 11.4V10M11.4 0H10M-11.4 0H-10', '#626b90', 2) +
    b.line(turn((hour + minute / 60) / 12, 6.4), '#474f73', 3) +
    b.line(turn(minute / 60, 10), '#474f73', 2.2) +
    b.fill(disc(0, 0, 1.9), 'coral');
  const tram =
    b.solid(box(-10, -13, 20, 23, 6), 'red', 2.5) +
    b.fill(box(-7, -9, 14, 9, 2.5), '#d6effd') +
    b.fill(disc(-5, 5, 1.7) + disc(5, 5, 1.7), '#ffe596') +
    b.line('M-4-13L0-18L4-13', '#474f73', 1.8);
  return (
    b.lit(b.glow(8, -62, 74, '#ffd98a', 0.5)) +
    b.ground(64) +
    b.fill(box(-38, -84, 92, 58, 4), 'sky', 0.75) +
    b.fill('M-26-26L4-84H18L-12-26ZM-4-26L26-84H31L1-26Z', '#fff', 0.5) +
    b.lit(b.fill(box(-38, -84, 92, 58, 4), '#ffd98a', 0.45)) +
    b.line('M-38-86V-1M54-86V-1', 'iron', 5) +
    b.line('M-20-22V0M36-22V0', 'iron', 4) +
    b.solid(box(-32, -29, 80, 8, 4), 'wood', 2.5) +
    // A suitcase waits too.
    b.line('M23-51V-56H33V-51', 'bark', 3) +
    b.solid(box(14, -51, 28, 22, 5), 'teal', 3) +
    b.line('M20-50V-30M36-50V-30', '#ffe596', 2) +
    b.solid(box(-46, -96, 108, 13, 6), 'coral', 4) +
    (winter
      ? b.fill('M-45-93C-44-104-10-101 8-102S60-104 61-93Q50-89 40-92T10-91T-18-92T-45-93Z', 'snow')
      : '') +
    b.at(26, -117, clock) +
    b.line('M-56-120V-1', 'iron', 5) +
    b.at(
      -52,
      -118,
      b.solid(box(-16, -20, 32, 36, 6), 'gold', 3) + b.at(0, 1, tram, { scale: 0.86 })
    ) +
    b.solid(box(-65, -90, 18, 24, 3), 'cream', 2) +
    b.line('M-61-84H-51M-61-79H-51M-61-74H-55', '#929fb0', 1.6)
  );
}

function pigeons(b) {
  const bird = (tone) =>
    b.line('M-1-6L-2 0M5-6L6 0M-2 0L-6 0M6 0L2 0', 'coral', 2.2) +
    b.fill('M14-17L37-10L33-5L14-6Z', '#6b7b99') +
    b.solid(
      'M-15-17C-17-29-5-33 7-28C17-24 24-15 30-10C22-5 10-3 1-4C-9-5-14-9-15-17Z',
      tone,
      3.5
    ) +
    b.fill(
      'M-15-16C-17-26-17-32-13-38C-9-42-3-40-3-34C-3-28 0-26 1-22C-3-13-10-12-15-16Z',
      '#5fa79b'
    ) +
    b.fill('M-14-20C-10-15-4-16 0-20C-1-14-9-11-14-16Z', '#b783bd', 0.9) +
    b.solid(disc(-9, -38, 7.4), tone, 2) +
    b.fill('M-15-40L-23-36.5L-15-35Z', '#f39235') +
    b.fill(disc(-15, -40, 1.8), '#fff') +
    b.fill(disc(-11, -39.4, 1.9), '#33202a') +
    b.fill('M-3-24C8-27 18-19 25-11C14-5 0-8-3-24Z', '#6b7b99') +
    b.line('M5-12C10-11 14-11 18-12M4-16C8-14.6 12-14.6 15-15.4', '#c3cede', 1.8);
  return (
    b.ground(68) +
    b.line('M-1 6C-9 6-9-3-2-3C2-3 2 1-2 3M1 6C9 6 9-3 2-3C-2-3-2 1 2 3', '#b9763f', 3) +
    b.fill(disc(-16, 5, 1.6) + disc(13, 6, 1.6) + disc(22, 3, 1.4), 'gold') +
    b.at(-36, 0, b.alive('peck', 2, -4, bird('dove')), { flip: true, scale: 1.24 }) +
    b.at(34, 1, bird('steel'), { scale: 1.18 })
  );
}

function letterbox(b, { winter }) {
  const horn =
    b.line('M-14-2H-3A6 6 0 1 1-9 4C-9-1-5-2 6-2', 'gold', 3.2) +
    b.fill('M5-3.6L15-8V4L5-0.4Z', 'gold');
  const robin =
    b.line('M-2-3V2M4-3V2', 'bark', 1.8) +
    b.fill('M8-12L22-9L19-5L8-5Z', '#815036') +
    b.solid('M-11-13C-12-23 0-26 6-21C12-17 14-9 9-5C2-1-9-3-11-13Z', 'bark', 2.4) +
    b.fill('M-11.4-14C-11-22-6-22-4-17C-2-11-4-6-8-6C-10-8-11.6-11-11.4-14Z', '#f0694b') +
    b.fill('M-10-19L-17-17L-10-15.4Z', '#f8c54c') +
    b.fill(disc(-5.6, -19, 1.6), '#33202a');
  return (
    b.ground(40) +
    b.solid(box(-6, -48, 12, 48, 3), 'iron', 4) +
    b.solid(box(-16, -6, 32, 7, 3), 'iron', 3) +
    b.solid(
      'M-30-44V-88C-30-104-16-108 0-108S30-104 30-88V-44Q30-38 24-38H-24Q-30-38-30-44Z',
      'red',
      7
    ) +
    b.fill(box(-20, -90, 40, 7, 3.5), '#6b1f2a') +
    b.line('M-23-94C-20-100-13-103-5-103.4', '#ffc9bb', 3, 0.8) +
    b.at(0, -66, horn) +
    b.solid(box(-19, -53, 38, 9, 2.5), 'cream', 1.6) +
    b.line('M-14-48.5H6', '#929fb0', 1.6) +
    (winter
      ? b.fill(
          'M-31-92C-31-110-15-114 0-114S31-110 31-92Q25-86 19-92T6-91T-8-92T-19-90T-31-92Z',
          'snow'
        )
      : '') +
    b.at(9, winter ? -113 : -107, robin)
  );
}

function bicycle(b) {
  const wheel = (x) =>
    b.line(disc(x, -25, 23), 'iron', 5.5) +
    b.line(disc(x, -25, 18.6), '#c6cfd8', 1.6) +
    b.line(
      range(6)
        .map((i) => {
          const [c, s] = [Math.cos((i * Math.PI) / 6), Math.sin((i * Math.PI) / 6)];
          return `M${(x - 18 * c).toFixed(1)} ${(-25 - 18 * s).toFixed(1)}L${(x + 18 * c).toFixed(1)} ${(-25 + 18 * s).toFixed(1)}`;
        })
        .join(''),
      '#c6cfd8',
      1.2,
      0.8
    ) +
    b.fill(disc(x, -25, 3.6), '#929fb0');
  return (
    b.ground(66) +
    wheel(-38) +
    wheel(38) +
    b.line('M38-25L16-60L6-25H38M16-60L-26-62L6-25M-28-74L-25-60L-38-25', 'teal', 6) +
    b.line('M36-27L16-59.5L-24-63', '#8adccd', 2) +
    b.line('M6-25L13-14M9-13H17', 'iron', 3.4) +
    b.fill(disc(6, -25, 5), '#929fb0') +
    b.line('M18-62L21-71', 'iron', 4) +
    b.solid('M8-76C16-79 30-78 34-74C34-70 24-69 18-69C12-69 8-72 8-76Z', 'bark', 3) +
    b.line('M-28-74C-27-80-20-81-13-80', 'iron', 4) +
    b.fill(disc(-57, -78, 7) + disc(-47, -82, 8) + disc(-37, -78, 7), 'leaf') +
    b.fill(disc(-58, -82, 5) + disc(-39, -83, 5), 'pink') +
    b.fill(disc(-48, -88, 5.4), 'coral') +
    b.fill(disc(-48, -88, 1.9) + disc(-58, -82, 1.7) + disc(-39, -83, 1.7), '#ffe596') +
    b.solid('M-65-76H-31L-35-54Q-36-51-39-51H-57Q-60-51-61-54Z', 'wood', 4) +
    b.line('M-62-68H-34M-61-60H-35', '#8a4f2b', 1.8, 0.55)
  );
}

function bakery(b, { winter }) {
  const bun = (x, y, glaze) =>
    b.solid(disc(x, y, 8, 6.4), 'wood', 2) +
    b.fill(
      `M${x - 7.4}${y - 2}C${x - 6}${y - 8} ${x + 6}${y - 8} ${x + 7.4}${y - 2}Q${x + 3} ${y + 1} ${x} ${y - 1.4}T${x - 7.4}${y - 2}Z`,
      glaze
    );
  const scallops = range(6)
    .map((i) => {
      const x = -63 + i * 21;
      return b.fill(
        `M${x + 3 - i} -92H${x + 21 + 2 - i}L${x + 21} -72a10.5 9 0 0 1-21 0Z`,
        i % 2 ? 'cream' : 'coral'
      );
    })
    .join('');
  return (
    b.lit(b.glow(-12, -44, 78, '#ffd98a', 0.7)) +
    b.ground(68) +
    b.solid(box(-58, -122, 116, 122, 8), '#f6d9b4', 6) +
    b.fill(box(-58, -10, 116, 10, 2), '#c98f62') +
    b.solid(box(-50, -70, 64, 54, 5), 'bark', 3) +
    b.fill(box(-46, -66, 56, 46, 3), '#ffe9b8') +
    b.lit(b.fill(box(-46, -66, 56, 46, 3), '#ffdf8f')) +
    b.fill('M-46-46H10V-43H-46Z', '#b9763f') +
    b.solid('M-41-46C-43-56-20-60-16-46Z', 'orange', 2.5) +
    b.line('M-35-54L-33-49M-28-55L-26-50M-21-53.5L-20-49', '#fff3c4', 2) +
    b.line(
      'M-2-47C-9-47-9-56-3-56C1-56 1-51-3-49.5M2-47C8-47 8-56 2-56C-1-56-1-51 3-49.5',
      '#b9763f',
      3
    ) +
    bun(-36, -26, '#f79fac') +
    bun(-18, -26, '#fff3e4') +
    bun(0, -26, '#8a4f2b') +
    b.fill('M-44-22L-24-65H-16L-36-22Z', '#fff', 0.28) +
    b.solid(box(20, -70, 32, 70, 5), 'teal', 4) +
    b.fill(box(25, -64, 22, 28, 3), '#d6effd') +
    b.lit(b.fill(box(25, -64, 22, 28, 3), '#ffdf8f')) +
    b.fill(disc(26, -28, 2.6), 'gold') +
    b.fill('M-60-76H60V-70H-60Z', '#4a1533', 0.12) +
    scallops +
    b.solid('M-60-92L-55-104H55L60-92Z', 'coral', 0) +
    (winter
      ? b.fill(
          'M-60-120C-58-130-20-127 0-128S58-130 60-120Q48-115 36-119T4-118T-30-119T-60-120Z',
          'snow'
        ) +
        b.fill('M-60-93C-54-104-20-102 0-103S54-104 60-93Q48-90 38-93T8-92T-26-93T-60-93Z', 'snow')
      : '') +
    // The sign over the door is a pretzel.
    b.at(
      0,
      -128,
      b.solid(disc(0, 0, 15), 'cream', 3) +
        b.line('M-1 8C-11 8-11-7-3-7C3-7 3 1-3 4M1 8C11 8 11-7 3-7C-3-7-3 1 3 4', '#b9763f', 3.6)
    )
  );
}

function snowman(b) {
  return (
    b.ground(48) +
    b.line(
      'M18-64L40-80M34-76L36-86M34-76L43-73M-20-62L-40-74M-35-71L-36-81M-35-71L-45-69',
      'bark',
      4
    ) +
    b.solid(disc(0, -24, 30, 26), 'snow', 7) +
    b.solid(disc(0, -64, 22, 20), 'snow', 5) +
    b.solid(disc(0, -96, 17, 16), 'snow', 4) +
    b.fill(disc(0, -26, 2.8) + disc(0, -56, 2.6) + disc(0, -40, 2.6), '#474f73') +
    b.fill(disc(-6, -99, 2.4) + disc(6.4, -99, 2.4), '#33202a') +
    b.solid('M0-95L20-90.5L0-88.5Q-3-92 0-95Z', 'orange', 1.6) +
    b.line('M-7-88Q-2-83.6 4-85', '#33202a', 1.8) +
    b.fill(disc(-11, -92, 3.2, 2.2), '#ff9d9a', 0.6) +
    b.solid(
      'M-18-83C-8-77 8-77 18-83C21-79 20-75 17-73C6-68-8-68-18-73C-21-76-21-80-18-83Z',
      'coral',
      3
    ) +
    b.solid('M8-74L22-73C21-62 23-54 20-48L10-49C12-57 10-66 8-74Z', 'coral', 3) +
    b.line('M12-55.5L20-54.6', '#ffe596', 2.6) +
    // The beret of an architect who had been here.
    b.solid('M-20-108C-24-118-8-126 6-123C20-120 25-111 19-105C8-111-6-112-20-108Z', 'iron', 4) +
    b.line('M2-123L4-128', 'iron', 3.4)
  );
}

function posters(b, { winter }) {
  const sheet = (x, y, w, h, tone, angle, art) =>
    b.at(x, y, b.solid(box(-w / 2, -h / 2, w, h, 2), tone, 2) + art, { angle });
  const note =
    b.line('M-5 8V-8L6-11V5', '#fff8ea', 2.6) +
    b.fill(disc(-8, 8, 3.6, 2.8) + disc(3, 5, 3.6, 2.8), '#fff8ea');
  return (
    b.ground(46) +
    b.solid(box(-32, -108, 64, 104, 5), 'cream', 9) +
    b.inside(
      box(-32, -108, 64, 104, 5),
      sheet(-12, -78, 34, 46, 'plum', -3, note + b.line('M-11-17H7', '#ffd3d2', 2.4)) +
        sheet(20, -82, 28, 34, 'gold', 4, b.line('M-7 0H7M-8-5V5M8-5V5', '#474f73', 3.4)) +
        sheet(19, -44, 30, 38, 'sky', -2, b.fill('M0 8C-14-2-7-13 0-6C7-13 14-2 0 8Z', 'coral')) +
        sheet(
          -14,
          -34,
          32,
          30,
          'teal',
          3,
          b.fill(disc(0, -2, 7), '#ffe596') + b.line('M-9 9H9', '#fff', 2.4)
        ) +
        // The concert has been moved, and moved again.
        sheet(-12, -66, 38, 9, 'coral', -9, b.line('M-12 0H12', '#fff8ea', 2.4))
    ) +
    b.solid(box(-37, -13, 74, 14, 4), 'pine', 5) +
    b.solid(box(-38, -116, 76, 11, 5), 'pine', 4) +
    b.solid('M-33-115C-30-128-14-133 0-134S30-128 33-115Z', 'pine', 6) +
    (winter
      ? b.fill(
          'M-34-117C-31-131-14-137 0-138S31-131 34-117Q25-111 18-116T0-115T-18-116T-34-117Z',
          'snow'
        )
      : '') +
    b.fill(disc(0, winter ? -140 : -137, 4.4), 'gold')
  );
}

function nest(b, { winter }) {
  const twigs =
    'M-40-98L-10-104M-34-92L6-96M4-104L38-97M-4-94L32-91M-44-104L-50-107M44-103L51-107M-20-90L-26-86';
  const chick =
    b.fill('M-6 0C-7-12-7-18-4-24H5C7-17 7-10 7 0Z', 'snow') +
    b.solid(disc(0, -27, 8.6), 'snow', 2.4) +
    b.fill('M-7-29L-25-24.5L-7-22Z', 'orange') +
    b.fill(disc(-2.6, -29, 1.7), '#33202a');
  const mother =
    b.line('M4-16V0M12-16V0', 'red', 3) +
    b.solid(
      'M-12-28C-14-42 4-48 18-42C28-38 38-28 46-18C32-12 10-10 0-14C-8-17-11-22-12-28Z',
      'snow',
      4
    ) +
    b.solid('M12-40C26-38 42-28 50-14C36-10 18-14 10-24Z', 'iron', 3) +
    b.solid('M-12-28C-18-42-8-52-13-64L-3-67C2-54-1-44 2-34Z', 'snow', 2) +
    b.solid(disc(-8, -68, 8.4), 'snow', 2.4) +
    b.solid('M-14-72L-44-62L-14-64Z', 'red', 1.6) +
    b.fill(disc(-10, -70, 1.7), '#33202a');
  return (
    b.ground(34) +
    b.solid(box(-5, -96, 10, 97, 3), 'wood', 4) +
    b.solid(box(-26, -92, 52, 7, 3), 'wood', 3) +
    (winter ? '' : b.at(10, -104, mother, { scale: 0.86 })) +
    (winter
      ? ''
      : b.alive(
          'peep',
          -20,
          -100,
          b.at(-20, -98, chick) + b.at(-34, -96, chick, { scale: 0.86 })
        )) +
    b.solid('M-46-104C-40-110 40-110 46-104C44-92 26-87 0-87S-44-92-46-104Z', 'wood', 5) +
    b.line(twigs, '#8a4f2b', 2.6, 0.8) +
    b.line('M-30-101L-4-98M10-98L36-103M-16-93L12-90', '#dfa268', 2) +
    (winter
      ? b.fill(
          'M-45-104C-40-116-16-113 0-114S40-116 45-104Q36-98 24-102T0-101T-24-102T-45-104Z',
          'snow'
        )
      : '')
  );
}

function maluch(b, { winter }) {
  const wheel = (x) =>
    b.fill(disc(x, -13, 14), '#4d5474') +
    b.fill(disc(x, -13, 7.6), '#dfe6ec') +
    b.fill(disc(x, -13, 2.8), '#929fb0');
  const luggage = winter
    ? b.at(
        4,
        -84,
        b.solid('M-46 2C-40-10-20-6-14-13C2-10 16-8 34-3L52-1L34 5C14 10-26 12-46 2Z', 'pine', 4) +
          b.line('M-28 6V-7M12 8V-7', '#ffcb52', 2.4)
      )
    : b.line('M-10-97V-102H2V-97', 'bark', 3) +
      b.solid(box(-26, -97, 42, 22, 5), 'wood', 4) +
      b.line('M-17-96V-76M7-96V-76', '#ffe596', 2.4) +
      b.solid(box(18, -90, 24, 15, 4), 'plum', 3);
  return (
    b.ground(72) +
    luggage +
    b.line('M-30-73H44', 'iron', 3.4) +
    b.line('M-22-73V-67M36-73V-67', 'iron', 3) +
    b.solid(
      'M-66-17C-69-32-64-41-49-43L-33-63C-29-68-25-69-18-69H26C33-69 37-67 41-61L52-44C63-42 68-34 66-17Q65-12 60-12H-60Q-65-12-66-17Z',
      'gold',
      6
    ) +
    b.fill('M-37-44L-24-60C-22-62-20-63-17-63H0V-44Z', '#cfeafa') +
    b.fill('M6-63H25C30-63 32-61 34-58L42-44H6Z', '#cfeafa') +
    b.fill('M-28-46L-14-62H-8L-22-46ZM14-46L24-62H28L19-46Z', '#fff', 0.55) +
    b.line('M3-62V-18M-36-40V-20', '#dc982c', 1.8, 0.8) +
    b.line('M-9-37H-3M26-37H32', '#8a5a00', 2.6, 0.6) +
    b.line('M-64-25H64', '#fff3c4', 2, 0.7) +
    b.fill('M-55-13a17 17 0 0 1 34 0ZM21-13a17 17 0 0 1 34 0Z', '#8a5a00', 0.55) +
    wheel(-38) +
    wheel(38) +
    b.solid(box(-71, -20, 14, 7, 3), 'steel', 2) +
    b.solid(box(57, -20, 14, 7, 3), 'steel', 2) +
    b.solid(disc(-62, -33, 4.6, 6), 'cream', 1.6) +
    b.fill(box(60, -37, 5, 10, 2), 'red') +
    b.lit(b.glow(-70, -32, 32, '#ffe596', 0.9)) +
    (winter
      ? b.fill('M-48-42C-44-49-38-52-34-55L-38-46ZM43-46L48-44Q55-46 58-41Q50-40 43-46Z', 'snow')
      : '')
  );
}

function cart(b, { winter }) {
  const ring = (x, y) =>
    b.line(disc(x, y, 6.4, 5.4), '#b9763f', 4.6) +
    b.line(disc(x, y, 6.4, 5.4), '#f39235', 1.8, 0.9);
  const wheel = (x) =>
    b.line(disc(x, -13, 11.5), 'iron', 4) +
    b.line(`M${x - 8}-13H${x + 8}M${x}-21V-5`, '#c6cfd8', 2) +
    b.fill(disc(x, -13, 3), 'gold');
  return (
    b.lit(b.glow(0, -64, 60, '#ffd98a', 0.55)) +
    b.ground(62) +
    b.line('M46-42L62-52', 'iron', 4.6) +
    b.solid(box(-46, -52, 92, 34, 6), 'blue', 6) +
    b.solid(box(-22, -45, 44, 20, 5), 'cream', 2.4) +
    b.line(
      'M-3-29C-12-29-12-41-5-41C0-41 0-35-5-32M3-29C12-29 12-41 5-41C0-41 0-35 5-32',
      '#b9763f',
      3
    ) +
    wheel(-28) +
    wheel(28) +
    b.fill(box(-44, -88, 88, 37, 3), '#e6f4fd', 0.92) +
    b.lit(b.fill(box(-44, -88, 88, 37, 3), '#ffdf8f', 0.8)) +
    [-32, -16, 0, 16, 32].map((x) => ring(x, -58)).join('') +
    [-24, -8, 8, 24].map((x) => ring(x, -68)).join('') +
    [-14, 2, 18].map((x) => ring(x, -78)).join('') +
    b.fill('M-36-52L-18-88H-10L-28-52Z', '#fff', 0.4) +
    b.line('M-44-52V-90M44-52V-90', '#3666b2', 4) +
    range(6)
      .map((i) =>
        b.fill(`M${-54 + i * 18}-98H${-36 + i * 18}V-88a9 7 0 0 1-18 0Z`, i % 2 ? 'cream' : 'blue')
      )
      .join('') +
    b.solid('M-54-97L-46-110H46L54-97Z', 'blue', 4) +
    (winter
      ? b.fill('M-53-98C-48-116-20-113 0-114S48-116 53-98Q42-94 32-99T4-98T-26-99T-53-98Z', 'snow')
      : '')
  );
}

const things = {
  lime: [118, 142, lime],
  spruce: [106, 142, spruce],
  lamp: [84, 156, lamp],
  bench: [134, 78, bench],
  stop: [142, 146, stop],
  pigeons: [146, 62, pigeons],
  letterbox: [84, 138, letterbox],
  bicycle: [142, 100, bicycle],
  bakery: [140, 150, bakery],
  snowman: [104, 136, snowman],
  posters: [96, 150, posters],
  nest: [116, 172, nest],
  maluch: [150, 110, maluch],
  cart: [130, 124, cart],
};

/** How much room a thing needs beside the road, without the ground under it. */
export const sizes = Object.fromEntries(
  Object.entries(things).map(([name, [width, height]]) => [name, { width, height }])
);

/** The drawing of a thing. Its feet are at 0,0 and it reaches as far up and out as its size says. */
export function thing(name, scope, season = {}) {
  const b = brush(scope);
  const art = things[name][2](b, season);
  return b.defs() + art;
}

/** What moves, what only the dark theme shows, and the ground. The page needs it once. */
export const css = `
:root{--trodden:#f3dc9d;--freshRoad:#ffffff;--freshEdge:#cddbe0;--dash:#a9c0ca;--lit:0;--shade:#1f3c48;--shadeBy:.1}
:root[data-theme=dark]{--trodden:#6b5628;--freshRoad:#2f4852;--freshEdge:#46646f;--dash:#64838f;--lit:1;--shade:#04090b;--shadeBy:.3}
.sc-ground{fill:var(--shade);opacity:var(--shadeBy)}
.sc-lit{opacity:var(--lit);transition:opacity .4s}
.sc-noon{opacity:calc(1 - var(--lit))}
.sc-sway{animation:sc-sway 5s ease-in-out infinite alternate}
.sc-peck{animation:sc-peck 6s ease-in-out infinite}
.sc-peep{animation:sc-peep 7s ease-in-out infinite}
.sc-arrive{stroke-dasharray:1.01 1;animation:sc-arrive .36s ease-out calc(.12s + var(--late,0s)) backwards}
.sc-step{animation:sc-step .1s backwards}
@keyframes sc-arrive{from{stroke-dashoffset:var(--left)}}
@keyframes sc-step{from{opacity:0}}
@keyframes sc-sway{from{transform:rotate(-1.1deg)}to{transform:rotate(1.3deg)}}
@keyframes sc-peck{0%,50%,70%,100%{transform:none}56%,64%{transform:rotate(34deg)}60%{transform:rotate(26deg)}}
@keyframes sc-peep{0%,30%,78%,100%{transform:translateY(16px)}40%,68%{transform:none}54%{transform:translateY(3px)}}
`;
