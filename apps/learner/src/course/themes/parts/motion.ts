import type { Gap, Word } from '../../vocabulary.ts';
import { verb } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'wejść',
    'войти (пешком)',
    'to go in, to come in',
    'Profesor *wszedł* do sali i zaczął wykład, choć to był kurs tańca.',
    { pair: 'wchodzić' }
  ),
  verb(
    'przejść',
    'перейти, пройти (через)',
    'to cross, to walk through',
    '*Przeszliśmy* przez park trzy razy, bo trzymaliśmy mapę do góry nogami.',
    { pair: 'przechodzić' }
  ),
  verb(
    'podejść',
    'подойти (ближе)',
    'to walk up, to come closer',
    'Kelner *podszedł* dopiero wtedy, gdy zaczęliśmy zakładać płaszcze.',
    { pair: 'podchodzić' }
  ),
  verb(
    'odejść',
    'отойти, уйти прочь',
    'to step away, to leave',
    'Autobus poczekał, aż *odejdę* od drzwi, i dopiero wtedy przytrzasnął mi szalik.',
    { pair: 'odchodzić' }
  ),
  verb(
    'zejść',
    'сойти, спуститься',
    'to go down, to come down',
    'Kot sam wszedł na szafę, ale *zejść* musiał już z naszą pomocą.',
    { pair: 'schodzić' }
  ),
  verb(
    'wyjechać',
    'выехать, уехать',
    'to drive out, to go away',
    '*Wyjechaliśmy* o świcie i przed południem wróciliśmy po kanapki.',
    { pair: 'wyjeżdżać' }
  ),
  verb(
    'zawrócić',
    'развернуться, повернуть назад',
    'to turn back',
    'Nawigacja od pięciu minut prosi, żebym *zawróciła*, a ja jestem już na promie.',
    { pair: 'zawracać' }
  ),
  verb(
    'dotrzeć',
    'добраться, дойти до цели',
    'to reach, to get there',
    'List *dotarł* po trzech tygodniach z dopiskiem „pilne”.',
    { pair: 'docierać' }
  ),
  verb(
    'ruszyć',
    'тронуться, двинуться с места',
    'to set off, to get moving',
    'Kolejka w urzędzie *ruszyła* i pan Rudek obudził się ze strachu.',
    { pair: 'ruszać' }
  ),
  verb(
    'nosić',
    'носить',
    'to carry, to wear',
    'Teodor *nosi* w plecaku drugi plecak, na wypadek gdyby pierwszy się zapełnił.'
  ),
  verb(
    'przynieść',
    'принести',
    'to bring (on foot)',
    'Kelner *przyniósł* zupę w tej samej chwili, w której chcieliśmy płacić.',
    { pair: 'przynosić' }
  ),
  verb(
    'przywieźć',
    'привезти',
    'to bring (by vehicle)',
    'Dziadek *przywiózł* z działki tyle cukinii, że rozdajemy je kurierom.',
    { like: ['przynieść'], pair: 'przywozić' }
  ),
  verb(
    'prowadzić',
    'вести (за собой), водить машину',
    'to lead, to drive',
    'Do restauracji *prowadził* nas zapach czosnku, a z powrotem rachunek.',
    { pair: 'poprowadzić' }
  ),
  verb(
    'ciągnąć',
    'тянуть, тащить',
    'to pull, to drag',
    'Od godziny *ciągnę* tę walizkę, a ona twierdzi, że ma kółka.',
    { pair: 'pociągnąć' }
  ),
  verb(
    'pchać',
    'толкать',
    'to push',
    'Zamiast *pchać* samochód, Dzejson go po prostu podniósł i postawił obok.',
    { pair: 'pchnąć' }
  ),
  verb(
    'przewrócić się',
    'упасть, опрокинуться',
    'to fall over',
    'Wieża z poduszek *przewróciła się* i zasypała autora projektu.',
    { like: ['spaść'], pair: 'przewracać się' }
  ),
  verb(
    'spaść',
    'упасть (вниз с высоты)',
    'to fall down (from a height)',
    'Kanapka *spadła* na dywan stroną z masłem, bo ma poczucie obowiązku.',
    { pair: 'spadać' }
  ),
  verb(
    'położyć się',
    'лечь',
    'to lie down',
    'Pan Rudek *położył się* na pięć minut i obudził się w czwartek.',
    { pair: 'kłaść się' }
  ),
  verb(
    'stanąć',
    'остановиться, встать (на ноги)',
    'to stop, to stand up',
    'Zegar w kuchni *stanął* o szóstej i od tej pory śniadanie trwa wiecznie.',
    { pair: 'stawać' }
  ),
  verb(
    'schylić się',
    'нагнуться',
    'to bend down',
    '*Schyliłem się* po złotówkę i znalazłem pod szafą pół życia.',
    { pair: 'schylać się' }
  ),
  verb(
    'odwrócić się',
    'обернуться, отвернуться',
    'to turn round, to turn away',
    '*Odwróciłem się* po sól, a w tym czasie zupa postanowiła wyjść z garnka.',
    { pair: 'odwracać się' }
  ),
  verb(
    'zbliżyć się',
    'приблизиться',
    'to get closer, to approach',
    'Święta *zbliżają się* co roku w tym samym terminie i zawsze zaskakują.',
    { pair: 'zbliżać się' }
  ),
  verb(
    'pędzić',
    'мчаться, нестись',
    'to rush, to race',
    'Rowerzysta *pędzi* z górki i dzwoni tak, jakby wiózł ostatnie lody w mieście.',
    { pair: 'popędzić' }
  ),
  verb(
    'potknąć się',
    'споткнуться',
    'to trip',
    '*Potknęłam się* o dywan, ale uratowałam pierogi, więc wieczór uważam za udany.',
    { pair: 'potykać się' }
  ),
  verb(
    'wpaść',
    'заскочить в гости, угодить',
    'to drop by, to fall into',
    'Sąsiadka *wpadła* na minutkę, więc zdążyliśmy zjeść razem obiad i kolację.',
    { pair: 'wpadać' }
  ),
];

