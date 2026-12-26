import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'ostro',
    'резко; остро (о еде)',
    'sharply; spicily (of food)',
    'Autobus *ostro* zahamował i wszyscy nagle poznali się bliżej.',
    { also: ['pikantnie', 'gwałtownie'], like: ['ostry', 'pikantny'] }
  ),
  noun(
    'nieruchomość',
    'недвижимость',
    'a property, real estate',
    'Teodor obejrzał czterdzieści *nieruchomości* i kupił nową szafkę do starego mieszkania.',
    { like: ['własność', 'majątek'] }
  ),
  noun('ranek', 'утро', 'a morning', 'Był zimny *ranek*, a mój rower uznał, że dziś nie pracuje.', {
    also: ['poranek'],
    like: ['rano', 'świt', 'poranek', 'ranny'],
  }),
  noun(
    'podanie',
    'заявление (письменная просьба)',
    'a written application',
    'Napisałam *podanie* o dłuższy urlop. Szef oddał je z poprawionymi przecinkami.',
    { like: ['wniosek', 'prośba'] }
  ),
  noun(
    'małpa',
    'обезьяна',
    'a monkey, an ape',
    'W zoo *małpa* długo oglądała mój kapelusz i wyraźnie miała zastrzeżenia.'
  ),
  verb(
    'uwięzić',
    'заточить; запереть, не выпустить',
    'to imprison, to trap',
    'Zepsuta winda *uwięziła* sąsiadów z parteru, którzy chcieli tylko spróbować.',
    { like: ['zamknąć', 'pułapka'] }
  ),
  verb(
    'zapobiec',
    'предотвратить',
    'to prevent',
    'Szybka reakcja kucharza *zapobiegła* pożarowi i uratowała naleśniki.',
    { like: ['unikać', 'chronić'], pair: 'zapobiegać' }
  ),
  noun(
    'taksówka',
    'такси',
    'a taxi',
    'Zamówiłam *taksówkę* na szóstą, a kierowca przyjechał o piątej i zjadł ze mną śniadanie.',
    { also: ['taxi'] }
  ),
  noun(
    'łaska',
    'милость, одолжение',
    'grace, a favour',
    'Syn zrobił mi *łaskę* i umył kubek. Swój.',
    { like: ['przysługa'] }
  ),
  noun(
    'tatuaż',
    'татуировка',
    'a tattoo',
    'Dzejson ma na ramieniu *tatuaż* z nożyczkami, żeby klienci nie mieli wątpliwości.'
  ),
  verb(
    'świadczyć',
    'свидетельствовать о чём-то',
    'to be a sign of',
    'Pusta lodówka *świadczy* o tym, że Szarlotka znowu piekła dla całej klatki.',
    { like: ['dowodzić', 'wskazać'] }
  ),
  noun(
    'napaść',
    'нападение',
    'an attack, an assault',
    'Policja wyjaśnia sprawę *napaści* na taksówkarza i prosi świadków o kontakt.',
    { also: ['atak'], like: ['atak'] }
  ),
  noun(
    'nauczycielka',
    'учительница',
    'a (woman) teacher',
    'Moja *nauczycielka* polskiego poprawia mi błędy nawet w esemesach.',
    { also: ['pani nauczycielka'] }
  ),
  other(
    'ekonomiczny',
    'экономический; экономичный',
    'economic; economical',
    'Teodor wybrał *ekonomiczny* tryb pralki i czeka na pranie do jutra.'
  ),
  verb(
    'pływać',
    'плавать',
    'to swim; to sail',
    'W sobotę rano *pływam*, a potem zjadam wszystko, co spaliłem.'
  ),
  verb(
    'przegapić',
    'пропустить, прозевать',
    'to miss (through not noticing)',
    'Zagadałam się i *przegapiłam* swój przystanek, a potem jeszcze dwa.',
    { also: ['przeoczyć'], like: ['ominie mnie', 'stracić', 'opuścić', 'ominąć', 'panna'] }
  ),
  noun(
    'lokalizacja',
    'расположение, местоположение',
    'a location',
    'Mieszkanie ma świetną *lokalizację*: okno wychodzi prosto na piekarnię.',
    { also: ['położenie'], like: ['okolica'] }
  ),
  noun(
    'grosz',
    'грош, копейка (1/100 злотого)',
    'a grosz, a penny',
    'Liczył każdy *grosz*, a potem kupił złotą klamkę do piwnicy.'
  ),
  verb(
    'zakazać',
    'запретить',
    'to forbid, to ban',
    'Lekarz *zakazał* mu kawy, więc pije ją teraz z filiżanki po herbacie.',
    { also: ['zabronić'], like: ['zakaz', 'zabronić'], pair: 'zakazywać' }
  ),
  noun(
    'spór',
    'спор, конфликт сторон',
    'a dispute',
    '*Spór* o miejsce na parkingu trwa dłużej niż budowa całego osiedla.',
    { like: ['kłótnia', 'awantura'] }
  ),
  verb(
    'omówić',
    'обсудить, разобрать',
    'to discuss, to go over',
    '*Omówmy* to jutro, bo dziś wszyscy myślą już tylko o obiedzie.',
    { like: ['rozmawiać', 'rozebrać'], pair: 'omawiać' }
  ),
  other(
    'zaginiony',
    'пропавший',
    'missing',
    '*Zaginiony* pilot od telewizora znalazł się po tygodniu w kieszeni szlafroka.'
  ),
  noun('sól', 'соль', 'salt', 'Podaj mi *sól*, proszę, bo ta zupa smakuje jak ciepła woda.', {
    like: ['posolić'],
  }),
  noun(
    'cela',
    'камера (в тюрьме); келья',
    'a (prison) cell',
    'Przewodnik pokazał nam *celę*, w której kiedyś trzymano więźniów.',
    { like: ['więzienie', 'kamera'] }
  ),
  verb(
    'opracować',
    'разработать, составить',
    'to work out, to draw up',
    'Teodor *opracował* plan sprzątania z mapą, legendą i terminem na poprawki.',
    {
      also: ['przygotować'],
      like: ['przygotować', 'zaplanować', 'zaprojektować', 'udać się', 'domyślić się'],
      pair: 'opracowywać',
    }
  ),
  noun(
    'twórca',
    'создатель, творец',
    'a creator, a maker',
    '*Twórca* tej gry chyba nigdy nie próbował przejść drugiego poziomu.',
    { like: ['autor'] }
  ),
  verb(
    'odczuwać',
    'ощущать, испытывать',
    'to feel, to experience',
    'Po przeprowadzce nadal *odczuwam* skutki noszenia pianina.',
    { also: ['czuć'], like: ['poczuć', 'testować', 'doświadczenie', 'przeżyć', 'przeżycie'] }
  ),
  noun(
    'uraz',
    'травма, повреждение',
    'an injury',
    'Po meczu z kolegami z biura mam *uraz* kolana i dużo pytań o sens sportu.',
    { like: ['kontuzja', 'rana', 'zniszczenie', 'uszkodzenie'] }
  ),
  noun(
    'dochodzenie',
    'расследование',
    'an investigation, an inquiry',
    'Policja prowadzi *dochodzenie* w sprawie kradzieży roweru.',
    { also: ['śledztwo'] }
  ),
  other(
    'karny',
    'уголовный, штрафной',
    'criminal; penalty',
    'Sędzia dyktuje rzut *karny*, a pan Rudek z wrażenia otwiera jedno oko.',
    { like: ['kara', 'przestępca'] }
  ),
  verb(
    'wysłuchać',
    'выслушать, дослушать',
    'to hear out',
    'Fryzjer *wysłuchał* całej historii rozwodu i dopiero potem zapytał, jak strzyc.',
    { like: ['słuchać', 'usłyszeć'] }
  ),
  verb(
    'odbić',
    'отбить; отразить',
    'to hit back; to reflect',
    'Bramkarz *odbił* piłkę tak mocno, że poleciała na drugi koniec boiska.',
    { like: ['skopiować'], pair: 'odbijać' }
  ),
  noun(
    'sława',
    'слава, известность; знаменитость',
    'fame; a celebrity',
    '*Sława* przyszła nagle: sernik Szarlotki pokazali w lokalnej telewizji.',
    { like: ['sławny', 'sukces'] }
  ),
  noun(
    'wizerunek',
    'имидж, образ; изображение',
    'an image',
    'Firma dba o *wizerunek*, dlatego sztuczne drzewko przed wejściem jest myte co tydzień.',
    { like: ['obraz', 'wygląd', 'oblicze'] }
  ),
  verb(
    'ważyć',
    'весить; взвешивать',
    'to weigh',
    'Mój plecak *waży* tyle co małe dziecko, a mam w nim tylko „najpotrzebniejsze rzeczy”.'
  ),
  noun(
    'imperium',
    'империя',
    'an empire',
    'Zaczął od jednej budki z goframi, a dziś ma gofrowe *imperium* na całym wybrzeżu.',
    { like: ['państwo'] }
  ),
  noun(
    'izba',
    'палата (парламента); горница',
    'a chamber; a room in a cottage',
    'W skansenie oglądaliśmy *izbę* z piecem, na którym kiedyś się spało.',
    { like: ['pokój', 'sala'] }
  ),
  noun(
    'zupa',
    'суп',
    'soup',
    'Babcia twierdzi, że *zupa* leczy wszystko, i na wszelki wypadek gotuje wiadro.'
  ),
  noun(
    'zdobycie',
    'получение, завоевание',
    'gaining, conquest',
    '*Zdobycie* biletów na ten koncert zajęło mi więcej czasu niż sam koncert.',
    { like: ['odbiór'] }
  ),
  noun(
    'władca',
    'правитель, повелитель',
    'a ruler, a lord',
    'Kot czuje się *władcą* mieszkania i wpuszcza nas tylko z jedzeniem.',
    { like: ['król', 'władza'] }
  ),
  other(
    'prasowy',
    'относящийся к прессе',
    'press (adj.)',
    'Na konferencji *prasowej* rzecznik odpowiedział na wszystkie pytania oprócz tych, które zadano.',
    { like: ['nacisnąć', 'prasa'] }
  ),
  other(
    'świąteczny',
    'праздничный',
    'festive, holiday (adj.)',
    'W sklepie gra już *świąteczna* muzyka, a ja jeszcze nie schowałam sandałów.',
    { like: ['święto'] }
  ),
  noun(
    'ładunek',
    'груз; заряд',
    'a load, cargo; a charge',
    'Winda przyjęła *ładunek*, czyli kanapę i Dzejsona, po czym stanęła między piętrami.',
    { like: ['towar', 'bagaż', 'ładować', 'zarzut', 'oskarżenie'] }
  ),
  noun(
    'zdrajca',
    'предатель, изменник',
    'a traitor',
    'Kto zjadł ostatni kawałek? W naszej kuchni ukrywa się *zdrajca*.'
  ),
  other(
    'artystyczny',
    'художественный, артистический',
    'artistic',
    'Szarlotka nazwała przypalony wzór na cieście efektem *artystycznym*.',
    { like: ['sztuka'] }
  ),
  noun(
    'popołudnie',
    'время после обеда',
    'an afternoon',
    'W niedzielne *popołudnie* cały blok śpi, tylko ktoś wierci.',
    { like: ['południe'] }
  ),
  noun(
    'cięcie',
    'разрез; сокращение расходов',
    'a cut; spending cuts',
    'Po *cięciach* w budżecie biuro ma jedną drukarkę i trzy kalendarze.',
    { like: ['kroić', 'ciąć'] }
  ),
  verb(
    'cofnąć się',
    'отступить, попятиться; вернуться назад',
    'to step back, to go back',
    'Kierowca *cofnął się* po walizkę, którą zostawił na środku przystanku.',
    { like: ['wrócić', 'zawrócić'], pair: 'cofać się' }
  ),
  noun(
    'rekord',
    'рекорд',
    'a record',
    'Pobiliśmy *rekord*: dziewięć osób w dwuosobowym namiocie.',
    { like: ['wynik', 'nagrać', 'płyta', 'zapis'] }
  ),
  noun(
    'gitara',
    'гитара',
    'a guitar',
    'Sąsiad kupił *gitarę* i od miesiąca ćwiczy początek jednej piosenki.'
  ),
  noun(
    'matematyka',
    'математика',
    'mathematics',
    'Z *matematyką* nie miałem problemów, dopóki nie pojawiły się w niej litery.'
  ),
  noun(
    'oblicze',
    'лицо, облик (книжное)',
    'a face, a countenance',
    'W *obliczu* pustej lodówki cała rodzina nagle zaczęła się zgadzać.',
    { like: ['twarz', 'wygląd', 'wizerunek', 'osoba', 'mina'] }
  ),
  noun(
    'strzelec',
    'стрелок; бомбардир (в спорте)',
    'a shooter; a goal scorer',
    'Najlepszy *strzelec* naszej drużyny strzelił w tym roku dwa gole, w tym jednego do naszej bramki.'
  ),
  other(
    'dziecięcy',
    'детский',
    'children’s, childlike',
    'Profesor cieszy się *dziecięcą* radością z każdej kałuży.',
    { also: ['dla dzieci'] }
  ),
  noun(
    'polowanie',
    'охота',
    'a hunt, hunting',
    'Sobotnie *polowanie* na miejsce do parkowania trwało czterdzieści minut i skończyło się sukcesem.',
    { like: ['chęć'] }
  ),
  noun(
    'zasób',
    'запас, ресурс',
    'a stock, a resource',
    'Mój *zasób* cierpliwości kończy się zwykle przy trzecim „a dlaczego?”.',
    { like: ['zapas'] }
  ),
  noun(
    'skrzynka',
    'ящик; почтовый ящик',
    'a box, a crate; a mailbox',
    'W *skrzynce* leżą rachunek, ulotka pizzerii i ulotka drugiej pizzerii.',
    { like: ['pudełko'] }
  ),
  verb(
    'zaprojektować',
    'спроектировать, разработать дизайн',
    'to design',
    'Teodor *zaprojektował* szafkę na buty, do której pasują tylko buty Teodora.',
    { like: ['zaplanować', 'opracować', 'projekt'] }
  ),
  noun(
    'dysk',
    'диск (компьютерный, спортивный)',
    'a disk, a disc',
    'Kopie zdjęć trzymam na *dysku*, a który to dysk, wie tylko dawna ja.'
  ),
  other(
    'masowy',
    'массовый',
    'mass (adj.)',
    'Po obietnicy darmowych pączków nastąpił *masowy* napływ ochotników.',
    { like: ['masa'] }
  ),
  noun(
    'klinika',
    'клиника',
    'a clinic, a hospital',
    'Weterynarz z *kliniki* mówi, że kot jest zdrowy, tylko obrażony.',
    { like: ['przychodnia', 'szpital'] }
  ),
  noun(
    'echo',
    'эхо; отклик',
    'an echo',
    'Krzyknęłam w górach „halo!”, a *echo* odpowiedziało trzy razy, bo lubi pogadać.',
    { like: ['dźwięk'] }
  ),
  noun(
    'wypowiedź',
    'высказывание',
    'a statement, a remark',
    '*Wypowiedź* dyrektora trwała godzinę i dałoby się ją streścić słowem „może”.',
    { like: ['komentarz', 'opinia', 'zdanie', 'uwaga'] }
  ),
  noun(
    'szczur',
    'крыса',
    'a rat',
    'W piwnicy siedział *szczur* i patrzył na moje przetwory jak znawca.'
  ),
  noun(
    'zbiór',
    'собрание, сборник; урожай',
    'a collection; a harvest',
    'Mam bogaty *zbiór* pojedynczych rękawiczek, wszystkie lewe.',
    { like: ['kolekcja', 'zebranie', 'zbiórka', 'odbiór'] }
  ),
  other(
    'malutki',
    'крошечный, малюсенький',
    'tiny',
    'Mamy *malutki* balkon: mieści się na nim doniczka albo ja.',
    { also: ['maleńki', 'malusieńki'], like: ['mały'] }
  ),
  noun(
    'kodeks',
    'кодекс, свод законов',
    'a code (of law)',
    '*Kodeks* pracy nic nie mówi o tym, kto kupuje kawę, a szkoda.',
    { like: ['prawo', 'ustawa', 'kod'] }
  ),
  noun(
    'krzyk',
    'крик',
    'a shout, a scream',
    'Na widok pająka wydałam z siebie taki *krzyk*, że wyprowadził się sam.',
    { like: ['krzyczeć', 'hałas'] }
  ),
  verb(
    'ułatwić',
    'облегчить, упростить',
    'to make easier',
    'Aplikacja miała *ułatwić* nam życie, a na razie prosi o nowe hasło.',
    { also: ['uprościć'], like: ['pomóc'], pair: 'ułatwiać' }
  ),
  verb(
    'wzmocnić',
    'укрепить, усилить',
    'to strengthen',
    'Po zimie trzeba *wzmocnić* półkę, na której stoją słoiki z poprzednich trzech lat.',
    { like: ['poprawić', 'zwiększyć'], pair: 'wzmacniać' }
  ),
  other(
    'srebrny',
    'серебряный, серебристый',
    'silver',
    'Na rocznicę dostali *srebrne* łyżeczki i teraz boją się nimi mieszać.',
    { also: ['srebrzysty'] }
  ),
  noun(
    'sojusz',
    'союз (военный, политический)',
    'an alliance',
    'Kot i pies zawarli *sojusz*: jeden zrzuca kiełbasę ze stołu, drugi ją przechwytuje.',
    { like: ['porozumienie', 'związek'] }
  ),
];

