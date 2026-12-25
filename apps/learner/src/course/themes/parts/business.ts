import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'przedsiębiorca',
    'предприниматель',
    'an entrepreneur',
    'Jako *przedsiębiorca* Teodor sam ustala godziny pracy. Ustalił od szóstej do północy.'
  ),
  noun(
    'działalność',
    'деятельность, своё дело',
    'activity, a business',
    'Szarlotka rozważa własną *działalność*, bo sąsiedzi i tak ciągle coś u niej zamawiają.'
  ),
  noun(
    'faktura',
    'счёт-фактура',
    'an invoice',
    'Firma przysłała życzenia na święta, a w tej samej kopercie *fakturę*.',
    { like: ['rachunek'] }
  ),
  noun(
    'zysk',
    'прибыль',
    'a profit',
    'Cały *zysk* z kiermaszu poszedł na nowe krzesła do świetlicy.'
  ),
  noun(
    'strata',
    'убыток, потеря',
    'a loss',
    'Czekanie pół dnia na kuriera to *strata* czasu, chyba że ma się książkę.'
  ),
  noun(
    'konkurencja',
    'конкуренция, конкуренты',
    'competition, rivals',
    'Nasza *konkurencja* daje do kawy ciastko. To już jest wojna na okruchy.'
  ),
  noun(
    'rynek',
    'рынок сбыта; главная площадь',
    'a market; a main square',
    '*Rynek* parasoli rośnie błyskawicznie zawsze wtedy, kiedy zaczyna padać.'
  ),
  verb(
    'produkować',
    'производить, выпускать',
    'to produce',
    'Drukarnia miała *wyprodukować* tysiąc kalendarzy przed styczniem. Wyrobiła się na luty.',
    { pair: 'wyprodukować' }
  ),
  noun(
    'reklama',
    'реклама',
    'an advertisement',
    '*Reklama* obiecywała materac, na którym zaśnie każdy. Pan Rudek zasnął, zanim się skończyła.'
  ),
  verb(
    'negocjować',
    'вести переговоры, торговаться',
    'to negotiate',
    'Dzejson *negocjował* czynsz tak długo, że właściciel sam poprosił o przerwę.',
    { like: ['targować się'], pair: 'wynegocjować' }
  ),
  noun(
    'ryzyko',
    'риск',
    'a risk',
    '*Ryzyko*, że spotkanie się przedłuży, wynosi sto procent, jeśli ktoś ma slajdy.'
  ),
  verb(
    'ryzykować',
    'рисковать',
    'to take a risk',
    'Nie będę *ryzykować* i zjem deser od razu, zanim ktoś go zauważy.',
    { pair: 'zaryzykować' }
  ),
  noun(
    'gospodarka',
    'экономика, хозяйство страны',
    'the economy',
    'O *gospodarce* najpewniejszym głosem mówi ten, kto właśnie zgubił portfel.'
  ),
  noun(
    'dostawca',
    'поставщик, доставщик',
    'a supplier',
    '*Dostawca* obiecał, że będzie między ósmą a szesnastą, i dotrzymał słowa o szesnastej.'
  ),
  noun(
    'warunek',
    'условие',
    'a condition',
    'Mój jedyny *warunek*: zebranie ma się skończyć, zanim zamkną stołówkę.'
  ),
  noun(
    'branża',
    'отрасль, сфера деятельности',
    'an industry, a trade',
    'W naszej *branży* „na wczoraj” to zupełnie zwyczajny termin.'
  ),
  noun('usługa', 'услуга', 'a service', 'Myjnia ma nową *usługę*: za dopłatą nie puszczają radia.'),
  noun(
    'marka',
    'бренд, торговая марка',
    'a brand',
    'Dla nastolatka *marka* bluzy jest ważniejsza niż to, czy bluza jest czysta.'
  ),
  verb(
    'zbankrutować',
    'обанкротиться',
    'to go bankrupt',
    'Jeśli dalej będę zamawiać obiady do biura, *zbankrutuję* przed wypłatą.',
    { pair: 'bankrutować' }
  ),
];

