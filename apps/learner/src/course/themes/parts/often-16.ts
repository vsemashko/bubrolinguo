import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'strzał',
    'выстрел; удар по воротам',
    'a shot',
    'Po ostatnim *strzale* piłka wpadła do bramki, a kibice obudzili pana Rudka.'
  ),
  other(
    'męski',
    'мужской',
    'men’s, male',
    'Dzejson prowadzi salon *męski*, ale damskie plotki też przyjmuje.',
    { also: ['męska', 'męskie'] }
  ),
  noun('przemoc', 'насилие', 'violence', 'Ta fundacja pomaga ofiarom *przemocy* domowej.'),
  noun(
    'setka',
    'сотня',
    'a hundred',
    'Na weselu zrobiłem *setkę* zdjęć, z czego na dwóch ktoś ma otwarte oczy.',
    { like: ['sto'] }
  ),
  noun(
    'użycie',
    'применение, использование',
    'use',
    'To słowo wyszło z *użycia* sto lat temu, ale profesor go broni.',
    { like: ['użyć', 'stosować'] }
  ),
  noun(
    'istota',
    'существо; суть',
    'a being; the essence',
    'Kot to *istota*, która śpi cały dzień i nadal ma pretensje.',
    { like: ['stworzenie', 'sens'] }
  ),
  verb('błagać', 'умолять', 'to beg', '*Błagam* cię, nie śpiewaj o szóstej rano.', {
    like: ['prosić'],
  }),
  other(
    'równie',
    'так же, в такой же степени',
    'equally, just as',
    'Druga zupa była *równie* dobra, czyli też z proszku.',
    { also: ['tak samo'], like: ['tak samo', 'podobnie'] }
  ),
  other(
    'ciemny',
    'тёмный',
    'dark',
    'W *ciemnym* korytarzu długo witałem się z płaszczem na wieszaku.',
    { also: ['ciemna', 'ciemne'], like: ['mroczny'] }
  ),
  noun(
    'występ',
    'выступление',
    'a performance',
    'Po *występie* Bociana zapomniała o kwiatach i zostawiła je w tramwaju.',
    { like: ['przedstawienie', 'koncert', 'wykonanie'] }
  ),
  verb(
    'udzielić',
    'предоставить, оказать (помощь)',
    'to give, to grant',
    'Urzędniczka *udzieliła* mi informacji, że po informacje idzie się do innego okienka.',
    { like: ['dać', 'spełnić', 'sprawić', 'nadać'], pair: 'udzielać' }
  ),
  noun(
    'zakup',
    'покупка',
    'a purchase',
    'Po *zakupach* zawsze okazuje się, że mleko zostało w sklepie.',
    { also: ['kupno'], like: ['zakupy'] }
  ),
  noun(
    'dodatek',
    'добавка, дополнение; надбавка',
    'an extra, an addition',
    'Do obiadu jako *dodatek* proponujemy ryż, frytki albo wyrzuty sumienia.',
    { like: ['dodatkowy'] }
  ),
  verb(
    'umówić się',
    'условиться о встрече, записаться',
    'to arrange to meet',
    '*Umówiliśmy się* na piątą, więc wiadomo, że zaczniemy przed szóstą.',
    { like: ['ustalić', 'umówić się, że', 'dogadać się', 'zapisać się'], pair: 'umawiać się' }
  ),
  verb(
    'uprawiać',
    'заниматься (спортом); выращивать',
    'to practise (a sport); to grow',
    'Pan Rudek *uprawia* tylko jeden sport: drzemkę na czas.',
    { like: ['zajmować się', 'ćwiczyć', 'rosnąć'] }
  ),
  noun(
    'czerwiec',
    'июнь',
    'June',
    'W *czerwcu* dzień jest tak długi, że pan Rudek musi drzemać przy świetle.'
  ),
  noun(
    'wstyd',
    'стыд, позор',
    'shame',
    'Aż *wstyd* przyznać, ale śpiewałam w windzie i właśnie wtedy się otworzyła.'
  ),
  other(
    'otwarty',
    'открытый',
    'open',
    'Sklep był *otwarty*, tylko drzwi trzeba było pchnąć, a nie ciągnąć przez pięć minut.',
    { also: ['otwarta', 'otwarte'], like: ['otwierać'] }
  ),
  other(
    'faktycznie',
    'действительно, и правда',
    'indeed, actually',
    'Mówiłeś, że to ostry sos. *Faktycznie*, nie czuję języka.',
    {
      also: ['rzeczywiście', 'naprawdę'],
      like: ['rzeczywiście', 'naprawdę', 'właściwie', 'owszem'],
    }
  ),
  verb(
    'walić',
    'колотить, лупить',
    'to bang, to thump',
    'Ktoś od rana *wali* młotkiem i nie wygląda na to, żeby mu się skończyły gwoździe.',
    { also: ['łomotać', 'uderzać'], like: ['stukać', 'pukać', 'uderzyć', 'bić'], pair: 'walnąć' }
  ),
  noun(
    'katastrofa',
    'катастрофа',
    'a disaster',
    'Szarlotka mówi, że przechylony tort to nie *katastrofa*, tylko nowy kształt.'
  ),
  noun(
    'bieg',
    'бег, забег; ход (событий)',
    'a run; a course',
    'Po *biegu* na sto metrów pan Rudek poprosił o tydzień urlopu.',
    { like: ['wyścig', 'kurs', 'ciąg', 'zarządzać', 'biec', 'biegać'] }
  ),
  noun(
    'poszukiwanie',
    'поиски',
    'a search',
    '*Poszukiwania* drugiej rękawiczki trwały aż do wiosny.'
  ),
  verb(
    'dziwić się',
    'удивляться',
    'to be surprised',
    'Nie *dziwię się*, że wszyscy wyszli: znowu była zupa z wczoraj.',
    { also: ['zdumiewać się'], pair: 'zdziwić się' }
  ),
  noun('sport', 'спорт', 'sport', 'Mój ulubiony *sport* to bieg do drzwi po dzwonku kuriera.'),
  noun(
    'mleko',
    'молоко',
    'milk',
    'Kupiłem chleb, masło i jajka, a po *mleko*, po które szedłem, wrócę jutro.'
  ),
  verb(
    'oskarżyć',
    'обвинить',
    'to accuse',
    'Pan Rudek *oskarżył* kaloryfer o to, że hałasuje specjalnie.',
    { pair: 'oskarżać' }
  ),
  noun(
    'kino',
    'кино, кинотеатр',
    'a cinema',
    'W *kinie* pan Rudek płaci za bilet, żeby się wyspać w ciemności.',
    { like: ['filmowy'] }
  ),
  other(
    'spokojny',
    'спокойный, тихий',
    'calm, quiet',
    'To bardzo *spokojna* ulica: największa atrakcja to zmiana świateł.',
    { also: ['spokojna', 'spokojne'], like: ['cichy', 'cicho'] }
  ),
  verb(
    'wypaść',
    'выпасть, вывалиться',
    'to fall out',
    'Klucze *wypadły* mi z kieszeni prosto do jedynej kałuży na parkingu.',
    { also: ['wylecieć'], like: ['spaść'], pair: 'wypadać' }
  ),
  other(
    'wspaniale',
    'великолепно, замечательно',
    'wonderfully, great',
    'Śpiewasz *wspaniale*, tylko czy naprawdę musisz w bibliotece?',
    {
      also: ['świetnie', 'cudownie'],
      like: [
        'świetnie',
        'cudownie',
        'doskonale',
        'pięknie',
        'wielki',
        'świetny',
        'super',
        'fajnie',
      ],
    }
  ),
  noun(
    'leczenie',
    'лечение',
    'treatment',
    'Po *leczeniu* kanałowym dentysta kazał mi przez dwie godziny nic nie jeść.',
    { like: ['terapia'] }
  ),
  noun(
    'własność',
    'собственность',
    'property, ownership',
    'Ten parasol to moja *własność*, nawet jeśli od wiosny mieszka u ciebie.',
    { like: ['majątek', 'posiadanie', 'nieruchomość'] }
  ),
  noun(
    'profil',
    'профиль',
    'a profile',
    'Na zdjęciu z *profilu* Dzejson wygląda jak posąg, który właśnie je bułkę.'
  ),
  other(
    'pomimo',
    'несмотря на',
    'despite, in spite of',
    '*Pomimo* deszczu poszliśmy na spacer i wróciliśmy jako dwie gąbki.',
    { also: ['mimo'], like: ['mimo to', 'chociaż', 'mimo'] }
  ),
  noun(
    'konferencja',
    'конференция',
    'a conference',
    'Na *konferencję* profesor przyjechał punktualnie, tylko o rok za wcześnie.',
    { like: ['zebranie', 'spotkanie'] }
  ),
  noun(
    'anioł',
    'ангел',
    'an angel',
    'Jesteś *aniołem*! Nikt inny nie pomógłby mi wnieść tej szafy na czwarte piętro.'
  ),
  noun(
    'piekło',
    'ад',
    'hell',
    'W autobusie bez klimatyzacji było *piekło*, a kierowca miał na sobie sweter.'
  ),
  other('tani', 'дешёвый', 'cheap', 'Bilet był tak *tani*, że przez godzinę szukałem haczyka.', {
    also: ['tania', 'tanie', 'niedrogi'],
  }),
  noun(
    'tradycja',
    'традиция',
    'a tradition',
    'Mamy rodzinną *tradycję*: w Wigilię ktoś zawsze zapomina o barszczu.',
    { like: ['zwyczaj'] }
  ),
  other(
    'zawodowy',
    'профессиональный, по профессии',
    'professional, job-related',
    'Życie *zawodowe* Dzejsona to włosy, prywatne niestety też.',
    { also: ['zawodowa', 'zawodowe', 'profesjonalny'], like: ['profesjonalny'] }
  ),
  noun(
    'transport',
    'транспорт, перевозка',
    'transport',
    '*Transport* szafy kosztował więcej niż szafa.',
    { also: ['przewóz'], like: ['dostawa', 'komunikacja'] }
  ),
  noun(
    'lipiec',
    'июль',
    'July',
    'W *lipcu* całe biuro jest na urlopie, pracuje tylko ekspres do kawy.'
  ),
  noun(
    'całość',
    'целое; всё вместе',
    'the whole',
    'Zjadłem połowę ciasta, a potem dla porządku *całość*.',
    { like: ['wszystko', 'cały'] }
  ),
  verb(
    'reagować',
    'реагировать',
    'to react',
    'Kot *reaguje* na swoje imię tylko wtedy, gdy obok stoi miska.',
    { pair: 'zareagować' }
  ),
  noun(
    'polityk',
    'политик',
    'a politician',
    'W wywiadzie *polityk* opowiadał o swoim dzieciństwie na wsi.'
  ),
  noun(
    'wioska',
    'деревушка',
    'a small village',
    'W naszej *wiosce* nowiny rozchodzą się szybciej niż internet, który prawie nie działa.',
    { also: ['wieś'], like: ['wieś'] }
  ),
  noun(
    'październik',
    'октябрь',
    'October',
    'W *październiku* liście spadają, a na uczelniach pojawiają się zagubieni studenci.'
  ),
  verb(
    'bywać',
    'бывать',
    'to be or go somewhere now and then',
    '*Bywam* na siłowni, zwykle wtedy, gdy przechodzę obok.'
  ),
  noun(
    'życzenie',
    'пожелание; желание',
    'a wish',
    'Zdmuchnij świeczki i pomyśl *życzenie*, tylko nie mów go na głos.',
    { like: ['życzenia', 'marzenie', 'chęć', 'życzyć'] }
  ),
  verb('modlić się', 'молиться', 'to pray', 'Babcia co wieczór *modli się* za całą rodzinę.'),
  other(
    'tajny',
    'тайный, секретный',
    'secret',
    'Szarlotka ma *tajny* składnik w serniku i nie zdradzi go nawet za urlop.',
    { also: ['tajna', 'tajne', 'sekretny'], like: ['tajemniczy', 'tajemnica', 'sekret'] }
  ),
  other(
    'normalnie',
    'нормально, как обычно',
    'normally, as usual',
    'W święta autobusy nie jeżdżą *normalnie*, o czym dowiedziałam się na przystanku.',
    { also: ['zwyczajnie', 'zwykle'], like: ['zwykle', 'zazwyczaj'] }
  ),
  noun(
    'gratulacje',
    'поздравления (с успехом)',
    'congratulations',
    '*Gratulacje*! Rondel przetrwał twoje pierwsze risotto.',
    { like: ['życzenia'] }
  ),
  noun(
    'bitwa',
    'битва, сражение',
    'a battle',
    'Na historii uczyliśmy się o *bitwie* pod Grunwaldem.',
    { like: ['walka'] }
  ),
  other(
    'konkretny',
    'конкретный',
    'specific, concrete',
    'Proszę o *konkretną* godzinę, bo „koło południa” u pana Rudka trwa do wieczora.',
    { also: ['konkretna', 'konkretne', 'określony'], like: ['dany', 'pewien'] }
  ),
  noun(
    'producent',
    'производитель; продюсер',
    'a maker, a producer',
    '*Producent* obiecuje, że szafę złożysz w pół godziny. Chyba we czworo.',
    { like: ['twórca'] }
  ),
  noun(
    'deszcz',
    'дождь',
    'rain',
    '*Deszcz* zaczął padać dokładnie wtedy, gdy skończyłem myć okna.',
    { like: ['padać'] }
  ),
  verb(
    'współpracować',
    'сотрудничать',
    'to cooperate, to work together',
    'Moja drukarka *współpracuje* tylko wtedy, gdy nic nie muszę drukować.'
  ),
  other(
    'niemal',
    'почти, чуть ли не',
    'almost, nearly',
    'Czekałem na autobus tak długo, że *niemal* zapuściłem korzenie.',
    { also: ['prawie', 'nieomal'], like: ['prawie', 'blisko'] }
  ),
  noun(
    'plaża',
    'пляж',
    'a beach',
    'Na *plaży* rozłożyliśmy parawan, bo bez niego wakacje się nie liczą.'
  ),
  noun(
    'dziura',
    'дыра',
    'a hole',
    'Mam w skarpetce *dziurę*, a dziś idę do ludzi, którzy zdejmują buty.',
    { also: ['otwór'] }
  ),
  noun(
    'torba',
    'сумка, пакет',
    'a bag',
    'W mojej *torbie* jest wszystko oprócz tego, czego akurat szukam.',
    { also: ['torebka', 'siatka'], like: ['siatka', 'plecak', 'torebka'] }
  ),
  noun(
    'waga',
    'вес; весы',
    'weight; scales',
    '*Waga* walizki nie może przekraczać dwudziestu trzech kilogramów.'
  ),
  other(
    'drobny',
    'мелкий, незначительный',
    'small, minor',
    'Zostały tylko *drobne* poprawki, czyli wszystko od początku.',
    { also: ['drobna', 'drobne'], like: ['mały', 'niewielki', 'płytki'] }
  ),
  noun(
    'opowieść',
    'повествование, история',
    'a story, a tale',
    '*Opowieść* Dzejsona o wielkiej rybie rośnie z każdą wizytą w salonie.',
    { also: ['historia', 'opowiadanie'], like: ['opowiadanie', 'bajka', 'historia', 'dzieje'] }
  ),
  other(
    'wewnątrz',
    'внутри',
    'inside',
    'Na pudełku po lodach były lody, ale tylko na obrazku: *wewnątrz* mieszkał koperek.',
    { also: ['w środku'], like: ['w środku', 'wnętrze'] }
  ),
  noun(
    'prokurator',
    'прокурор',
    'a prosecutor',
    'W filmie *prokurator* zadał jedno pytanie i cała sala zamilkła.'
  ),
  noun('tona', 'тонна', 'a tonne', 'Na biurku mam *tonę* papierów i jeden żywy kaktus.'),
  other(
    'konieczny',
    'необходимый',
    'necessary',
    'Czy to naprawdę *konieczne*, żeby próba chóru zaczynała się o siódmej rano?',
    { also: ['konieczna', 'konieczne', 'niezbędny', 'potrzebny'], like: ['niezbędny', 'potrzebny'] }
  ),
  verb(
    'palić',
    'жечь; курить',
    'to burn; to smoke',
    'W tym domu nie *pali* się w piecu od maja, więc swetry pracują na dwie zmiany.',
    { like: ['spalić', 'przypalić', 'płonąć', 'dym'] }
  ),
  noun(
    'mila',
    'миля',
    'a mile',
    'Profesor mówi, że do biblioteki ma *milę*, i wychodzi godzinę wcześniej.'
  ),
  other(
    'potężny',
    'мощный, могучий',
    'powerful, mighty',
    'Obudziło mnie *potężne* chrapanie psa.',
    { also: ['potężna', 'potężne'], like: ['ogromny', 'silny', 'mocny'] }
  ),
  noun(
    'spodnie',
    'брюки, штаны',
    'trousers',
    'Nowe *spodnie* leżą idealnie, pod warunkiem że się w nich nie siada.'
  ),
];

