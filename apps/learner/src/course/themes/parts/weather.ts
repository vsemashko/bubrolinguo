import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'burza',
    'гроза',
    'a thunderstorm',
    'W czasie *burzy* pies siedzi pod łóżkiem, a obok niego pan Rudek.',
    { like: ['ulewa'] }
  ),
  noun(
    'ulewa',
    'ливень',
    'a downpour',
    'Umyłem samochód i od razu przyszła *ulewa*. Działa za każdym razem.',
    { also: ['ulewny deszcz'], like: ['burza'] }
  ),
  noun(
    'upał',
    'жара',
    'heat, a heatwave',
    'W takie *upały* pan Rudek codziennie odwiedza bank, bo mają tam klimatyzację.'
  ),
  noun(
    'mróz',
    'мороз',
    'a frost, freezing weather',
    'Jest dwadzieścia stopni *mrozu*, a Dzejson nadal chodzi w krótkim rękawku.'
  ),
  noun(
    'mgła',
    'туман',
    'a fog',
    '*Mgła* była tak gęsta, że profesor przez kwadrans czekał na autobus przed czyimś garażem.'
  ),
  noun(
    'błoto',
    'грязь на земле',
    'mud',
    'Pies wrócił ze spaceru cały w *błocie* i od razu położył się na białej kanapie.'
  ),
  noun('cień', 'тень', 'a shadow, shade', 'Usiądźmy w *cieniu*, bo moje lody to już prawie zupa.'),
  noun(
    'prognoza',
    'прогноз',
    'a forecast',
    'Według *prognozy* miało dziś nie padać. Do pracy prawie dopłynąłem.',
    { also: ['prognoza pogody'] }
  ),
  noun(
    'parasol',
    'зонт',
    'an umbrella',
    'Profesor zostawił w tramwaju już trzeci *parasol*. Za to w domu ma cztery cudze.',
    { also: ['parasolka'] }
  ),
  noun(
    'kałuża',
    'лужа',
    'a puddle',
    'Na całej ulicy jest jedna *kałuża*, a profesor i tak w nią wszedł.'
  ),
  noun(
    'komar',
    'комар',
    'a mosquito',
    'Całą noc polowałam na jednego *komara*. Rano on wyglądał lepiej niż ja.'
  ),
  noun(
    'grzyb',
    'гриб',
    'a mushroom',
    'Po czterech godzinach w lesie mamy jednego *grzyba* i trzy wersje tego, kto go znalazł.'
  ),
  noun(
    'liść',
    'лист на дереве',
    'a leaf',
    'Teodor zgrabił wszystkie *liście* i dokładnie wtedy zaczęło wiać.'
  ),
  noun(
    'jezioro',
    'озеро',
    'a lake',
    'Szukaliśmy *jeziora* bez ludzi. Wszyscy wpadli na ten sam pomysł.'
  ),
  verb(
    'zmarznąć',
    'замёрзнуть',
    'to get chilled',
    'Tak *zmarzłam* na przystanku, że przytuliłam się do automatu z kawą.',
    { pair: 'marznąć' }
  ),
  verb(
    'wiać',
    'дуть (о ветре)',
    'to blow (of the wind)',
    'Nad morzem tak *wiało*, że ręcznik pana Rudka wrócił do hotelu przed nim.',
    { pair: 'zawiać' }
  ),
  noun(
    'chmura',
    'облако, туча',
    'a cloud',
    'Jedna *chmura* szła za nami przez całą wycieczkę i czekała, aż zdejmę kurtkę.'
  ),
  noun(
    'błyskawica',
    'молния (на небе)',
    'a flash of lightning',
    'Po *błyskawicy* Karolina liczy sekundy do grzmotu, a mikrofon trzyma pod kocem.'
  ),
  noun(
    'tęcza',
    'радуга',
    'a rainbow',
    'Po deszczu była taka *tęcza*, że nawet pan Rudek podszedł do okna.'
  ),
  noun('lód', 'лёд', 'ice', 'Na parkingu był taki *lód*, że do samochodu dojechałam na torebce.'),
  noun(
    'odwilż',
    'оттепель',
    'a thaw',
    'Przyszła *odwilż* i na trawniku znalazła się moja rękawiczka z listopada.'
  ),
  noun(
    'susza',
    'засуха',
    'a drought',
    'Taka *susza*, że grzyby w lesie kurzą się jak stare meble.'
  ),
  noun(
    'wichura',
    'ураганный ветер',
    'a gale',
    '*Wichura* zabrała mi parasol i oddała go dwie ulice dalej, ale już same druty.'
  ),
  verb(
    'ochłodzić się',
    'похолодать; освежиться',
    'to get cooler',
    'Po burzy wreszcie się *ochłodziło* i mogłam znowu myśleć o pierogach.',
    { pair: 'ochładzać się' }
  ),
  noun(
    'stopień',
    'градус; ступенька',
    'a degree; a step',
    'W biurze są dwadzieścia trzy *stopnie* i trzy różne zdania, czy to zimno, czy gorąco.'
  ),
  noun(
    'świt',
    'рассвет',
    'dawn',
    'Wstałam o *świcie*, żeby upiec chleb, i obudziłam tym cały ptasi chór.'
  ),
  noun(
    'zmierzch',
    'сумерки',
    'dusk',
    'O *zmierzchu* Karolina widzi w każdym krzaku dzika, a to zwykle tylko krzak.'
  ),
  other(
    'ślisko',
    'скользко',
    'it’s slippery',
    'Było tak *ślisko*, że do sklepu dotarłam drobnymi kroczkami, jak pingwin.'
  ),
  verb(
    'zmoknąć',
    'промокнуть (под дождём)',
    'to get wet',
    'Tak *zmokłam*, że w autobusie zrobiła się wokół mnie osobna kałuża.',
    { pair: 'moknąć' }
  ),
  verb(
    'topnieć',
    'таять',
    'to melt',
    'Śnieg *topnieje*, a spod niego wychodzą rzeczy, o których nikt nie chciał pamiętać.',
    { pair: 'stopnieć' }
  ),
  noun(
    'zaspa',
    'сугроб',
    'a snowdrift',
    'Przez godzinę odkopywałam z *zaspy* samochód, który na końcu okazał się cudzy.'
  ),
  noun(
    'bałwan',
    'снеговик',
    'a snowman',
    'Ulepiliśmy *bałwana* tak dużego, że listonosz powiedział mu dzień dobry.'
  ),
  noun(
    'pora roku',
    'время года',
    'a season',
    'Moja ulubiona *pora roku* to ta, której akurat nie ma: w lutym lato, a w lipcu zima.'
  ),
  noun(
    'brzeg',
    'берег; край',
    'a shore; an edge',
    'Siedzieliśmy na *brzegu* jeziora i udawaliśmy, że łowimy coś poza komarami.'
  ),
  noun('łąka', 'луг', 'a meadow', 'Na *łące* za domem rośnie wszystko oprócz tego, co posiałam.'),
  noun(
    'piasek',
    'песок',
    'sand',
    'W bagażniku mam jeszcze *piasek* z wakacji, i to sprzed dwóch lat.'
  ),
  noun(
    'kamień',
    'камень',
    'a stone',
    'Z każdej wycieczki Karolina przywozi *kamień*, a półka już się wygina.'
  ),
];

