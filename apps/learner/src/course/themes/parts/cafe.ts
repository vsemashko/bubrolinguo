import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'kelner',
    'официант',
    'a waiter',
    '*Kelner* zapytał, czy wszystko smakuje, akurat kiedy miałam pełne usta.'
  ),
  noun(
    'kucharz',
    'повар',
    'a cook',
    '*Kucharz* spróbował sosu, zamknął oczy i kazał wszystkim zaczekać.'
  ),
  noun(
    'danie',
    'блюдо (еда)',
    'a dish',
    'Profesor zamówił *danie* dnia i przez całą kolację pytał, którego dnia.'
  ),
  noun(
    'przystawka',
    'закуска перед основным блюдом',
    'a starter',
    'Najadłam się samą *przystawką*, a obiad zamówiłam już tylko z grzeczności.'
  ),
  noun(
    'deser',
    'десерт',
    'a dessert',
    'Szarlotka czyta kartę od końca, bo *deser* jest najważniejszy.'
  ),
  verb(
    'zamówić',
    'заказать',
    'to order',
    'Chciałam *zamówić* małą kawę, a wyszłam z zestawem dla trzech osób.',
    { pair: 'zamawiać' }
  ),
  noun(
    'obsługa',
    'обслуживание, персонал',
    'service, staff',
    '*Obsługa* była tak miła, że nawet rachunek przyniesiono nam z uśmiechem.'
  ),
  noun(
    'porcja',
    'порция',
    'a portion',
    'Babcina *porcja* to taka, po której rozpinasz guzik, a babcia pyta, dlaczego nic nie jesz.'
  ),
  noun(
    'napój',
    'напиток',
    'a drink',
    'Jedyny ciepły *napój* na tym dworcu to herbata z automatu, i to przez chwilę.'
  ),
  noun(
    'kieliszek',
    'бокал, рюмка',
    'a wine glass',
    'Profesor tak machał rękami przy toaście, że *kieliszek* z sokiem poleciał na tort.'
  ),
  noun(
    'filiżanka',
    'чашка (с блюдцем)',
    'a cup',
    'Pan Rudek ma jedną ulubioną *filiżankę* i nikt inny nie może na nią nawet spojrzeć.'
  ),
  noun(
    'talerz',
    'тарелка',
    'a plate',
    'Dzejson postawił przede mną *talerz* sałaty i powiedział, że to dopiero rozgrzewka.'
  ),
  noun(
    'serwetka',
    'салфетка',
    'a napkin',
    'Na *serwetce* profesor zapisał genialny pomysł, a potem wytarł nią usta.'
  ),
  verb(
    'polecić',
    'порекомендовать',
    'to recommend',
    'Czy może mi pani *polecić* coś, czego nazwa mieści się w jednej linijce?',
    { pair: 'polecać' }
  ),
  other(
    'na wynos',
    'навынос',
    'to take away',
    'Wziąłem obiad *na wynos* i zjadłem go na ławce przed lokalem.'
  ),
  other(
    'na miejscu',
    'здесь, в заведении',
    'to eat in',
    'Mieliśmy zjeść *na miejscu*, ale w całym barze nie było ani jednego wolnego stolika.'
  ),
  other(
    'osobno',
    'по отдельности, раздельно',
    'separately',
    'Sos proszę *osobno*, bo lubię sam decydować o jego losie.'
  ),
  other(
    'wegetariański',
    'вегетарианский',
    'vegetarian',
    'Dziadek zamówił *wegetariański* bigos i do końca obiadu szukał w nim kiełbasy.'
  ),
  other(
    'pikantny',
    'пикантный, жгучий',
    'hot, spicy',
    'Dzejson powiedział, że *pikantne* go nie rusza, po czym wypił cały kompot.',
    { also: ['ostry'], like: ['ostry'] }
  ),
  verb(
    'nakryć',
    'накрыть на стол',
    'to lay the table',
    'Zanim zdążyłam *nakryć* do stołu, goście zjedli chleb prosto z torby.',
    { pair: 'nakrywać' }
  ),
  verb(
    'podać',
    'подать',
    'to pass, to serve',
    'Czy mógłbyś *podać* mi sól, zanim opowiesz resztę tej historii?',
    { pair: 'podawać' }
  ),
  noun(
    'gość',
    'гость',
    'a guest',
    'Ostatni *gość* wyszedł przed północą i wrócił po czapkę o pierwszej.'
  ),
];