export const gaps: Record<string, Gap> = {
  przedsiębiorca: [
    'Mój tata jest ___: ma własną firmę i sam pilnuje wszystkich terminów w urzędzie skarbowym.',
    'przedsiębiorcą | uczniem | listonoszem',
  ],
  działalność: [
    'Żeby wystawiać klientom faktury, mój brat zarejestrował własną ___ gospodarczą.',
    'działalność | politykę | sytuację',
  ],
  faktura: [
    'Kupiłem laptop na firmę i poprosiłem w sklepie o ___ z moim numerem NIP.',
    'fakturę | receptę | ulotkę',
  ],
  zysk: [
    'Zarobiliśmy więcej, niż wydaliśmy, więc w tym miesiącu wreszcie mamy ___.',
    'zysk | dług | kryzys',
  ],
  strata: [
    'Cały transport owoców zgnił po drodze. Dla hurtowni to ogromna ___.',
    'strata | zaleta | wygrana',
  ],
  konkurencja: [
    'Naprzeciwko otworzyli drugą piekarnię, więc mamy teraz ___ i musimy się bardziej starać.',
    'konkurencję | przerwę | ulgę',
  ],
  rynek: [
    'Nowy model telefonu trafi na ___ dopiero w marcu, więc na razie nie można go kupić.',
    'rynek | złom | strych',
  ],
  produkować: [
    'Ta fabryka ___ rowery: co godzinę z taśmy zjeżdża dwadzieścia zupełnie nowych.',
    'produkuje | naprawia | wypożycza',
  ],
  reklama: [
    'Film co chwilę przerywa ___ proszku do prania, więc znam już tę piosenkę na pamięć.',
    'reklama | recenzja | instrukcja',
  ],
  negocjować: [
    'Nie zgadzaj się od razu na pierwszą cenę, najpierw spróbuj ją ___.',
    'negocjować | zatwierdzić | przegapić',
  ],
  ryzyko: [
    'Jeśli zostawisz rower bez zapięcia pod dworcem, istnieje duże ___, że wrócisz pieszo.',
    'ryzyko | marzenie | wrażenie',
  ],
  ryzykować: [
    'Nie chcę ___, więc na lotnisko jadę aż trzy godziny przed odlotem.',
    'ryzykować | zdążyć | latać',
  ],
  gospodarka: [
    'Firmy zwalniają ludzi i coraz mniej produkują. Ekonomiści mówią, że ___ słabnie.',
    'gospodarka | wichura | pamięć',
  ],
  dostawca: [
    'Nasz ___ spóźnia się z mąką, więc piekarnia nie ma dziś z czego upiec chleba.',
    'dostawca | sprzątacz | fotograf',
  ],
  warunek: [
    'Możesz wziąć mój samochód pod jednym ___: oddasz go z pełnym bakiem.',
    'warunkiem | względem | kątem',
  ],
  branża: [
    'Od dziesięciu lat pracuję w ___ budowlanej: najpierw stawiałem domy, a teraz kieruję budową.',
    'branży | bibliotece | stołówce',
  ],
  usługa: [
    'Strzyżenie psów to nasza nowa ___. Kosztuje sto złotych, a trwa około godziny.',
    'usługa | pożyczka | potrawa',
  ],
  marka: [
    'Nie obchodzi mnie ___ butów. Mają być po prostu wygodne i nie przemakać.',
    'marka | wygoda | szczelność',
  ],
  zbankrutować: [
    'Sklep prawie nie miał klientów, a długi ciągle rosły, więc w końcu ___.',
    'zbankrutował | wyzdrowiał | rozkwitł',
  ],
};

export const signs: Record<string, Sign> = {
  przedsiębiorca: 'mdi:rocket-launch',
  działalność: 'mdi:storefront',
  faktura: 'mdi:invoice-text',
  zysk: 'mdi:chart-line',
  strata: 'mdi:trending-down',
  konkurencja: 'mdi:racing-helmet',
  rynek: 'mdi:store',
  produkować: 'mdi:cogs',
  reklama: 'mdi:advertisements',
  negocjować: 'mdi:comment-arrow-left',
  ryzyko: 'mdi:alert',
  ryzykować: 'mdi:parachute',
  gospodarka: 'mdi:finance',
  dostawca: 'mdi:truck',
  warunek: 'mdi:signature-text',
  branża: 'mdi:factory',
  usługa: 'mdi:room-service',
  marka: 'mdi:copyright',
  zbankrutować: 'mdi:store-clock',
};