export const gaps: Record<string, Gap> = {
  burza: [
    'Błyska się i grzmi, czyli ___ jest blisko. Pies już siedzi w szafie.',
    'burza | mgła | kałuża',
  ],
  ulewa: [
    'W taką ___ ulice zamieniają się w rzeki, a parasol tylko przeszkadza.',
    'ulewę | mgłę | podwyżkę',
  ],
  upał: ['W taki ___ nawet gołębie na rynku szukają cienia i zimnej wody.', 'upał | mróz | katar'],
  mróz: [
    'Przez tydzień był taki ___, że zamarzło jezioro, a cała wieś wyjęła łyżwy.',
    'mróz | upał | hałas',
  ],
  mgła: [
    'Przez tę ___ nie widać nawet końca ulicy. Do piekarni prowadzi nas zapach.',
    'mgłę | kałużę | prognozę',
  ],
  błoto: [
    'Po deszczu na tej ścieżce jest takie ___, że zostały w nim moje kalosze.',
    'błoto | ciśnienie | uczulenie',
  ],
  cień: ['Słońce pali, a jedyny ___ na tej plaży rzuca budka z lodami.', 'cień | bagaż | mandat'],
  prognoza: [
    'Wczorajsza ___ w radiu zapowiadała słońce, a na przystanku wszyscy stoją mokrzy i źli.',
    'prognoza | przesiadka | kałuża',
  ],
  parasol: [
    'Pada, a mój ___ znowu się nie otwiera. Kupiłem go na wyprzedaży, w słoneczny dzień.',
    'parasol | szlak | urlop',
  ],
  kałuża: [
    'Syn wskoczył w największą ___ na podwórku i ochlapał trzy sąsiadki. Przeprosił dwie.',
    'kałużę | mgłę | wiertarkę',
  ],
  komar: [
    'Zamknij okno, bo wleci ___ i będzie mi bzyczał nad uchem do rana.',
    'komar | liść | grzyb',
  ],
  grzyb: [
    'Nie wkładaj tego ___ do koszyka! Muchomor jest piękny, ale tylko na zdjęciu.',
    'grzyba | komara | plecaka',
  ],
  liść: [
    'Z drzewa przed blokiem spadł ostatni ___. Można schować grabie i wyjąć sanki.',
    'liść | komar | grzyb',
  ],
  jezioro: [
    'Domek stoi nad samym ___, więc kąpiemy się przed śniadaniem, a ryby patrzą.',
    'jeziorem | lotniskiem | skrzyżowaniem',
  ],
  zmarznąć: [
    'Włóż czapkę i rękawiczki, bo ___. Na przystanku wieje, a autobus jak zwykle się spóźni.',
    'zmarzniesz | schudniesz | zaśniesz',
  ],
  wiać: [
    'Trzymaj kapelusz, bo na moście zawsze ___. W marcu straciłam tam dwa szaliki.',
    'wieje | pasuje | smakuje',
  ],
  chmura: [
    'Było ciepło i jasno, aż nagle przyszła czarna ___ i zasłoniła słońce.',
    'chmura | tęcza | błyskawica',
  ],
  błyskawica: [
    'Najpierw ciemne niebo przecięła ___, a po kilku sekundach usłyszeliśmy huk.',
    'błyskawica | mgła | susza',
  ],
  tęcza: [
    'Po deszczu wyszło słońce i nad polami pojawiła się ___ w siedmiu kolorach.',
    'tęcza | zaspa | błyskawica',
  ],
  lód: [
    'Uważaj na schodach! W nocy był mróz i wszystko pokrył ___. Można tam jeździć na łyżwach.',
    'lód | piasek | cień',
  ],
  odwilż: [
    'W nocy przyszła ___: śnieg zamienił się w błoto, a z dachów kapie woda.',
    'odwilż | susza | wichura',
  ],
  susza: [
    'Od dwóch miesięcy nie spadła ani kropla deszczu. Rolnicy mówią, że ta ___ zniszczy zbiory.',
    'susza | ulewa | powódź',
  ],
  wichura: [
    'W nocy przeszła taka ___, że powyrywała drzewa i porwała dach z garażu.',
    'wichura | mgła | odwilż',
  ],
  'ochłodzić się': [
    'Weź sweter na wieczór, bo po zachodzie słońca mocno się ___.',
    'ochłodzi | ociepli | rozjaśni',
  ],
  stopień: [
    'Na dworze jest dziś minus dziesięć ___, więc nie zapomnij o czapce.',
    'stopni | metrów | minut',
  ],
  świt: [
    'Rybacy wypływają o ___, kiedy niebo dopiero zaczyna jaśnieć.',
    'świcie | zmierzchu | północy',
  ],
  zmierzch: [
    'Latarnie się zapalają, świat robi się szary, kury idą spać: zapada ___.',
    'zmierzch | świt | upał',
  ],
  ślisko: [
    'Idź powoli, bo po nocnym mrozie na chodniku jest bardzo ___.',
    'ślisko | duszno | sucho',
  ],
  zmoknąć: [
    'Weź parasol, bo ___. Idzie ulewa, a na przystanku nie ma daszku.',
    'zmokniesz | wyschniesz | zgłodniejesz',
  ],
  topnieć: [
    'Przyszła odwilż i śnieg zaczął ___. Na trawniku widać już pierwszą zieloną plamę.',
    'topnieć | rosnąć | zamarzać',
  ],
  zaspa: [
    'Samochód wjechał w ___ po same drzwi i bez łopaty się nie obejdzie.',
    'zaspę | ulewę | bramę',
  ],
  bałwan: ['Dzieci ulepiły ze śniegu ___ i dały mu nos z marchewki.', 'bałwana | zamek | tunel'],
  'pora roku': [
    'Jesień to moja ulubiona ___: liście są kolorowe, a w lasach pełno grzybów.',
    'pora roku | pora dnia | godzina',
  ],
  brzeg: [
    'Rozłożyliśmy koc na samym ___ jeziora, tak blisko wody, że fale lizały nam pięty.',
    'brzegu | dnie | środku',
  ],
  łąka: [
    'Krowy pasą się na ___ za wsią, gdzie trawa jest wysoka i pełno w niej kwiatów.',
    'łące | plaży | dachu',
  ],
  piasek: [
    'Po całym dniu na plaży mam ___ w butach, we włosach i nawet w kanapce.',
    'piasek | śnieg | asfalt',
  ],
  kamień: [
    'Do buta wpadł mi mały, twardy ___ i przy każdym kroku uwiera mnie w palec.',
    'kamień | liść | piasek',
  ],
};

