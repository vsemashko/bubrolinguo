import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'poniedziałek',
    'понедельник',
    'Monday',
    'W *poniedziałek* biuro budzi się dopiero po drugiej kawie.'
  ),
  noun('rower', 'велосипед', 'a bicycle', 'Mój *rower* jest stary, ale dzwonek ma jak nowy.'),
  noun(
    'wybuch',
    'взрыв, вспышка',
    'an explosion, outburst',
    'Żart profesora wywołał *wybuch* śmiechu dopiero tydzień po wykładzie.'
  ),
  other(
    'uroczy',
    'очаровательный, прелестный',
    'charming, lovely',
    'Mieszkaliśmy w *uroczym* domku z cieknącym dachem.',
    { like: ['śliczny', 'miły', 'cudowny', 'piękny'] }
  ),
  other(
    'głęboko',
    'глубоко',
    'deeply, deep',
    'Profesor tak *głęboko* się zamyślił, że przejechał swój przystanek.',
    { like: ['głęboki'] }
  ),
  noun(
    'muzeum',
    'музей',
    'a museum',
    'W *muzeum* najdłużej staliśmy przy szatni, bo zginął numerek.',
    { like: ['zwiedzać'] }
  ),
  noun(
    'biblioteka',
    'библиотека',
    'a library',
    'W *bibliotece* jest tak cicho, że słychać, jak komuś burczy w brzuchu.'
  ),
  noun(
    'otwarcie',
    'открытие (магазина, начало)',
    'an opening',
    'Na *otwarcie* sklepu przyszło więcej klientów, niż przywieziono bułek.',
    { like: ['rozpoczęcie', 'początek', 'start', 'odkrycie'] }
  ),
  noun('kwiecień', 'апрель', 'April', 'W *kwietniu* rano noszę czapkę, a w południe jem lody.'),
  verb(
    'wytrzymać',
    'выдержать, вытерпеть',
    'to stand, to last',
    'Nie *wytrzymałem* i zjadłem ciasto przeznaczone dla gości.',
    {
      like: [
        'znosić',
        'dać radę',
        'przetrwać',
        'postawić',
        'stać',
        'cierpieć',
        'trwać',
        'zeszły',
        'ostatni',
      ],
    }
  ),
  noun(
    'wizja',
    'видение, образ будущего',
    'a vision',
    'Szarlotka ma *wizję* tortu, którego nie zmieści żadna lodówka.',
    { like: ['obraz', 'marzenie', 'pomysł'] }
  ),
  other('głodny', 'голодный', 'hungry', '*Głodny* Dzejson podnosi mniej i marudzi więcej.'),
  other(
    'europejski',
    'европейский',
    'European',
    '*Europejskie* hotele są bardzo różne, ale poduszka wszędzie jest za duża.'
  ),
  noun(
    'religia',
    'религия',
    'a religion',
    'W polskiej szkole można chodzić na *religię* albo na etykę.'
  ),
  other(
    'chiński',
    'китайский',
    'Chinese',
    'Uczę się *chińskiego* i na razie umiem liczyć do dziesięciu.'
  ),
  noun(
    'zdolność',
    'способность',
    'an ability',
    'Kot ma *zdolność* zasypiania na każdym ważnym dokumencie.',
    { like: ['umiejętność', 'talent', 'możliwość'] }
  ),
  noun(
    'straż',
    'охрана, караульная служба',
    'a guard',
    '*Straż* miejska zostawiła mi za wycieraczką liścik. Nie o miłości.',
    { like: ['ochrona', 'strażnik'] }
  ),
  noun(
    'zamiana',
    'обмен (одного на другое)',
    'a swap, an exchange',
    '*Zamiana* wyszła świetnie: mam mniejszy pokój i większy bałagan.',
    { like: ['wymiana', 'zmiana', 'zamienić się', 'wymienić'] }
  ),
  noun(
    'talent',
    'талант',
    'a talent',
    'Profesor ma *talent* do gubienia okularów, które nosi na nosie.',
    { like: ['zdolność', 'umiejętność'] }
  ),
  verb(
    'reprezentować',
    'представлять кого-то',
    'to represent',
    'Na zebraniu lokatorów *reprezentuję* siebie i psa z trzeciego piętra.',
    { like: ['przedstawić'] }
  ),
  verb(
    'sięgnąć',
    'дотянуться, протянуть руку за',
    'to reach',
    'Kot potrafi *sięgnąć* po szynkę z każdego miejsca w kuchni.',
    { like: ['wyciągnąć', 'dostać', 'osiągnąć', 'dotrzeć', 'dojść'], pair: 'sięgać' }
  ),
  noun(
    'symbol',
    'символ',
    'a symbol',
    'Dla mnie *symbolem* weekendu jest budzik odwrócony do ściany.',
    { like: ['znak'] }
  ),
  noun(
    'humor',
    'настроение; юмор',
    'a mood, humour',
    'Po kawie wraca mi *humor*, a po rachunku znowu wychodzi.',
    { like: ['nastrój', 'żart', 'klimat'] }
  ),
  other(
    'poniżej',
    'ниже (под чертой, нормой)',
    'below',
    'W biurze jest *poniżej* szesnastu stopni, więc piszę w rękawiczkach.',
    { also: ['niżej'], like: ['pod', 'nisko', 'na dole'] }
  ),
  verb(
    'przejąć',
    'взять на себя, перехватить',
    'to take over',
    'Kot *przejął* mój fotel i negocjacje nic nie dały.',
    { like: ['przyjąć', 'zastąpić', 'odebrać'] }
  ),
  verb(
    'zapisać',
    'записать',
    'to write down, to save',
    '*Zapiszę* hasło na kartce, a kartkę schowam gdzieś bardzo dobrze.',
    { like: ['skopiować', 'pisać', 'nagrać', 'zachować', 'uratować', 'ocalić'], pair: 'zapisywać' }
  ),
  noun(
    'aktor',
    'актёр',
    'an actor',
    'Sąsiad z dołu to świetny *aktor*: udaje, że nie słyszy dzwonka.',
    { like: ['artysta'] }
  ),
  noun(
    'grudzień',
    'декабрь',
    'December',
    'W *grudniu* nawet pan Rudek nuci kolędy, byle po cichu.'
  ),
  verb(
    'zastrzelić',
    'застрелить',
    'to shoot dead',
    'W westernie nikt nie chce *zastrzelić* konia, nawet czarny charakter.',
    { like: ['zabić', 'strzelić'] }
  ),
  noun(
    'mucha',
    'муха; галстук-бабочка',
    'a fly; a bow tie',
    '*Mucha* czyta ze mną gazetę i zawsze siada na najciekawszym zdaniu.',
    { like: ['lecieć', 'latać'] }
  ),
  verb(
    'ustawić',
    'расставить; настроить',
    'to set up, to arrange',
    '*Ustawiłem* pięć budzików i wyłączyłem wszystkie przez sen.',
    { like: ['postawić', 'poukładać', 'położyć', 'utworzyć'], pair: 'ustawiać' }
  ),
  verb(
    'wytłumaczyć',
    'объяснить, растолковать',
    'to explain',
    'Próbowałem *wytłumaczyć* babci internet, a ona wytłumaczyła mi, jak kisić ogórki.',
    { also: ['wyjaśnić'], like: ['wyjaśnić'] }
  ),
  noun(
    'fragment',
    'фрагмент, отрывок',
    'a fragment, an excerpt',
    'Z całej opery pamiętam *fragment*, w którym wszyscy wstali i poszli na przerwę.',
    { like: ['część', 'kawałek', 'odcinek', 'element'] }
  ),
  noun(
    'analiza',
    'анализ, разбор',
    'an analysis',
    'Po meczu w kuchni trwała *analiza*, kto źle kibicował.',
    { like: ['badanie'] }
  ),
  noun(
    'ucieczka',
    'побег, бегство',
    'an escape',
    '*Ucieczka* z zebrania skończyła się przy drzwiach: stała tam szefowa.',
    { like: ['uciec'] }
  ),
  noun(
    'ekspert',
    'эксперт, знаток',
    'an expert',
    'Każdy w biurze to *ekspert* od ekspresu, dopóki ten działa.',
    { like: ['specjalista', 'fachowiec'] }
  ),
  other(
    'lekki',
    'лёгкий (не тяжёлый, слабый)',
    'light, slight',
    'Zjedliśmy *lekką* kolację, a potem całe ciasto.',
    { like: ['delikatny', 'słaby', 'zapalić', 'światło', 'jasny', 'niewielki'] }
  ),
  verb(
    'paść',
    'упасть без сил; прозвучать',
    'to drop, to fall',
    'Po sprzątaniu *padłem* na kanapę, którą sam przed chwilą wytrzepałem.',
    {
      like: ['spaść', 'przewrócić się', 'upaść', 'spadek', 'upuścić', 'zrzucić', 'padać', 'upadek'],
    }
  ),
  noun(
    'istnienie',
    'существование',
    'existence',
    'Syn przypomina sobie o *istnieniu* odkurzacza tylko przed wizytą babci.',
    { like: ['życie', 'obecność'] }
  ),
  noun(
    'klatka',
    'клетка для животных; подъезд',
    'a cage; a stairwell',
    '*Klatkę* dla chomika zrobił Teodor, z windą i domofonem.',
    { like: ['klatka schodowa'] }
  ),
  noun(
    'pojazd',
    'транспортное средство',
    'a vehicle',
    'Hulajnoga to też *pojazd*, choć wygląda jak zabawka z ambicjami.',
    { like: ['samochód', 'wóz', 'transport'] }
  ),
  noun(
    'gracz',
    'игрок',
    'a player',
    'Najlepszy *gracz* w naszej rodzinie to babcia, która „nie zna zasad”.',
    { like: ['zawodnik'] }
  ),
  noun(
    'start',
    'старт, начало (гонки, полёта)',
    'a start, a take-off',
    '*Start* diety wyznaczyłem na jutro, już kolejny raz.',
    { like: ['początek', 'rozpoczęcie', 'otwarcie', 'zaczynać', 'zacząć', 'startować'] }
  ),
  other(
    'fizyczny',
    'физический',
    'physical',
    'Praca *fizyczna* jest zdrowa, zwłaszcza gdy wykonuje ją ktoś inny.'
  ),
  verb(
    'przerażać',
    'пугать, приводить в ужас',
    'to terrify, to appal',
    '*Przeraża* mnie cisza w pokoju dzieci.',
    { pair: 'przerazić' }
  ),
  noun(
    'uśmiech',
    'улыбка',
    'a smile',
    'Z *uśmiechem* można w urzędzie załatwić prawie tyle co z załącznikiem.',
    { like: ['uśmiechnąć się'] }
  ),
  noun(
    'fundusz',
    'фонд, денежные средства',
    'a fund',
    'Nasz *fundusz* na wakacje mieści się w słoiku po dżemie.',
    { like: ['fundacja', 'budżet'] }
  ),
  noun(
    'fabryka',
    'фабрика, завод',
    'a factory',
    'Obok *fabryki* czekolady nawet korek jest przyjemny.',
    { like: ['zakład'] }
  ),
  other('głośno', 'громко', 'loudly', 'Dzieci *głośno* obiecały, że będą cicho.'),
  noun(
    'księżniczka',
    'принцесса',
    'a princess',
    'Nasza *księżniczka* ma trzy lata i nie uznaje rajstop.'
  ),
  other(
    'całkowity',
    'полный, абсолютный',
    'complete, total',
    'Na zebraniu panowała *całkowita* zgoda, bo nikt nie słuchał.',
    { like: ['pełny', 'cały', 'kompletny', 'suma', 'ukończyć'] }
  ),
  verb(
    'przebywać',
    'находиться, пребывать (офиц.)',
    'to stay, to reside',
    'Kot *przebywa* obecnie na szafie i nie udziela wywiadów.',
    { like: ['być', 'znajdować się', 'mieszkać', 'pobyt'] }
  ),
  other(
    'dziwnie',
    'странно',
    'strangely',
    'Zrobiło się *dziwnie* cicho, więc poszedłem sprawdzić, co robi pies.'
  ),
  verb(
    'przejrzeć',
    'просмотреть, пролистать',
    'to look through',
    '*Przejrzałem* lodówkę trzy razy i nadal nic się nie pojawiło.',
    { like: ['obejrzeć', 'sprawdzić'], pair: 'przeglądać' }
  ),
  noun(
    'scenariusz',
    'сценарий',
    'a script, a scenario',
    'Nasze wakacje miały *scenariusz*, ale pogoda go nie czytała.'
  ),
  other(
    'wojenny',
    'военный (о войне)',
    'war, wartime',
    'Dziadek lubi filmy *wojenne*, a zasypia przed pierwszą bitwą.',
    { like: ['wojskowy', 'wojna'] }
  ),
  other(
    'nocny',
    'ночной',
    'night, nocturnal',
    '*Nocna* wyprawa do lodówki skończyła się spotkaniem z całą rodziną.',
    { like: ['noc'] }
  ),
  noun(
    'więzień',
    'заключённый, узник',
    'a prisoner',
    'Czuję się jak *więzień*: dopóki nie skończę sprzątać, nie wyjdę.'
  ),
  verb(
    'uwolnić',
    'освободить, выпустить на волю',
    'to set free',
    'Udało mi się *uwolnić* palec ze słoika po pięciu minutach.',
    { like: ['wypuścić', 'zwolnić'] }
  ),
  noun(
    'adwokat',
    'адвокат',
    'a lawyer, an attorney',
    'Pies ma w domu *adwokata*: córka broni go po każdym zjedzonym bucie.',
    { like: ['prawnik', 'obrońca'] }
  ),
  noun(
    'plac',
    'площадь; площадка',
    'a square, a playground',
    'Na *placu* zabaw najdłużej huśtają się tatusiowie.',
    { like: ['rynek', 'powierzchnia'] }
  ),
  verb('biegać', 'бегать', 'to run', '*Biegam* codziennie, głównie za autobusem.', {
    like: ['biec', 'zarządzać', 'bieg'],
  }),
  noun(
    'burmistrz',
    'мэр (небольшого города)',
    'a mayor',
    '*Burmistrz* obiecał ławkę i przyszedł ją uroczyście otworzyć.'
  ),
  verb(
    'gotować',
    'варить, готовить еду',
    'to cook, to boil',
    '*Gotuję* wodę na herbatę i uważam to za obiad w budowie.',
    { like: ['podgrzać', 'kucharz'], pair: 'ugotować' }
  ),
  noun(
    'konsekwencja',
    'последствие; последовательность',
    'a consequence',
    'Zjadłem cały słoik ogórków i ponoszę *konsekwencje*: nie ma ogórków.',
    { like: ['skutek', 'wynik', 'efekt', 'rezultat'] }
  ),
  other(
    'darmowy',
    'бесплатный',
    'free of charge',
    'Nic tak nie smakuje jak *darmowe* próbki sera.',
    { like: ['za darmo'] }
  ),
  noun(
    'mur',
    'стена (ограда, крепостная)',
    'a wall',
    'Za *murem* sąsiedzi mają jabłonie, a my jabłka.',
    { like: ['ściana'] }
  ),
  noun('sierpień', 'август', 'August', 'W *sierpniu* w biurze jesteśmy tylko ja i wentylator.'),
  noun(
    'liga',
    'лига',
    'a league',
    'Nasza drużyna gra w *lidze*, o której słyszeli głównie nasi rodzice.'
  ),
  other(
    'niewielki',
    'небольшой',
    'small, slight',
    'Mam *niewielki* balkon, ale zmieściły się na nim trzy krzesła i suszarka.',
    { like: ['mały', 'drobny', 'lekki'] }
  ),
  verb(
    'przywrócić',
    'восстановить, вернуть (прежнее)',
    'to restore',
    'Jedna drzemka potrafi *przywrócić* mi wiarę w ludzi.',
    { like: ['odnowić', 'zwrócić', 'oddać'], pair: 'przywracać' }
  ),
  other('typowy', 'типичный', 'typical', '*Typowy* poniedziałek: kawa jest, kubka nie ma.', {
    like: ['zwykły', 'normalny', 'zwyczajny'],
  }),
  noun(
    'temperatura',
    'температура',
    'a temperature',
    'W biurze o *temperaturę* toczy się spór: jedni w szalikach, drudzy w sandałach.',
    { like: ['gorączka'] }
  ),
  noun(
    'styczeń',
    'январь',
    'January',
    'W *styczniu* siłownia jest pełna, a w lutym znów mam wszystkie maszyny dla siebie.'
  ),
  noun('listopad', 'ноябрь', 'November', '*Listopad* to miesiąc, w którym koc staje się ubraniem.'),
  noun(
    'zimno',
    'холодно; холод',
    'cold (it’s cold); the cold',
    'Jest mi *zimno*, ale kurtki nie założę, bo mama miałaby rację.',
    { like: ['mróz', 'zimny'] }
  ),
  noun(
    'porównanie',
    'сравнение',
    'a comparison',
    'W *porównaniu* z moim biurkiem każde inne wygląda na posprzątane.'
  ),
  verb(
    'skrzywdzić',
    'обидеть, причинить зло',
    'to harm, to wrong',
    'Nie chciałem nikogo *skrzywdzić*, po prostu zjadłem ostatni kawałek.',
    { like: ['zranić', 'szkodzić', 'krzywda', 'niewłaściwy'], pair: 'krzywdzić' }
  ),
];

