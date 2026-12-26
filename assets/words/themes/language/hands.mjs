import { story } from '../phrases/stage.mjs';
import { cabinet, armchair } from '../everyday/furniture.mjs';
import { cat } from '../everyday/stage.mjs';
import { spoon } from '../everyday/kitchen.mjs';
import { carton } from './trail.mjs';

/** The paw follows a thing down to the table and lets go when it rests there. */
function put(s, object, size, flat = false) {
  const lower = s.ramp(s.t, 0.12, 0.58);
  const reach = s.hold(s.t, 0, 0.1, 0.61, 0.8);
  const visible = s.hold(s.t, 0, 0.08, 0.91, 1);
  const x = 246 + 57 * (1 - lower);
  const y = 95 + lower * (flat ? 141 : 85);
  return (
    s.table(262) +
    s.shadow(241, 266, 126, visible * (0.25 + 0.75 * lower)) +
    s.arrow(93, 92, 93, 222, { tone: 'pine', width: 15 }) +
    s.at(x, y, object, {
      angle: (flat ? 13 : -12) * (1 - lower),
      scale: size / 100,
      sy: flat ? 1 - 0.7 * lower : 1,
      opacity: visible,
    }) +
    s.hand(x + 64 + 304 * (1 - reach), y - 13 - 70 * (1 - reach), 105, {
      pose: 'grab',
      angle: -104,
      whose: 'rudek',
    }) +
    s.burst(251, 240, 125, s.span(s.t, 0.54, 0.75), {
      tone: 'gold',
      count: 6,
      from: 0.57,
      to: 1.43,
    })
  );
}

/** One hole and one button on either side of the seam. */
function jacket(s) {
  return (
    s.path('M48 375L63 121Q61 63 160 42Q232 13 320 42Q417 65 417 121L432 375Z', 'blue') +
    s.path('M239 363L232 96L301 29L334 64L312 87L344 104L262 214V363Z', '#294e87') +
    s.path('M240 363V105L307 19L329 56L300 79L332 93L258 190V363Z', 'sky') +
    s.path('M240 105L169 19L150 56L177 79L145 93L221 193V363H240Z', 'sky') +
    s.repeat(3, (i) => {
      const y = 142 + i * 83;
      const buttoned = s.hold(s.t, 0.05 + i * 0.15, 0.22 + i * 0.15, 0.79, 0.92);
      return (
        s.line(s.d`M227 ${y}h26`, 'navy', 10) +
        s.at(
          171 + 69 * buttoned,
          y,
          s.oval(3, 5, 24, 24, '#253764', 0.51) +
            s.oval(0, 0, 24, 24, 'gold') +
            s.oval(0, 0, 18, 18, 'orange') +
            s.line('M-7 0v.1M7 0v.1', 'navy', 7) +
            s.line('M-7 0H7', 'paper', 3),
          { angle: buttoned * 63 }
        )
      );
    })
  );
}

export function jar(s, x, y, scale, openness = 0) {
  return s.at(
    x,
    y,
    s.raised(
      'M-63-69Q-88-61-88-38V78Q-87 96-69 96H69Q88 95 88 78V-38Q88-61 63-69V-91H-63Z',
      'sky',
      8
    ) +
      s.box(0, 16, 154, 141, 16, 'red') +
      s.box(0, 13, 156, 74, 7, 'paper') +
      s.item('apple', 0, 17, 70) +
      s.line('M-66-36V50', '#fffcf6', 8, 0.72) +
      s.at(
        0,
        -95 - 52 * openness,
        s.raised(s.pill(0, 0, 165, 36, 9), 'gold', 6) +
          s.repeat(8, (i) => s.line(s.d`M${-65 + 18 * i} -8v15`, '#b4661c', 4)),
        { angle: -14 * openness }
      ),
    { scale }
  );
}