export const gaps: Record<string, Gap> = {
  ostro: [
    'Sypnęłam do zupy całą łyżkę chili, więc wyszło tak ___, że wszyscy płaczą.',
    'ostro | słodko | mdło',
  ],
  nieruchomość: [
    'Agencja ___ szuka dla nas mieszkania, a na razie znalazła nam garaż bez dachu.',
    'nieruchomości | ubezpieczeń | tłumaczeń',
  ],
  ranek: [
    'Wyszliśmy z domu wczesnym ___, kiedy słońce dopiero wschodziło.',
    'rankiem | wieczorem | popołudniem',
  ],
  podanie: [
    'Żeby dostać akademik, trzeba do piątku złożyć ___ w dziekanacie.',
    'podanie | pytanie | zadanie',
  ],
  małpa: ['___ zręcznie skakała z gałęzi na gałąź i jadła banana.', 'Małpa | Żaba | Krowa'],
  uwięzić: [
    'Śnieg zasypał jedyną drogę i na dwa dni ___ turystów w schronisku.',
    'uwięził | wypuścił | pogonił',
  ],
  zapobiec: [
    'Regularne przeglądy pozwalają ___ awariom, zanim w ogóle do nich dojdzie.',
    'zapobiegać | sprzyjać | towarzyszyć',
  ],
  taksówka: [
    'Ostatni tramwaj nam uciekł, więc wróciliśmy ___. Kierowca całą drogę opowiadał o wnukach.',
    'taksówką | hulajnogą | windą',
  ],
  łaska: [
    'Kot wszedł do pokoju z taką ___, jakby robił nam ogromną przysługę.',
    'łaską | tęsknotą | ciekawością',
  ],
  tatuaż: [
    'Dobrze się zastanów, bo ___ na ramieniu zostanie ci na całe życie.',
    'tatuaż | siniak | plaster',
  ],
  świadczyć: [
    'Okruchy na klawiaturze ___ o tym, że ktoś tu jadł przy pracy.',
    'świadczą | decydują | marzą',
  ],
  napaść: ['Sąd skazał sprawcę za ___ na kierowcę autobusu.', 'napaść | zgodę | skargę'],
  nauczycielka: [
    'Nowa ___ od chemii sprawdziła nasze klasówki jeszcze tego samego dnia.',
    'nauczycielka | uczennica | bibliotekarka',
  ],
  ekonomiczny: [
    'Ten piec jest bardzo ___: grzeje tak samo, a gazu zużywa o połowę mniej.',
    'ekonomiczny | rozrzutny | hałaśliwy',
  ],
  pływać: [
    'Na wakacjach codziennie ___ kajakiem po jeziorze, aż bolały nas ręce.',
    'pływaliśmy | biegaliśmy | spacerowaliśmy',
  ],
  przegapić: [
    'Ustaw sobie przypomnienie, żeby nie ___ terminu przelewu.',
    'przegapić | wydłużyć | wymyślić',
  ],
  lokalizacja: [
    'Wyślij mi swoją ___ z telefonu, bo nie mogę znaleźć tego parkingu.',
    'lokalizację | piosenkę | ładowarkę',
  ],
  grosz: [
    'Do złotówki brakowało mi jednego ___, więc kasjerka machnęła ręką.',
    'grosza | banknotu | portfela',
  ],
  zakazać: [
    'Władze miasta chcą ___ wjazdu samochodów na rynek, żeby było ciszej i czyściej.',
    'zakazać | zażądać | dokonać',
  ],
  spór: [
    'Sąsiedzi od roku prowadzą ___ o płot, a sprawa trafiła już do sądu.',
    'spór | remont | handel',
  ],
  omówić: [
    'Usiądźmy i ___ ten plan punkt po punkcie, bo każdy rozumie go inaczej.',
    'omówmy | schowajmy | zgubmy',
  ],
  zaginiony: [
    'Ratownicy od rana szukają w lesie ___ grzybiarza.',
    'zaginionego | zadowolonego | zdrowego',
  ],
  sól: ['Woda w morzu jest słona, bo jest w niej dużo ___.', 'soli | cukru | mąki'],
  cela: [
    'Strażnik odprowadził więźnia do ___ numer pięć i zamknął drzwi na klucz.',
    'celi | kasy | bramki',
  ],
  opracować: [
    'Inżynierowie muszą ___ projekt nowego mostu do końca roku.',
    'opracować | zburzyć | przekroczyć',
  ],
  twórca: [
    'Po premierze publiczność długo biła brawo aktorom i ___ spektaklu.',
    'twórcy | widzowi | przeciwnikowi',
  ],
  odczuwać: ['Po godzinie na rowerze zaczynam ___ ból w kolanach.', 'odczuwać | słyszeć | widzieć'],
  uraz: [
    'Nasz obrońca nie zagra w niedzielę, bo wczoraj doznał ___ kolana.',
    'urazu | treningu | pomiaru',
  ],
  dochodzenie: [
    'Prokurator umorzył ___, bo nie udało się znaleźć sprawcy.',
    'dochodzenie | więzienie | zeznanie',
  ],
  karny: [
    'Napastnik ustawia piłkę na jedenastym metrze, przed nim tylko bramkarz: to rzut ___.',
    'karny | rożny | wolny',
  ],
  wysłuchać: [
    'Zanim zaczniesz krzyczeć, ___ mnie do końca, proszę.',
    'wysłuchaj | wyprzedź | wyproś',
  ],
  odbić: ['Gładka tafla jeziora ___ góry jak lustro.', 'odbija | połyka | zasypuje'],
  sława: [
    'Po jednym przeboju młody piosenkarz zyskał ___ w całym kraju.',
    'sławę | ciszę | ostrożność',
  ],
  wizerunek: [
    'Po tej wpadce aktor zatrudnił doradców, żeby poprawili jego ___ w mediach.',
    'wizerunek | wzrok | apetyt',
  ],
  ważyć: [
    'Sprzedawczyni długo ___ jabłka, bo waga co chwilę pokazywała co innego.',
    'ważyła | myła | liczyła',
  ],
  imperium: [
    'Cezarowie rządzili ogromnym ___, które sięgało od Hiszpanii po Syrię.',
    'imperium | muzeum | akwarium',
  ],
  izba: ['W polskim parlamencie Sejm to ___ niższa, a Senat wyższa.', 'izba | partia | ustawa'],
  zupa: ['Na pierwsze danie będzie ___ pomidorowa, a potem kotlety.', 'zupa | herbata | lemoniada'],
  zdobycie: [
    'Po ___ szczytu alpiniści zrobili zdjęcie i od razu zaczęli schodzić.',
    'zdobyciu | zasypaniu | zburzeniu',
  ],
  władca: [
    'Średniowieczny ___ rządził krajem twardą ręką i sam nakładał podatki.',
    'władca | malarz | kucharz',
  ],
  prasowy: [
    'W naszej firmie na pytania dziennikarzy odpowiada rzecznik ___.',
    'prasowy | drogowy | sportowy',
  ],
  świąteczny: [
    'Na Wigilię nakryliśmy stół ___ obrusem w gwiazdki i choinki.',
    'świątecznym | wielkanocnym | urodzinowym',
  ],
  ładunek: [
    'Ciężarówka przewróciła się na zakręcie i cały ___ wysypał się na drogę.',
    'ładunek | kierunek | przystanek',
  ],
  zdrajca: [
    'Bohater filmu ufał przyjacielowi, a ten okazał się ___ i za pieniądze wydał go wrogom.',
    'zdrajcą | bohaterem | obrońcą',
  ],
  artystyczny: [
    'Po podstawówce poszła do liceum ___, bo od dziecka rysuje i maluje.',
    'artystycznego | sportowego | rolniczego',
  ],
  popołudnie: [
    'Umówmy się na wtorkowe ___, koło czwartej, po mojej pracy.',
    'popołudnie | śniadanie | przedpołudnie',
  ],
  cięcie: [
    'Firma musi oszczędzać, więc szykuje ___ w budżecie i wyjazdu integracyjnego nie będzie.',
    'cięcia | podwyżki | prezenty',
  ],
  'cofnąć się': [
    'Proszę ___ za żółtą linię, pociąg zaraz wjedzie na peron.',
    'cofnąć się | wychylić się | rozpędzić się',
  ],
  rekord: ['Biegaczka pobiła ___ świata o dwie sekundy.', 'rekord | remis | ranking'],
  gitara: [
    'Przy ognisku ktoś zawsze gra na ___ i fałszuje refren.',
    'gitarze | konsoli | giełdzie',
  ],
  matematyka: [
    'Na lekcji ___ rozwiązywaliśmy zadania z ułamkami.',
    'matematyki | muzyki | plastyki',
  ],
  oblicze: [
    'W ___ zagrożenia powodzią mieszkańcy zapomnieli o dawnych kłótniach i nosili worki.',
    'obliczu | razie | toku',
  ],
  strzelec: ['Król ___ zdobył w tym sezonie trzydzieści goli.', 'strzelców | bramkarzy | kibiców'],
  dziecięcy: [
    'W aptece kupiłam syrop na kaszel w wersji ___, dla trzyletniej córki.',
    'dziecięcej | męskiej | wojskowej',
  ],
  polowanie: [
    'W sklepie od rana trwa ___ na przecenione telewizory: kto pierwszy, ten lepszy.',
    'polowanie | głosowanie | narzekanie',
  ],
  zasób: ['Kto dużo czyta, ma bogaty ___ słów.', 'zasób | rozkład | spadek'],
  skrzynka: [
    'Listonosz wrzucił awizo do ___ na listy przy wejściu do klatki.',
    'skrzynki | doniczki | miski',
  ],
  zaprojektować: [
    'Architektka musi ___ nam kuchnię, która zmieści się na czterech metrach.',
    'zaprojektować | ugotować | przewietrzyć',
  ],
  dysk: [
    'Komputer pisze, że na ___ brakuje miejsca, więc usuwam stare filmy.',
    'dysku | ekranie | kablu',
  ],
  masowy: [
    'Koncert na stadionie to impreza ___, więc przy wejściu sprawdzają torby.',
    'masowa | kameralna | domowa',
  ],
  klinika: [
    'Po ciężkim złamaniu przewieźli go do ___ ortopedycznej na operację.',
    'kliniki | poczekalni | księgarni',
  ],
  echo: ['Każde słowo w pustym pokoju wraca do ciebie: to ___.', 'echo | radio | przeciąg'],
  wypowiedź: [
    'Dziennikarz przekręcił moją ___ i wyszło, że nie lubię pierogów.',
    'wypowiedź | gazetę | fryzurę',
  ],
  szczur: [
    '___ z długim łysym ogonem przebiegł przez piwnicę i schował się za rurą.',
    'Szczur | Zając | Motyl',
  ],
  zbiór: [
    'Muzeum ma cenny ___ starych map, który można oglądać w soboty.',
    'zbiór | bilet | zegar',
  ],
  malutki: [
    'Wnuczka ma dopiero tydzień i takie ___ paluszki, że mieszczą się w naparstku.',
    'malutkie | ogromne | długie',
  ],
  kodeks: [
    'Kto pracuje co najmniej sześć godzin dziennie, zgodnie z ___ pracy ma prawo do przerwy.',
    'kodeksem | katalogiem | słownikiem',
  ],
  krzyk: [
    'Z podwórka dobiegł głośny ___, więc wszyscy podbiegli do okien.',
    'krzyk | zapach | widok',
  ],
  ułatwić: [
    'Nowy podjazd bardzo ___ życie rodzicom z wózkami, bo nie muszą już ich nosić po schodach.',
    'ułatwił | utrudnił | skomplikował',
  ],
  wzmocnić: [
    'Lekarz zalecił ćwiczenia, żeby ___ słabe mięśnie pleców.',
    'wzmocnić | osłabić | uszkodzić',
  ],
  srebrny: [
    'Zajęła drugie miejsce, więc na podium odebrała ___ medal.',
    'srebrny | złoty | brązowy',
  ],
  sojusz: [
    'Oba państwa zawarły ___ i obiecały sobie pomoc w razie ataku.',
    'sojusz | dyplom | paragon',
  ],
};