export const gaps: Record<string, Gap> = {
  kelner: [
    'Zupa była zimna, więc poprosiliśmy ___, żeby zaniósł ją z powrotem kucharzowi.',
    'kelnera | kucharza | listonosza',
  ],
  kucharz: [
    'Nowy ___ świetnie gotuje, ale na sali go nie widać, bo cały wieczór stoi przy garnkach.',
    'kucharz | dostawca | fryzjer',
  ],
  danie: [
    'Najpierw dostaliśmy zupę, a po niej drugie ___: kotlet z ziemniakami i surówką.',
    'danie | ciasto | piętro',
  ],
  przystawka: [
    'Zanim przyniosą danie główne, weźmy na początek jakąś ___, na przykład śledzia w oleju.',
    'przystawkę | zupę | herbatę',
  ],
  deser: [
    'Po takim obiedzie mam już miejsce tylko na ___: lody albo kawałek sernika.',
    'deser | rosół | chleb',
  ],
  zamówić: [
    'Nikomu nie chce się dziś gotować. Może ___ pizzę z dostawą do domu?',
    'zamówimy | zwrócimy | zgubimy',
  ],
  obsługa: [
    'Jedzenie było pyszne, ale ___ fatalna: kelnerka pomyliła stoliki i o nas zapomniała.',
    'obsługa | pogoda | łazienka',
  ],
  porcja: [
    '___ była tak duża, że połowę zapakowaliśmy do pudełka i zabraliśmy do domu.',
    'Porcja | Patelnia | Kolejka',
  ],
  napój: [
    'Do każdego zestawu dostaje się darmowy ___: wodę, sok albo kompot.',
    'napój | napiwek | paragon',
  ],
  kieliszek: [
    'Do wina potrzebny jest ___ na cienkiej nóżce, a nie kubek po herbacie.',
    'kieliszek | widelec | garnek',
  ],
  filiżanka: [
    'Babcia podaje kawę tylko w porcelanowej ___ ze spodkiem, nigdy w kubku.',
    'filiżance | butelce | patelni',
  ],
  talerz: [
    'Kelnerka zabrała pusty ___ po zupie i przyniosła drugie danie.',
    'talerz | koszyk | plecak',
  ],
  serwetka: [
    'Masz sos na brodzie. Weź ___ i się wytrzyj, zanim zrobię zdjęcie.',
    'serwetkę | łyżkę | żarówkę',
  ],
  polecić: [
    'Nie wiem, co wybrać, a pani zna tu każdą zupę. Może mi pani którąś ___?',
    'polecić | pożyczyć | wybaczyć',
  ],
  'na wynos': [
    'Nie mamy czasu siedzieć, więc bierzemy kawę ___ i pijemy ją po drodze.',
    'na wynos | na miejscu | na żywo',
  ],
  'na miejscu': [
    'Nie trzeba pakować, zjemy ___, o tam, przy stoliku pod oknem.',
    'na miejscu | na wynos | na urlopie',
  ],
  osobno: [
    'Poprosimy dwa rachunki, bo płacimy ___, każdy za siebie.',
    'osobno | razem | na zmianę',
  ],
  wegetariański: [
    'Nie jem mięsa. Czy macie w karcie jakieś danie ___?',
    'wegetariańskie | mięsne | drobiowe',
  ],
  pikantny: [
    'Dodałam całą papryczkę chili i sos wyszedł bardzo ___. Aż pali w język.',
    'pikantny | słodki | mdły',
  ],
  nakryć: [
    'Goście zaraz przyjdą, trzeba szybko ___ do stołu: talerze, sztućce, szklanki.',
    'nakryć | usiąść | dojść',
  ],
  podać: [
    'Cukier stoi po twojej stronie stołu i nie dosięgnę. Możesz mi go ___?',
    'podać | odebrać | pokroić',
  ],
  gość: [
    'Zaprosiliśmy dwadzieścia osób, ale przed ósmą przyszedł tylko jeden ___.',
    'gość | tort | balon',
  ],
};

export const signs: Record<string, Sign> = {
  kelner: 'mdi:account-tie-woman',
  kucharz: 'mdi:chef-hat',
  danie: 'mdi:food-fork-drink',
  przystawka: 'mdi:french-fries',
  deser: 'mdi:ice-cream',
  zamówić: 'mdi:receipt-text',
  obsługa: 'mdi:headset',
  porcja: 'mdi:cake-variant',
  napój: 'mdi:bottle-soda',
  kieliszek: 'mdi:glass-tulip',
  filiżanka: 'mdi:cup',
  talerz: 'mdi:circle-slice-8',
  serwetka: 'mdi:paper-roll',
  polecić: 'mdi:thumb-up',
  'na wynos': 'mdi:food-takeout-box',
  'na miejscu': 'mdi:silverware',
  osobno: 'mdi:chess-pawn',
  wegetariański: 'mdi:carrot',
  pikantny: 'mdi:chili-hot',
  nakryć: 'mdi:silverware-spoon',
  podać: 'mdi:tray-arrow-up',
  gość: 'mdi:heart-circle',
};
