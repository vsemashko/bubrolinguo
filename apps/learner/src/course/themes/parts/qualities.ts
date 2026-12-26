import type { Gap, Word } from '../../vocabulary.ts';
import { other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'prawdziwy',
    'настоящий',
    'real, true',
    '„To *prawdziwe* złoto” – powiedział sprzedawca i szybko schował paragon.'
  ),
  other(
    'sztuczny',
    'искусственный',
    'artificial, fake',
    '*Sztuczny* śnieg leżał pięknie do chwili, gdy ktoś włączył wentylator.',
    { like: ['fałszywy'] }
  ),
  other(
    'zwykły',
    'обычный',
    'ordinary, plain',
    'To *zwykły* czajnik, tylko gwiżdże jak sędzia na meczu.'
  ),
  other(
    'niezwykły',
    'необыкновенный',
    'extraordinary',
    'Profesor ma *niezwykłą* pamięć: pamięta wszystko oprócz tego, co trzeba.',
    { like: ['dziwny'] }
  ),
  other(
    'dziwny',
    'странный',
    'strange, weird',
    '*Dziwny* jest ten parking: miejsc pełno, a wszystkie dla kogoś innego.',
    { like: ['niezwykły'] }
  ),
  other(
    'własny',
    'собственный',
    'own',
    'Szarlotka ma *własny* przepis na wszystko, nawet na herbatę.'
  ),
  other(
    'cudzy',
    'чужой',
    'someone else’s',
    '*Cudze* dzieci rosną szybko, a moje raty wolno maleją.'
  ),
  other(
    'wspólny',
    'общий (на нескольких)',
    'shared, common',
    'Mamy *wspólny* balkon z sąsiadką, więc jej pelargonie piją moją wodę.'
  ),
  other(
    'prosty',
    'простой; прямой',
    'simple; straight',
    'Droga jest *prosta*: cały czas prosto, a przy trzeciej krowie w lewo.'
  ),
  other(
    'skomplikowany',
    'сложный, запутанный',
    'complicated',
    'Zasady parkowania są tak *skomplikowane*, że prościej przyjść pieszo.'
  ),
  other(
    'dokładny',
    'точный, тщательный',
    'exact, thorough',
    'Teodor podał *dokładną* godzinę spotkania: siedemnasta trzy.'
  ),
  other('główny', 'главный', 'main', '*Główną* atrakcją festynu był kucyk, który zjadł program.'),
  other(
    'dodatkowy',
    'дополнительный',
    'additional, extra',
    'Za *dodatkową* opłatą można mieć w pociągu to samo, tylko z kawą.'
  ),
  other(
    'zbędny',
    'лишний, ненужный',
    'unnecessary',
    'Uwagi pana Rudka o mojej fryzurze uważam za *zbędne*.',
    { like: ['dodatkowy'] }
  ),
  other(
    'przydatny',
    'полезный (пригодный в деле)',
    'useful, handy',
    'Najbardziej *przydatny* w tym domu jest ten, kto umie otworzyć słoik.'
  ),
  other(
    'odpowiedni',
    'подходящий',
    'suitable, right',
    'Czekam na *odpowiedni* moment, żeby zacząć biegać. Od marca.'
  ),
  other('nagły', 'внезапный', 'sudden', '*Nagła* cisza w kuchni oznacza, że dzieci coś wymyśliły.'),
  other(
    'trwały',
    'прочный, долговечный',
    'durable, lasting',
    'Jedyna *trwała* rzecz w tym mieszkaniu to plama po burakach.'
  ),
  other(
    'kruchy',
    'хрупкий',
    'fragile, crisp',
    '*Kruche* ciasteczka znikają szybciej, niż zdążą się pokruszyć.'
  ),
  other('ogromny', 'огромный', 'huge', 'Mam *ogromną* prośbę: nie pytaj, skąd w wannie jest karp.'),
  other(
    'gruby',
    'толстый',
    'thick, fat',
    '*Grube* skarpety od babci nie mieszczą się w żadnych butach.'
  ),
  other('cienki', 'тонкий', 'thin', 'Ściana jest tak *cienka*, że sąsiad odpowiada mi na pytania.'),
  other('pilny', 'срочный', 'urgent', 'Mam *pilną* sprawę do fotela, proszę mi nie przeszkadzać.'),
  other(
    'gotowy',
    'готовый',
    'ready',
    'Jestem *gotowy* do wyjścia, brakuje mi tylko spodni i kluczy.'
  ),
  other(
    'pewny',
    'уверенный, надёжный',
    'sure, certain',
    'Jestem *pewna*, że zamknęłam drzwi. Mimo to wracam trzeci raz.'
  ),
  other(
    'doskonały',
    'превосходный',
    'excellent, perfect',
    'Masz *doskonały* słuch, szkoda, że tylko do cudzych rozmów.'
  ),
  other(
    'okropny',
    'ужасный, противный',
    'awful, terrible',
    'Mam *okropny* charakter pisma, więc aptekarka tylko zgaduje.'
  ),
  other(
    'wygodny',
    'удобный',
    'comfortable, convenient',
    'W *wygodnych* butach nawet kolejka w urzędzie jest o połowę krótsza.'
  ),
  other(
    'nowoczesny',
    'современный (по устройству и стилю)',
    'modern',
    'Kupiliśmy *nowoczesną* pralkę i teraz pierze tylko po aktualizacji.'
  ),
  other(
    'rzadki',
    'редкий; жидкий (о супе)',
    'rare; thin (of soup)',
    'Pan Rudek w dobrym humorze to *rzadki* widok, lepiej zrobić zdjęcie.',
    { like: ['cienki'] }
  ),
  other('pełny', 'полный', 'full', 'Mam *pełną* szafę ubrań i ani jednej rzeczy na tę okazję.'),
  other(
    'fioletowy',
    'фиолетовый',
    'purple',
    'Czerwona kapusta jest tak naprawdę *fioletowa*, ale w sklepie nikt się do tego nie przyznaje.'
  ),
  other(
    'pomarańczowy',
    'оранжевый; апельсиновый',
    'orange',
    'W *pomarańczowej* kurtce widać mnie z daleka, więc szef zawsze wie, o której przyszłam.'
  ),
  other(
    'granatowy',
    'тёмно-синий',
    'navy blue',
    'Wyprałam białe ręczniki z *granatową* bluzą. Teraz wszystko w łazience do siebie pasuje.',
    { also: ['ciemnoniebieski'], like: ['niebieski'] }
  ),
  other(
    'beżowy',
    'бежевый',
    'beige',
    'W *beżowym* salonie mamy beżowego psa. Widać go tylko w porze obiadu.',
    { like: ['brązowy'] }
  ),
  other(
    'okrągły',
    'круглый',
    'round',
    'Naleśnik miał być *okrągły*, a wyszła mapa Polski. Hel już zjadłam.',
    { like: ['runda'] }
  ),
  other(
    'kwadratowy',
    'квадратный',
    'square',
    'Pizza jest okrągła, pudełko *kwadratowe*, a kawałki trójkątne. Matematyka też bywa smaczna.',
    { like: ['plac'] }
  ),
  other(
    'tępy',
    'тупой (нож, боль)',
    'blunt; dull',
    'Kroję chleb *tępym* nożem, więc każda kromka ma własny charakter.',
    { like: ['głupi', 'nudny'] }
  ),
  other(
    'zarozumiały',
    'высокомерный, заносчивый',
    'conceited, big-headed',
    'On wcale nie jest *zarozumiały*. Sam mówi, że skromniejszego człowieka w Polsce nie ma.',
    { also: ['przemądrzały', 'wyniosły', 'arogancki'], like: ['dumny'] }
  ),
];

