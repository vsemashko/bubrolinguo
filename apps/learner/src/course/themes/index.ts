import { bi, type Label } from '../../concert/schema.ts';
import type { Topic } from '../course.ts';
import type { Word } from '../vocabulary.ts';
import { pages } from './dictionary/index.ts';
import { forms } from './forms.ts';
import { parts } from './vocabulary.ts';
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

/** The words that a theme brings itself. */
const own = (id: keyof typeof parts) => parts[id].vocabulary.map((w) => w.pl);

export const themes: Theme[] = [
  {
    id: 'health',
    title: bi('Здоровье', 'Health'),
    cover: 'gorączka',
    words: ['gorączka', 'wizyta', ...own('health'), 'odpocząć', 'zasnąć'],
  },
  {
    id: 'travel',
    title: bi('Путешествия', 'Travel'),
    cover: 'walizka',
    words: ['walizka', ...own('travel'), 'opóźnienie', 'zdążyć', 'urlop'],
  },
  {
    id: 'food',
    title: bi('Еда и кухня', 'Food and cooking'),
    cover: 'pączek',
    words: ['pączek', ...own('food'), 'cukiernia', 'stygnąć', 'zmywać', 'zlew'],
  },
  {
    id: 'shopping',
    title: bi('Покупки', 'Shopping'),
    cover: 'wybierać',
    words: [
      ...['wybierać', ...own('shopping'), 'oferta', 'za darmo', 'kolejka'],
      ...['oddać', 'po połowie', 'zamknięty', 'nieczynny', 'cukiernia'],
    ],
  },
  {
    id: 'money',
    title: bi('Деньги и банк', 'Money'),
    cover: 'czynsz',
    words: [
      'czynsz',
      ...own('money'),
      'kaucja',
      'opłata',
      'podwyżka',
      'paragon',
      'za darmo',
      'po połowie',
    ],
  },
  {
    id: 'work',
    title: bi('Работа', 'Work'),
    cover: 'zebranie',
    words: [
      ...['zebranie', 'zajęty', 'termin', ...own('work'), 'umowa', 'podpisać'],
      ...['grafik', 'dyżur', 'wykład', 'segregator', 'urlop'],
    ],
  },
  {
    id: 'study',
    title: bi('Учёба', 'Learning'),
    cover: 'wykład',
    words: [
      'wykład',
      ...own('study'),
      'powtórzyć',
      'zapisać się',
      'szkolenie',
      'zasada',
      'różnica',
    ],
  },
  {
    id: 'office',
    title: bi('Документы и учреждения', 'Paperwork'),
    cover: 'segregator',
    words: [
      ...['segregator', ...own('office'), 'umowa', 'podpisać'],
      ...['zgłosić', 'termin', 'ogłoszenie', 'kolejka'],
    ],
  },
  {
    id: 'city',
    title: bi('Город и транспорт', 'Getting around'),
    cover: 'opóźnienie',
    words: ['opóźnienie', ...own('city'), 'peron', 'przesiadka', 'zdążyć', 'przepuścić'],
  },
  {
    id: 'tech',
    title: bi('Телефон и интернет', 'Phone and internet'),
    cover: 'wiadomość',
    words: ['wiadomość', ...own('tech'), 'ładować', 'podłączyć', 'słuchawki', 'rozłączyć się'],
  },
  {
    id: 'family',
    title: bi('Семья и близкие', 'Family'),
    cover: 'ślub',
    words: ['ślub', ...own('family'), 'dogadać się', 'obrażać się', 'żegnać się', 'zaproszenie'],
  },
  {
    id: 'feelings',
    title: bi('Чувства и характер', 'Feelings and character'),
    cover: 'samotny',
    words: [
      'samotny',
      ...own('feelings'),
      'poważny',
      'uprzejmy',
      'wstydzić się',
      'obrażać się',
      'żartować',
    ],
  },
  {
    id: 'weather',
    title: bi('Погода и природа', 'Weather and nature'),
    cover: 'powódź',
    words: ['powódź', ...own('weather'), 'schnąć', 'wyschnąć', 'podlać'],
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
  units: Object.entries(parts).map(([id, { vocabulary, gaps }]) => {
    const { title } = themes.find((t) => t.id === id)!;
    return {
      ...{ id, title, goal: title, lessons: [], expressions: {}, reserve: [] },
      vocabulary: vocabulary.map((w) => ({ ...w, gap: gaps[w.pl] })),
    };
  }),
  words,
  pages,
  forms,
};

/** Everything that has words: the topics of the path, and the themes. */
export const books = (topics: Topic[]): Topic[] => [...topics, more];

/** The words of a theme, in its order. */
export const wordsOf = <W extends Pick<Word, 'pl'>>({ words }: Pick<Theme, 'words'>, all: W[]) =>
  words.flatMap((pl) => all.find((w) => w.pl === pl) ?? []);
