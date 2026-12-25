import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'na zewnątrz',
    'снаружи, на улице',
    'outside',
    'Zostaw mokry parasol *na zewnątrz*. W przedpokoju już mamy jedno jezioro.',
    { also: ['na dworze'] }
  ),
  other(
    'w środku',
    'внутри; в середине',
    'inside; in the middle',
    'Na pudełku był piękny tort, a *w środku* leżała torebka proszku i instrukcja.',
    { also: ['wewnątrz'], like: ['pomiędzy'] }
  ),
  other(
    'na górze',
    'наверху, вверху',
    'upstairs, at the top',
    'Klucze zostały *na górze*, na czwartym piętrze. Winda ma dziś wolne.',
    { also: ['u góry'] }
  ),
  other(
    'na dole',
    'внизу',
    'downstairs, at the bottom',
    'Proszę podpisać *na dole* strony, pod tym drobnym drukiem, którego nikt nie czyta.',
    { also: ['u dołu'] }
  ),
  other(
    'naprzeciwko',
    'напротив',
    'opposite',
    'Szarlotka mieszka *naprzeciwko*, więc od rana wiemy, co ma dziś w piekarniku.',
    { also: ['naprzeciw'] }
  ),
  other(
    'wokół',
    'вокруг',
    'around',
    'Pan Rudek chodzi *wokół* bloku. Mówi, że to spacer, ale liczy źle zaparkowane auta.',
    { also: ['dookoła', 'wkoło', 'naokoło'], like: ['wszędzie'] }
  ),
  other(
    'pomiędzy',
    'между',
    'between',
    'Wcisnęłam się w tramwaju *pomiędzy* dwa plecaki a kontrabas.',
    { also: ['między'], like: ['w środku'] }
  ),
  other(
    'wzdłuż',
    'вдоль',
    'along',
    '*Wzdłuż* całej plaży stoją parawany. Morze podobno jest zaraz za nimi.'
  ),
  other(
    'z tyłu',
    'сзади',
    'at the back, behind',
    'Usiądź *z tyłu*, obok fotelika. Dostaniesz chrupki i dziesięć pytań o dinozaury.'
  ),
  noun(
    'róg',
    'угол (улицы, стола); рог',
    'a corner; a horn',
    'Piekarnia jest na *rogu*, więc skręcamy tam nawet wtedy, kiedy idziemy prosto.',
    { like: ['kąt', 'skrzyżowanie'] }
  ),
  noun(
    'kierunek',
    'направление; специальность в вузе',
    'a direction; a field of study',
    'Dzejson idzie szybko i pewnie. Tylko *kierunek* jest zły.',
    { like: ['trasa'] }
  ),
  noun(
    'odległość',
    'расстояние',
    'a distance',
    '*Odległość* od biurka do lodówki to osiem kroków. Znam ją na pamięć.',
    { also: ['dystans'] }
  ),
  other(
    'gdzieś',
    'где-то, куда-то',
    'somewhere',
    '*Gdzieś* już słyszałam tę melodię. Ach, to mój budzik.'
  ),
  other(
    'nigdzie',
    'нигде, никуда',
    'nowhere, not anywhere',
    'W sobotę *nigdzie* nie jadę. Mam już plany: koc, herbata i wyłączony telefon.'
  ),
  other(
    'wszędzie',
    'везде, повсюду',
    'everywhere',
    'W kwietniu wciąż znajdowałam *wszędzie* brokat z sylwestra, nawet w maśle.',
    { like: ['wokół'] }
  ),
  other(
    'stąd',
    'отсюда',
    'from here',
    '*Stąd* do morza jest pięćset metrów. Ogłoszenie nie kłamało, tylko nie wspomniało o bagnie.'
  ),
  other(
    'dokąd',
    'куда',
    'where to',
    '*Dokąd* prowadzi ten szlak? Według mapy do schroniska, a naprawdę do czyjegoś ogródka.',
    { also: ['gdzie'] }
  ),
  other(
    'tędy',
    'этой дорогой',
    'this way',
    'Proszę *tędy*, gabinet jest po prawej. Nie, to szafa.',
    { also: ['tą drogą'] }
  ),
  noun(
    'wschód',
    'восток; восход',
    'the east; sunrise',
    'Wstaliśmy o trzeciej, żeby zobaczyć *wschód* słońca. Słońce zostało za chmurami i miało rację.',
    { like: ['świt'] }
  ),
  noun(
    'zachód',
    'запад; закат',
    'the west; sunset',
    'Cała plaża robiła zdjęcia *zachodowi* słońca, tylko mewa patrzyła na moją rybę z frytkami.',
    { like: ['zmierzch'] }
  ),
  other(
    'głęboki',
    'глубокий',
    'deep',
    'Kałuża przed blokiem jest tak *głęboka*, że Teodor zaznaczył ją na mapie.'
  ),
  other(
    'płytki',
    'мелкий (неглубокий)',
    'shallow',
    'Morze jest tu tak *płytkie*, że pan Rudek po kwadransie marszu ma mokre tylko kostki.',
    { also: ['niegłęboki'] }
  ),
  noun(
    'wysokość',
    'высота',
    'a height, altitude',
    'Na *wysokości* dwóch tysięcy metrów nie ma już drzew ani zasięgu. Jest za to pan z głośnikiem.'
  ),
  other(
    'szeroki',
    'широкий',
    'wide',
    'Drzwi są *szerokie* na osiemdziesiąt centymetrów, a nasz nowy fotel na osiemdziesiąt jeden.',
    { like: ['przestronny', 'luźny'] }
  ),
  other(
    'wąski',
    'узкий',
    'narrow',
    'Uliczka jest tak *wąska*, że kierowcy parkują, a potem wychodzą przez bagażnik.',
    { like: ['ciasny'] }
  ),
  verb(
    'znajdować się',
    'находиться',
    'to be located',
    'Toalety *znajdują się* na końcu korytarza, a koniec kolejki jest już tutaj.',
    { also: ['mieścić się'], like: ['zmieścić się'] }
  ),
  noun(
    'wieś',
    'деревня',
    'a village, the countryside',
    'Na *wsi* budzi mnie kogut, a w mieście śmieciarka. Kogut przynajmniej się stara.',
    { also: ['wioska'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'na zewnątrz': [
    'Termometr za oknem pokazuje minus dziesięć. Skoro ___ jest taki mróz, na spacer pójdziemy do kuchni.',
    'na zewnątrz | w środku | w kuchni',
  ],
  'w środku': [
    'Otwieram wielką paczkę, a ___ tylko mała łyżeczka i trzy metry papieru. Zamawiałam krzesło.',
    'w środku | na zewnątrz | naprzeciwko',
  ],
  'na górze': [
    'Sypialnia jest ___. Co wieczór wspinam się do niej z salonu po schodach i na ostatnim stopniu już śpię.',
    'na górze | na dole | obok',
  ],
  'na dole': [
    'Winda nie działa, więc kurier czeka ___. Na piąte piętro wejdzie dopiero za duży napiwek.',
    'na dole | na górze | na balkonie',
  ],
  naprzeciwko: [
    'Nową siłownię mam ___: wystarczy przejść przez ulicę. Od stycznia macham do niej z okna.',
    'naprzeciwko | za miastem | piętro wyżej',
  ],
  wokół: [
    'Ziemia krąży ___ Słońca, a profesor po parkingu. Szuka auta, którym dziś nie przyjechał.',
    'wokół | wzdłuż | naprzeciwko',
  ],
  pomiędzy: [
    'W kanapce na drogę ser leży ___ dwiema kromkami: jedna jest na dole, druga na górze. Nie ucieknie.',
    'pomiędzy | pod | nad',
  ],
  wzdłuż: [
    'Ścieżka biegnie ___ rzeki: przez całe pięć kilometrów mamy wodę po lewej, a komary z każdej strony.',
    'wzdłuż | do | od',
  ],
  'z tyłu': [
    'Sprawdź, proszę, czy ___ nie wisi mi metka, bo własnych pleców nie widzę.',
    'z tyłu | z przodu | na rękawie',
  ],
  róg: [
    'Kino stoi na ___, więc ma dwa wejścia: z ulicy Długiej i z Krótkiej. Oczywiście czekaliśmy przy różnych.',
    'rogu | wyspie | peronie',
  ],
  kierunek: [
    'Sprawdź jeszcze raz ___, bo słońce zachodzi prosto przed nami, a mieliśmy jechać na wschód.',
    'kierunek | ciśnienie | bagaż',
  ],
  odległość: [
    'Na mapie ___ wydaje się niewielka, tylko trzy centymetry, a jedziemy już cztery godziny.',
    'odległość | prędkość | wysokość',
  ],
  gdzieś: [
    'Moje klucze muszą ___ tu być, bo bez nich nie weszłabym do domu.',
    'gdzieś | kiedyś | wszędzie',
  ],
  nigdzie: [
    'Dziś do wieczora ___ nie wychodzę, bo hydraulik ma przyjść między ósmą a osiemnastą. Albo jutro.',
    'nigdzie | nigdy | często',
  ],
  wszędzie: [
    'Po remoncie kurz jest ___: na książkach, w szafkach, a nawet w cukiernicy.',
    'wszędzie | daleko | na zewnątrz',
  ],
  stąd: [
    'Chodźmy ___, bo tu jest za głośno. Szklanki same tańczą na stole.',
    'stąd | tutaj | stamtąd',
  ],
  dokąd: [
    'Wsiadamy do taksówki. Kierowca pyta, ___ ma nas zawieźć, a my pamiętamy tylko kolor hotelu.',
    'dokąd | skąd | dlaczego',
  ],
  tędy: [
    'Do wyjścia idzie się ___, za zieloną strzałką. Za tamtymi drzwiami jest tylko magazyn i zdziwiony ochroniarz.',
    'tędy | wtedy | wszędzie',
  ],
  wschód: [
    'Kuchnia ma okna na ___, więc rano słońce je ze mną śniadanie, a po południu znika.',
    'wschód | zachód | północ',
  ],
  zachód: [
    'Z Warszawy do Berlina jedzie się na ___. Wieczorem słońce świeci kierowcy prosto w oczy.',
    'zachód | wschód | południe',
  ],
  głęboki: [
    'W tym miejscu jezioro jest tak ___, że Dzejsonowi wystaje z wody tylko fryzura.',
    'głębokie | płytkie | czyste',
  ],
  płytki: [
    'Nie skacz na główkę, bo woda jest tu za ___. Nawet kaczka tu nie pływa, tylko stoi.',
    'płytka | głęboka | ciepła',
  ],
  wysokość: [
    'Zanim kupimy tę szafę, zmierz jej ___. Sufit mamy niski i nie chcę w nim dziury.',
    'wysokość | szerokość | głębokość',
  ],
  szeroki: [
    'Łóżko jest tak ___, że mieszczą się na nim dwie osoby, duży pies i jego trzy poduszki.',
    'szerokie | wąskie | niskie',
  ],
  wąski: [
    'Korytarz w tym wagonie jest tak ___, że gdy ktoś idzie z walizką, reszta wciąga brzuchy.',
    'wąski | szeroki | długi',
  ],
  'znajdować się': [
    'Według nawigacji hotel ___ się na samym środku jeziora. Zadzwońmy lepiej do recepcji.',
    'znajduje | spóźnia | opłaca',
  ],
  wieś: [
    'Dziadkowie mieszkają na ___. Mają kury, własne pole i osiem kilometrów do sklepu.',
    'wsi | rynku | osiedlu',
  ],
};

export const signs: Record<string, Sign> = {
  'na zewnątrz': 'mdi:nature',
  'w środku': 'mdi:home-lightbulb',
  'na górze': 'mdi:home-floor-1',
  'na dole': 'mdi:home-floor-0',
  naprzeciwko: 'mdi:swap-horizontal-bold',
  wokół: 'mdi:rotate-orbit',
  pomiędzy: 'mdi:set-center',
  wzdłuż: 'mdi:road',
  'z tyłu': 'mdi:backburger',
  róg: 'mdi:vector-polyline',
  kierunek: 'mdi:directions',
  odległość: 'mdi:map-marker-distance',
  gdzieś: 'mdi:crosshairs-question',
  nigdzie: 'mdi:map-marker-off',
  wszędzie: 'mdi:globe-light',
  stąd: 'mdi:map-marker-right',
  dokąd: 'mdi:map-search',
  tędy: 'mdi:sign-direction',
  wschód: 'mdi:weather-sunset-up',
  zachód: 'mdi:weather-sunset',
  głęboki: 'mdi:diving-scuba',
  płytki: 'mdi:water',
  wysokość: 'mdi:altimeter',
  szeroki: 'mdi:unfold-more-horizontal',
  wąski: 'mdi:unfold-less-horizontal',
  'znajdować się': 'mdi:map-marker-account',
  wieś: 'mdi:barn',
};