export const gaps: Record<string, Gap> = {
  wejść: ['Nie stój na klatce, ___ do mieszkania i zdejmij buty.', 'wejdź | odejdź | wyjdź'],
  przejść: [
    'Poczekaj na zielone światło, dopiero wtedy możesz ___ przez jezdnię.',
    'przejść | odejść | zejść',
  ],
  podejść: [
    'Z końca sali nic nie słyszę, więc proszę ___ bliżej i powtórzyć pytanie.',
    'podejść | wyjść | zawrócić',
  ],
  odejść: [
    'Na peronie proszę ___ od krawędzi, bo pociąg wjeżdża na stację.',
    'odejść | podejść | wsiąść',
  ],
  zejść: [
    'Z czwartego piętra na parter musimy ___ po schodach, bo winda nie działa.',
    'zejść | wejść | wjechać',
  ],
  wyjechać: [
    'Żeby zdążyć przed korkami, musimy ___ z miasta o szóstej rano.',
    'wyjechać | wjechać | zaparkować',
  ],
  zawrócić: [
    'Most jest zamknięty i nie ma objazdu, więc kierowca musi ___ i jechać z powrotem.',
    'zawrócić | przyspieszyć | zasnąć',
  ],
  dotrzeć: [
    'Jechaliśmy całą noc przez śnieg i o świcie wreszcie ___ do celu.',
    'dotarliśmy | wsiedliśmy | wyruszyliśmy',
  ],
  ruszyć: [
    'Zapaliło się zielone światło, ale autobus nie mógł ___, bo zgasł mu silnik.',
    'ruszyć | zaparkować | zahamować',
  ],
  nosić: [
    'Walizka ma urwane kółka, więc trzeba ją ___ w ręku po całym lotnisku.',
    'nosić | wozić | pchać',
  ],
  przynieść: [
    'Siedź sobie spokojnie, a ja ci ___ herbatę z kuchni.',
    'przyniosę | przywiozę | wyrzucę',
  ],
  przywieźć: [
    'Nowej lodówki nie weźmiesz pod pachę, więc sklep ma ją jutro ___ ciężarówką.',
    'przywieźć | przynieść | wynieść',
  ],
  prowadzić: [
    'Tylko ja znam drogę do schroniska, więc to ja będę ___ całą grupę.',
    'prowadzić | fotografować | rozliczać',
  ],
  ciągnąć: [
    'Sanki utknęły w zaspie, więc tata musi je ___ za sznurek.',
    'ciągnąć | pchać | czyścić',
  ],
  pchać: [
    'Samochód nie chce zapalić, więc trzeba oprzeć ręce o bagażnik i go ___.',
    'pchać | ciągnąć | myć',
  ],
  'przewrócić się': [
    'Nogi rozjechały mi się na lodzie i ___ się na plecy, na szczęście w grubej kurtce.',
    'przewróciłam | schyliłam | zatrzymałam',
  ],
  spaść: [
    'Nie stawiaj wazonu na samym brzegu stołu, bo może ___ na podłogę.',
    'spaść | wejść | wpaść',
  ],
  'położyć się': ['Jestem wykończony, chyba się ___ i pośpię godzinę.', 'położę | schylę | zbliżę'],
  stanąć: [
    'Przed znakiem STOP kierowca musi ___ przy linii i dopiero potem jechać.',
    'stanąć | przyspieszyć | zawrócić',
  ],
  'schylić się': [
    'Drzwi do piwnicy są bardzo niskie, więc musisz się ___, żeby nie uderzyć głową.',
    'schylić | wyprostować | przewrócić',
  ],
  'odwrócić się': [
    'Ktoś zawołał mnie po imieniu, więc musiałam się ___ i spojrzeć za siebie.',
    'odwrócić | położyć | przeprowadzić',
  ],
  'zbliżyć się': [
    'Grzmoty są coraz głośniejsze, a niebo coraz ciemniejsze: burza się ___.',
    'zbliża | kończy | spóźnia',
  ],
  pędzić: [
    'Za pięć minut zamykają sklep, więc muszę ___, żeby zdążyć po chleb.',
    'pędzić | czekać | drzemać',
  ],
  'potknąć się': [
    'Patrz pod nogi, bo przez cały przedpokój biegnie kabel i łatwo się o niego ___.',
    'potknąć | oprzeć | pokłócić',
  ],
  wpaść: ['Jak będziesz w okolicy, ___ do nas na kawę.', 'wpadnij | spadnij | wsiądź'],
};

export const signs: Record<string, Sign> = {
  wejść: 'mdi:location-enter',
  przejść: 'mdi:walk',
  podejść: 'mdi:arrow-collapse-right',
  odejść: 'mdi:exit-to-app',
  zejść: 'mdi:stairs-down',
  wyjechać: 'mdi:car-arrow-right',
  zawrócić: 'mdi:rotate-left',
  dotrzeć: 'mdi:crosshairs-gps',
  ruszyć: 'mdi:play',
  nosić: 'mdi:bag-personal',
  przynieść: 'mdi:package-up',
  przywieźć: 'mdi:van-utility',
  prowadzić: 'mdi:steering',
  ciągnąć: 'mdi:tow-truck',
  pchać: 'mdi:wheel-barrow',
  'przewrócić się': 'mdi:human-male-height',
  spaść: 'mdi:elevation-decline',
  'położyć się': 'mdi:bed-single',
  stanąć: 'mdi:human-male',
  'schylić się': 'mdi:human-handsdown',
  'odwrócić się': 'mdi:rotate-3d',
  'zbliżyć się': 'mdi:magnet',
  pędzić: 'mdi:go-kart-track',
  'potknąć się': 'mdi:shoe-print',
  wpaść: 'mdi:home-clock',
};