export const signs: Record<string, Sign> = {
  nieruchomość: 'mdi:home-percent',
  uwięzić: 'mdi:lock-clock',
  taksówka: 'mdi:taxi',
  ekonomiczny: 'mdi:graph',
  przegapić: 'mdi:call-missed',
  spór: 'mdi:comment-flash',
  omówić: 'mdi:comment-eye',
  zaginiony: 'mdi:magnify-remove-cursor',
  odbić: 'mdi:reflect-horizontal',
  wizerunek: 'mdi:image-filter-frames',
  świąteczny: 'mdi:stocking',
  ładunek: 'mdi:truck-cargo-container',
  popołudnie: 'mdi:hours-12',
  cięcie: 'mdi:circular-saw',
  'cofnąć się': 'mdi:step-backward',
  gitara: 'mdi:guitar-acoustic',
  matematyka: 'mdi:math-compass',
  strzelec: 'mdi:crosshairs',
  dziecięcy: 'mdi:baby-buggy',
  zasób: 'mdi:storage-tank',
  skrzynka: 'mdi:mailbox-up',
  zaprojektować: 'mdi:vector-curve',
  dysk: 'mdi:harddisk',
  echo: 'mdi:surround-sound',
  wypowiedź: 'mdi:message-text',
  szczur: 'mdi:rodent',
  zbiór: 'mdi:set-all',
  malutki: 'mdi:size-xxs',
};
