import { bi, type Label } from '../../concert/schema.ts';
import type { Topic } from '../course.ts';
import type { Word } from '../vocabulary.ts';
import { also } from './also.ts';
import { pages } from './dictionary/index.ts';
import { forms } from './forms.ts';
import { often } from './often.ts';
import { parts } from './vocabulary.ts';
import { words } from './words.ts';

/** The shelves on which the themes stand. */
export const sections = [
  { id: 'everyday', title: bi('Быт', 'Everyday') },
  { id: 'people', title: bi('Люди', 'People') },
  { id: 'work', title: bi('Дела', 'Work') },
  { id: 'world', title: bi('Мир', 'World') },
  { id: 'culture', title: bi('Досуг', 'Leisure') },
  { id: 'core', title: bi('Основа речи', 'Core words') },
] as const;
export type Section = (typeof sections)[number]['id'];

/**
 * Words for one part of life, or a hundred of the most used ones. A word stands in every theme that
 * it fits, wherever it comes from: a unit, also one that lies ahead, another theme, or the hundreds.
 */
export type Theme = {
  id: string;
  /** The hundreds stand on no shelf. */
  section?: Section;
  title: Label;
  /** The word whose living picture stands for the theme. */
  cover: string;
  words: string[];
};

/** The words that a part brings itself. */
const own = (id: keyof typeof parts) => parts[id].vocabulary.map((w) => w.pl);