export const signs: Record<string, Sign> = {
  burza: 'thunderstorm',
  ulewa: 'rainy',
  upał: 'sunny',
  mróz: 'mdi:snowflake',
  mgła: 'mdi:weather-fog',
  błoto: 'mdi:liquid-spot',
  cień: 'contrast',
  prognoza: 'partly-sunny',
  parasol: 'umbrella',
  kałuża: 'mdi:waves',
  komar: 'fa:mosquito',
  grzyb: 'mdi:mushroom',
  liść: 'leaf',
  jezioro: 'image',
  zmarznąć: 'cloudy-night',
  wiać: 'mdi:weather-windy-variant',
  chmura: 'mdi:clouds',
  błyskawica: 'mdi:weather-lightning',
  tęcza: 'mdi:looks',
  lód: 'mdi:snowflake-thermometer',
  odwilż: 'mdi:sun-thermometer',
  susza: 'mdi:cactus',
  wichura: 'mdi:weather-hurricane',
  'ochłodzić się': 'mdi:thermometer-chevron-down',
  stopień: 'mdi:temperature-celsius',
  świt: 'mdi:sun-angle',
  zmierzch: 'mdi:weather-sunset-down',
  ślisko: 'mdi:skate',
  zmoknąć: 'mdi:weather-rainy',
  topnieć: 'mdi:snowflake-melt',
  zaspa: 'mdi:snowflake-variant',
  bałwan: 'mdi:snowman',
  'pora roku': 'mdi:sun-snowflake',
  brzeg: 'mdi:shore',
  łąka: 'mdi:grass',
  piasek: 'mdi:shovel',
  kamień: 'mdi:landslide',
};