export const gaps: Record<string, Gap> = {
  strzał: [
    'W ostatniej minucie meczu padł celny ___ i cała drużyna rzuciła się napastnikowi na szyję.',
    'strzał | remis | gwizdek',
  ],
  męski: [
    'Sukienki są na prawo, a dział ___, z krawatami i pianką do golenia, na lewo.',
    'męski | dziecięcy | mięsny',
  ],
  przemoc: [
    'Psycholog tłumaczył rodzicom, że bicie to ___, a nie metoda wychowawcza.',
    'przemoc | opieka | cierpliwość',
  ],
  setka: [
    'W archiwum radia leżą ___ starych płyt: nikt ich nie liczył, ale na pewno jest ich ponad trzysta.',
    'setki | pary | garstki',
  ],
  użycie: [
    'Na butelce z syropem napisali: „Przed ___ wstrząsnąć”.',
    'użyciem | praniem | wyjazdem',
  ],
  istota: [
    'Człowiek to ___ społeczna: nawet pan Rudek czasem schodzi na dół, żeby z kimś ponarzekać.',
    'istota | ustawa | roślina',
  ],
  błagać: [
    'Nie proszę, ja cię po prostu ___: oddaj mi ładowarkę, mam dwa procent!',
    'błagam | budzę | chwalę',
  ],
  równie: [
    'Moja walizka waży dwadzieścia kilo, twoja jest ___ ciężka: waga też pokazała dwadzieścia.',
    'równie | mniej | bardziej',
  ],
  ciemny: [
    'Włącz światło, bo ta piwnica jest tak ___, że słoików szukam po omacku.',
    'ciemna | czysta | przestronna',
  ],
  występ: [
    'Przed pierwszym ___ na scenie tak drżały mi kolana, że słychać je było w trzecim rzędzie.',
    'występem | obiadem | urlopem',
  ],
  udzielić: [
    'Profesor zgodził się ___ wywiadu, ale przez godzinę odpowiadał tylko na własne pytania.',
    'udzielić | odmówić | zapomnieć',
  ],
  zakup: [
    'Dźwigam dwie ciężkie torby, bo zrobiłam ___ na cały tydzień.',
    'zakupy | plany | notatki',
  ],
  dodatek: [
    'Do kotleta można wybrać jeden ___: ziemniaki, kaszę albo ryż.',
    'dodatek | napój | deser',
  ],
  'umówić się': [
    'Chciałabym ___ się na wizytę u dentysty, najlepiej po siedemnastej.',
    'umówić | obrazić | zakochać',
  ],
  uprawiać: [
    'Na działce ___ pomidory i ogórki, a w sierpniu rozdajemy je wszystkim, którzy nie zdążą uciec.',
    'uprawiamy | łowimy | gonimy',
  ],
  czerwiec: [
    'Rok szkolny w Polsce kończy się w ___, tuż przed wakacjami.',
    'czerwcu | październiku | lutym',
  ],
  wstyd: [
    'Przypaliłem wodę na herbatę. Taki ___, że nawet psu o tym nie powiem.',
    'wstyd | zaszczyt | spokój',
  ],
  otwarty: [
    'Apteka na rogu jest ___ całą dobę, więc po leki możesz iść nawet o północy.',
    'otwarta | nieczynna | zatłoczona',
  ],
  faktycznie: [
    'Mówiłaś, że sklep będzie zamknięty, i ___: na drzwiach wisi kartka „Urlop”.',
    'faktycznie | odwrotnie | zwłaszcza',
  ],
  walić: [
    'Zamiast zadzwonić, kurier zaczął ___ pięścią w drzwi, aż spadł obrazek w przedpokoju.',
    'walić | dmuchać | kichać',
  ],
  katastrofa: [
    'Powódź zalała całe miasto: dla mieszkańców to była prawdziwa ___.',
    'katastrofa | ulga | rozrywka',
  ],
  bieg: [
    'W niedzielę jest w parku ___ na pięć kilometrów, więc od dziś trenuję na schodach.',
    'bieg | korek | most',
  ],
  poszukiwanie: [
    'Od miesiąca jestem na etapie ___ mieszkania: codziennie przeglądam ogłoszenia.',
    'poszukiwania | sprzątania | malowania',
  ],
  'dziwić się': [
    'Nie ___ się, że ci zimno: wyszłaś na mróz w samym swetrze.',
    'dziw | obrażaj | kłóć',
  ],
  sport: [
    'Lekarz kazał mi uprawiać jakiś ___, więc zapisałam się na pływanie.',
    'sport | ogród | tytoń',
  ],
  mleko: ['Do płatków nalewam zimne ___ prosto z lodówki.', 'mleko | masło | mięso'],
  oskarżyć: [
    'Prokurator chce ___ kierowcę o spowodowanie wypadku.',
    'oskarżyć | poprosić | ubezpieczyć',
  ],
  kino: [
    'Idziemy wieczorem do ___, grają tę komedię, o której wszyscy mówią.',
    'kina | sklepu | banku',
  ],
  spokojny: [
    'Szukamy ___ pokoju od strony podwórka, bo od ulicy nie da się spać.',
    'spokojnego | ciasnego | drogiego',
  ],
  wypaść: [
    'Uważaj, bo telefon zaraz ci ___ z tej dziurawej kieszeni.',
    'wypadnie | wyrośnie | wyschnie',
  ],
  wspaniale: [
    'Bawiliśmy się ___, nikt nie chciał iść do domu nawet po trzeciej nad ranem.',
    'wspaniale | okropnie | nudno',
  ],
  leczenie: [
    'Ten ząb wymaga długiego ___, dlatego dentysta zapisał mnie na pięć wizyt.',
    'leczenia | gotowania | prania',
  ],
  własność: [
    'Ten sad to prywatna ___, więc nie wolno tam zrywać jabłek bez pytania.',
    'własność | wolność | czynność',
  ],
  profil: [
    'Usuń z ___ swój numer telefonu, bo każdy może go tam zobaczyć.',
    'profilu | hasła | kabla',
  ],
  pomimo: [
    '___ dwóch budzików i telefonu od mamy i tak przespałem egzamin.',
    'Pomimo | Wzdłuż | Dla',
  ],
  konferencja: [
    'Naukowcy z dwudziestu krajów przyjadą na ___ o klimacie.',
    'konferencję | przymiarkę | randkę',
  ],
  anioł: [
    'Kiedy śpi, wygląda jak ___ ze skrzydłami i aureolą, a rano wylewa kakao na laptopa.',
    'anioł | potwór | żołnierz',
  ],
  piekło: [
    'W sobotę przed świętami w galerii jest istne ___: tłum, hałas i ani jednego miejsca na parkingu.',
    'piekło | niebo | muzeum',
  ],
  tani: [
    'Nie stać nas na nowy samochód, więc szukamy jakiegoś ___, z drugiej ręki.',
    'taniego | drogiego | nowego',
  ],
  tradycja: [
    'U nas to już ___: co roku w grudniu pieczemy pierniki całą rodziną.',
    'tradycja | nowość | pomyłka',
  ],
  zawodowy: [
    'Jestem kierowcą ___: za prowadzenie ciężarówki dostaję pensję.',
    'zawodowym | niedzielnym | przypadkowym',
  ],
  transport: [
    'Samochody są drogie, a parkingi pełne, więc coraz więcej osób wybiera ___ publiczny.',
    'transport | budynek | telefon',
  ],
  lipiec: [
    'Wakacje zaczynają się pod koniec czerwca, a pierwszy pełny miesiąc bez szkoły to ___.',
    'lipiec | sierpień | marzec',
  ],
  całość: [
    'Nie chcę rat ani zaliczek: przelewam od razu ___, sto procent ceny.',
    'całość | połowę | ćwierć',
  ],
  reagować: [
    'Dzwoniłam i pukałam, ale pan Rudek w ogóle nie ___, bo spał w zatyczkach.',
    'reagował | kłamał | zmywał',
  ],
  polityk: [
    'Ten ___ od lat zasiada w Sejmie i często występuje w wiadomościach.',
    'polityk | przechodzień | pasażer',
  ],
  wioska: [
    'W całej ___ jest pięć domów, jeden sklep i dwa razy więcej krów niż ludzi.',
    'wiosce | stolicy | kamienicy',
  ],
  październik: [
    'Rok akademicki w Polsce zaczyna się zwykle w ___, miesiąc później niż szkolny.',
    'październiku | sierpniu | grudniu',
  ],
  bywać: [
    'Nie mieszkam w Krakowie, ale czasem tam ___ służbowo, dwa albo trzy razy w roku.',
    'bywam | tęsknię | rosnę',
  ],
  życzenie: [
    'Babcia przysłała kartkę, a na niej serdeczne ___ z okazji urodzin.',
    'życzenia | skargi | rachunki',
  ],
  'modlić się': [
    'W kościele starsza pani uklękła, żeby ___ się o zdrowie wnuków.',
    'modlić | umawiać | kłócić',
  ],
  tajny: [
    'Nikomu nie mów, gdzie schowałem prezenty: to ___ informacja.',
    'tajna | publiczna | zbędna',
  ],
  normalnie: [
    'Po awarii winda znów działa ___, więc nie trzeba wnosić zakupów po schodach.',
    'normalnie | odwrotnie | nigdzie',
  ],
  gratulacje: [
    'Zdałaś egzamin na prawo jazdy za pierwszym razem? ___!',
    'Gratulacje | Przeprosiny | Pozdrowienia',
  ],
  bitwa: [
    'Pod Grunwaldem w 1410 roku odbyła się wielka ___, o której uczą się dzieci w szkole.',
    'bitwa | wystawa | premiera',
  ],
  konkretny: [
    'Nie mów „kiedyś”, tylko podaj ___ datę, żebym mogła wpisać ją do kalendarza.',
    'konkretną | fałszywą | wczorajszą',
  ],
  producent: [
    'Pralka zepsuła się na gwarancji, więc za naprawę płaci ___.',
    'producent | klient | lokator',
  ],
  deszcz: ['Weź kalosze, bo zanosi się na ___.', 'deszcz | mróz | upał'],
  współpracować: [
    'Nasza szkoła chce ___ z biblioteką: uczniowie będą tam mieć lekcje raz w miesiącu.',
    'współpracować | konkurować | walczyć',
  ],
  niemal: ['Sala była ___ pełna, zostały tylko dwa wolne krzesła.', 'niemal | całkowicie | ledwie'],
  plaża: ['Latem nad morzem chodzimy na ___ budować zamki z piasku.', 'plażę | pocztę | siłownię'],
  dziura: [
    'W kieszeni jest ___, przez którą wypadają mi wszystkie drobne.',
    'dziura | plama | łata',
  ],
  torba: [
    'Spakuj ręczniki i klapki do dużej ___ i chodźmy na basen.',
    'torby | filiżanki | koperty',
  ],
  waga: ['Nie wiem, ile tu jest mąki, bo zepsuła mi się kuchenna ___.', 'waga | łyżka | szafka'],
  drobny: ['Samochód ma tylko ___ rysę, prawie jej nie widać.', 'drobną | głęboką | ogromną'],
  opowieść: [
    'Dziadek tak ciekawie snuł ___ o swojej młodości, że nikt nie zaglądał w telefon.',
    'opowieść | drzemkę | kolejkę',
  ],
  wewnątrz: [
    'Na dworze mróz, za to ___ jest ciepło i pachnie piernikami.',
    'wewnątrz | dookoła | nigdzie',
  ],
  prokurator: ['W sądzie ___ oskarża, a adwokat broni.', 'prokurator | protokolant | tłumacz'],
  tona: ['Słoń waży kilka ___, więc na łazienkową wagę go nie zaprosimy.', 'ton | gramów | litrów'],
  konieczny: [
    'Dowód osobisty jest ___: bez niego urzędnik w ogóle nie przyjmie wniosku.',
    'konieczny | zbędny | nieważny',
  ],
  palić: [
    'Tutaj nie wolno ___: obok stoją beczki z benzyną, a na ścianie wisi przekreślony papieros.',
    'palić | parkować | pływać',
  ],
  mila: [
    'W Anglii odległość na znakach podaje się w ___, a nie w kilometrach.',
    'milach | litrach | funtach',
  ],
  potężny: [
    'Wczorajsza burza była tak ___, że łamała stare drzewa jak zapałki.',
    'potężna | łagodna | cicha',
  ],
  spodnie: ['Muszę skrócić ___, bo nogawki ciągną się po ziemi.', 'spodnie | rękawiczki | szaliki'],
};

export const signs: Record<string, Sign> = {
  dodatek: 'mdi:plus-box',
  uprawiać: 'mdi:tractor',
  katastrofa: 'mdi:sail-boat-sink',
  sport: 'mdi:tennis',
  kino: 'mdi:filmstrip',
  spokojny: 'mdi:spa',
  leczenie: 'mdi:pill',
  własność: 'mdi:sign-real-estate',
  konferencja: 'mdi:presentation',
  piekło: 'mdi:wall-fire',
  tani: 'mdi:label-percent',
  transport: 'mdi:dump-truck',
  wioska: 'mdi:home-silo',
  'modlić się': 'mdi:mosque',
  deszcz: 'mdi:weather-pouring',
  plaża: 'mdi:umbrella-closed',
  waga: 'mdi:scale-bathroom',
  palić: 'mdi:smoking-pipe',
};