export const gaps: Record<string, Gap> = {
  poniedziałek: [
    'Dziś jest niedziela, więc jutro będzie ___, a z nim budzik o szóstej.',
    'poniedziałek | wtorek | czwartek',
  ],
  rower: ['Złapałam gumę i resztę drogi prowadziłam ___ za kierownicę.', 'rower | konia | psa'],
  wybuch: [
    'Pękła butla z gazem i z ogromnym hukiem doszło do ___.',
    'wybuchu | remontu | przeglądu',
  ],
  uroczy: [
    'Szczeniak w czerwonym sweterku był tak ___, że każdy chciał go pogłaskać.',
    'uroczy | groźny | obojętny',
  ],
  głęboko: [
    'Dziecko spało tak ___, że nie obudził go nawet odkurzacz.',
    'głęboko | płytko | lekko',
  ],
  muzeum: [
    'W niedzielę poszliśmy do ___ oglądać stare obrazy i zbroje.',
    'muzeum | biblioteki | piekarni',
  ],
  biblioteka: [
    'Nie kupuję tej powieści: wypożyczę ją z ___ i oddam za miesiąc.',
    'biblioteki | księgarni | apteki',
  ],
  otwarcie: [
    'Sklep jeszcze nie działa. Na uroczystym ___ w sobotę burmistrz przetnie wstęgę.',
    'otwarciu | zamknięciu | sprzątaniu',
  ],
  kwiecień: [
    'Po marcu przychodzi ___, a z nim pogoda, która sama nie wie, czego chce.',
    'kwiecień | maj | luty',
  ],
  wytrzymać: [
    'Było tak nudno, że nie ___ do końca filmu i wyszłam po pół godzinie.',
    'wytrzymałam | doczytałam | zasnęłam',
  ],
  wizja: [
    'Szefowa ma ___ firmy za dziesięć lat: sto osób i ekspres, który działa.',
    'wizję | fotografię | pamiątkę',
  ],
  głodny: [
    'Od rana nic nie jadłem i jestem tak ___, że pachnie mi nawet tektura.',
    'głodny | syty | najedzony',
  ],
  europejski: [
    'Francja, Włochy i Polska to państwa ___.',
    'europejskie | azjatyckie | afrykańskie',
  ],
  religia: [
    'Na lekcji ___ uczniowie poznawali, w co wierzą buddyści i muzułmanie.',
    'religii | chemii | matematyki',
  ],
  chiński: [
    'Zamówiliśmy ___ zupę z sosem sojowym i pałeczki, bo dziś jemy jak w Pekinie.',
    'chińską | włoską | francuską',
  ],
  zdolność: [
    'Teodor ma rzadką ___: potrafi spakować całą kuchnię do trzech kartonów.',
    'zdolność | alergię | pretensję',
  ],
  straż: [
    'Z balkonu leciał gęsty dym, więc Karolina zadzwoniła po ___ pożarną.',
    'straż | policję | taksówkę',
  ],
  zamiana: [
    'Ja wezmę twój dyżur w sobotę, a ty mój w środę. Pasuje ci taka ___?',
    'zamiana | obniżka | podwyżka',
  ],
  talent: ['Dzejson ma ogromny ___ do fryzur: z trzech włosów robi loki.', 'talent | żal | wstręt'],
  reprezentować: [
    'Adwokat będzie ___ panią w sądzie, więc nie musi pani mówić sama.',
    'reprezentować | przesłuchiwać | oskarżać',
  ],
  sięgnąć: ['Weszłam na krzesło, żeby ___ po słoik z najwyższej półki.', 'sięgnąć | zejść | wyjść'],
  symbol: [
    'Czterolistna koniczyna to ___ szczęścia, dlatego Karolina nosi ją w portfelu.',
    'symbol | brak | koniec',
  ],
  humor: [
    'Po dobrym śniadaniu profesor ma świetny ___ i żartuje ze studentami.',
    'humor | smutek | katar',
  ],
  poniżej: ['W nocy będzie silny mróz: temperatura spadnie ___ zera.', 'poniżej | powyżej | obok'],
  przejąć: [
    'Karolina idzie na urlop. Żeby praca nie stanęła, Teodor ___ jej obowiązki.',
    'przejmie | odrzuci | zlekceważy',
  ],
  zapisać: [
    'Mam słabą pamięć do liczb, więc ___ sobie twój numer w telefonie.',
    'zapiszę | skasuję | zablokuję',
  ],
  aktor: ['Z zawodu jest ___: gra w teatrze i w serialach.', 'aktorem | hydraulikiem | kierowcą'],
  grudzień: [
    'Ostatni miesiąc roku to ___, dlatego właśnie wtedy jest sylwester.',
    'grudzień | listopad | styczeń',
  ],
  zastrzelić: [
    'Szeryf w starym filmie nie chce ___ bandyty, więc tylko wytrąca mu broń.',
    'zastrzelić | obudzić | zatrudnić',
  ],
  mucha: ['Do ucha bzyczała mi ___ i nie dała się przegonić gazetą.', 'mucha | ryba | żaba'],
  ustawić: [
    'Jutro mam pociąg o piątej, więc muszę ___ budzik na czwartą.',
    'ustawić | zepsuć | ściszyć',
  ],
  wytłumaczyć: [
    'Nie rozumiem tego zadania. Możesz mi je jeszcze raz ___?',
    'wytłumaczyć | ocenić | schować',
  ],
  fragment: [
    'Nie czytałem całej powieści, znam tylko krótki ___ z podręcznika.',
    'fragment | egzamin | paragon',
  ],
  analiza: [
    'Zanim firma otworzy nowy sklep, potrzebna jest dokładna ___ kosztów.',
    'analiza | podwyżka | strata',
  ],
  ucieczka: [
    'Chomik znalazł otwarte drzwiczki i rozpoczął wielką ___ pod kanapę.',
    'ucieczkę | drzemkę | wyprzedaż',
  ],
  ekspert: [
    'Nie wiemy, skąd ta plama na suficie, więc wezwaliśmy ___, który się na tym zna.',
    'eksperta | aktora | fryzjera',
  ],
  lekki: ['Ta walizka jest tak ___, że dziecko podnosi ją jedną ręką.', 'lekka | ciężka | pełna'],
  paść: [
    'Po meczu byliśmy tak zmęczeni, że ___ na trawę i długo nie wstawaliśmy.',
    'padliśmy | wybiegliśmy | wskoczyliśmy',
  ],
  istnienie: [
    'Nie wiedziałam o ___ tej kawiarni, dopóki nie poczułam zza rogu zapachu kawy.',
    'istnieniu | zamknięciu | remoncie',
  ],
  klatka: [
    'Papuga wróciła do swojej ___ i sama zamknęła za sobą drzwiczki.',
    'klatki | szuflady | walizki',
  ],
  pojazd: ['Rower, autobus i tramwaj to ___, a chodnik już nie.', 'pojazdy | budynki | zwierzęta'],
  gracz: ['W tej planszówce każdy ___ dostaje na początku siedem kart.', 'gracz | widz | kibic'],
  start: ['Biegacze czekali na linii ___ na sygnał sędziego.', 'startu | autobusu | tramwaju'],
  fizyczny: [
    'Noszenie pianina to ciężki wysiłek ___, po którym bolą plecy i ręce.',
    'fizyczny | umysłowy | teoretyczny',
  ],
  przerażać: [
    'Nie boję się myszy ani pająków, ale ___ mnie rachunek za prąd.',
    'przeraża | cieszy | nudzi',
  ],
  uśmiech: [
    'Pani w okienku przywitała mnie miłym ___, więc od razu przestałem się bać.',
    'uśmiechem | krzykiem | mandatem',
  ],
  fundusz: [
    'NFZ to Narodowy ___ Zdrowia, z którego płaci się za leczenie.',
    'Fundusz | Festiwal | Teatr',
  ],
  fabryka: [
    'W tej ___ dwieście osób produkuje lodówki na taśmie.',
    'fabryce | bibliotece | aptece',
  ],
  głośno: ['Mów ___, bo babcia siedzi daleko i nic nie słyszy.', 'głośno | cicho | krótko'],
  księżniczka: [
    'Córka króla to ___, choćby chodziła w kaloszach.',
    'księżniczka | służąca | kucharka',
  ],
  całkowity: [
    'Księżyc zasłonił całe Słońce, nie widać ani kawałka: to zaćmienie ___.',
    'całkowite | częściowe | sztuczne',
  ],
  przebywać: [
    'Cudzoziemiec, który chce legalnie ___ w Polsce dłużej, składa wniosek o kartę pobytu.',
    'przebywać | parkować | głosować',
  ],
  dziwnie: [
    'Silnik zaczął ___ stukać, choć nigdy dotąd tak nie robił, więc jadę do mechanika.',
    'dziwnie | normalnie | zwyczajnie',
  ],
  przejrzeć: [
    'Przed spotkaniem chcę jeszcze raz ___ notatki, żeby nie pomylić liczb.',
    'przejrzeć | podrzeć | zgubić',
  ],
  scenariusz: [
    'Reżyser ma już aktorów i kamery, brakuje tylko ___, więc nikt nie wie, co mówić.',
    'scenariusza | krzesła | plakatu',
  ],
  wojenny: ['To film ___: żołnierze walczą na froncie.', 'wojenny | przyrodniczy | kulinarny'],
  nocny: [
    'Po północy wracam autobusem ___, bo dzienne już nie jeżdżą.',
    'nocnym | porannym | szkolnym',
  ],
  więzień: ['Strażnik zaprowadził ___ z powrotem do celi.', 'więźnia | sędziego | świadka'],
  uwolnić: [
    'Strażacy rozcięli siatkę, żeby ___ jeża, który się w nią zaplątał.',
    'uwolnić | zważyć | wykąpać',
  ],
  adwokat: [
    'Oskarżony nie zna przepisów, więc w sądzie broni go ___.',
    'adwokat | prokurator | weterynarz',
  ],
  plac: [
    'Na środku miasta jest duży ___ z fontanną, przy którym stoi ratusz.',
    'plac | peron | korytarz',
  ],
  biegać: [
    'Od kiedy co rano ___ przed pracą, mam świetną kondycję i szybko zużywam buty sportowe.',
    'biegam | czytam | gotuję',
  ],
  burmistrz: [
    'Małym miastem rządzi ___, a dużym zwykle prezydent.',
    'burmistrz | sołtys | dyrektor',
  ],
  gotować: ['Makaron trzeba ___ w dużym garnku z osoloną wodą.', 'ugotować | usmażyć | upiec'],
  konsekwencja: [
    'Nie zapłaciłeś rachunku w terminie i teraz ponosisz ___: doszły odsetki.',
    'konsekwencje | zyski | nagrody',
  ],
  darmowy: [
    'Nie zapłaciłem ani grosza, bo wstęp do muzeum był dziś ___.',
    'darmowy | drogi | płatny',
  ],
  mur: ['Dawne miasto otaczał wysoki ___ z cegły z czterema bramami.', 'mur | most | dach'],
  sierpień: [
    'Wakacje to lipiec i ___, a we wrześniu dzieci wracają do szkoły.',
    'sierpień | maj | październik',
  ],
  liga: [
    'Ta ___ ma osiemnaście drużyn, a po sezonie dwie najsłabsze spadają do niższej.',
    'liga | piłka | bramka',
  ],
  niewielki: [
    'Mieszkanie jest ___, więc zamiast stołu mamy deskę do prasowania.',
    'niewielkie | przestronne | ogromne',
  ],
  przywrócić: [
    'Usunąłem ważny plik, ale informatyk umie go ___ z kosza.',
    'przywrócić | wydrukować | przetłumaczyć',
  ],
  typowy: [
    'Dwa stopnie, mżawka i wiatr to ___ polski listopad, nic dziwnego.',
    'typowy | wyjątkowy | tropikalny',
  ],
  temperatura: [
    'Dziecko ma rozpalone czoło, więc mama mierzy mu ___.',
    'temperaturę | wzrost | stopę',
  ],
  styczeń: ['Nowy rok zaczyna się w ___, tuż po sylwestrze.', 'styczniu | marcu | grudniu'],
  listopad: [
    'Pierwszego ___ Polacy chodzą na cmentarze i zapalają znicze.',
    'listopada | maja | czerwca',
  ],
  zimno: ['Trzęsę się z ___, bo kaloryfery od rana nie grzeją.', 'zimna | gorąca | nudy'],
  porównanie: [
    'W ___ z Warszawą nasze miasteczko jest ciche jak biblioteka.',
    'porównaniu | zgodzie | kontakcie',
  ],
  skrzywdzić: [
    'Ten pies jest wielki, ale łagodny i nawet muchy by nie ___.',
    'skrzywdził | nakarmił | zawołał',
  ],
};

export const signs: Record<string, Sign> = {
  rower: 'mdi:bicycle',
  religia: 'mdi:star-crescent',
  straż: 'mdi:tower-fire',
  zamiana: 'mdi:swap-vertical',
  symbol: 'mdi:fleur-de-lis',
  zapisać: 'mdi:pencil-box',
  zastrzelić: 'mdi:magazine-pistol',
  fragment: 'mdi:content-cut',
  analiza: 'mdi:axis-arrow-info',
  pojazd: 'mdi:jeepney',
  gracz: 'mdi:controller',
  przejrzeć: 'mdi:archive-eye',
  scenariusz: 'mdi:script-text-play',
  gotować: 'mdi:stove',
  przywrócić: 'mdi:backup-restore',
  temperatura: 'mdi:thermometer-probe',
  zimno: 'mdi:thermometer-low',
};
