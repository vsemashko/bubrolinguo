// Small signs: what a lesson is about, the tabs, and the word mark. Lesson signs have two tones of
// the colour around them. They are drawn on 40 × 40.
import { box, disc } from './brush.mjs';

const circle = (x, y, r, more) => `<circle cx="${x}" cy="${y}" r="${r}" ${more}/>`;
const path = (d, more = '') => `<path d="${d}"${more && ' ' + more}/>`;
/** The second tone. */
const soft = 'opacity=".5"';
const pen = (width, more = '') =>
  `fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more && ' ' + more}`;
/** Shapes with holes in them. */
const holes = (d, more = '') => path(d, 'fill-rule="evenodd"' + (more && ' ' + more));

const star =
  'M20 3.6C21.4 3.6 22.2 4.7 22.8 6L25.8 12.6L33 13.5C36.4 14 37.4 17 35 19.3L29.8 24.2L31.2 31.4C31.8 34.7 29 36.6 26.2 35L20 31.4L13.8 35C11 36.6 8.2 34.7 8.8 31.4L10.2 24.2L5 19.3C2.6 17 3.6 14 7 13.5L14.2 12.6L17.2 6C17.8 4.7 18.6 3.6 20 3.6Z';
const bubble =
  'M11 6H29Q36 6 36 13V21Q36 28 29 28H20L12 35Q10 36.4 10 34V28Q4 27.4 4 21V13Q4 6 11 6Z';

/** What a lesson is about. */
export const signs = {
  /** New expressions: something in the bubble shines. */
  mixed: holes(
    bubble + 'M20 8.4Q21.4 15.6 28.6 17Q21.4 18.4 20 25.6Q18.6 18.4 11.4 17Q18.6 15.6 20 8.4Z'
  ),
  story:
    path(
      'M21.4 10.4C25 7.4 30 6.4 35 6.8Q37 7 37 9V29Q37 31 35 30.9C30 30.5 25.6 31.4 21.4 34.4Z',
      soft
    ) + path('M18.6 10.4C15 7.4 10 6.4 5 6.8Q3 7 3 9V29Q3 31 5 30.9C10 30.5 14.4 31.4 18.6 34.4Z'),
  grammar: path(
    'M6 14.5Q6 11 9.5 11H14.4C12.2 6.4 14.8 3 18.4 3S24.6 6.4 22.4 11H27.5Q31 11 31 14.5V18.6C35.4 16.4 38.4 19.2 38.4 22.6S35.4 28.8 31 26.6V32.5Q31 36 27.5 36H22.8C24.6 31.6 22 29 18.8 29S13 31.6 14.8 36H9.5Q6 36 6 32.5V27.4C10 29 12.8 26.4 12.8 23.2S10 17.4 6 19Z'
  ),
  words:
    `<g transform="rotate(-14 14 21)">${path(box(5, 8, 12, 26, 4), soft)}</g>` +
    `<g transform="rotate(8 25 20)">${holes(box(14, 6, 21, 28, 4) + 'M24.5 25.4C16.6 20 20.2 13.4 24.5 17C28.8 13.4 32.4 20 24.5 25.4Z')}</g>`,
  radio:
    path('M11 13L27 4.4', pen(3, soft)) +
    holes(
      box(3, 12.6, 34, 22.4, 5.4) +
        disc(13.4, 23.8, 6.4) +
        box(24, 17.6, 9, 3.2, 1.6) +
        box(24, 26.4, 9, 3.2, 1.6)
    ) +
    circle(13.4, 23.8, 2.8, ''),
  review:
    path('M6.6 17.6A14 14 0 0 1 31 11.4M31.8 4.6V12.4H24', pen(4.6)) +
    path('M33.4 22.4A14 14 0 0 1 9 28.6M8.2 35.4V27.6H16', pen(4.6, soft)),
  cup:
    path(
      'M10.6 8.8H6.4C5 8.8 4.4 9.6 4.6 11C5.4 16.4 8 19 12.4 19.4M29.4 8.8H33.6C35 8.8 35.6 9.6 35.4 11C34.6 16.4 32 19 27.6 19.4',
      pen(3.4, soft)
    ) +
    path(
      'M9.6 6.6Q9.6 4 12.2 4H27.8Q30.4 4 30.4 6.6C30.4 17.6 28.4 23 22.6 25.2V29.6H26.4Q29.6 29.6 29.6 33V34.4Q29.6 36 28 36H12Q10.4 36 10.4 34.4V33Q10.4 29.6 13.6 29.6H17.4V25.2C11.6 23 9.6 17.6 9.6 6.6Z'
    ),
  speaking:
    path(box(13.6, 3, 12.8, 21, 6.4)) +
    path(
      'M7.4 18.6C7.4 26.2 12.6 30.4 20 30.4S32.6 26.2 32.6 18.6M20 30.4V36M13 36.4H27',
      pen(3.4, soft)
    ),
  writing:
    path('M7.2 25.6L25.4 7.4L32.6 14.6L14.4 32.8L6.6 35.2C5 35.7 4.3 35 4.8 33.4Z') +
    path('M27.6 5.2C29.4 3.4 31.4 3.2 33.2 5L35 6.8C36.8 8.6 36.6 10.6 34.8 12.4Z', soft),
  roleplay:
    path(
      'M17 15H32Q37 15 37 20V26Q37 31 32.4 31V35.4Q32.4 37 31 36L25 31H17Q12 31 12 26V20Q12 15 17 15Z',
      soft
    ) + path('M8 4H24Q29 4 29 9V15Q29 20 24 20H15L9 25Q7.6 26 7.6 24.4V20Q3 19.8 3 15V9Q3 4 8 4Z'),
  listen:
    path('M6.4 24V19.6C6.4 11.6 12.4 6 20 6S33.6 11.6 33.6 19.6V24', pen(4, soft)) +
    path(box(4, 20, 9.6, 14.6, 4.6) + box(26.4, 20, 9.6, 14.6, 4.6)),
  call:
    path('M27 17.6L34.4 13Q37 11.6 37 14.4V25.6Q37 28.4 34.4 27L27 22.4Z', soft) +
    path(box(3, 9.6, 23, 20.8, 6)),
  star: path(star),
  check: path('M9.4 21.4L16.8 28.6L31 12.4', pen(6)),
};

