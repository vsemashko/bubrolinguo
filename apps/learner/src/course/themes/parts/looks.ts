import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'płaszcz',
    'пальто',
    'a coat',
    'Profesor wyszedł z wykładu w cudzym *płaszczu* i zdziwił się, że rękawy urosły.'
  ),
  noun(
    'rękawiczka',
    'перчатка',
    'a glove',
    'Zgubiona *rękawiczka* znalazła się po tygodniu w zamrażarce, cała i zdrowa.'
  ),
  noun(
    'bielizna',
    'нижнее бельё',
    'underwear',
    'W sklepie z *bielizną* Teodor zapytał o instrukcję i tabelę rozmiarów.'
  ),
  noun(
    'garnitur',
    'мужской костюм',
    'a suit',
    'Dzejson ledwo mieści się w *garniturze* i na weselu tańczy bardzo ostrożnie.'
  ),
  noun(
    'kieszeń',
    'карман',
    'a pocket',
    'W *kieszeni* starej kurtki znalazłam dwadzieścia złotych i od razu poczułam się bogata.'
  ),
  noun(
    'guzik',
    'пуговица',
    'a button',
    'Przy obiedzie u babci *guzik* od spodni poddał się po drugim kotlecie.'
  ),
  noun(
    'pasek',
    'ремень, пояс',
    'a belt',
    'Pan Rudek poluzował *pasek* o jedną dziurkę i uznał obiad za udany.'
  ),
  noun(
    'obcas',
    'каблук',
    'a heel (of a shoe)',
    'Bociana weszła na scenę na wysokich *obcasach*, a zeszła boso i z dużo lepszym humorem.'
  ),
  noun(
    'spódnica',
    'юбка',
    'a skirt',
    'Karolina kupiła *spódnicę* do kostek i teraz wchodzi po schodach jak królowa.'
  ),
  noun(
    'plama',
    'пятно',
    'a stain',
    '*Plama* po jagodach wytrzymała trzy prania i chyba zostanie już w rodzinie.'
  ),
  verb(
    'przyszyć',
    'пришить',
    'to sew on',
    'Profesor próbował *przyszyć* guzik i przyszył koszulę do własnych spodni.',
    { pair: 'przyszywać' }
  ),
  verb(
    'przebrać się',
    'переодеться',
    'to get changed',
    'Po pracy muszę się *przebrać* w dres, inaczej mózg nie wierzy, że to koniec.',
    { pair: 'przebierać się' }
  ),
  other(
    'modny',
    'модный',
    'fashionable',
    'Dziadek nosi te okulary tak długo, że znowu są *modne*.'
  ),
  other(
    'luźny',
    'свободный, не в обтяжку',
    'loose',
    'Na lot włożyłam *luźny* sweter, w którym zmieściłaby się jeszcze druga pasażerka.',
    { like: ['przestronny'] }
  ),
  other(
    'ciasny',
    'тесный',
    'tight, cramped',
    'Buty były *ciasne*, ale tak ładne, że cierpiałam z uśmiechem do północy.'
  ),
  other(
    'w kratkę',
    'в клетку (узор)',
    'checked',
    'Pan Rudek w koszuli *w kratkę* zasnął na kocu w kratkę i nikt go nie znalazł.'
  ),
  noun(
    'fryzura',
    'причёска',
    'a hairstyle',
    'Karolina ma nową *fryzurę*, a w radiu i tak wszyscy chwalą tylko głos.'
  ),
  noun(
    'broda',
    'борода',
    'a beard',
    'Profesor zapuścił *brodę*, bo przez całą sesję nie miał czasu się ogolić.'
  ),
  noun('wąsy', 'усы', 'a moustache', 'Pan Rudek chrapie tak, że aż mu się *wąsy* podnoszą.'),
  noun(
    'okulary',
    'очки (для глаз)',
    'glasses',
    'Profesor szukał *okularów* w lodówce, mając je cały czas na nosie.'
  ),
  noun(
    'biżuteria',
    'украшения (на себе)',
    'jewellery',
    'Bociana ma na scenie tyle *biżuterii*, że przy ukłonie słychać dzwonki.'
  ),
  other(
    'szczupły',
    'стройный, худощавый',
    'slim',
    'Na zdjęciu jestem *szczupła*, więc to właśnie ono wisi w przedpokoju.'
  ),
  verb(
    'golić się',
    'бриться',
    'to shave',
    'Profesor *goli się* z książką w ręku i czasem kończy na jednym policzku.',
    { pair: 'ogolić się' }
  ),
  noun(
    'wygląd',
    'внешний вид, внешность',
    'appearance',
    'Sernik może i opadł, ale smakiem nadrabia to, czego mu brakuje w *wyglądzie*.'
  ),
  noun(
    'rękaw',
    'рукав',
    'a sleeve',
    'Magik pokazał puste *rękawy*, a potem z jednego wyszedł królik i ziewnął.'
  ),
  noun(
    'kolczyk',
    'серьга, серёжка',
    'an earring',
    'Bociana zgubiła na scenie *kolczyk* i całą arię śpiewała, patrząc w podłogę.',
    { like: ['biżuteria'] }
  ),
  noun(
    'pierścionek',
    'кольцо, колечко (на палец)',
    'a ring (on your finger)',
    'Schował *pierścionek* zaręczynowy w torcie i właśnie ten kawałek dostał jej dziadek.',
    { like: ['pierścień', 'biżuteria', 'kółko', 'rondo', 'dzwonić', 'krąg'] }
  ),
  noun(
    'naszyjnik',
    'ожерелье, колье',
    'a necklace',
    'Córka zrobiła mi *naszyjnik* z makaronu. Po deszczu był gotowy na obiad.',
    { like: ['biżuteria'] }
  ),
  noun(
    'szalik',
    'шарф',
    'a scarf',
    'W kwietniu schowałem zimowe rzeczy w piwnicy, a w maju zszedłem tam po *szalik*.'
  ),
  noun(
    'skarpetka',
    'носок',
    'a sock',
    'Profesor miał jedną *skarpetkę* w paski, a drugą w kropki, i studenci zanotowali to jako przykład.'
  ),
  other(
    'schludny',
    'опрятный',
    'neat, well-kept',
    'Teodor jest tak *schludny*, że nawet fartuch do malowania ma wyprasowany.',
    { like: ['czysty', 'porządny'] }
  ),
];