export const pictures = {
  położyć: story(
    'butter',
    (s) => put(s, s.item('glasses', 0, 0, 100, 0, { tone: 'sky' }), 229, true),
    0.44
  ),
  postawić: story(
    'sky',
    (s) => put(s, s.item('coffee', 0, 0, 100, 0, { tone: 'coral' }), 198),
    0.42
  ),
  powiesić: story(
    'mint',
    (s) => {
      const raised = s.accent;
      return (
        s.oval(226, 49, 10, 10, 'navy') +
        s.at(
          219,
          201 + 58 * (1 - raised),
          s.line('M-93-75L7-153L98-74', 'wood', 6) +
            s.raised(s.pill(0, 0, 250, 184, 9), 'wood', 8) +
            s.box(0, 0, 220, 157, 6, 'cream') +
            s.box(0, 0, 205, 139, 3, 'sky') +
            s.path('M-101 69L-40-29L9 35L51-8L102 69Z', 'teal') +
            s.oval(39, -38, 17, 17, 'gold'),
          { angle: 12 * (1 - raised) + 5 * s.shake(s.t, 0.31, 0.71, 2) }
        ) +
        s.hand(331 + 182 * s.late, 247 + 48 * (1 - raised), 93, {
          angle: -54,
          whose: 'profesor',
          pose: 'grab',
        })
      );
    },
    0.37
  ),
  trzymać: story(
    'lilac',
    (s) =>
      armchair(
        s,
        226,
        324,
        1.1,
        'plum',
        s.at(
          0,
          -97,
          s.oval(0, 0, 81, 47, 'teal') +
            s.oval(-45, 29, 30, 18, 'orange') +
            s.oval(41, 32, 28, 18, 'orange') +
            cat(s, s.t, -9, -64, 0.87, { blink: 1, angle: -12 + 3 * s.bob }) +
            s.line('M-51-9Q-57 15-18 17', 'orange', 22)
        )
      ) +
      s.at(
        267,
        220 + 4 * s.bob,
        s.item('remote', 0, -20, 139, 14) +
          s.line('M29-25Q42 2 15 13', 'orange', 28) +
          s.oval(6, 15, 29, 21, 'orange') +
          s.line('M-11 13l1 7M-2 12l1 8M9 10l2 9', '#964724', 4),
        { angle: 4 * s.wave }
      ) +
      s.zzz(139, 112, s.t, { side: -1, size: 24, tone: 'navy' })
  ),
  podnieść: story('peach', (s) => {
    const lift = s.accent;
    return (
      s.shadow(222, 299, 170, 1 - 0.6 * lift) +
      s.at(218, 305 - 89 * lift, cabinet(s, 0, 0, 0.74), { angle: -4 * lift }) +
      s.hand(221, 272 - 89 * lift, 129, { pose: 'open', whose: 'dzejson' }) +
      s.arrow(382, 270, 382, 101, { tone: 'red', width: 16 })
    );
  }),
  upuścić: story(
    'sky',
    (s) => {
      const u = s.span(s.t, 0.19, 0.68);
      const y = 103 + 185 * u * u;
      const visible = s.hold(s.t, 0, 0.12, 0.77, 0.94);
      return (
        s.shadow(231, 315, 144) +
        s.hand(176, 107, 99, { pose: 'open', angle: 94, whose: 'profesor' }) +
        s.at(264, y, s.box(0, 0, 194, 16, 8, 'steel') + s.box(0, 9, 153, 9, 5, 'navy'), {
          angle: u * 51,
          opacity: visible,
        }) +
        s.item('coffee', 278 + 81 * u, 69 + 195 * u * u, 102, u * 150, {
          opacity: visible,
        }) +
        s.motion(237, 106, 65, { angle: 86, tone: 'blue', opacity: u * visible }) +
        s.burst(272, 286, 62, s.span(s.t, 0.61, 0.83), { tone: 'coral' })
      );
    },
    0.51
  ),
  zdjąć: story('rose', (s) => {
    const lift = s.accent;
    const x = 212 + 74 * lift;
    return (
      s.oval(208, 371, 106, 82, 'teal') +
      s.portrait('bear', 'smile', 208, 255, 211) +
      s.item('hat', x, 156 - 71 * lift, 200, -12 * lift) +
      s.hand(x + 69, 148 - 71 * lift, 91, { pose: 'grab', angle: -104, whose: 'profesor' }) +
      s.arrow(78, 180, 83, 56, { width: 12, tone: 'wine' })
    );
  }),
  włożyć: story(
    'butter',
    (s) => {
      const u = s.ramp(s.t, 0.11, 0.73);
      const y = -175 + 175 * u - 86 * (1 - s.ramp(s.t, 0, 0.12));
      return (
        carton(s, 229, 226, 1.26, 1, s.item('key', 0, y, 117, 43 * u)) +
        s.hand(282, 212 + 1.26 * y - 265 * s.ramp(s.t, 0.48, 0.73), 92, {
          pose: 'grab',
          angle: 172,
          whose: 'karolina',
        }) +
        s.arrow(86, 62, 86, 170, { width: 14, tone: 'navy' })
      );
    },
    0.4
  ),
  wyjąć: story('lilac', (s) => {
    const lift = s.accent;
    return (
      s.shadow(229, 316, 156) +
      s.raised('M114 190H356L327 302Q243 324 141 302Z', 'navy', 8) +
      s.box(235, 227, 211, 26, 6, 'red') +
      s.oval(234, 177, 150, 30, 'navy') +
      s.oval(234, 178, 112, 20, '#21152f') +
      s.clip('M0 0H480V184H0Z', s.item('page', 235, 261 - 148 * lift, 155, -8 * lift)) +
      s.hand(263, 161 - 105 * lift, 92, { angle: -134, pose: 'grab', whose: 'szarlotka' }) +
      s.arrow(88, 144, 88, 49, { width: 13, tone: 'plum' }) +
      s.glint(335, 100)
    );
  }),
  przykryć: story(
    'mint',
    (s) => {
      const y = -178 + 304 * s.accent;
      return (
        s.shadow(234, 295, 181) +
        s.item('bike', 242, 214, 317) +
        s.at(
          240,
          y,
          s.raised(
            'M-196 146Q-177 95-165 23Q-132 20-76-28Q-11-34 34 3L89-29L144-24L192 141Q130 158 89 143L65 161Q-16 132-84 150L-106 144Z',
            'blue',
            8
          ) + s.line('M-139 106L-116 41M-95 122L-70 12M77 26Q74 73 100 101', '#c3e8ff', 9, 0.72),
          { opacity: s.hold(s.t, 0.07, 0.17, 0.82, 0.94) }
        ) +
        s.arrow(46, 45, 46, 149, { tone: 'pine', width: 11 })
      );
    },
    0.234
  ),
  owinąć: story(
    'sky',
    (s) =>
      s.snow(s.t, { count: 27 }) +
      s.portrait('rabbit', 'joy', 229, 171, 192) +
      s.at(323, 270, s.box(0, 0, 58, 138, 20, 'wine') + s.line('M-19 48H19', 'gold', 8), {
        angle: -24 + 12 * s.wave,
      }) +
      s.repeat(3, (i) =>
        s.at(
          226,
          288 - i * 33,
          s.raised(s.pill(0, 0, 232, 54, 23), i === 1 ? 'red' : 'coral', 6) +
            s.line('M-95-7h31', '#ffd09c', 6),
          {
            angle: i % 2 ? -6 : 6,
            sx: 0.07 + 0.93 * s.hold(s.t, 0.04 + i * 0.12, 0.21 + i * 0.12, 0.79, 0.95),
          }
        )
      )
  ),
  związać: story('butter', (s) => {
    const tie = s.accent;
    return (
      s.shadow(244, 306, 181) +
      s.item('box', 240, 212, 214) +
      s.box(241, 217, 23, 176, 3, 'red') +
      s.box(241, 214, 190, 20, 3, 'red') +
      s.both((d) =>
        s.at(
          240,
          129,
          s.line('M0 0Q-104-104-104-37Q-103-3 0 0L-46 43', 'coral', 20) +
            s.line('M-49-33Q-86-64-93-51', '#ffb394', 6),
          { scale: 0.26 + 0.78 * tie, sx: d, angle: 14 * d * (1 - tie) }
        )
      ) +
      s.oval(240, 128, 24, 18, 'red') +
      s.glint(228, 117)
    );
  }),
  połączyć: story(
    'peach',
    (s) => {
      const half = 78 * (1 - s.accent);
      const joint = 'M226 81V147C302 105 304 242 226 202V269';
      return (
        s.shadow(241, 276, 197) +
        s.at(
          -half,
          0,
          s.raised(joint + 'H89V81Z', 'teal', 8) + s.line('M105 102h40', '#fffadb', 8)
        ) +
        s.at(
          half + 5,
          0,
          s.raised(joint + 'H372V81Z', 'coral', 8) + s.line('M246 102h39', '#fffadb', 8)
        ) +
        s.glint(231, 137, 19) +
        s.burst(233, 176, 139, s.span(s.t, 0.28, 0.53), { tone: 'gold' })
      );
    },
    0.245
  ),
  podzielić: story(
    'mint',
    (s) =>
      s.table(266) +
      s.shadow(239, 279, 182) +
      s.both((d) =>
        s.at(
          240 + d * (3 + 55 * s.accent),
          171,
          s.clip(d < 0 ? 'M-150-150H0V150H-150Z' : 'M0-150H150V150H0Z', s.item('pizza', 0, 0, 224)),
          { angle: d * s.accent * 6 }
        )
      ) +
      s.arrow(222, 58, 119, 58, { tone: 'pine', width: 10 }) +
      s.arrow(260, 58, 364, 58, { tone: 'pine', width: 10 })
  ),
  podrzeć: story(
    'sky',
    (s) =>
      s.both((d) =>
        s.at(
          231 + d * 56 * s.accent,
          172,
          s.clip(
            d < 0
              ? 'M-126-138H19L-12-66L11-32L-9 13L9 50L-6 129H-126Z'
              : 'M122-138H19L-12-66L11-32L-9 13L9 50L-6 129H122Z',
            s.item('report', 0, 0, 251)
          ),
          { angle: 12 * d * s.accent }
        )
      ) + s.item('bolt', 233, 148, 80, 5 * s.bob)
  ),
  dotknąć: story(
    'butter',
    (s) => {
      const wet = s.hold(s.t, 0.31, 0.46, 0.88, 0.99);
      const y = 118 + 91 * s.hold(s.t, 0.06, 0.33, 0.44, 0.77);
      return (
        s.bench(239, 322, 315, { tone: 'teal' }) +
        s.hand(222, y, 125, { angle: 162, whose: 'profesor' }) +
        s.oval(222, y, 16, 9, 'teal', wet) +
        s.at(222, y + 25, s.item('drop', 0, 0, 42, 0, { tone: 'teal' }), { scale: wet }) +
        s.burst(227, 206, 47, s.span(s.t, 0.24, 0.52), { tone: 'gold' })
      );
    },
    0.65
  ),
  nacisnąć: story(
    'lilac',
    (s) => {
      const push = s.hold(s.t, 0.14, 0.29, 0.43, 0.65);
      return (
        s.shadow(219, 305, 172) +
        s.raised(s.pill(220, 245, 273, 104, 24), 'navy', 12) +
        s.oval(218, 216, 103, 34, '#1f1835') +
        s.box(218, 189 + 24 * push, 186, 63 - 29 * push, 25, 'red') +
        s.oval(218, 158 + 32 * push, 93, 33, 'coral') +
        s.line(s.d`M152 ${150 + 32 * push}q31-13 65-10`, '#ffd3ad', 9) +
        s.hand(223, 152 + 32 * push - 64 * (1 - push), 131, { angle: -150, whose: 'rudek' }) +
        s.burst(219, 167, 122, s.span(s.t, 0.23, 0.55), { tone: 'gold' })
      );
    },
    0.36
  ),
  pomachać: story(
    'sky',
    (s) =>
      s.hand(235 + 39 * s.bob, 68, 190, { pose: 'open', angle: 14 * s.bob, whose: 'szarlotka' }) +
      s.both((d) =>
        s.at(239, 176, s.line('M114-85Q158-46 164 5M156-110Q191-81 198-44', 'blue', 9, 0.8), {
          sx: d,
        })
      )
  ),
  wskazać: story(
    'rose',
    (s) =>
      s.table(276) +
      s.item('pear', 90, 205, 157) +
      s.item('apple', 236, 207, 167) +
      s.item('plum', 392, 223, 142) +
      s.hand(229, 112 + 17 * s.bob, 115, { angle: -137, whose: 'profesor' }) +
      s.glint(173, 162)
  ),
  nalać: story('mint', (s) => {
    const pour = s.accent;
    return (
      s.shadow(163, 314, 117) +
      s.raised('M72 131H247L223 302Q162 320 93 302Z', 'paper', 6, '#82b5c7') +
      s.path(
        s.d`M103 296L${98 - 14 * pour} ${273 - 96 * pour}Q166 ${259 - 96 * pour} ${217 + 13 * pour} ${273 - 96 * pour}L213 298Z`,
        'sky'
      ) +
      s.line('M111 162l10 71', '#ffffff', 8, 0.94) +
      s.line('M244 88Q181 86 180 201', '#59b8ea', 15, pour) +
      s.at(239, 86, s.item('bottle', 0, 94, 208, 0, { tone: 'teal' }), {
        angle: -101 + 36 * (1 - pour),
      })
    );
  }),
  stłuc: story('peach', (s) => {
    const split = s.accent;
    return (
      s.shadow(235, 294, 212) +
      s.both((d) =>
        s.at(
          237 + d * 49 * split,
          168 + 44 * split,
          s.clip(
            d < 0 ? 'M-160-120H0V120H-160Z' : 'M0-120H160V120H0Z',
            s.item('glasses', 0, 0, 279, 0, { tone: 'sky' })
          ),
          { angle: d * 22 * split }
        )
      ) +
      s.path('M215 227L242 268L201 265ZM264 261L288 245L274 222Z', 'sky', split) +
      s.item('bolt', 227, 92, 121, 11 * s.wave, { opacity: split })
    );
  }),
  zbudować: story(
    'sky',
    (s) => {
      const rows = ['coral', 'gold', 'teal'];
      return (
        s.shadow(239, 308, 194) +
        s.repeat(3, (row) =>
          s.repeat(4 - row, (i) => {
            const ready =
              row === 0 ? 1 : s.hold(s.t, 0.04 + 0.18 * row, 0.21 + 0.18 * row, 0.87, 1);
            return s.at(
              234 + 72 * (i - (3 - row) / 2),
              272 - 68 * row - 92 * (1 - ready),
              s.raised(s.pill(0, 0, 68, 62, 9), rows[row], 6) +
                s.line('M-23-18H-4', 'paper', 6, 0.8),
              { opacity: ready }
            );
          })
        ) +
        s.at(234, 73, s.raised('M-87 23L0-36L87 23Z', 'red', 6), { scale: s.late })
      );
    },
    0.68
  ),
  użyć: story(
    'butter',
    (s) =>
      s.shadow(177, 312, 158) +
      jar(s, 178, 209, 1, 0.34 * s.accent) +
      spoon(s, 244, 121, -104 - 11 * s.accent, 0.89) +
      s.glint(244, 110, 20)
  ),
  korzystać: story(
    'lilac',
    (s) =>
      armchair(
        s,
        243,
        317,
        1.21,
        'teal',
        cat(s, s.t, 1, -138, 0.79, { mood: 'joy', angle: 5 * s.wave })
      ) + s.heart(392, 100, 31 + 5 * s.wave, 'coral')
  ),
  zapiąć: story(
    'rose',
    (s) =>
      jacket(s) +
      s.hand(249, 202 + 79 * s.late, 110, { angle: -58, pose: 'grab', whose: 'profesor' }),
    0.48
  ),
  odłożyć: story(
    'night',
    (s) =>
      s.moon(74, 70, 37) +
      s.table(270) +
      s.item('book', 162, 211, 138, -10) +
      s.at(302, 103 + 135 * s.accent, s.item('phone', 0, 0, 165, 6, { mark: 'moon' }), {
        angle: 68 * s.accent,
        sy: 1 - 0.25 * s.accent,
      }) +
      s.hand(348 + 205 * s.late, 122 + 117 * s.accent, 89, {
        angle: -121,
        pose: 'grab',
        whose: 'rudek',
      }) +
      s.arrow(303, 63, 303, 143, { tone: 'gold', width: 12, grow: s.accent }),
    0.35
  ),
};