const written: Theme[] = [
  {
    id: 'food',
    section: 'everyday',
    title: bi('Еда и кухня', 'Food and cooking'),
    cover: 'pączek',
    words: ['pączek', ...own('food'), 'cukiernia', 'stygnąć', 'zmywać', 'zlew'],
  },
  {
    id: 'cafe',
    section: 'everyday',
    title: bi('Кафе и ресторан', 'Eating out'),
    cover: 'cukiernia',
    words: [
      'cukiernia',
      ...own('cafe'),
      'rachunek',
      'napiwek',
      'zarezerwować',
      'smakować',
      'przekąska',
      'pączek',
    ],
  },
  {
    id: 'shopping',
    section: 'everyday',
    title: bi('Покупки', 'Shopping'),
    cover: 'wybierać',
    words: [
      'wybierać',
      ...own('shopping'),
      'oferta',
      'za darmo',
      'kolejka',
      'oddać',
      'po połowie',
      'zamknięty',
      'nieczynny',
      'cukiernia',
    ],
  },
  {
    id: 'looks',
    section: 'everyday',
    title: bi('Одежда и внешность', 'Clothes and looks'),
    cover: 'strzyc',
    words: [
      'strzyc',
      ...own('looks'),
      'założyć',
      'przymierzyć',
      'rozmiar',
      'pasować',
      'suszarka',
      'kapcie',
    ],
  },
  {
    id: 'home',
    section: 'everyday',
    title: bi('Дом и мебель', 'Home and furniture'),
    cover: 'przytulny',
    words: [
      'przytulny',
      ...own('home'),
      'umeblowany',
      'sufit',
      'zlew',
      'kaloryfer',
      'żarówka',
      'prysznic',
      'kran',
    ],
  },
  {
    id: 'chores',
    section: 'everyday',
    title: bi('Уборка и быт', 'Housework'),
    cover: 'odkurzacz',
    words: [
      'odkurzacz',
      ...own('chores'),
      'posprzątać',
      'bałagan',
      'zmywać',
      'zlew',
      'pranie',
      'schnąć',
      'wyschnąć',
      'wytrzeć',
      'wiadro',
      'worek',
      'wynieść',
      'wyrzucić',
      'podlać',
      'suszarka',
      'kapcie',
      'na zmianę',
      'kolej',
      'za mnie',
      'zamienić się',
    ],
  },
  {
    id: 'repairs',
    section: 'everyday',
    title: bi('Поломки и ремонт', 'Repairs'),
    cover: 'awaria',
    words: [
      'awaria',
      ...own('repairs'),
      'usterka',
      'zepsuć się',
      'naprawić',
      'naprawa',
      'działać',
      'zgłosić',
      'fachowiec',
      'hydraulik',
      'złota rączka',
      'zadzwonić po',
      'kran',
      'rura',
      'zawór',
      'pokrętło',
      'zakręcić',
      'odkręcić',
      'ciec',
      'kapać',
      'zalać',
      'powódź',
      'kaloryfer',
      'piec',
      'grzać',
      'prąd',
      'żarówka',
      'latarka',
      'ładować',
      'podłączyć',
      'śrubokręt',
      'wiertarka',
      'wiercić',
    ],
  },
  {
    id: 'renting',
    section: 'everyday',
    title: bi('Жильё и аренда', 'Renting a home'),
    cover: 'kamienica',
    words: [
      'kamienica',
      ...own('renting'),
      'wynajmować',
      'umowa',
      'podpisać',
      'właściciel',
      'lokator',
      'czynsz',
      'kaucja',
      'oddać',
      'szkoda',
      'ogłoszenie',
      'umeblowany',
      'przytulny',
      'wprowadzić się',
      'wyprowadzać się',
      'piętro',
      'klatka schodowa',
      'piwnica',
      'domofon',
    ],
  },
  {
    id: 'neighbours',
    section: 'everyday',
    title: bi('Соседи и шум', 'Neighbours and noise'),
    cover: 'hałas',
    words: [
      'hałas',
      ...own('neighbours'),
      'cisza',
      'cisza nocna',
      'słychać',
      'ciszej',
      'ściszyć',
      'puszczać',
      'pukać',
      'stukać',
      'wiercić',
      'wiertarka',
      'szeptać',
      'słuchawki',
      'kołysanka',
      'zasnąć',
      'przeszkadzać',
      'wstydzić się',
      'uprzejmy',
      'zwrócić uwagę',
      'czy mógłby pan',
      'przepraszam, że',
    ],
  },
  {
    id: 'health',
    section: 'people',
    title: bi('Здоровье', 'Health'),
    cover: 'gorączka',
    words: ['gorączka', 'wizyta', ...own('health'), 'odpocząć', 'zasnąć'],
  },
  {
    id: 'body',
    section: 'people',
    title: bi('Тело', 'The body'),
    cover: 'prysznic',
    words: ['prysznic', ...own('body'), 'szeptać', 'odpocząć', 'zasnąć', 'strzyc'],
  },
  {
    id: 'family',
    section: 'people',
    title: bi('Семья и близкие', 'Family'),
    cover: 'ślub',
    words: ['ślub', ...own('family'), 'dogadać się', 'obrażać się', 'żegnać się', 'zaproszenie'],
  },
  {
    id: 'feelings',
    section: 'people',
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
    id: 'behaviour',
    section: 'people',
    title: bi('Поведение', 'Behaviour'),
    cover: 'uprzejmy',
    words: [
      'uprzejmy',
      ...own('behaviour'),
      'cierpliwy',
      'szczery',
      'uparty',
      'leniwy',
      'przeszkadzać',
      'obrażać się',
      'wstydzić się',
      'punktualnie',
    ],
  },
  {
    id: 'talk',
    section: 'people',
    title: bi('Понять друг друга', 'Getting along'),
    cover: 'nieporozumienie',
    words: [
      'nieporozumienie',
      ...own('talk'),
      'mieć na myśli',
      'chodzi mi o',
      'czyli',
      'dobrze rozumiem, że',
      'przesłyszeć się',
      'powtórzyć',
      'upewnić się',
      'wiadomość',
      'rozmawiać',
      'żartować',
      'odmawiać',
      'wymówka',
      'obrażać się',
      'dogadać się',
      'umówić się, że',
      'prośba',
      'dzięki, że',
      'podobno',
      'skoro',
    ],
  },
  {
    id: 'mind',
    section: 'people',
    title: bi('Мысли и мнения', 'Thoughts and opinions'),
    cover: 'upewnić się',
    words: [
      'upewnić się',
      ...own('mind'),
      'mieć na myśli',
      'dobrze rozumiem, że',
      'zapamiętać',
      'zapomnieć',
      'zasada',
    ],
  },
  {
    id: 'holidays',
    section: 'people',
    title: bi('Праздники и обычаи', 'Holidays and customs'),
    cover: 'zaproszenie',
    words: ['zaproszenie', ...own('holidays'), 'rocznica', 'ślub', 'żegnać się', 'urlop'],
  },
  {
    id: 'work',
    section: 'work',
    title: bi('Работа', 'Work'),
    cover: 'zebranie',
    words: [
      'zebranie',
      'zajęty',
      'termin',
      ...own('work'),
      'umowa',
      'podpisać',
      'grafik',
      'dyżur',
      'wykład',
      'segregator',
      'urlop',
    ],
  },
  {
    id: 'business',
    section: 'work',
    title: bi('Бизнес и экономика', 'Business'),
    cover: 'oferta',
    words: ['oferta', ...own('business'), 'umowa', 'podpisać', 'zebranie', 'termin', 'podatek'],
  },
  {
    id: 'money',
    section: 'work',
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
    id: 'office',
    section: 'work',
    title: bi('Документы и учреждения', 'Paperwork'),
    cover: 'segregator',
    words: [
      'segregator',
      ...own('office'),
      'umowa',
      'podpisać',
      'zgłosić',
      'termin',
      'ogłoszenie',
      'kolejka',
    ],
  },
  {
    id: 'study',
    section: 'work',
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
    id: 'science',
    section: 'work',
    title: bi('Наука и материалы', 'Science'),
    cover: 'żarówka',
    words: ['żarówka', ...own('science'), 'badanie', 'doświadczenie', 'prąd', 'wykład'],
  },
  {
    id: 'tech',
    section: 'work',
    title: bi('Телефон и интернет', 'Phone and internet'),
    cover: 'wiadomość',
    words: ['wiadomość', ...own('tech'), 'ładować', 'podłączyć', 'słuchawki', 'rozłączyć się'],
  },
  {
    id: 'goals',
    section: 'work',
    title: bi('Цели и успех', 'Goals'),
    cover: 'dać radę',
    words: ['dać radę', ...own('goals'), 'próba', 'spróbować', 'unikać', 'zdążyć'],
  },
  {
    id: 'city',
    section: 'world',
    title: bi('Город и транспорт', 'Getting around'),
    cover: 'opóźnienie',
    words: ['opóźnienie', ...own('city'), 'peron', 'przesiadka', 'zdążyć', 'przepuścić'],
  },
  {
    id: 'travel',
    section: 'world',
    title: bi('Путешествия', 'Travel'),
    cover: 'walizka',
    words: ['walizka', ...own('travel'), 'opóźnienie', 'zdążyć', 'urlop'],
  },
  {
    id: 'safety',
    section: 'world',
    title: bi('Безопасность', 'Safety'),
    cover: 'latarka',
    words: [
      'latarka',
      ...own('safety'),
      'zadzwonić po',
      'wypadek',
      'karetka',
      'zalać',
      'awaria',
      'na wszelki wypadek',
    ],
  },
  {
    id: 'places',
    section: 'world',
    title: bi('Где и куда', 'Where things are'),
    cover: 'sufit',
    words: ['sufit', ...own('places'), 'piętro', 'najbliższy', 'przejście', 'skręcić'],
  },
  {
    id: 'weather',
    section: 'world',
    title: bi('Погода и природа', 'Weather and nature'),
    cover: 'powódź',
    words: ['powódź', ...own('weather'), 'schnąć', 'wyschnąć', 'podlać'],
  },
  {
    id: 'animals',
    section: 'world',
    title: bi('Животные и растения', 'Animals and plants'),
    cover: 'podlać',
    words: ['podlać', ...own('animals'), 'komar', 'grzyb', 'liść'],
  },
  {
    id: 'ecology',
    section: 'world',
    title: bi('Экология', 'Ecology'),
    cover: 'worek',
    words: ['worek', ...own('ecology'), 'wyrzucić', 'opakowanie', 'kaucja', 'powódź'],
  },
  {
    id: 'leisure',
    section: 'culture',
    title: bi('Свободное время', 'Free time'),
    cover: 'mecz',
    words: [
      'mecz',
      ...own('leisure'),
      'turniej',
      'szachy',
      'plakat',
      'na żywo',
      'zapisać się',
      'próba',
      'zaproszenie',
      'ślub',
      'chętnie bym',
      'plany',
      'odpocząć',
      'urlop',
      'cukiernia',
      'pączek',
    ],
  },
  {
    id: 'sport',
    section: 'culture',
    title: bi('Спорт', 'Sport'),
    cover: 'turniej',
    words: ['turniej', ...own('sport'), 'mecz', 'szachy', 'ćwiczyć'],
  },
  {
    id: 'culture',
    section: 'culture',
    title: bi('Культура', 'Culture'),
    cover: 'plakat',
    words: ['plakat', ...own('culture'), 'próba', 'na żywo'],
  },
  {
    id: 'media',
    section: 'culture',
    title: bi('Новости и медиа', 'News and media'),
    cover: 'ogłoszenie',
    words: ['ogłoszenie', ...own('media'), 'wiadomość', 'nagrać', 'na żywo', 'aktualny', 'podobno'],
  },
  {
    id: 'society',
    section: 'culture',
    title: bi('Общество и право', 'Society and law'),
    cover: 'podpisać',
    words: ['podpisać', ...own('society'), 'umowa', 'zasada', 'obywatelstwo', 'podatek', 'granica'],
  },
  {
    id: 'time',
    section: 'core',
    title: bi('Встречи и время', 'Meetings and time'),
    cover: 'kwadrans',
    words: [
      'kwadrans',
      ...own('time'),
      'termin',
      'inny termin',
      'okienko',
      'pasować',
      'zajęty',
      'najwcześniej',
      'wcisnąć',
      'przełożyć',
      'przesunąć',
      'odwołać',
      'coś mi wypadło',
      'aktualny',
      'nieaktualny',
      'punktualnie',
      'zdążyć',
      'opóźnienie',
      'dopiero',
      'jeszcze',
      'już',
      'pojutrze',
      'najbliższy',
      'innym razem',
      'nie dam rady',
      'ominie mnie',
    ],
  },
  {
    id: 'links',
    section: 'core',
    title: bi('Слова-связки', 'Linking words'),
    cover: 'zanim',
    words: [
      'zanim',
      ...own('links'),
      'czyli',
      'skoro',
      'niestety',
      'w ogóle',
      'przy okazji',
      'specjalnie',
      'na wszelki wypadek',
    ],
  },
  {
    id: 'change',
    section: 'core',
    title: bi('Перемены и количество', 'Changes and amounts'),
    cover: 'różnica',
    words: [
      'różnica',
      ...own('change'),
      'zaczynać',
      'przestać',
      'naraz',
      'reszta',
      'stygnąć',
      'jedyny',
    ],
  },
  {
    id: 'motion',
    section: 'core',
    title: bi('Движение', 'Moving about'),
    cover: 'przepuścić',
    words: [
      'przepuścić',
      ...own('motion'),
      'skręcić',
      'wynieść',
      'wprowadzić się',
      'wyprowadzać się',
      'zdążyć',
    ],
  },
  {
    id: 'hands',
    section: 'core',
    title: bi('Действия руками', 'Things hands do'),
    cover: 'wcisnąć',
    words: [
      'wcisnąć',
      ...own('hands'),
      'otwierać',
      'zakręcić',
      'odkręcić',
      'przesunąć',
      'wytrzeć',
      'podłączyć',
      'stukać',
      'pukać',
    ],
  },
  {
    id: 'senses',
    section: 'core',
    title: bi('Видеть и слышать', 'Seeing and hearing'),
    cover: 'zauważyć',
    words: [
      'zauważyć',
      ...own('senses'),
      'słychać',
      'przesłyszeć się',
      'szeptać',
      'ciszej',
      'hałas',
      'cisza',
      'zasłaniać',
    ],
  },
  {
    id: 'qualities',
    section: 'core',
    title: bi('Какой он?', 'What is it like?'),
    cover: 'poważny',
    words: ['poważny', ...own('qualities'), 'jedyny', 'aktualny', 'zajęty', 'zamknięty', 'podobny'],
  },
];

