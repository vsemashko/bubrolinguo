import type { Glyph } from '../../../ui/Key';
import type { Gap, Word } from '../../vocabulary.ts';
import { noun, other, verb } from './make.ts';

export const vocabulary: Word[] = [
  noun(
    'przepis',
    'рецепт блюда',
    'a recipe',
    'W *przepisie* Szarlotki jest tylko jedno zdanie: „Dodawaj, aż będzie dobrze”.'
  ),
  noun(
    'składnik',
    'ингредиент',
    'an ingredient',
    'Do tej zupy potrzebny jest jeszcze jeden *składnik*: ktoś, kto ją ugotuje.',
    { like: ['przyprawa'] }
  ),
  noun(
    'przyprawa',
    'приправа, специя',
    'a spice, a seasoning',
    'Dzejson dodaje do kurczaka tylko jedną *przyprawę*: więcej kurczaka.'
  ),
  verb(
    'kroić',
    'резать (хлеб, овощи)',
    'to cut, to slice',
    'Zawsze *kroję* cebulę przy smutnym filmie, żeby nie marnować łez.',
    { pair: 'pokroić', also: ['krajać', 'ciąć'] }
  ),
  verb(
    'smażyć',
    'жарить на сковороде',
    'to fry',
    'Kiedy pan Rudek *smaży* rybę, wie o tym cała kamienica.',
    { pair: 'usmażyć' }
  ),
  verb(
    'spróbować',
    'попробовать',
    'to try, to taste',
    '*Spróbuj* tej zupy i powiedz prawdę, ale delikatnie.',
    { pair: 'próbować', like: ['smakować'] }
  ),
  verb(
    'smakować',
    'быть вкусным',
    'to taste good',
    'Naleśniki bardzo mi *smakowały*, zwłaszcza te z twojego talerza.',
    { pair: 'posmakować' }
  ),
  verb(
    'najeść się',
    'наесться',
    'to eat one’s fill',
    'U babci *najadłam się* na cały tydzień, a potem usłyszałam: „To teraz obiad”.',
    { pair: 'najadać się' }
  ),
  other('świeży', 'свежий', 'fresh', 'Te bułki były *świeże*, kiedy stanąłem w kolejce.'),
  other(
    'ostry',
    'острый',
    'spicy, sharp',
    'Karolina zamówiła *ostrą* zupę i od kwadransa nic nie mówi.',
    { also: ['pikantny'] }
  ),
  other(
    'kwaśny',
    'кислый',
    'sour',
    'Cytryna była taka *kwaśna*, że pan Rudek prawie się uśmiechnął.'
  ),
  noun(
    'przekąska',
    'закуска, перекус',
    'a snack',
    'Na *przekąskę* Dzejson zjada to, co inni jedzą na obiad.',
    { like: ['posiłek'] }
  ),
  noun(
    'posiłek',
    'приём пищи',
    'a meal',
    'Śniadanie to najważniejszy *posiłek* dnia, więc Teodor ma w kalendarzu dwa.'
  ),
  noun(
    'napiwek',
    'чаевые',
    'a tip for a waiter',
    'Dzejson dostał *napiwek* od klienta, który jeszcze nie spojrzał w lustro.'
  ),
  noun(
    'patelnia',
    'сковорода',
    'a frying pan',
    'Na tej *patelni* nic się nie przypala, bo nikt na niej nie smaży.'
  ),
  noun(
    'garnek',
    'кастрюля',
    'a pot, a saucepan',
    'Zupy było tak dużo, że zabrakło nam *garnków*, a potem sąsiadów.'
  ),
];

export const gaps: Record<string, Gap> = {
  przepis: ['Znalazłam ___ na sernik bez sera, bez cukru i bez sensu.', 'przepis | peron | czynsz'],
  składnik: [
    'Do tego ciasta potrzebne są tylko trzy ___: mąka, jajka i cierpliwość.',
    'składniki | perony | sufity',
  ],
  przyprawa: [
    'Ta zupa smakuje jak deszcz. Dodaj soli i jakiejś ostrej ___.',
    'przyprawy | kołysanki | walizki',
  ],
  kroić: [
    'Kto tak grubo ___ chleb? Ta kanapka nie mieści mi się w ustach.',
    'kroi | podlewa | zatrudnia',
  ],
  smażyć: [
    'Naleśniki ___ się na patelni, panie profesorze, a nie na kaloryferze.',
    'smaży | strzyże | zatrudnia',
  ],
  spróbować: [
    'Zanim powiesz, że nie lubisz śledzi, ___ przynajmniej jednego.',
    'spróbuj | ścisz | podłącz',
  ],
  smakować: ['Mówisz, że zupa ci ___, a podlewasz nią kwiaty.', 'smakuje | dzwoni | puka'],
  'najeść się': [
    'Weź jeszcze trochę, bo jednym pierogiem się nie ___. Dziesięcioma zresztą też nie.',
    'najesz | wyprowadzisz | rozłączysz',
  ],
  świeży: [
    'Ten chleb jest ___, jeszcze ciepły. Dlatego do domu przyniosłem tylko połowę.',
    'świeży | nieczynny | umeblowany',
  ],
  ostry: [
    'Ten sos jest tak ___, że po jednej łyżce wypiłem cały dzbanek wody.',
    'ostry | aktualny | samotny',
  ],
  kwaśny: [
    'Te jabłka są okropnie ___. Zjem je dopiero w cieście i z cukrem.',
    'kwaśne | uprzejme | zajęte',
  ],
  przekąska: [
    'Orzechy to idealna ___ do filmu, jeśli nikt obok nie słucha dialogów.',
    'przekąska | gorączka | usterka',
  ],
  posiłek: [
    'Dzejson jada pięć ___ dziennie, a pomiędzy nimi tylko trochę podjada.',
    'posiłków | sufitów | wniosków',
  ],
  napiwek: [
    'Kelner sześć razy zbierał nasze widelce z podłogi, więc zostawiliśmy mu duży ___.',
    'napiwek | nocleg | peron',
  ],
  patelnia: [
    'Rozgrzej olej na ___, wrzuć cebulę i otwórz okno, zanim włączy się alarm.',
    'patelni | walizce | recepcie',
  ],
  garnek: [
    'Nalej wody do ___, wrzuć makaron i tym razem nie idź pod prysznic.',
    'garnka | plakatu | wniosku',
  ],
};

export const signs: Record<string, Glyph> = {
  przepis: 'bookmarks',
  składnik: 'nutrition',
  przyprawa: 'color-palette',
  kroić: 'grid',
  smażyć: 'flame',
  spróbować: 'ice-cream',
  smakować: 'pizza',
  'najeść się': 'battery-full',
  świeży: 'fish',
  ostry: 'triangle',
  kwaśny: 'flask',
  przekąska: 'fast-food',
  posiłek: 'restaurant',
  napiwek: 'cafe',
  patelnia: 'egg',
  garnek: 'color-fill',
};
