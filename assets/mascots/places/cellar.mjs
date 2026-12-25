// The boiler room in the cellar of the old tenement house. It is the warmest place of all, and so somebody
// has moved in, with armchair, slippers and coffee. By day a little sun comes down from the pavement, and
// at two o'clock at night there is only the fire in the boiler and the lamp over the armchair.
// It is drawn twice: on 900 × 900, and as a strip for a laptop (x -210 to 1110, y 260 to 864). On
// the strip a low stage begins at 343, so what matters is just below that line and at the edges.

const tau = 2 * Math.PI;
const n = (v) => Math.round(v * 100) / 100;
const range = (count) => Array.from({ length: count }, (_, i) => i);
const smooth = (t, a, b) => {
  const u = Math.max(0, Math.min(1, (t - a) / (b - a)));
  return u * u * (3 - 2 * u);
};

// What the night leaves of a colour (red, green, blue), and what the lamp adds to it. Where the two
// meet they would make grey, so every colour moves away from its grey again.
const dusk = [0.3, 0.42, 0.6];
const bulb = [1, 0.66, 0.16];
const channels = (color) => [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
/** A colour at night. The light on it is a share of the lamp, or a colour of its own. */
function nightly(color, lamp) {
  const own = typeof lamp === 'string';
  const by = own ? channels(lamp).map((v) => v / 255) : dusk.map((v, i) => v + lamp * bulb[i]);
  const part = channels(color).map((v, i) => v * by[i]);
  const grey = 0.3 * part[0] + 0.59 * part[1] + 0.11 * part[2];
  const full = part.map((v) =>
    Math.max(0, Math.min(255, Math.round(grey + (own ? 1.1 : 1.3) * (v - grey))))
  );
  return '#' + full.map((v) => v.toString(16).padStart(2, '0')).join('');
}

/** Pens and paints for one frame. Colours are those of the day, and `under` tells what the night does. */
function brushes(scope, night) {
  const paints = new Map();
  let shapes = 0;
  // At night: how much of the lamp falls on the thing that is being painted, or the colour of the
  // light on it. False: the colour is meant as it is.
  let lamp = 0;
  const color = (c) => (night && lamp !== false && c[0] === '#' ? nightly(c, lamp) : c);
  const dark = night ? '#0b1a33' : '#3f4a68';
  const see = (v, of = '') => (v < 1 ? ` ${of}opacity="${n(v)}"` : '');
  function define(kind, body) {
    if (!paints.has(body)) paints.set(body, [kind, `${scope}-p${paints.size}`]);
    return `url(#${paints.get(body)[1]})`;
  }
  function mix(kind, way, stops) {
    const art = stops.map((stop, i) => {
      const [c, at = i / (stops.length - 1), opacity = 1] = [stop].flat();
      return `<stop offset="${n(at)}" stop-color="${color(c)}"${see(opacity, 'stop-')}/>`;
    });
    return define(kind, ` ${way}>${art.join('')}</${kind}>`);
  }
  const k = {
    night,
    /** Paints a thing in the light that falls on it. */
    under(light, draw) {
      const before = lamp;
      lamp = light;
      const art = draw();
      lamp = before;
      return art;
    },
    down: (...stops) => mix('linearGradient', 'x2=".2" y2="1"', stops),
    across: (...stops) => mix('linearGradient', 'x2="1"', stops),
    glow: (...stops) => mix('radialGradient', 'r=".5"', stops),
    pattern: (w, h, art) =>
      define(
        'pattern',
        ` width="${w}" height="${h}" patternUnits="userSpaceOnUse">${art}</pattern>`
      ),
    defs: () =>
      `<defs>${Array.from(paints, ([body, [kind, id]]) => `<${kind} id="${id}"${body}`).join('')}</defs>`,
    path: (d, fill, opacity = 1) => `<path d="${d}" fill="${color(fill)}"${see(opacity)}/>`,
    line: (d, tone, width, opacity = 1, more = '') =>
      `<path d="${d}" fill="none" stroke="${color(tone)}" stroke-width="${n(width)}"${see(opacity)}${more}/>`,
    oval: (x, y, rx, ry, fill, opacity = 1) =>
      `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${color(fill)}"${see(opacity)}/>`,
    box: (x, y, w, h, r, fill, opacity = 1) =>
      `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${color(fill)}"${see(opacity)}/>`,
    at: (x, y, art, angle = 0, sx = 1, sy = sx) =>
      `<g transform="translate(${n(x)} ${n(y)})${n(angle) ? ` rotate(${n(angle)})` : ''}${sx !== 1 || sy !== 1 ? ` scale(${n(sx)} ${n(sy)})` : ''}">${art}</g>`,
    clip(d, art) {
      const id = `${scope}-c${shapes++}`;
      return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${art}</g>`;
    },
    /** A breath of light on the upper left of a thing, a breath of shade on its lower right. */
    volume: () =>
      k.under(false, () =>
        mix('linearGradient', 'x2=".45" y2="1"', [
          ['#ffffff', 0, night ? 0.14 : 0.34],
          ['#ffffff', 0.42, 0],
          [dark, 0.5, 0],
          [dark, 1, night ? 0.42 : 0.24],
        ])
      ),
    /** A chubby thing: its shade lies along the edge that is turned away from the light. */
    solid(d, fill, shade, x = 6, y = 6, art = '') {
      const id = `${scope}-s${shapes++}`;
      const copy = (tone, more = '') => `<use href="#${id}" fill="${color(tone)}"${more}/>`;
      return (
        `<clipPath id="${id}c"><path id="${id}" d="${d}"/></clipPath><g clip-path="url(#${id}c)">` +
        copy(shade) +
        copy(fill, ` x="${n(-x)}" y="${n(-y)}"`) +
        art +
        copy(k.volume()) +
        '</g>'
      );
    },
    /** The same thing in many places. What has no paint of its own takes the tone of the place. */
    stamp(art, places) {
      const id = `${scope}-s${shapes++}`;
      const one = ([x, y, angle = 0, size = 1, tone = dark]) =>
        `<use href="#${id}" transform="translate(${n(x)} ${n(y)})${angle ? ` rotate(${angle})` : ''}${size !== 1 ? ` scale(${size})` : ''}" fill="${color(tone)}"/>`;
      return `<defs><g id="${id}">${art}</g></defs>` + places.map(one).join('');
    },
    /** Light in the air, bright in the middle and gone at the edge. Stops: colour, opacity, place. */
    halo(x, y, rx, ry, ...stops) {
      const fade = [...stops, [stops.at(-1)[0], 0, 1]];
      const paint = () => k.glow(...fade.map(([c, opacity, at = 0]) => [c, at, opacity]));
      return k.under(false, () => k.oval(x, y, rx, ry, paint()));
    },
    shadow: (x, y, rx, ry, strength = 0.4) =>
      k.halo(x, y, rx, ry, [dark, strength], [dark, 0.6 * strength, 0.6]),
  };
  return k;
}

/** What is where: on the square, and on the strip. */
const plans = {
  square: {
    left: 0,
    top: 0,
    width: 900,
    // Vaults: left, right, where the bend begins, how high it goes, and where the piers stand
    vaults: [[52, 936, 470, 134]],
    front: 748,
    ring: 44,
    window: [360, 196, 78, 44],
    lamp: [132, 318, 0],
    chair: [-528, -46, 1],
    rug: [214, 764, 214, 36],
    line: [206, 306, 456, 300],
    crate: [404, 742],
    slippers: [298, 786],
    boiler: [580, 748, 1.1],
    dial: [762, 380, 34],
    shelf: [728, 160, [512, 616]],
    coal: [784, 754],
  },
  wide: {
    left: -230,
    top: 240,
    width: 1360,
    vaults: [
      [-196, 212, 484, 346],
      [284, 872, 484, 342],
      [944, 1400, 484, 346],
    ],
    front: 724,
    ring: 36,
    window: [452, 404, 80, 32],
    lamp: [-128, 366, 240],
    chair: [-706, 26, 0.92],
    rug: [-24, 764, 218, 34],
    line: [-48, 362, 182, 354],
    crate: [186, 744],
    slippers: [62, 788],
    boiler: [742, 748, 1.06],
    dial: [588, 394, 32],
    shelf: [962, 170, [470, 582]],
    coal: [1010, 752],
  },
};

/** The point of sight is at 450, 420. What is further away is nearer to it. */
const away = (x, y, s) => [450 + (x - 450) * s, 420 + (y - 420) * s];
const show = (points) => points.map((p) => p.map(n).join(' '));

/** The bend of a vault, seen through a share of the way to the point of sight. */
function bend([x0, x1, spring, crest], s = 1) {
  const c = (crest - 0.25 * spring) / 0.75;
  const [a, b, d, e] = show([
    away(x0, spring, s),
    away(x0, c, s),
    away(x1, c, s),
    away(x1, spring, s),
  ]);
  const at = (u) => {
    const w = 3 * u * (1 - u);
    return away(x0 + (x1 - x0) * u * u * (3 - 2 * u), spring + (c - spring) * w, s);
  };
  return { path: `${a}C${b} ${d} ${e}`, at };
}

/** Limewash, brick vaults, and a floor of big slabs. */
function vaulted(k, plan) {
  const { path, box, line, down, night, under } = k;
  const { left, top, width, vaults, front, ring } = plan;
  const far = 280 / (front - 420);
  const [wall, joint, near, brick, mortar, inside, seam, floor, slab, crack] = night
    ? [
        ['#1c3a5c', '#2a5577'],
        '#13294a',
        ['#1d3355', '#274768'],
        ['#a05a50', '#7a3f4a'],
        '#c98f74',
        ['#5a3450', '#3f2a48'],
        '#2a1f3c',
        ['#4a5478', '#2f3a60'],
        '#566086',
        '#1f2a4c',
      ]
    : [
        ['#b9d9e4', '#dcecea'],
        '#93bccb',
        ['#c9e0e8', '#b4d0dc'],
        ['#de8f6c', '#c06c50'],
        '#fbe4cf',
        ['#bd7259', '#9a5a49'],
        '#7f4540',
        ['#f6e2c4', '#e6c7a4'],
        '#ecd0ae',
        '#c39f86',
      ];
  const holes = vaults.map((v) => `M${v[0]} ${front}L${bend(v).path}V${front}Z`).join('');
  const backs = vaults
    .map((v) => {
      const [a, b] = show([away(v[0], front, far), away(v[1], front, far)]);
      return `M${a}L${bend(v, far).path}L${b}Z`;
    })
    .join('');
  // Where the side of a vault meets the floor
  const sides = vaults
    .map(([x0, x1]) => {
      const [a, b] = [x0, x1].map((x) => n(away(x, 0, far)[0]));
      return `M${x0} 690V${front}L${a} 700V690ZM${x1} 690V${front}L${b} 700V690Z`;
    })
    .join('');
  const courses = vaults
    .flatMap((v) =>
      range(19).map((i) => {
        const [a, b] = show([bend(v).at(i / 18), bend(v, far).at(i / 18)]);
        return `M${a}L${b}`;
      })
    )
    .join('');
  const arch = vaults
    .map(([x0, x1, spring, crest]) => {
      const r = ring / 2;
      return `M${x0 - r} ${front}L${bend([x0 - r, x1 + r, spring, crest - r]).path}V${front}`;
    })
    .join('');
  const col = (c, r) => 450 + (104 * (c - 0.4)) / (1 - 0.13 * r);
  const row = (r) => 420 + 280 / (1 - 0.13 * r);
  const slabs = range(3)
    .flatMap((r) =>
      range(17).map((i) => {
        const c = i - 8 + (r % 2) / 2;
        return [c, r];
      })
    )
    .filter(([c, r]) => col(c + 1, r + 1) > left && col(c, r + 1) < left + width);
  const joints =
    slabs
      .map(([c, r]) => `M${n(col(c, r))} ${n(row(r))}L${n(col(c, r + 1))} ${n(row(r + 1))}`)
      .join('') + [1, 2].map((r) => `M${left} ${n(row(r))}h${width}`).join('');
  const worn = slabs
    .filter(([c, r]) => (Math.floor(c) * 5 + r * 3 + 40) % 7 < 2)
    .map(
      ([c, r]) =>
        `M${n(col(c, r))} ${n(row(r))}H${n(col(c + 1, r))}L${n(col(c + 1, r + 1))} ${n(row(r + 1))}H${n(col(c, r + 1))}Z`
    )
    .join('');
  const butt = ' stroke-linecap="butt"';
  const bond = 'M0 1H72M0 25H72M20 1V25M56 25V49';
  return under(false, () => {
    const lime = k.pattern(72, 48, line(bond, joint, 2, night ? 0.5 : 0.45));
    return (
      path(holes, down(...inside)) +
      path(backs, down(...wall)) +
      path(backs, lime) +
      line(courses, seam, 2.5, 0.55) +
      path(`M${left} 700H${left + width}V900H${left}Z`, down(...floor)) +
      path(worn, slab) +
      line(joints, crack, 3, 0.7) +
      box(left, 700, width, 12, 0, crack, 0.4) +
      path(sides, inside[1]) +
      path(`M${left} ${top}V${front}H${left + width}V${top}Z` + holes, down(...near)) +
      path(`M${left} ${top}V${front}H${left + width}V${top}Z` + holes, lime) +
      line(arch, brick[1], ring, 1, butt) +
      line(arch, brick[0], ring - 7, 1, butt) +
      line(arch, mortar, ring, night ? 0.4 : 0.85, butt + ' stroke-dasharray="3 19"') +
      line(holes, seam, 3, 0.5) +
      // Every pier stands on a stone
      path(
        vaults
          .flatMap(([x0, x1]) => [x0 - ring, x1])
          .map((x) => `M${x - 5} ${front + 5}v-26q0-6 6-6h${ring - 2}q6 0 6 6v26Z`)
          .join(''),
        near[1]
      ) +
      path(
        vaults
          .flatMap(([x0, x1]) => [x0 - ring, x1])
          .map((x) => `M${x - 5} ${front - 21}q0-6 6-6h${ring - 2}q6 0 6 6Z`)
          .join(''),
        night ? '#3f6285' : '#eaf4f5'
      )
    );
  });
}

/** The armchair of Pan Rudek. If he is not in his kitchen, now you know where he is. */
function armchair(k) {
  const { path, down, line, at, solid, under, night } = k;
  const gleam = (d) => line(d, night ? '#ffdc94' : '#f1f8cb', 3.5, 0.9);
  // Bottle green, and in the evening gold where the lamp behind it looks over its shoulders.
  const [light, mid, deep, shade, back, seat] = night
    ? ['#8db169', '#3f8763', '#1f5f4f', '#0f3a33', ['#4b9069', '#1f5d4c'], ['#a3c67c', '#4f9467']]
    : ['#7fbf9d', '#4b8a71', '#2f6453', '#1c4337', ['#63ab8c', '#356f5a'], ['#97d2b0', '#5ea484']];
  const flip = (art) => at(1478, 0, art, 0, -1, 1);
  const wing =
    'M656 450C642 462 632 556 638 624L676 642C666 584 666 526 688 494C682 474 664 446 656 450Z';
  const ear = 'M654 463C648 484 646 512 646 534C653 512 663 496 677 483C671 471 661 460 654 463Z';
  const arm =
    'M604 778C600 742 606 716 602 692C588 668 598 620 634 619C670 620 680 664 665 690C660 716 664 744 662 778Z';
  const top =
    'M604 668C598 626 624 598 668 592L692 600C686 642 676 664 668 684C668 640 656 620 634 619C612 620 602 642 604 668Z';
  const wool = night ? '#c9bf90' : '#fff6e2';
  const scroll = 'M634 636C616 636 612 664 624 674C636 680 650 668 644 656C640 650 632 654 634 660';
  const buttons = [
    [704, 542],
    [774, 542],
    [739, 574],
    [704, 606],
    [774, 606],
  ];
  const claws = [
    'M615 702Q621 730 632 754Q626 728 621 701Z',
    'M628 699Q632 726 645 752Q640 724 634 698Z',
    'M641 701Q644 722 654 742Q651 720 646 700Z',
  ];
  return (
    k.shadow(742, 786, 176, 22) +
    line('M622 776L617 793M856 776L861 793', night ? '#6f4426' : '#8a5632', 13) +
    path(
      'M646 712C632 640 636 556 644 502C648 474 646 452 656 450C668 446 682 474 690 492C712 483 766 483 788 492C796 474 810 446 822 450C832 452 830 474 834 502C842 556 846 640 832 712Z',
      down(mid, deep)
    ) +
    path(
      'M688 494C712 485 766 485 790 494C810 540 812 620 806 692H672C666 620 668 540 688 494Z',
      down(...back)
    ) +
    line(
      buttons.map(([x, y]) => `M${x - 13} ${y - 8}Q${x} ${y + 3} ${x + 13} ${y - 8}`).join(''),
      shade,
      2.5,
      0.28
    ) +
    line(buttons.map(([x, y]) => `M${x} ${y}v.1`).join(''), deep, 10) +
    line(buttons.map(([x, y]) => `M${x - 1} ${y - 2}v.1`).join(''), light, 4) +
    path(wing, down(light, mid)) +
    flip(path(wing, down(night ? light : mid, deep))) +
    path(ear, shade, 0.38) +
    flip(path(ear, shade, 0.38)) +
    (night
      ? gleam(
          'M690 492C712 483 766 483 788 492C796 474 810 446 822 450C833 454 840 530 841 600M656 450C667 446 682 474 690 492'
        )
      : gleam('M637 604C634 540 642 462 654 451C666 446 681 474 690 490')) +
    // The seat, with a hollow where somebody always lies
    path('M656 726H824V778H656Z', down(deep, shade)) +
    path(top, down(light, mid)) +
    flip(path(top, down(mid, deep))) +
    path('M660 700H820V732Q812 756 790 756H690Q668 756 660 732Z', shade, 0.6) +
    solid(
      'M660 704C660 686 678 672 704 670H776C802 672 820 686 820 704V716C820 736 808 746 790 746H690C672 746 660 736 660 716Z',
      down(mid, deep),
      shade,
      0,
      7
    ) +
    path(
      'M664 701C668 682 686 674 706 672H774C794 674 812 682 816 701C792 717 690 717 664 701Z',
      down(...seat)
    ) +
    (night
      ? ''
      : path(
          'M706 672H764L744 713C710 713 678 710 664 701C668 682 686 674 706 672Z',
          '#f1f8cb',
          0.55
        )) +
    k.shadow(738, 692, 50, 11) +
    under('#e6bf8c', () => at(780, 652, cushion(k), 14)) +
    // Arms
    solid(arm, down(light, deep), shade, 7, 3) +
    flip(solid(arm, down(mid, shade), night ? '#0b2c28' : '#15372d', -7, 3)) +
    line(scroll, shade, 3.5, 0.45) +
    gleam(night ? 'M618 612C632 600 648 595 666 593' : 'M603 664C597 628 622 600 664 593') +
    path(claws.join(''), wool) +
    line(
      'M621 702Q626 728 632 752M634 699Q640 724 645 750M646 701Q651 720 654 740',
      shade,
      2,
      0.5
    ) +
    path(
      'M630 728C623 728 623 738 630 738C630 745 641 745 641 738C648 737 646 727 640 728C640 721 630 721 630 728Z',
      wool
    ) +
    plaid(k)
  );
}

function cushion(k) {
  const { solid, line, oval } = k;
  return (
    solid(
      'M-38-28C-30-36 30-36 38-28C33-12 33 12 39 28C31 37-31 37-39 28C-33 12-33-12-38-28Z',
      '#f3c768',
      '#c98d33',
      6,
      6
    ) +
    line('M-30-24Q0-30 28-25', '#fff0c0', 3, 0.7) +
    line('M-16-3Q-7 2 0 1Q8 0 15-5', '#c98d33', 2.5, 0.6) +
    oval(0, 0, 5, 4.5, '#b87c28')
  );
}

/** A blanket for the case that the sun goes away. */
function plaid(k) {
  const { solid, line, under } = k;
  return under(
    '#dcb890',
    () =>
      line(
        'M824 738v11M834 740v11M844 741v11M854 741v11M864 740v11M874 738v11M884 735v11',
        '#f3e3c2',
        3
      ) +
      solid(
        'M800 607C808 592 846 590 866 602C886 614 892 646 887 690Q886 716 889 734Q856 746 820 738C825 712 822 690 824 668C826 640 812 622 800 607Z',
        '#fbf0d6',
        '#d9c49a',
        -7,
        0,
        line(
          'M838 588C858 640 846 690 842 746M862 594C880 640 868 700 866 746',
          '#b5523f',
          6,
          0.8
        ) +
          line(
            'M808 650Q850 660 900 648M808 690Q850 700 900 690M808 724Q850 734 900 726M790 616Q830 604 890 622',
            '#b5523f',
            6,
            0.45
          ) +
          line(
            'M850 588C870 640 858 690 854 746M808 662Q850 672 900 660M808 702Q850 712 900 702',
            '#6f9a86',
            2.5,
            0.8
          )
      )
  );
}

/** A plume that never stops rising: the bends of the ribbon travel up. */
function steam(k, x, y, t, height, width) {
  const { path, down } = k;
  const steps = range(9).map((i) => i / 8);
  const middle = (u) => width * 1.3 * u * Math.sin(tau * (1.1 * u - 2 * t));
  const wide = (u) => width * (0.2 + 0.75 * u) * Math.sqrt(1 - u ** 2);
  const edge = [
    ...steps.map((u) => [x + middle(u) - wide(u), y - height * u]),
    ...steps.reverse().map((u) => [x + middle(u) + wide(u), y - height * u]),
  ];
  const [first, ...rest] = [...edge, edge[0]].map((p, i) => {
    const next = edge[(i + 1) % edge.length];
    return [p, [(p[0] + next[0]) / 2, (p[1] + next[1]) / 2]].map((q) => q.map(n).join(' '));
  });
  return k.under(false, () =>
    path(
      `M${first[1]}` + rest.map((q) => 'Q' + q.join(' ')).join(''),
      down(['#ffffff', 0, 0], ['#ffffff', 0.4, 0.62], ['#ffffff', 0.8, 0.85], ['#ffffff', 1, 0.5])
    )
  );
}

function cup(k, tone, dark, band) {
  const { path, line, oval, solid } = k;
  return (
    line('M20-34C38-40 38-10 17-11', dark, 7) +
    solid(
      'M-25-44H25C25-20 19-2 10 0H-10C-19-2-25-20-25-44Z',
      tone,
      dark,
      5,
      2,
      band ? path('M-26-31Q0-25 26-31V-19Q0-13-26-19Z', band) : ''
    ) +
    oval(0, -44, 25, 5.5, tone) +
    oval(0, -43.5, 20.5, 3.8, dark, 0.6) +
    line('M-18-34Q-18-23-14-14', '#ffffff', 3, 0.6)
  );
}

/** The window is as high as the pavement, so one knows the neighbours by their legs. */
function windowed(k, plan, t) {
  const { path, box, line, down, solid, under, night, clip, halo, oval } = k;
  const [x, y, a, b] = plan.window;
  const hole = (more) =>
    `M${x - a - more} ${y + b + more}V${n(y - 0.35 * b)}Q${x} ${n(y - 1.62 * b - 1.6 * more)} ${x + a + more} ${n(y - 0.35 * b)}V${y + b + more}Z`;
  const [frame, shade, reveal] = night
    ? [['#8c5a5c', '#6a4354'], '#4c3048', '#152a4a']
    : [['#d6907a', '#c07a64'], '#a56452', '#a7bac4'];
  // A stork is on the way home. It takes its time.
  const way = x - a - 60 + (2 * a + 120) * smooth(t, 0.06, 0.6);
  const step = (s) => 15 * Math.sin(tau * 5 * t + s);
  const leg = (s) => {
    const foot = way + step(s);
    const up = 5 * Math.max(0, Math.cos(tau * 5 * t + s));
    return `M${n(way)} ${y - 1.7 * b}L${n((way + foot) / 2 + 5)} ${n(y - 0.35 * b - up)}L${n(foot)} ${n(y + b - 13 - up)}h13`;
  };
  const wheel = [x + 0.56 * a, y + b - 40];
  return under(
    false,
    () =>
      path(hole(13), down(...frame)) +
      line(hole(13), shade, 3, 0.5) +
      path(hole(0), reveal) +
      clip(
        hole(0),
        box(
          x - a,
          y - 2 * b,
          2 * a,
          3.2 * b,
          0,
          night ? down('#1b2c66', '#3a4f96') : down('#aee0ee', '#fff3cf')
        ) +
          // The house across the street, and somebody's bicycle
          box(x - a, y - 2 * b, 0.9 * a, 3 * b - 8, 0, night ? '#2b3a78' : '#f3cf9a') +
          box(x - 0.8 * a, y - 0.7 * b, 0.34 * a, b, 3, night ? '#1a2558' : '#8fb2b8') +
          oval(...wheel, 30, 30, night ? '#ffffff' : '#ffffff', 0.12) +
          k.line(
            `M${wheel[0] - 30} ${wheel[1]}a30 30 0 1 0 60 0a30 30 0 1 0-60 0Z`,
            night ? '#101a40' : '#4b5566',
            5
          ) +
          line(
            range(6)
              .map(
                (i) =>
                  `M${wheel[0]} ${wheel[1]}l${n(29 * Math.cos((i * tau) / 6))} ${n(29 * Math.sin((i * tau) / 6))}`
              )
              .join('') + `M${wheel[0]} ${wheel[1]}L${x + a + 6} ${y - b}`,
            night ? '#46589c' : '#8c97a5',
            2
          ) +
          (night || t < 0.06 || t > 0.6
            ? ''
            : line(leg(0), '#d9553f', 6.5) + line(leg(Math.PI), '#ee7355', 6.5)) +
          box(x - a, y + b - 12, 2 * a, 16, 0, night ? '#4a5a96' : '#d9d3c6') +
          line(`M${x - a} ${y + b - 10}h${2 * a}`, night ? '#7f93d6' : '#fffaf0', 3) +
          line(
            [-0.5, 0, 0.5].map((s) => `M${n(x + s * a)} ${y - 1.2 * b}V${y + b}`).join(''),
            night ? '#0f1a38' : '#566476',
            6
          ) +
          line(`M${x - a} ${y + 0.1 * b}h${2 * a}`, night ? '#0f1a38' : '#566476', 5)
      ) +
      solid(
        `M${x - a - 18} ${y + b + 2}h${2 * a + 36}q5 0 5 5v5q0 5-5 5h${-2 * a - 36}q-5 0-5-5v-5q0-5 5-5Z`,
        night ? '#7d93ad' : '#fbfaf5',
        night ? '#3d5474' : '#c3cdd2',
        0,
        6
      ) +
      (night
        ? halo(x, y, 1.6 * a, 2.4 * b, ['#8fa6ff', 0.22])
        : halo(x, y + 6, 2 * a, 3 * b, ['#fffbe2', 0.3]))
  );
}

/** A thick pipe with light on one side. */
function pipe(k, d, w, [light, mid, deep]) {
  const { line, at } = k;
  return (
    line(d, deep, w) +
    at(-0.09 * w, -0.04 * w, line(d, mid, 0.76 * w)) +
    at(-0.2 * w, -0.1 * w, line(d, light, 0.2 * w, 0.85))
  );
}

/** The boiler. Whoever looks twice sees that it looks back, and that it is in a good mood. */
function boiler(k, plan, t) {
  const { path, box, line, oval, solid, at, down, across, under, night, halo, clip } = k;
  const [x, y, size] = plan.boiler;
  const [iron, rim, copper] = night
    ? [
        ['#33627c', '#4b8299', '#2a5470', '#173450'],
        '#102742',
        [['#ffce94', '#c9753f', '#7a3c3a'], '#e89a5a', '#6a3338'],
      ]
    : [
        ['#4f8296', '#7fb2bf', '#41738a', '#2a5168'],
        '#234457',
        [['#ffe0b8', '#dd8a55', '#a4583a'], '#f0a873', '#94502f'],
      ];
  const steel = night ? ['#a9c4d6', '#52809c', '#234463'] : ['#ffffff', '#b4ccd6', '#7a9aaa'];
  const body =
    'M-94-26C-122-90-124-214-104-286C-92-346 92-346 104-286C124-214 122-90 94-26Q90-20 82-20H-82Q-90-20-94-26Z';
  const pane = 'M-58-74V-124C-58-184 58-184 58-124V-74Q58-70 54-70H-54Q-58-70-58-74Z';
  const look = 16 * Math.sin(tau * t) + 5 * Math.sin(tau * 3 * t);
  const flame = (fx, w, h, s, tone) => {
    const lean = 6 * Math.sin(tau * 5 * t + s);
    const tall = h * (1 + 0.12 * Math.sin(tau * 7 * t + 2 * s));
    return path(
      `M${fx - w} -70C${fx - w - 4} ${n(-70 - 0.5 * tall)} ${n(fx + lean - 8)} ${n(-70 - 0.6 * tall)} ${n(fx + lean)} ${n(-70 - tall)}C${n(fx + lean + 6)} ${n(-70 - 0.6 * tall)} ${fx + w + 4} ${n(-70 - 0.5 * tall)} ${fx + w} -70Z`,
      tone
    );
  };
  // A clock for the water, and a smaller one for the steam
  const gauge = () =>
    oval(0, 3, 30, 30, rim, 0.55) +
    oval(0, 0, 29, 29, down(copper[1], copper[2])) +
    oval(0, 0, 22.5, 22.5, night ? '#ffe9c0' : '#fffdf6') +
    line('M-15 6A16 16 0 0 1 3-16', '#7fc0a0', 5) +
    line('M9-13A16 16 0 0 1 15 6', '#e2574a', 5) +
    at(0, 2, line('M0 5V-15', '#22304c', 4), look) +
    oval(0, 2, 4.5, 4.5, '#22304c');
  const band = (by, w, dip) => `M${-w} ${by}Q0 ${by + dip} ${w} ${by}`;
  const rivets = (by, w, dip) =>
    range(7)
      .map((i) => {
        const u = -0.86 + (1.72 * i) / 6;
        return `M${n(u * w)} ${n(by + 0.5 * dip * (1 - u * u))}v.1`;
      })
      .join('');
  const glowing = halo(
    0,
    -112,
    190,
    170,
    ['#ffb45a', night ? 0.75 : 0.4],
    ['#ff8a3c', night ? 0.3 : 0.12, 0.45]
  );
  return under(false, () =>
    at(
      x,
      y,
      k.shadow(0, 2, 150, 17, 0.5) +
        // The pipes first: they come out of its head and go to everybody in the house
        pipe(k, 'M-62-296V-420Q-62-436-62-450V-800', 27, copper[0]) +
        pipe(k, 'M92-250H102Q120-250 120-268V-800', 21, steel) +
        pipe(
          k,
          'M22-320V-800',
          56,
          night ? ['#6f9fb4', '#2f5c78', '#142d49'] : ['#a9d0d8', '#5a8ea0', '#2f596e']
        ) +
        box(-14, -432, 72, 17, 6, across(...copper[0])) +
        box(-12, -352, 68, 20, 6, across(...copper[0])) +
        box(-79, -404, 34, 13, 5, across(...copper[0])) +
        box(107, -330, 26, 13, 5, across(...copper[0])) +
        // It hurt itself once, and somebody took care of it
        at(
          24,
          -384,
          box(-24, -9, 48, 18, 8, night ? '#e0a07a' : '#f6c39c') +
            box(-8, -7, 16, 14, 3, night ? '#c98062' : '#eaa57c') +
            line('M-4-3v.1M4-3v.1M-4 3v.1M4 3v.1', night ? '#8a4a44' : '#c57a56', 2.5),
          -14
        ) +
        at(
          -62,
          -372,
          line('M-17 0H17M-8-15L8 15M8-15L-8 15', night ? '#b03a48' : '#e2574a', 5) +
            line('M-17 0a17 17 0 1 0 34 0a17 17 0 1 0-34 0Z', night ? '#b03a48' : '#e2574a', 6) +
            oval(0, 0, 5, 5, copper[1])
        ) +
        // Legs
        line('M-66-22L-72-3M66-22L72-3', rim, 22) +
        line('M-82 0H-62M62 0H82', rim, 13) +
        solid(body, across(iron[0], [iron[1], 0.26], [iron[2], 0.64], iron[3]), rim, 0, 0) +
        line(
          'M-99-120C-105-170-104-226-94-268',
          night ? '#a9d6dc' : '#d9f2f2',
          7,
          night ? 0.4 : 0.7
        ) +
        line(band(-280, 103, 42), copper[2], 19) +
        line(band(-282, 102, 42), copper[1], 13) +
        line(band(-48, 101, 24), copper[2], 17) +
        line(band(-50, 100, 24), copper[1], 11) +
        line(rivets(-282, 102, 42) + rivets(-50, 100, 24), night ? '#ffe0b0' : '#ffe6cc', 5) +
        k.stamp(gauge(), [
          [-40, -216],
          [38, -214, 0, 0.8],
        ]) +
        line(pane, copper[2], 19) +
        line(pane, copper[1], 12) +
        clip(
          pane,
          box(-80, -170, 160, 110, 0, down('#8a2a22', '#e0522a', '#ffa03e')) +
            flame(-38, 26, 52, 0, '#f9702e') +
            flame(40, 26, 56, 2, '#f4602c') +
            flame(2, 34, 74, 4, '#fb7c30') +
            flame(-20, 17, 42, 1, '#ffb23e') +
            flame(22, 18, 46, 3, '#ffb23e') +
            flame(1, 14, 32, 5, '#fff0a8') +
            line('M-30-72L-10-82M34-70L12-84', '#5a2a22', 13)
        ) +
        line('M-22-162V-72M22-162V-72M-56-116H56', night ? '#4a2430' : '#5a3a3c', 6) +
        line('M80-128v26M-74-142h-10M-74-96h-10', copper[1], 11) +
        glowing,
      0,
      size
    )
  );
}

/** How warm is it? Between the blue and the red, and it could be a little warmer. */
function dial(k, plan) {
  const { line, oval, solid, at, night, halo } = k;
  const [x, y, r] = plan.dial;
  const arc = (a, b, q) => {
    const p = (v) => `${n(q * Math.sin(v))} ${n(-q * Math.cos(v))}`;
    return `M${p(a)}A${q} ${q} 0 0 1 ${p(b)}`;
  };
  return at(
    x,
    y,
    oval(5, 7, 36, 36, '#3f4a68', 0.28) +
      solid('M0-36A36 36 0 1 1-.1-36Z', '#f3c56a', '#b77d35', 4, 4) +
      oval(0, 0, 28.5, 28.5, '#fffaf0') +
      line(arc(-2.1, -0.75, 21), '#6fb4e0', 8) +
      line(arc(-0.6, 0.6, 21), '#ffd05c', 8) +
      line(arc(0.75, 2.1, 21), '#e8604c', 8) +
      at(0, 0, line('M0 5V-19', '#2a3550', 5), 58) +
      oval(0, 0, 6.5, 6.5, '#2a3550') +
      line('M-12 17H12', '#d5c7b4', 3.5) +
      (night ? halo(-6, 0, 50, 50, ['#ffd98a', 0.16]) : ''),
    0,
    r / 36
  );
}

/** Whose washing it is? One sock has a hole for a claw. */
function washing(k, plan) {
  const { path, line, at, solid } = k;
  const [x0, y0, x1, y1] = plan.line;
  const sag = 22;
  const on = (u) => [x0 + (x1 - x0) * u, y0 + (y1 - y0) * u + 4 * sag * u * (1 - u) * 0.5];
  const peg = line('M-9-5v9M9-5v9', '#e8b46c', 5);
  const sock = (tone, deep, stripe, hole) =>
    solid(
      'M-10 0H10V30Q12 36 20 38Q30 42 26 50Q20 55 8 53Q-10 50-10 36Z',
      tone,
      deep,
      3,
      3,
      line('M-14 9H14M-14 18H14', stripe, 4.5) +
        (hole ? path('M19 43a4.5 4.5 0 1 0 .1 0Z', '#7a5a4a', 0.8) : '')
    );
  const cardigan = solid(
    'M-15 0Q0 7 15 0L32 11L27 40L18 38V58H-18V38L-27 40L-32 11Z',
    '#a8394a',
    '#6f2338',
    4,
    4,
    line('M0 6V58', '#6f2338', 2.5) +
      line('M4 20v.1M4 32v.1M4 44v.1', '#f3c768', 5) +
      line('M-16 54H16', '#d1586a', 4)
  );
  const towel = solid(
    'M-19 0H19V52H-19Z',
    '#fff8e8',
    '#d9cdb4',
    4,
    3,
    line('M-20 44H20M-20 6H20', '#5a9fb8', 4) +
      line('M0 14V36M-7 19L7 19M-6 25H6M-5 31H5', '#5a9fb8', 2.8) +
      path('M-6 14Q0 4 6 14ZM-6 41L0 33L6 41Z', '#5a9fb8')
  );
  const things = [
    cardigan,
    sock('#f0a24a', '#c9742c', '#fff3d8'),
    sock('#f0a24a', '#c9742c', '#fff3d8', true),
    towel,
  ];
  return (
    line(`M${x0} ${y0}Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + sag} ${x1} ${y1}`, '#8a7468', 2.5) +
    line(`M${x0} ${y0}v.1M${x1} ${y1}v.1`, '#6b5a5a', 9) +
    [0.18, 0.42, 0.61, 0.83]
      .map((u, i) => at(...on(u), things[i] + peg, [2, -3, 2, -2][i], 0.94))
      .join('')
  );
}

/** A lamp on a long cord. */
function lamp(k, plan) {
  const { path, line, oval, across, night, under, at, halo } = k;
  const [x, y, top] = plan.lamp;
  return under(
    false,
    () =>
      line(
        `M${x} ${top}Q${x + 5} ${(top + y) / 2} ${x} ${y - 34}`,
        night ? '#4a3040' : '#7a5a50',
        4
      ) +
      at(
        x,
        y,
        oval(0, 27, 15, 12, night ? '#fff8dc' : '#fdf3da') +
          path(
            'M-14-36Q-14-42-8-42H8Q14-42 14-36C18-12 40 2 48 22Q50 27 44 27H-44Q-50 27-48 22C-40 2-18-12-14-36Z',
            night
              ? across('#f0a24a', '#ffe0a0', '#ffeec0', '#e8954a')
              : across('#efb45c', '#ffd98e', '#f3bd66', '#cf8a3c')
          ) +
          line('M-43 20Q0 26 43 20', night ? '#fff0c4' : '#fff0cc', 4, 0.8) +
          line(
            'M-9-38C-10-12-22 2-26 20M9-38C10-12 22 2 26 20M0-40V21',
            night ? '#d9853a' : '#cf8f42',
            2.5,
            0.5
          ) +
          (night ? halo(0, 34, 120, 100, ['#fff0bc', 0.7], ['#ffce78', 0.25, 0.4]) : '')
      )
  );
}

/** Whoever moves in, brings a carpet. */
function rug(k, plan) {
  const { oval, line } = k;
  const [x, y, rx, ry] = plan.rug;
  const ring = (s) =>
    `M${n(x - rx * s)} ${y}a${n(rx * s)} ${n(ry * s)} 0 1 0 ${n(2 * rx * s)} 0a${n(rx * s)} ${n(ry * s)} 0 1 0 ${n(-2 * rx * s)} 0Z`;
  return (
    oval(x, y + 5, rx + 4, ry + 3, '#5a4a5e', 0.4) +
    oval(x, y, rx, ry, '#c9566a') +
    line(ring(0.94), '#f6d9a8', 5) +
    line(ring(0.83), '#8f3550', 9) +
    line(ring(0.7), '#eda85c', 6) +
    line(ring(0.52), '#f6d9a8', 4)
  );
}

/** A crate is a table if there is coffee on it. */
function crate(k, plan, t) {
  const { box, line, at, solid } = k;
  const [x, y] = plan.crate;
  return (
    k.shadow(x, y, 64, 11) +
    solid(`M${x - 46} ${y - 62}h92v62h-92Z`, '#d9a066', '#a56a3e', 5, 0) +
    line(`M${x - 44} ${y - 41}h88M${x - 44} ${y - 21}h88`, '#8a5433', 3.5, 0.7) +
    line(`M${x - 38} ${y - 58}v54M${x + 34} ${y - 58}v54`, '#f0c08a', 8, 0.8) +
    box(x - 53, y - 71, 106, 12, 4, '#eab981') +
    box(x - 53, y - 62, 106, 4, 2, '#8a5433', 0.5) +
    at(
      x + 14,
      y - 71,
      box(-2, -8, 40, 8, 2, '#4f86a8') +
        box(0, -6.5, 38, 4, 1, '#fff6e2') +
        box(2, -15, 36, 7, 2, '#c9566a')
    ) +
    at(x - 20, y - 71, cup(k, '#fff6e0', '#dcc190', '#3f7a5c'), 0, 0.8) +
    steam(k, x - 20, y - 112, t, 74, 11)
  );
}

function slippers(k, plan) {
  const { solid, path, oval, line } = k;
  const [x, y] = plan.slippers;
  const one =
    solid(
      'M-22 0C-28-2-27-13-20-19C-10-28 12-27 20-18C27-11 27-2 21 0Z',
      '#4f86a8',
      '#345f80',
      5,
      3,
      line('M-26-9H28M-26-18H28M-12-28V2M2-28V2M16-28V2', '#f3d9a0', 2.5, 0.7)
    ) +
    path('M-17-18C-10-27 10-27 17-18C10-12-10-12-17-18Z', '#f6e6c6') +
    oval(0, -19.5, 12, 3.5, '#4a3a4a', 0.6);
  return (
    k.shadow(x, y - 1, 58, 9) +
    k.stamp(one, [
      [x - 25, y - 2],
      [x + 23, y + 1, 6],
    ])
  );
}

/** Cucumbers, cherries, peaches, plums. Everybody in the house keeps something here for the winter. */
function preserves(k, plan) {
  const { path, box, line, oval, solid, at, stamp, down } = k;
  const [x, w, shelves] = plan.shelf;
  const glass =
    '<path d="M-15-5V-34Q-15-42-10-44H10Q15-42 15-34V-5Q15 0 10 0H-10Q-15 0-15-5Z"/>' +
    path('M-12-42Q-17-40-17-33V-5Q-17 2-10 2H10Q17 2 17-5V-33Q17-40 12-42Z', '#e9f8f6', 0.28) +
    line('M-11-32V-8', '#ffffff', 4, 0.6);
  const cap =
    '<path d="M-14-46Q-14-56-8-57H8Q14-56 14-46L20-38Q13-41 9-37Q4-41 0-37Q-4-41-9-37Q-13-41-20-38Z"/>' +
    line('M-13-46H13', '#fff6e2', 3);
  const inside = ['#7fb352', '#c93f4c', '#f2a03c', '#7a4a8c', '#e8604c', '#a9c45c'];
  const caps = ['#e2574a', '#4f86a8', '#f3c768', '#e2574a', '#5a9f7a', '#c9566a'];
  const spots = shelves.flatMap((y, r) =>
    range(4).map((i) => [x + 22 + 40 * i, y, 0, 1, r * 4 + i])
  );
  const some = (art, tones) =>
    stamp(
      art,
      spots.filter((s) => s[4] !== 6).map(([a, b, c, d, i]) => [a, b, c, d, tones[(i * 5) % 6]])
    );
  const [fx, fy] = spots[6];
  return (
    shelves
      .map(
        (y) =>
          box(x + 4, y + 8, w - 4, 12, 4, '#3f4a68', 0.25) +
          line(`M${x + 20} ${y + 6}v16M${x + w - 20} ${y + 6}v16`, '#8a5433', 7) +
          solid(`M${x - 6} ${y}h${w + 12}v12h${-w - 12}Z`, '#e0a86c', '#a56a3e', 0, 5)
      )
      .join('') +
    some(glass, inside) +
    some(cap, caps) +
    // This one moved in as well
    at(
      fx,
      fy,
      path('M-15-5V-32H15V-5Q15 0 10 0H-10Q-15 0-15-5Z', down('#a9e0ea', '#5fb4cf')) +
        path('M-4-24C6-26 11-19 11-15C11-10 4-6-4-8L-12-3L-10-15L-12-27Z', '#f58a3c') +
        oval(5, -17, 2.2, 2.4, '#22304c') +
        path('M-12-42Q-17-40-17-33V-5Q-17 2-10 2H10Q17 2 17-5V-33Q17-40 12-42Z', '#e9f8f6', 0.25) +
        line('M-12-43H12', '#e9f8f6', 4, 0.8)
    )
  );
}

/** What the boiler likes to eat. */
function coal(k, plan) {
  const { path, line, solid } = k;
  const [x, y] = plan.coal;
  return (
    k.shadow(x, y, 74, 11) +
    path(`M${x - 44} ${y - 58}q4-20 18-16q6-14 20-8q14-10 24 4q18-4 22 20Z`, '#3a4258') +
    line(`M${x - 28} ${y - 64}l8-6M${x - 2} ${y - 72}l9-3M${x + 22} ${y - 64}l7-2`, '#7f8cae', 4) +
    line(`M${x + 14} ${y - 60}L${x + 62} ${y - 128}`, '#a56a3e', 8) +
    line(`M${x + 54} ${y - 133}l17 11`, '#a56a3e', 8) +
    solid(
      `M${x - 50} ${y - 62}h104l-13 58q-1 4-6 4h-66q-5 0-6-4Z`,
      '#c98a4c',
      '#8a5433',
      6,
      2,
      line(`M${x - 60} ${y - 40}h130`, '#e8b46c', 6)
    ) +
    line(`M${x - 48} ${y - 62}h100`, '#eebb7c', 7)
  );
}

export const place = {
  ms: 12000,
  wide: true,
  draw(t, scope, { night = false, wide = false } = {}) {
    const k = brushes(scope, night);
    const { halo, under, box, glow, at, path, down } = k;
    const plan = plans[wide ? 'wide' : 'square'];
    const { left, top, width } = plan;
    const [lx, ly] = plan.lamp;
    const [bx, by, size] = plan.boiler;
    const [wx, wy, wa, wb] = plan.window;
    const [cx, cy, cs] = plan.chair;
    const fire = by - 112 * size;
    const flicker = 1 + 0.04 * Math.sin(tau * 5 * t);
    const light = night
      ? halo(
          lx,
          ly + 40,
          420,
          330,
          ['#ffd892', 0.75],
          ['#e8a868', 0.4, 0.3],
          ['#8a7f8c', 0.16, 0.65]
        ) +
        halo(
          bx,
          fire,
          430 * flicker,
          330 * flicker,
          ['#ff9a4a', 0.75],
          ['#e8724a', 0.36, 0.4],
          ['#a0506a', 0.14, 0.7]
        )
      : halo(wx, wy + 60, 360, 320, ['#fffbe6', 0.7]) +
        halo(bx, fire, 330 * flicker, 270 * flicker, ['#ffb877', 0.55]);
    const beam = (more) =>
      `M${wx - wa - more} ${wy + wb}H${wx + wa + more}L${wx + wa + 90 + 2 * more} 835H${wx - wa - 10 - 2 * more}Z`;
    const air = night ? '#7f9bff' : '#fff6d0';
    const fallen = under(false, () =>
      [0, 10, 20]
        .map((m) => path(beam(m), down([air, 0, night ? 0.05 : 0.24], [air, 1, 0])))
        .join('')
    );
    const warm = halo(
      bx,
      792,
      260 * flicker,
      52,
      ['#ffb060', night ? 0.8 : 0.5],
      ['#ff8a4a', night ? 0.35 : 0.18, 0.5]
    );
    const art =
      vaulted(k, plan) +
      under(false, () =>
        box(
          left,
          top,
          width,
          910 - top,
          0,
          glow(['#0b1a33', 0.5, 0], [night ? '#0b1a33' : '#5f9cc0', 1, night ? 0.5 : 0.2])
        )
      ) +
      light +
      windowed(k, plan, t) +
      fallen +
      under(0.5, () => washing(k, plan)) +
      under(0.4, () => preserves(k, plan) + coal(k, plan)) +
      under('#efd9c8', () => dial(k, plan)) +
      boiler(k, plan, t) +
      warm +
      under(0.45, () => rug(k, plan)) +
      under(false, () => at(cx, cy, armchair(k), 0, cs)) +
      under(0.6, () => crate(k, plan, t) + slippers(k, plan)) +
      lamp(k, plan);
    return `<g stroke-linecap="round" stroke-linejoin="round">${k.defs()}${art}</g>`;
  },
};
