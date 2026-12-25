import { bi, type Label } from '../../concert/schema.ts';
import type { Topic } from '../course.ts';
import type { Word } from '../vocabulary.ts';
import { pages } from './dictionary/index.ts';
import { forms } from './forms.ts';
import { gaps, words as gapWords } from './gaps.ts';
import { vocabulary } from './vocabulary.ts';
import { words } from './words.ts';

/**
 * Words for one part of life. Most of them come from the units, also from those that lie ahead. A
 * word may be in several themes.
 */
export type Theme = {
  id: string;
  title: Label;
  /** The word whose living picture stands for the theme. */
  cover: string;
  words: string[];
};

const [health, travel, work, shopping, office] = vocabulary.map((list) => list.map((w) => w.pl));

export const themes: Theme[] = [
  {
    id: 'health',
    title: bi('Здоровье', 'Health'),
    cover: 'gorączka',
    words: ['gorączka', 'wizyta', ...health, 'odpocząć', 'zasnąć'],
  },
  {
    id: 'travel',
    title: bi('Путешествия', 'Travel'),
    cover: 'walizka',
    words: ['walizka', ...travel, 'opóźnienie', 'zdążyć', 'urlop'],
  },
  {
    id: 'work',
    title: bi('Работа', 'Work'),
    cover: 'zebranie',
    words: [
      ...['zebranie', 'zajęty', 'termin', ...work, 'umowa', 'podpisać'],
      ...['grafik', 'dyżur', 'wykład', 'segregator', 'urlop'],
    ],
  },
  {
    id: 'shopping',
    title: bi('Покупки', 'Shopping'),
    cover: 'wybierać',
    words: [
      ...['wybierać', ...shopping, 'oferta', 'za darmo', 'kolejka'],
      ...['oddać', 'po połowie', 'zamknięty', 'nieczynny', 'cukiernia'],
    ],
  },
  {
    id: 'office',
    title: bi('Документы и учреждения', 'Paperwork'),
    cover: 'segregator',
    words: [
      ...['segregator', ...office, 'umowa', 'podpisać'],
      ...['zgłosić', 'termin', 'ogłoszenie', 'kolejka'],
    ],
  },
  {
    id: 'leisure',
    title: bi('Свободное время', 'Free time'),
    cover: 'mecz',
    words: [
      ...['mecz', 'turniej', 'szachy', 'plakat', 'na żywo', 'zapisać się', 'próba'],
      ...[
        'zaproszenie',
        'ślub',
        'chętnie bym',
        'plany',
        'odpocząć',
        'urlop',
        'cukiernia',
        'pączek',
      ],
    ],
  },
  {
    id: 'time',
    title: bi('Встречи и время', 'Meetings and time'),
    cover: 'kwadrans',
    words: [
      ...['kwadrans', 'termin', 'inny termin', 'okienko', 'pasować', 'zajęty', 'najwcześniej'],
      ...['wcisnąć', 'przełożyć', 'przesunąć', 'odwołać', 'coś mi wypadło', 'aktualny'],
      ...['nieaktualny', 'punktualnie', 'zdążyć', 'opóźnienie', 'dopiero', 'jeszcze', 'już'],
      ...['pojutrze', 'najbliższy', 'innym razem', 'nie dam rady', 'ominie mnie'],
    ],
  },
  {
    id: 'talk',
    title: bi('Понять друг друга', 'Getting along'),
    cover: 'nieporozumienie',
    words: [
      ...['nieporozumienie', 'mieć na myśli', 'chodzi mi o', 'czyli', 'dobrze rozumiem, że'],
      ...['przesłyszeć się', 'powtórzyć', 'upewnić się', 'wiadomość', 'rozmawiać', 'żartować'],
      ...['odmawiać', 'wymówka', 'obrażać się', 'dogadać się', 'umówić się, że', 'prośba'],
      ...['dzięki, że', 'podobno', 'skoro'],
    ],
  },
  {
    id: 'repairs',
    title: bi('Поломки и ремонт', 'Repairs'),
    cover: 'awaria',
    words: [
      ...['awaria', 'usterka', 'zepsuć się', 'naprawić', 'naprawa', 'działać', 'zgłosić'],
      ...['fachowiec', 'hydraulik', 'złota rączka', 'zadzwonić po', 'kran', 'rura', 'zawór'],
      ...['pokrętło', 'zakręcić', 'odkręcić', 'ciec', 'kapać', 'zalać', 'powódź', 'kaloryfer'],
      ...['piec', 'grzać', 'prąd', 'żarówka', 'latarka', 'ładować', 'podłączyć'],
      ...['śrubokręt', 'wiertarka', 'wiercić'],
    ],
  },
  {
    id: 'chores',
    title: bi('Уборка и быт', 'Housework'),
    cover: 'odkurzacz',
    words: [
      ...['odkurzacz', 'posprzątać', 'bałagan', 'zmywać', 'zlew', 'pranie', 'schnąć'],
      ...['wyschnąć', 'wytrzeć', 'wiadro', 'worek', 'wynieść', 'wyrzucić', 'podlać'],
      ...['suszarka', 'kapcie', 'na zmianę', 'kolej', 'za mnie', 'zamienić się'],
    ],
  },
  {
    id: 'renting',
    title: bi('Жильё и аренда', 'Renting a home'),
    cover: 'kamienica',
    words: [
      ...['kamienica', 'wynajmować', 'umowa', 'podpisać', 'właściciel', 'lokator', 'czynsz'],
      ...['kaucja', 'oddać', 'szkoda', 'ogłoszenie', 'umeblowany', 'przytulny'],
      ...['wprowadzić się', 'wyprowadzać się', 'piętro', 'klatka schodowa', 'piwnica', 'domofon'],
    ],
  },
  {
    id: 'neighbours',
    title: bi('Соседи и шум', 'Neighbours and noise'),
    cover: 'hałas',
    words: [
      ...['hałas', 'cisza', 'cisza nocna', 'słychać', 'ciszej', 'ściszyć', 'puszczać'],
      ...['pukać', 'stukać', 'wiercić', 'wiertarka', 'szeptać', 'słuchawki', 'kołysanka'],
      ...['zasnąć', 'przeszkadzać', 'wstydzić się', 'uprzejmy', 'zwrócić uwagę'],
      ...['czy mógłby pan', 'przepraszam, że'],
    ],
  },
];

/**
 * The words that only the themes have, theme by theme, in the shape of a topic. It has no lessons,
 * so it is no part of the path.
 */
export const more: Topic = {
  id: 'themes',
  title: bi('Слова из тем', 'Words of the themes'),
  units: vocabulary.map((list, i) => ({
    id: themes[i].id,
    title: themes[i].title,
    goal: themes[i].title,
    lessons: [],
    expressions: {},
    reserve: [],
    vocabulary: list.map((w) => ({ ...w, gap: gaps[w.pl] })),
  })),
  words: { ...words, ...gapWords },
  pages,
  forms,
};

/** Everything that has words: the topics of the path, and the themes. */
export const books = (topics: Topic[]): Topic[] => [...topics, more];

/** The words of a theme, in its order. */
export const wordsOf = <W extends Pick<Word, 'pl'>>({ words }: Pick<Theme, 'words'>, all: W[]) =>
  words.flatMap((pl) => all.find((w) => w.pl === pl) ?? []);
