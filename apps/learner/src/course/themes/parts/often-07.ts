import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  verb(
    'przekazać',
    'передать (кому-то дальше)',
    'to pass on, to hand over',
    'Proszę *przekazać* mężowi, że paczka czeka u mnie od piątku i zaczyna pachnieć.',
    { pair: 'przekazywać' }
  ),
  other(
    'ciężko',
    'тяжело, с трудом',
    'heavily, hard',
    'Teodor *ciężko* pracował cały tydzień, więc w sobotę odpoczywa według planu.',
    { like: ['trudno', 'twardy', 'trudny'] }
  ),
  other(
    'potrzebny',
    'нужный',
    'needed, necessary',
    'Do paczkomatu nie jest *potrzebny* dowód, wystarczy kod z telefonu.',
    { also: ['niezbędny'], like: ['niezbędny', 'przydatny', 'właściwy'] }
  ),
  verb(
    'pochodzić',
    'происходить, быть родом',
    'to come from, to date from',
    'Ten zegar *pochodzi* z czasów, kiedy nikt się jeszcze nigdzie nie spieszył.',
    { like: ['dziać się'] }
  ),
  noun('cena', 'цена', 'a price', '*Cena* biletu rośnie z każdą minutą, a ja wciąż szukam karty.', {
    like: ['stawka', 'wartość'],
  }),
  noun('styl', 'стиль', 'style', 'Dzejson ma własny *styl*: koszulka na ramiączkach i muszka.'),
  noun('włosy', 'волосы', 'hair', 'Po basenie *włosy* schną mi dłużej, niż trwało samo pływanie.', {
    like: ['fryzura'],
  }),
  noun(
    'kochanie',
    'милый, дорогая (обращение)',
    'darling, honey',
    '*Kochanie*, gdzie są moje okulary? – Masz je na nosie.',
    { like: ['miły', 'słodki', 'miód'] }
  ),
  noun(
    'uczucie',
    'чувство',
    'a feeling',
    'To przyjemne *uczucie*, kiedy w kurtce z zeszłej zimy czeka dwadzieścia złotych.',
    { like: ['wrażenie', 'emocja'] }
  ),
  noun(
    'centrum',
    'центр (города), торговый центр',
    'a centre, the city centre',
    'Mieszkamy blisko *centrum*, czyli czterdzieści minut tramwajem, jeśli nie ma korka.',
    { also: ['śródmieście'], like: ['środek', 'galeria'] }
  ),
  noun(
    'karta',
    'карта (банковская, игральная), карточка',
    'a card',
    'Płacę *kartą* nawet za gumę do żucia, bo drobne znikają w kurtce.',
    { like: ['mapa'] }
  ),
  noun(
    'samolot',
    'самолёт',
    'a plane',
    '*Samolot* spóźnił się dwie godziny, więc znamy już wszystkie kanapki na lotnisku.'
  ),
  noun(
    'pewność',
    'уверенность',
    'certainty, confidence',
    'Teodor dla *pewności* sprawdza drzwi trzy razy, a potem i tak wraca z parteru.',
    { like: ['pewność siebie', 'przekonanie'] }
  ),
  noun(
    'klub',
    'клуб',
    'a club',
    'Zapisałam się do *klubu* biegacza i na razie świetnie kibicuję z ławki.'
  ),
  other(
    'trudno',
    'трудно; что ж, ничего не поделаешь',
    'hard; oh well',
    'Nie ma już sernika? *Trudno*, zjem dwa kawałki szarlotki.',
    { like: ['ciężko', 'twardy', 'trudny', 'cóż'] }
  ),
  other(
    'specjalny',
    'особый, специальный',
    'special',
    'Do pierogów babcia ma *specjalny* wałek, którego nie wolno dotykać.'
  ),
  noun(
    'zdrowie',
    'здоровье',
    'health',
    'Szarlotka mówi, że jej sernik to samo *zdrowie*, bo jest w nim twaróg.'
  ),
  verb(
    'uznać',
    'признать, счесть',
    'to consider, to acknowledge',
    'Sklep od razu *uznał* moją reklamację i oddał pieniądze, aż zrobiło mi się głupio.',
    { like: ['uważać', 'stwierdzić', 'rozważyć'], pair: 'uznawać' }
  ),
  noun(
    'kontrola',
    'контроль, проверка',
    'an inspection, a check',
    'W pociągu jest *kontrola* biletów, a mój telefon właśnie postanowił się rozładować.',
    { like: ['nadzór', 'sprawdzić', 'kontrolować'] }
  ),
  other(
    'jakoś',
    'как-то, как-нибудь',
    'somehow',
    'Nie mam planu, pieniędzy ani mapy, ale *jakoś* to będzie.'
  ),
  noun(
    'ciąg',
    'ряд, череда; w ciągu = в течение',
    'a sequence, a course (of time)',
    'W *ciągu* godziny dzwoniono do mnie trzy razy w sprawie fotowoltaiki.',
    { like: ['szereg', 'seria', 'kurs', 'bieg'] }
  ),
  noun(
    'wino',
    'вино',
    'wine',
    'Do ryby podaje się białe *wino*, a do rozmów o remoncie ciasto i cierpliwość.'
  ),
  noun(
    'piosenka',
    'песня, песенка',
    'a song',
    'Ta *piosenka* siedzi mi w głowie od rana i nie płaci czynszu.',
    { like: ['utwór'] }
  ),
  noun(
    'doktor',
    'доктор',
    'a doctor',
    '*Doktor* kazał mi więcej chodzić, więc teraz chodzę do cukierni na piechotę.',
    { like: ['lekarz'] }
  ),
  other(
    'bliski',
    'близкий',
    'close, near',
    'Mój *bliski* znajomy zawsze dzwoni, kiedy akurat mam mokre ręce.',
    { like: ['najbliższy', 'blisko', 'zamknąć'] }
  ),
  verb(
    'umieć',
    'уметь',
    'to know how to, to be able to',
    'Dzejson *umie* zrobić fryzurę na wesele, ale nie umie ugotować jajka.',
    { also: ['potrafić'], like: ['potrafić'] }
  ),
  other(
    'pół',
    'пол-, половина',
    'half',
    'Czekałem *pół* godziny, a fryzjer mówił, że to tylko chwilka.',
    { like: ['połowa'] }
  ),
  other(
    'mocno',
    'сильно, крепко',
    'strongly, tight',
    'Trzymaj *mocno*, bo to tort babci i drugiego nie będzie.',
    { like: ['bardzo', 'ciasny'] }
  ),
  noun(
    'interes',
    'дело (бизнес), сделка; выгода',
    'a business, a deal, an interest',
    'Rowery na wynajem nad morzem to dobry *interes*, dopóki nie pada.',
    {
      like: [
        'biznes',
        'sprawa',
        'robota',
        'akta',
        'zajęcie',
        'korzyść',
        'odsetki',
        'zainteresowanie',
        'działalność',
      ],
    }
  ),
  other(
    'miło',
    'приятно',
    'nice, pleasant',
    '*Miło* mi pana poznać, pan z czwartego, ten od trąbki?',
    { like: ['ładny', 'przyjemny', 'miły', 'mile', 'fajny'] }
  ),
  noun(
    'rola',
    'роль',
    'a role, a part',
    'W przedszkolnym przedstawieniu dostałem *rolę* drzewa i długo ćwiczyłem stanie.',
    { like: ['funkcja', 'część', 'element'] }
  ),
  verb(
    'ukryć',
    'спрятать, скрыть',
    'to hide, to conceal',
    'Nie da się *ukryć*, że to ja zjadłem całe ciasto: mam krem na brodzie.',
    { also: ['schować'], like: ['schować'], pair: 'ukrywać' }
  ),
  noun(
    'pracownik',
    'работник, сотрудник',
    'an employee',
    'Nowy *pracownik* przez tydzień myślał, że drukarka to po prostu taka szafka.',
    { like: ['współpracownik'] }
  ),
  other(
    'chory',
    'больной',
    'ill, sick',
    'Pan Rudek nie jest *chory*, po prostu kaloryfer i koc to jego naturalne środowisko.',
    { like: ['niedobrze'] }
  ),
  noun(
    'dolar',
    'доллар',
    'a dollar',
    'Znalazłem w książce *dolara* z wakacji sprzed lat i poczułem się jak inwestor.'
  ),
  noun(
    'klient',
    'клиент, покупатель',
    'a customer, a client',
    '*Klient* poprosił o wymianę butów, bo oba są lewe i oba śliczne.'
  ),
  noun(
    'proces',
    'процесс; суд (дело)',
    'a process, a trial',
    'Robienie zakwasu to długi *proces* i Szarlotka mówi do słoika po imieniu.',
    { like: ['sąd'] }
  ),
  noun(
    'kontakt',
    'контакт, связь; розетка',
    'contact; a socket',
    'Po przeprowadzce straciliśmy *kontakt*, a spotkaliśmy się dopiero przy paczkomacie.',
    { like: ['gniazdko', 'połączenie', 'zasięg', 'sieć', 'powiązanie', 'skontaktować się'] }
  ),
  noun(
    'nauka',
    'наука; учёба',
    'science, studying',
    '*Nauka* mówi, że sen pomaga pamięci, więc pan Rudek jest prymusem.',
    { like: ['wiedza'] }
  ),
  verb(
    'leżeć',
    'лежать',
    'to lie',
    'Klucze *leżą* na lodówce, czyli dokładnie tam, gdzie nikt ich nie szukał.',
    { like: ['kłamać', 'kłamstwo'] }
  ),
  other(
    'zupełnie',
    'совершенно, совсем',
    'completely',
    '*Zupełnie* nie pamiętam, po co weszłam do kuchni, ale ser był dobry.',
    { also: ['całkiem', 'całkowicie', 'kompletnie'], like: ['dokładnie', 'wcale', 'w ogóle'] }
  ),
  other(
    'ładny',
    'красивый, симпатичный',
    'pretty, nice',
    'Dostaliśmy *ładny* wazon, ale kot już sprawdza, czy łatwo go zrzucić.',
    { also: ['śliczny', 'piękny'], like: ['fajny', 'miły', 'przyjemny'] }
  ),
  other(
    'święty',
    'святой',
    'holy, saint',
    'Niedzielna drzemka pana Rudka to rzecz *święta* i nie ma od niej wyjątków.'
  ),
  verb(
    'spotkać',
    'встретить',
    'to meet',
    'W sobotę rano *spotkałem* w sklepie szefa i obaj udawaliśmy, że to nie piżama.',
    { like: ['poznać', 'zawody'], pair: 'spotykać' }
  ),
  verb(
    'zamierzać',
    'собираться, намереваться',
    'to intend, to be going to',
    '*Zamierzam* dziś wcześnie iść spać. Mówię to co wieczór około północy.',
    { also: ['mieć zamiar', 'planować'], like: ['zaplanować'] }
  ),
  noun(
    'but',
    'ботинок, туфля (обувь)',
    'a shoe, a boot',
    'Lewy *but* znalazłem pod łóżkiem, a prawy chyba wyjechał na wakacje.'
  ),
  verb(
    'kazać',
    'велеть',
    'to tell (someone) to, to order',
    'Mama *kazała* mi włożyć czapkę, a mam czterdzieści lat.',
    { like: ['zamówić', 'porządek', 'rozkaz', 'nakaz', 'zamówienie'] }
  ),
  noun(
    'dół',
    'низ; яма',
    'the bottom, a pit',
    'Na *dole* mieszka pan, który słyszy, jak u nas na górze spada łyżeczka.',
    { like: ['dno', 'dziura', 'dolny'] }
  ),
  noun(
    'linia',
    'линия; маршрут (автобуса)',
    'a line; a (bus) route',
    'Tramwaj tej *linii* jeździ co sześć minut, dlatego po dwudziestu przyjechały trzy naraz.',
    { like: ['trasa', 'szlak'] }
  ),
  other(
    'serio',
    'серьёзно, правда',
    'seriously, for real',
    '*Serio* upiekłeś to sam? Gratuluję, przynajmniej straż nie przyjechała.',
    { also: ['poważnie', 'naprawdę'], like: ['poważny', 'prawda', 'poważnie'] }
  ),
  other(
    'fajny',
    'классный, славный',
    'cool, nice',
    'Mamy *fajny* balkon, mieści się na nim krzesło i pół człowieka.',
    { also: ['super'], like: ['ładny', 'świetny', 'miły', 'przyjemny', 'super', 'miło', 'spoko'] }
  ),
  noun(
    'nagroda',
    'награда, приз, премия (за заслуги)',
    'a prize, a reward',
    'Za umycie okien należy mi się *nagroda*, najlepiej w polewie czekoladowej.'
  ),
  noun(
    'łóżko',
    'кровать, постель',
    'a bed',
    'Nowe *łóżko* jest tak wygodne, że budzik stracił wszelką władzę.'
  ),
  noun(
    'żołnierz',
    'солдат',
    'a soldier',
    'W filmie *żołnierz* wraca po latach do domu i od progu pyta o zupę.'
  ),
  other(
    'amerykański',
    'американский',
    'American',
    'Na urodziny usmażyłam *amerykańskie* naleśniki, czyli nasze, tylko grubsze i pewne siebie.'
  ),
  noun(
    'bank',
    'банк',
    'a bank',
    '*Bank* dzwoni, że ma dla mnie świetną ofertę, a ja mam na koncie dwadzieścia złotych.'
  ),
  noun(
    'sen',
    'сон',
    'sleep, a dream',
    'Miałam piękny *sen*: nikt niczego ode mnie nie chciał przez cały tydzień.',
    { like: ['drzemka', 'marzenie', 'marzyć', 'spać'] }
  ),
  other(
    'bezpieczny',
    'безопасный; в безопасности',
    'safe',
    'Czekolada jest u mnie *bezpieczna* tylko wtedy, gdy nie wiem, gdzie leży.'
  ),
  other(
    'ciężki',
    'тяжёлый; трудный',
    'heavy, hard',
    'Plecak jest *ciężki*, bo dziecko nazbierało kamieni na później.',
    { like: ['trudno', 'ciężko', 'trudny', 'twardy'] }
  ),
  noun(
    'statek',
    'корабль, судно',
    'a ship',
    '*Statek* po Wiśle płynie tak wolno, że dzieci zdążyły urosnąć.',
    { like: ['łódź', 'okręt', 'prom'] }
  ),
  other(
    'ludzki',
    'человеческий; по-человечески добрый',
    'human, humane',
    'Pomyłka to rzecz *ludzka*, powiedział kurier i zawiózł paczkę do innego miasta.'
  ),
];