/** Words in a file stand like this: 'jeden; dwa; trzy'. */
const listed = (text = '') => text.split(';').flatMap((word) => word.trim() || []);

/** First come the words a theme was written with, then the others that fit it, the most used first. */
export const themes: Theme[] = written.map((t) => ({
  ...t,
  words: [...t.words, ...listed(also[t.id])],
}));

/** One word of each hundred has a picture that tells it from the others. */
const covers = listed(`
  powinien; zaczynać; rozmawiać; otwierać; oddać; niestety; pasować; powtórzyć; właściciel;
  przeszkadzać; wyrzucić; naprawić; budowa; oferta; kolejka; cisza; zdążyć; odpocząć; owoc; zasnąć;
  wstydzić się; piec; zamienić się; piwnica; zamknięty; pranie; ładować; hałas; walizka; zalać
`);
const SIZE = 100;
/** The most used words, a hundred at a time. */
export const hundreds: Theme[] = covers.map((cover, i) => {
  const place = i * SIZE + 1 + '–' + (i + 1) * SIZE;
  return {
    id: 'often-' + String(i + 1).padStart(2, '0'),
    title: bi('Слова ' + place, 'Words ' + place),
    cover,
    words: often.slice(i * SIZE, (i + 1) * SIZE),
  };
});