export const gaps: Record<string, Gap> = {
  płaszcz: [
    'Leje i wieje, a ty idziesz w samej koszuli? Włóż ___, bo zmokniesz.',
    'płaszcz | krawat | pierścionek',
  ],
  rękawiczka: [
    'Lewą rękę mam ciepłą, a prawa marznie, bo jedna ___ została w tramwaju.',
    'rękawiczka | skarpetka | bransoletka',
  ],
  bielizna: [
    'Na zimowy spacer włóż pod spodnie ciepłą ___, bo przy takim mrozie same dżinsy nie wystarczą.',
    'bieliznę | kurtkę | biżuterię',
  ],
  garnitur: [
    'Na rozmowę o pracę w banku włożył ciemny ___ i krawat, a buty wypastował dwa razy.',
    'garnitur | szlafrok | fartuch',
  ],
  kieszeń: [
    'Zapomniałem rękawiczek, więc całą drogę trzymałem ręce w ___.',
    'kieszeniach | szufladach | walizkach',
  ],
  guzik: [
    'W płaszczu jest siedem dziurek i tylko sześć ___, więc nie da się go zapiąć do końca.',
    'guzików | kieszeni | rękawów',
  ],
  pasek: [
    'Te spodnie są za szerokie i ciągle mi spadają. Muszę je ścisnąć ___.',
    'paskiem | obcasem | kapturem',
  ],
  obcas: [
    'W tych butach jestem o osiem centymetrów wyższa, bo mają wysoki ___.',
    'obcas | kołnierz | połysk',
  ],
  spódnica: [
    'Nie włożę dziś spodni, wolę do tej bluzki długą ___.',
    'spódnicę | czapkę | parasolkę',
  ],
  plama: [
    'Na białej koszuli mam czerwoną ___ po barszczu, a za pięć minut zebranie.',
    'plamę | kieszeń | metkę',
  ],
  przyszyć: [
    'Guzik mi się urwał, ale mam igłę i nitkę, więc zaraz go ___.',
    'przyszyję | przymierzę | wyprasuję',
  ],
  'przebrać się': [
    'Przemokłam do suchej nitki. Muszę się jak najszybciej ___ w coś suchego.',
    'przebrać | ogolić | uczesać',
  ],
  modny: [
    'Te buty są teraz tak ___, że nosi je pół miasta, od licealistów po emerytów.',
    'modne | ciasne | dziurawe',
  ],
  luźny: [
    'Po świątecznym obiedzie włożyłam ___ spodnie, w których wreszcie można swobodnie oddychać.',
    'luźne | ciasne | sztywne',
  ],
  ciasny: [
    'Te buty są za ___: po godzinie nie czuję palców. Poproszę o pół numeru większe.',
    'ciasne | luźne | długie',
  ],
  'w kratkę': [
    'Na tej koszuli linie pionowe i poziome tworzą małe kwadraty, czyli koszula jest ___.',
    'w kratkę | w paski | w kropki',
  ],
  fryzura: [
    'Fryzjer skrócił mi włosy i zrobił grzywkę. Ta nowa ___ pasuje mi lepiej niż stara.',
    'fryzura | spódnica | torebka',
  ],
  broda: [
    'Aktor grający dziadka miał długą siwą ___, która odkleiła się w połowie przedstawienia.',
    'brodę | czapkę | szatę',
  ],
  wąsy: ['Po kakao zostały mu nad górną wargą brązowe ___.', 'wąsy | brwi | rzęsy'],
  okulary: [
    'Bez ___ nie przeczytam nawet numeru autobusu, więc w torbie noszę zapasową parę.',
    'okularów | rękawiczek | kolczyków',
  ],
  biżuteria: [
    'Kolczyki, pierścionki i naszyjniki trzymam w jednym pudełku – to cała moja ___.',
    'biżuteria | bielizna | apteczka',
  ],
  szczupły: [
    'Mój brat je za trzech, a mimo to jest ___ i spodnie z liceum nadal na niego pasują.',
    'szczupły | gruby | wysoki',
  ],
  'golić się': [
    'Mój szef ma zawsze gładkie policzki, bo ___ się codziennie rano, nawet w niedzielę.',
    'goli | czesze | budzi',
  ],
  wygląd: [
    'Nie oceniaj tej knajpy po ___. Drzwi ma odrapane i szyld krzywy, a pierogi świetne.',
    'wyglądzie | zapachu | hałasie',
  ],
  rękaw: [
    'Zakasaliśmy ___ i do wieczora cały garaż był posprzątany.',
    'rękawy | kieszenie | guziki',
  ],
  kolczyk: [
    'Mam przekłute tylko lewe ucho, więc wystarczy mi jeden ___.',
    'kolczyk | pierścionek | zegarek',
  ],
  pierścionek: [
    'Uklęknął, wsunął mi na palec złoty ___ i zapytał, czy za niego wyjdę.',
    'pierścionek | naszyjnik | zegarek',
  ],
  naszyjnik: [
    'Do sukienki z dużym dekoltem załóż na szyję jakiś ładny ___.',
    'naszyjnik | pierścionek | kolczyk',
  ],
  szalik: [
    'Wiatr wieje mi prosto w szyję, a ja zostawiłem w domu ciepły ___.',
    'szalik | pasek | plecak',
  ],
  skarpetka: [
    'Zanim włożysz buty, załóż ciepłe ___, bo zmarzną ci palce u nóg.',
    'skarpetki | rękawiczki | okulary',
  ],
  schludny: [
    'Na rozmowę o pracę nie potrzebujesz garnituru, wystarczy czysty i ___ strój.',
    'schludny | pognieciony | dziurawy',
  ],
};

export const signs: Record<string, Sign> = {
  płaszcz: 'mdi:hanger',
  rękawiczka: 'fa:mitten',
  bielizna: 'mdi:lingerie',
  garnitur: 'mdi:bow-tie',
  kieszeń: 'mdi:pocket',
  guzik: 'mdi:circle-double',
  pasek: 'mdi:seatbelt',
  obcas: 'mdi:shoe-heel',
  spódnica: 'mdi:human-female-dance',
  plama: 'mdi:blur',
  przyszyć: 'mdi:needle',
  'przebrać się': 'mdi:dresser',
  modny: 'mdi:diamond-stone',
  luźny: 'mdi:expand-all',
  ciasny: 'mdi:collapse-all',
  'w kratkę': 'mdi:checkerboard',
  fryzura: 'mdi:hair-dryer',
  broda: 'mdi:face-man-shimmer',
  wąsy: 'mdi:mustache',
  okulary: 'mdi:sunglasses',
  biżuteria: 'mdi:necklace',
  szczupły: 'mdi:human',
  'golić się': 'mdi:razor-double-edge',
  wygląd: 'mdi:face-woman',
  rękaw: 'fa:shirt',
  pierścionek: 'fa:ring',
  naszyjnik: 'fa:gem',
};