export const gaps: Record<string, Gap> = {
  przekazać: [
    'Szefowa jest zajęta, ale zapiszę pana numer i ___ go jej po zebraniu.',
    'przekażę | odbiorę | przetłumaczę',
  ],
  ciężko: [
    'Wniósł zakupy na czwarte piętro i tak ___ oddychał, że słyszałam go zza drzwi.',
    'ciężko | cicho | lekko',
  ],
  potrzebny: [
    'Nie wyrzucaj tego paragonu, będzie ___ do reklamacji.',
    'potrzebny | szkodliwy | zbędny',
  ],
  pochodzić: [
    'Słowo „szlafrok” ___ z niemieckiego i dosłownie znaczy „strój do spania”.',
    'pochodzi | wraca | wychodzi',
  ],
  cena: [
    'W sklepie podnieśli ___ masła, więc Szarlotka piecze teraz ciasto na oleju.',
    'cenę | datę | wagę',
  ],
  styl: [
    'Nasza sypialnia jest urządzona w ___ skandynawskim: biel, drewno i jedna smutna roślina.',
    'stylu | trybie | języku',
  ],
  włosy: [
    'Pada deszcz, a ona dopiero co ułożyła sobie ___ u fryzjera, więc idzie z reklamówką na głowie.',
    'włosy | paznokcie | kwiaty',
  ],
  kochanie: [
    'Dobranoc, ___, śpij dobrze, a śmieci wyniesiesz już jutro.',
    'kochanie | uczucie | zadanie',
  ],
  uczucie: [
    'Kiedy wchodzę do domu i pachnie zupą, mam miłe ___, że ktoś na mnie czeka.',
    'uczucie | życzenie | zdanie',
  ],
  centrum: [
    'Szukam mieszkania w samym ___, dwa kroki od rynku i ratusza.',
    'centrum | lesie | ogrodzie',
  ],
  karta: ['Nie mam gotówki, czy mogę zapłacić ___?', 'kartą | paragonem | portfelem'],
  samolot: [
    'Do Lizbony nie pojedziemy autem, lepiej polecieć ___.',
    'samolotem | pociągiem | rowerem',
  ],
  pewność: [
    'Nie mam ___, czy wyłączyłam żelazko, więc wracam z przystanku do domu.',
    'pewności | ochoty | siły',
  ],
  klub: [
    'Należę do ___ szachowego, spotykamy się w środy i gramy do późna.',
    'klubu | sklepu | urzędu',
  ],
  trudno: ['W tym hałasie ___ się skupić, przenieśmy się do biblioteki.', 'trudno | łatwo | miło'],
  specjalny: [
    'Nie pierz wełny w zwykłym proszku, do tego jest ___ płyn.',
    'specjalny | przypadkowy | szkodliwy',
  ],
  zdrowie: [
    'Jem warzywa, dużo śpię i codziennie pływam, bo dbam o ___.',
    'zdrowie | mieszkanie | ubranie',
  ],
  uznać: [
    'Sędzia nie chciał ___ bramki, bo napastnik pomógł sobie ręką.',
    'uznać | obronić | strzelić',
  ],
  kontrola: [
    'Na lotnisku przy ___ bezpieczeństwa trzeba czasem zdjąć pasek i buty.',
    'kontroli | instrukcji | zasadzie',
  ],
  jakoś: [
    'Nie mam pojęcia jak, ale ___ wniesiemy tę szafę na trzecie piętro.',
    'jakoś | gdzieś | skądś',
  ],
  ciąg: [
    'Paczka powinna dojść w ___ dwóch dni roboczych, najpóźniej w czwartek.',
    'ciągu | razie | celu',
  ],
  wino: ['Do kolacji otworzyliśmy butelkę czerwonego wytrawnego ___.', 'wina | mleka | soku'],
  piosenka: [
    'W radiu leci moja ulubiona ___, więc siedzę w aucie pod domem i śpiewam do końca.',
    'piosenka | prognoza | powieść',
  ],
  doktor: [
    'Dzień dobry, panie ___! Przyszedłem po receptę, bo gardło boli mnie od tygodnia.',
    'doktorze | kierowco | listonoszu',
  ],
  bliski: ['Na święta zapraszamy tylko ___ rodzinę: rodziców i siostrę.', 'bliską | daleką | obcą'],
  umieć: [
    'Córka ma cztery lata i już ___ czytać, nauczyła się sama z napisów w tramwaju.',
    'umie | zapomina | przestaje',
  ],
  pół: [
    'Poproszę ___ kilo sera, bo cały kilogram to dla nas dwojga dwa razy za dużo.',
    'pół | ponad | prawie',
  ],
  mocno: ['Zakręć słoik ___, żeby sok nie wylał się w plecaku.', 'mocno | lekko | luźno'],
  interes: [
    'Sprzedawanie lodów na przystanku w styczniu to słaby ___, nikt ich nie kupuje.',
    'interes | klient | rachunek',
  ],
  miło: [
    'Bardzo mi było ___, że pamiętaliście o moich urodzinach i przynieśliście tort.',
    'miło | smutno | nudno',
  ],
  rola: [
    'Aktor zagrał ___ króla tak dobrze, że widzowie wstali i bili brawo.',
    'rolę | kurtynę | przerwę',
  ],
  ukryć: [
    'Żeby dzieci nie zjadły czekolady przed świętami, trzeba ją dobrze ___.',
    'ukryć | posłodzić | rozpakować',
  ],
  pracownik: [
    'Nasza firma szuka nowego ___ do magazynu, umowa o pracę od pierwszego dnia.',
    'pracownika | pracodawcy | klienta',
  ],
  chory: [
    'Jestem ___, więc dziś pracuję z łóżka, z herbatą i pudełkiem chusteczek.',
    'chory | wypoczęty | bezrobotny',
  ],
  dolar: [
    'Na lotnisku w Nowym Jorku wymieniłem złotówki na ___, żeby mieć na taksówkę.',
    'dolary | funty | korony',
  ],
  klient: [
    'W tym sklepie mówią, że ___ nasz pan, więc każdy zwrot przyjmują bez słowa.',
    'klient | kasjer | magazynier',
  ],
  proces: [
    'Starzenie się to naturalny ___, którego nie zatrzyma żaden krem.',
    'proces | zabieg | wypadek',
  ],
  kontakt: [
    'Ładowarka nie działa, bo ___ w tej ścianie od dawna jest zepsuty.',
    'kontakt | kaloryfer | zegar',
  ],
  nauka: ['Wyłącz ten telefon i wracaj do ___, jutro masz egzamin.', 'nauki | zabawy | gry'],
  leżeć: [
    'Cały weekend zamierzam ___ na kanapie z książką i nie wstawać nawet po pilota.',
    'leżeć | stać | biegać',
  ],
  zupełnie: [
    'Wszystko się tu zmieniło, ___ nie poznaję naszej dawnej ulicy.',
    'zupełnie | chętnie | punktualnie',
  ],
  ładny: ['Ma pani bardzo ___ sukienkę, gdzie można taką kupić?', 'ładną | zniszczoną | zabłoconą'],
  święty: [
    'Kierowca ma przy lusterku obrazek ___ Krzysztofa, patrona podróżnych.',
    'świętego | zwykłego | znajomego',
  ],
  spotkać: [
    'Wracając z pracy, zupełnie przypadkiem ___ koleżankę z liceum i gadałyśmy godzinę na chodniku.',
    'spotkałam | przeoczyłam | zgubiłam',
  ],
  zamierzać: [
    'W przyszłym roku ___ kupić mieszkanie, dlatego od dawna odkładam każdy grosz.',
    'zamierzam | umiem | zapominam',
  ],
  but: [
    'Przed wejściem do mieszkania zdejmij ___, bo właśnie umyłam podłogę.',
    'buty | rękawiczki | okulary',
  ],
  kazać: [
    'Lekarz ___ mi leżeć i dużo pić, więc leżę z dzbankiem herbaty i wykonuję polecenie.',
    'kazał | zabronił | przeszkodził',
  ],
  dół: [
    'Jesteśmy na szóstym piętrze, a sklep jest na ___, przy wejściu do bloku.',
    'dole | dachu | strychu',
  ],
  linia: [
    'Z dworca na lotnisko jeździ autobus ___ sto siedemdziesiąt pięć, co dwadzieścia minut.',
    'linii | klasy | marki',
  ],
  serio: [
    'Mówisz ___? Myślałam, że żartujesz z tą przeprowadzką na wieś.',
    'serio | cicho | powoli',
  ],
  fajny: [
    'Ale ___ impreza! Wszyscy tańczą i nikt nie chce iść do domu.',
    'fajna | nudna | sztywna',
  ],
  nagroda: [
    'Główną ___ w loterii był rower, a mnie trafiła się skarpeta z logo sklepu.',
    'nagrodą | karą | przeszkodą',
  ],
  łóżko: [
    'Jest już północ, a dzieci dalej skaczą, zamiast leżeć w ___.',
    'łóżku | wannie | śniegu',
  ],
  żołnierz: [
    'W muzeum stoi manekin w mundurze i hełmie: to ___ sprzed stu lat.',
    'żołnierz | kucharz | rybak',
  ],
  amerykański: [
    'Ten serial jest ___: akcja dzieje się w Teksasie i wszyscy mówią po angielsku z południowym akcentem.',
    'amerykański | chiński | francuski',
  ],
  bank: [
    'Chcę wziąć kredyt na mieszkanie, więc w piątek idę do ___ na spotkanie z doradcą.',
    'banku | kina | apteki',
  ],
  sen: [
    'Miałam dziwny ___: leciałam nad miastem na dywanie, aż zadzwonił budzik.',
    'sen | wypadek | urlop',
  ],
  bezpieczny: [
    'Na rower wkładam kask i odblaski, dzięki nim jazda po zmroku jest ___.',
    'bezpieczna | ryzykowna | męcząca',
  ],
  ciężki: [
    'Ta walizka jest taka ___, że nie dam rady jej sama podnieść.',
    'ciężka | lekka | pusta',
  ],
  statek: [
    'W porcie w Gdyni stał ogromny ___ z kontenerami, wyższy niż nasz blok.',
    'statek | pociąg | autobus',
  ],
  ludzki: [
    'Robot liczy szybko, ale nic nie zastąpi ___ dotyku i ciepłej herbaty od babci.',
    'ludzkiego | sztucznego | zimnego',
  ],
};

export const signs: Record<string, Sign> = {
  cena: 'mdi:tag-arrow-up',
  karta: 'mdi:credit-card-chip',
  samolot: 'mdi:airplane',
  kontrola: 'mdi:barcode-scan',
  wino: 'mdi:liquor',
  piosenka: 'mdi:playlist-music',
  ukryć: 'mdi:incognito-circle',
  pracownik: 'mdi:badge-account-horizontal',
  chory: 'mdi:thermometer-lines',
  klient: 'mdi:account-credit-card',
  leżeć: 'mdi:seat-flat',
  but: 'mdi:shoe-cleat',
  nagroda: 'mdi:podium-silver',
  łóżko: 'mdi:bed-clock',
  bank: 'mdi:bank-circle',
  bezpieczny: 'mdi:safe-square',
};