const byId = new Map([...themes, ...hundreds].map((t) => [t.id, t]));
/** A theme or a hundred. */
export const themeById = (id?: string) => byId.get(id ?? '');

const around = new Map<string, Theme[]>();
for (const theme of byId.values())
  for (const pl of theme.words) around.set(pl, [...(around.get(pl) ?? []), theme]);
/** Every theme in which a word stands, and its hundred at the end. */
export const themesWith = (pl: string): Theme[] => around.get(pl) ?? [];

/** The themes on one shelf, or all of them. */
export const themesIn = (section?: Section) =>
  section ? themes.filter((t) => t.section === section) : themes;

/**
 * The words that no unit teaches, part by part, in the shape of a topic. It has no lessons, so it is
 * no part of the path.
 */
export const more: Topic = {
  id: 'themes',
  title: bi('Слова из тем', 'Words of the themes'),
  units: Object.entries(parts).map(([id, { vocabulary, gaps }]) => {
    const { title } = themeById(id)!;
    return {
      ...{ id, title, goal: title, lessons: [], expressions: {}, reserve: [] },
      vocabulary: vocabulary.map((w) => ({ ...w, gap: gaps[w.pl] })),
    };
  }),
  words,
  forms,
  later: async (part) => (await pages[part]()).entries,
};

/** Everything that has words: the topics of the path, and the themes. */
export const books = (topics: Topic[]): Topic[] => [...topics, more];

const named = new WeakMap<object, Map<string, unknown>>();
/** The words of a theme, in its order. */
export function wordsOf<W extends Pick<Word, 'pl'>>({ words }: Pick<Theme, 'words'>, all: W[]) {
  // There are many themes and thousands of words, so nobody goes through all of them each time.
  const names = (named.get(all) as Map<string, W>) ?? new Map(all.map((w) => [w.pl, w]));
  named.set(all, names);
  return words.flatMap((pl) => names.get(pl) ?? []);
}