/** The road, practice and the dictionary. */
const tabs = {
  path:
    path('M2 37C2 32 14 33 20 29H29C31 33 38 32 38 37Z', 'fill="#dfc9a2"') +
    path(box(26, 6, 5, 10, 1.4), 'fill="#cf4638"') +
    path('M8 17H32V29.6Q32 32 29.6 32H10.4Q8 32 8 29.6Z', 'fill="#ffdf9e"') +
    path(
      'M18 4.4Q20 2.8 22 4.4L36.4 16.4Q38 18 36.6 19.4Q35.4 20.6 33.6 19.4L20 8.6L6.4 19.4Q4.6 20.6 3.4 19.4Q2 18 3.6 16.4Z',
      'fill="#f0694b"'
    ) +
    path('M20 8L31.4 17.2H8.6Z', 'fill="#f0694b"') +
    path('M11.4 32V24Q11.4 21.6 13.8 21.6H15.6Q18 21.6 18 24V32Z', 'fill="#8a4f2b"') +
    path(box(21.4, 21.2, 7.2, 6.4, 1.6), 'fill="#8cc5f2"'),
  practice:
    '<g transform="rotate(-32 20 20)">' +
    path(box(12, 17.4, 16, 5.2, 2), 'fill="#929fb0"') +
    path(box(0.6, 14.4, 5.4, 11.2, 2.4) + box(34, 14.4, 5.4, 11.2, 2.4), 'fill="#bd9ddd"') +
    path(box(5, 9, 8.6, 22, 3.6) + box(26.4, 9, 8.6, 22, 3.6), 'fill="#8c69bb"') +
    path(box(7, 11.6, 2.6, 11, 1.3) + box(28.4, 11.6, 2.6, 11, 1.3), 'fill="#bd9ddd"') +
    '</g>',
  words:
    path(box(5, 3.6, 30, 33, 5), 'fill="#2a848b"') +
    path('M9 29.4H33.4V33Q33.4 34.6 31.8 34.6H9.6Q7.4 34.6 7.4 32T9 29.4Z', 'fill="#fff3d6"') +
    path('M10 3.6H30Q35 3.6 35 8.6V29.4H9.8Q6.6 29.4 5 32V8.6Q5 3.6 10 3.6Z', 'fill="#42b0a9"') +
    path(box(11.4, 8.4, 18.4, 14.6, 3), 'fill="#ffe29a"') +
    path(
      'M11.4 19.4L16.6 14.8L20.8 18.6L24.4 15.6L29.8 20.4Q29.8 23 26.8 23H14.4Q11.4 23 11.4 20Z',
      'fill="#2f8f6e"'
    ) +
    circle(24.8, 12.4, 2, 'fill="#f0694b"'),
};
export const tab = (name) => tabs[name];

/** The word mark. A beaver stands in its second letter and holds on to it. Drawn on 330 × 72. */
const letters =
  'M8 22V57M8 45.5a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0' +
  'M44 36V46a11 11 0 0 0 22 0V36M66 46V57' +
  'M79 22V57M79 45.5a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0' +
  'M114 34V57M114 46C114 38 118 34 125 34' +
  'M130 45.5a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0' +
  'M165 22V51Q165 57 170 57' +
  'M181 35V57M181 24V24.1' +
  'M193 34V57M193 45a11 11 0 0 1 22 0V57' +
  'M227 45.5a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0M250 34V57.5a10.6 10.6 0 0 1-19.6 5.4' +
  'M264 34V46a11 11 0 0 0 22 0V34M286 46V57' +
  'M299 45.5a11.5 11.5 0 1 0 23 0a11.5 11.5 0 1 0-23 0';
export const mark =
  path(disc(39.6, 10.4, 5.4) + disc(70.4, 10.4, 5.4), 'fill="#8a4b27"') +
  path(disc(39.8, 11, 2.6) + disc(70.2, 11, 2.6), 'fill="#e8a273"') +
  path('M36 26C36 12 44 5 55 5S74 12 74 26S66 46 55 46S36 40 36 26Z', 'fill="#a8602f"') +
  path('M39 17C43 9 49 6.6 55 6.6C50 9 45 12.6 43 18.4Q40.6 20 39 17Z', 'fill="#c98350"') +
  path(
    'M43 31C43 25.6 48 23.4 55 23.4S67 25.6 67 31S62 39.4 55 39.4S43 36.4 43 31Z',
    'fill="#f3c79a"'
  ) +
  path('M50.8 35H59.2V41.6Q59.2 43.4 57.4 43.4H52.6Q50.8 43.4 50.8 41.6Z', 'fill="#fffdf6"') +
  path('M55 35.6V43', 'stroke="#d8c3a4" stroke-width="1.2" fill="none"') +
  path(disc(55, 26.4, 4.4, 3.1), 'fill="#3b2020"') +
  path(disc(46.4, 20, 2.7, 3) + disc(63.6, 20, 2.7, 3), 'fill="#33202a"') +
  path(disc(47.2, 18.9, 1) + disc(64.4, 18.9, 1), 'fill="#fff"') +
  path(letters, pen(7.2)) +
  path(disc(44, 35, 5.6, 4.6) + disc(66, 35, 5.6, 4.6), 'fill="#8a4b27"');