export const gaps: Record<string, Gap> = {
  prawdziwy: [
    'To nie są plastikowe kwiaty, tylko ___: za kilka dni zwiędną.',
    'prawdziwe | papierowe | drewniane',
  ],
  sztuczny: [
    'Ta choinka jest ___, więc nie gubi igieł i co roku wraca do piwnicy.',
    'sztuczna | prawdziwa | świeża',
  ],
  zwykły: [
    'Nie potrzebuję tortu z fontanną, wystarczy mi ___ sernik.',
    'zwykły | sztuczny | skomplikowany',
  ],
  niezwykły: [
    'To był ___ dzień: pierwszy raz w życiu autobus, tramwaj i hydraulik zjawili się punktualnie.',
    'niezwykły | zwykły | okropny',
  ],
  dziwny: [
    'Z pralki dochodzi ___ dźwięk, jakiego jeszcze nigdy nie słyszałam.',
    'dziwny | znajomy | dawny',
  ],
  własny: [
    'Mam dość wynajmowania, chcę wreszcie mieć ___ mieszkanie.',
    'własne | cudze | sztuczne',
  ],
  cudzy: [
    'Ten list nie jest do ciebie, a ___ listów się nie otwiera.',
    'cudzych | własnych | wspólnych',
  ],
  wspólny: [
    'Mieszkamy we troje i mamy ___ lodówkę, więc podpisuję swoje jogurty.',
    'wspólną | cichą | zepsutą',
  ],
  prosty: [
    'Ten przepis jest tak ___, że poradziło sobie z nim nawet dziecko.',
    'prosty | skomplikowany | długi',
  ],
  skomplikowany: [
    'Ta instrukcja jest tak ___, że nawet inżynier czytał ją trzy razy.',
    'skomplikowana | prosta | czytelna',
  ],
  dokładny: [
    'Proszę o ___ adres, bo sama nazwa ulicy kurierowi nie wystarczy.',
    'dokładny | krótki | ulubiony',
  ],
  główny: [
    'Boczne drzwi są zamknięte, więc proszę wejść ___ wejściem od ulicy.',
    'głównym | bocznym | zamkniętym',
  ],
  dodatkowy: [
    'Cztery krzesła już są, ale gości będzie pięcioro, więc potrzebne jest ___.',
    'dodatkowe | zbędne | zajęte',
  ],
  zbędny: [
    'Przed przeprowadzką oddaliśmy wszystkie ___ rzeczy, których od lat nikt nie ruszał.',
    'zbędne | przydatne | ulubione',
  ],
  przydatny: [
    'Latarka okazała się bardzo ___, bo w całym bloku zgasło światło.',
    'przydatna | zbędna | krucha',
  ],
  odpowiedni: [
    'W operze obowiązuje ___ strój, więc krótkie spodenki zostaw w domu.',
    'odpowiedni | sportowy | plażowy',
  ],
  nagły: [
    'Nikt się nie spodziewał deszczu, więc ___ ulewa zastała nas bez parasola.',
    'nagła | spodziewana | sucha',
  ],
  trwały: [
    'Te buty są bardzo ___: noszę je siódmy rok i nie mają ani jednej dziury.',
    'trwałe | jednorazowe | kruche',
  ],
  kruchy: [
    'Uważaj na ten wazon, szkło jest bardzo ___ i pęka od byle czego.',
    'kruche | trwałe | grube',
  ],
  ogromny: [
    'Dostałam od cioci ___ dynię, nie mieści się ani w lodówce, ani w drzwiach.',
    'ogromną | maleńką | płaską',
  ],
  gruby: ['Weź na dwór ___ sweter, bo dzisiaj jest siarczysty mróz.', 'gruby | cienki | letni'],
  cienki: [
    'Pokrój chleb na ___ kromki, takie, żeby było przez nie widać talerz.',
    'cienkie | grube | pełne',
  ],
  pilny: [
    'To ___ sprawa, trzeba ją załatwić jeszcze dzisiaj, a nie za tydzień.',
    'pilna | nieaktualna | zamknięta',
  ],
  gotowy: ['Obiad już ___, możecie myć ręce i siadać do stołu.', 'gotowy | zjedzony | odwołany'],
  pewny: [
    'Lepiej zapytam konduktora, bo nie jestem ___, czy to dobry pociąg.',
    'pewny | ciekawy | dumny',
  ],
  doskonały: [
    'Zupa była ___: wszyscy poprosili o dokładkę i o przepis.',
    'doskonała | okropna | przesolona',
  ],
  okropny: [
    'Pogoda jest ___: leje, wieje i parasol już mi się połamał.',
    'okropna | słoneczna | sucha',
  ],
  wygodny: [
    'Ten fotel jest tak ___, że każdy gość zasypia w nim przed deserem.',
    'wygodny | twardy | zimny',
  ],
  nowoczesny: [
    'Mamy bardzo ___ kuchnię: lodówka sama wysyła nam listę zakupów.',
    'nowoczesną | zwykłą | ciasną',
  ],
  rzadki: [
    'To bardzo ___ ptak, w całej Polsce żyje tylko kilka par.',
    'rzadki | pospolity | domowy',
  ],
  pełny: [
    'Kosz jest ___ po brzegi i nic więcej się do niego nie zmieści.',
    'pełny | pusty | czysty',
  ],
  fioletowy: [
    'Zmieszałam czerwoną farbę z niebieską i wyszedł kolor ___.',
    'fioletowy | zielony | żółty',
  ],
  pomarańczowy: [
    'Te mandarynki nie są dojrzałe: są jeszcze zielone, a powinny być ___.',
    'pomarańczowe | fioletowe | niebieskie',
  ],
  granatowy: [
    'Myślałam, że ten garnitur jest czarny, a on jest ciemnoniebieski, czyli ___.',
    'granatowy | brązowy | szary',
  ],
  beżowy: [
    'Ściany mają kolor kawy z dużą ilością mleka, czyli są ___.',
    'beżowe | czarne | różowe',
  ],
  okrągły: [
    'Przy naszym stole nikt nie siedzi na rogu, bo stół jest ___.',
    'okrągły | kwadratowy | drewniany',
  ],
  kwadratowy: [
    'Pokój ma trzy metry długości i trzy metry szerokości, więc jest ___.',
    'kwadratowy | okrągły | wąski',
  ],
  tępy: ['Ten nóż jest tak ___, że nie przekroi nawet miękkiego masła.', 'tępy | ostry | czysty'],
  zarozumiały: [
    'Nowy kolega jest ___: uważa, że wszystko robi najlepiej, i mówi to każdemu w windzie.',
    'zarozumiały | skromny | nieśmiały',
  ],
};

export const signs: Record<string, Sign> = {
  prawdziwy: 'mdi:seal',
  sztuczny: 'mdi:robot-happy',
  zwykły: 'mdi:square-outline',
  niezwykły: 'mdi:ufo',
  dziwny: 'mdi:alien',
  własny: 'mdi:account-circle',
  cudzy: 'mdi:account-key',
  wspólny: 'mdi:share',
  prosty: 'mdi:vector-line',
  skomplikowany: 'mdi:vector-bezier',
  dokładny: 'mdi:ruler-square',
  główny: 'mdi:key',
  dodatkowy: 'mdi:plus-box-multiple',
  zbędny: 'mdi:delete-sweep',
  przydatny: 'mdi:hammer-screwdriver',
  odpowiedni: 'mdi:checkbox-marked-circle',
  nagły: 'mdi:lightning-bolt',
  trwały: 'mdi:anvil',
  kruchy: 'mdi:cookie',
  ogromny: 'mdi:elephant',
  gruby: 'mdi:book',
  cienki: 'mdi:minus',
  pilny: 'mdi:alarm-light',
  gotowy: 'mdi:bag-checked',
  pewny: 'mdi:shield',
  doskonały: 'mdi:medal',
  okropny: 'mdi:emoticon-dead',
  wygodny: 'mdi:seat-individual-suite',
  nowoczesny: 'mdi:home-modern',
  rzadki: 'mdi:diamond',
  pełny: 'mdi:fuel',
  okrągły: 'fa:circle',
  kwadratowy: 'fa:square',
};
