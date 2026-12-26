import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'handlowy',
    'торговый',
    'trade, shopping',
    'W naszym mieście są dwie galerie *handlowe* i ani jednej ławki w cieniu.',
    { like: ['branża', 'handel', 'zakupy'] }
  ),
  noun(
    'dowódca',
    'командир',
    'a commander',
    '*Dowódca* jednostki otworzył dzień otwarty i pierwszy ustawił się po grochówkę.'
  ),
  noun(
    'koszulka',
    'футболка, майка',
    'a T-shirt, a jersey',
    'Dzejson kupił *koszulkę* o dwa rozmiary mniejszą i twierdzi, że tak leży idealnie.',
    { also: ['T-shirt', 'podkoszulek'] }
  ),
  noun(
    'porucznik',
    'лейтенант',
    'a lieutenant',
    'W serialu *porucznik* rozwiązuje każdą sprawę w czterdzieści minut z przerwą na kawę.'
  ),
  other(
    'kompletnie',
    'совершенно, полностью',
    'completely',
    'Profesor *kompletnie* zapomniał, że ma dziś wykład, i przyszedł w kapciach tylko po gazetę.',
    { also: ['zupełnie', 'całkowicie'], like: ['całkiem', 'zupełnie', 'całkowicie', 'absolutnie'] }
  ),
  noun(
    'brama',
    'ворота, подворотня',
    'a gate, a gateway',
    '*Brama* otwiera się na pilota, a pilot od miesiąca mieszka pod kanapą.'
  ),
  noun(
    'sesja',
    'сессия; фотосессия',
    'exam period, a session',
    'W czasie *sesji* biblioteka jest pełna ludzi, którzy pierwszy raz pytają, gdzie są książki.'
  ),
  noun(
    'luty',
    'февраль',
    'February',
    'W *lutym* Bociana śpiewa o wiośnie, żeby ją trochę pospieszyć.'
  ),
  noun(
    'królestwo',
    'королевство; царство',
    'a kingdom, a realm',
    'Kuchnia to *królestwo* Szarlotki i nawet sól ma tam swoje stałe miejsce.'
  ),
  verb(
    'podejrzewać',
    'подозревать',
    'to suspect',
    '*Podejrzewam*, że ostatni kawałek sernika nie zniknął sam.'
  ),
  noun(
    'maska',
    'маска; капот',
    'a mask; a car bonnet',
    'Dzejson nałożył na twarz zieloną *maskę* i właśnie wtedy zadzwonił kurier.'
  ),
  noun(
    'przesłuchanie',
    'допрос; прослушивание (у артистов)',
    'questioning; an audition',
    '*Przesłuchanie* świadka trwało dwie godziny, bo pamiętał nawet, co tego dnia jadł na śniadanie.'
  ),
  noun(
    'świnia',
    'свинья',
    'a pig',
    'W bajce pierwsza *świnia* zbudowała dom ze słomy, bo jej się spieszyło.'
  ),
  other('okay', 'окей, ладно', 'okay', '*Okay*, pojadę po zakupy, tylko tym razem z listą.', {
    like: ['dobrze', 'zgoda', 'okej', 'spoko'],
  }),
  noun('miecz', 'меч', 'a sword', 'Rycerz w muzeum trzyma *miecz* większy od naszego przewodnika.'),
  noun(
    'teatr',
    'театр',
    'a theatre',
    'W *teatrze* pan Rudek najbardziej ceni przerwę i miękkie fotele.'
  ),
  other(
    'miejscowy',
    'местный',
    'local',
    'Na *miejscowym* targu wszyscy wiedzą, kto ma najlepsze ogórki, i nikt nie zdradzi.',
    { also: ['lokalny', 'tutejszy'], like: ['lokalny'] }
  ),
  other(
    'nim',
    'прежде чем, пока не',
    'before (something happens)',
    'Zjedz coś, *nim* wyjdziesz, bo na głodniaka kupisz pół sklepu.',
    { also: ['zanim'], like: ['zanim', 'dopóki', 'aż', 'przed'] }
  ),
  other(
    'nielegalny',
    'незаконный, нелегальный',
    'illegal',
    'Parkowanie na trawniku jest *nielegalne*, choć trawa i tak dawno się poddała.'
  ),
  verb(
    'uśmiechnąć się',
    'улыбнуться; улыбаться',
    'to smile',
    'Pan Rudek *uśmiechnął się* raz w maju i sąsiedzi do dziś to wspominają.',
    { like: ['uśmiech'], pair: 'uśmiechać się' }
  ),
  noun('flaga', 'флаг', 'a flag', 'Na plaży wisi czerwona *flaga*, więc dziś pływają tylko mewy.'),
  other(
    'pozytywny',
    'положительный, позитивный',
    'positive',
    'Dostałem *pozytywną* odpowiedź z urzędu i na wszelki wypadek przeczytałem ją trzy razy.'
  ),
  verb(
    'spalić',
    'сжечь',
    'to burn (up)',
    'Szarlotka *spaliła* jedno ciastko i od tygodnia mówi o tym jak o katastrofie.',
    { like: ['palić', 'przypalić', 'płonąć'] }
  ),
  verb(
    'skazać',
    'приговорить, осудить',
    'to sentence, to condemn',
    'W filmie sąd *skazał* bohatera, ale na widowni wszyscy wiedzieli, że to pomyłka.',
    { like: ['ukarać', 'zdanie'] }
  ),
  noun(
    'lina',
    'канат, толстая верёвка',
    'a rope',
    'Na siłowni Dzejson wszedł po *linie* pod sufit i poprosił o zdjęcie.',
    { also: ['sznur'] }
  ),
  noun(
    'niebezpieczeństwo',
    'опасность',
    'danger',
    '*Niebezpieczeństwo* minęło: Szarlotka znalazła drugi słoik dżemu.',
    { also: ['zagrożenie'], like: ['zagrożenie', 'ryzyko'] }
  ),
  noun(
    'skala',
    'масштаб; шкала',
    'scale',
    'Na mapie w *skali* jeden do stu nasza działka wygląda całkiem okazale.',
    { like: ['rozmiar', 'wielkość'] }
  ),
  noun(
    'szaleństwo',
    'безумие, сумасбродство',
    'madness, craziness',
    'Kupić choinkę w listopadzie to *szaleństwo*, ale Karolina ma już trzy.',
    { like: ['głupota'] }
  ),
  other(
    'sportowy',
    'спортивный',
    'sporting, sports (adj)',
    'Profesor kupił *sportowe* buty i od tej pory chodzi w nich na najdłuższe wykłady.'
  ),
  other(
    'bezpośrednio',
    'непосредственно, напрямую',
    'directly',
    'Zadzwoń *bezpośrednio* do właściciela, bo pośrednik odbiera tylko w pełnię księżyca.',
    { like: ['prosto', 'wprost'] }
  ),
  noun(
    'świadomość',
    'сознание, осознание',
    'awareness, consciousness',
    '*Świadomość*, że jutro sobota, pomaga mi przetrwać piątkowe zebranie.'
  ),
  noun(
    'robot',
    'робот; кухонный комбайн',
    'a robot, a food processor',
    'Szarlotka dała *robotowi* kuchennemu imię i przeprasza go po każdym cieście na chleb.'
  ),
  other(
    'oryginalny',
    'оригинальный, подлинный',
    'original',
    'Teodor trzyma *oryginalne* pudełko po każdym sprzęcie, nawet po czajniku sprzed przeprowadzki.'
  ),
  noun(
    'grzech',
    'грех',
    'a sin',
    'Zjeść pierogi bez cebulki to dla mojej babci *grzech*, którego nie da się naprawić.'
  ),
  verb(
    'ocalić',
    'спасти от гибели, уберечь',
    'to save, to rescue (from loss)',
    'Strażacy przyjechali szybko i *ocalili* całą kamienicę.',
    { also: ['uratować', 'ratować'], like: ['uratować', 'zapisać'] }
  ),
  noun(
    'skrzydło',
    'крыло; створка',
    'a wing; a door leaf',
    'Samolot miał opóźnienie, a my godzinę patrzyliśmy przez okno na jego lewe *skrzydło*.'
  ),
  noun(
    'laboratorium',
    'лаборатория',
    'a laboratory',
    'Po pieczeniu na próbę kuchnia Szarlotki wygląda jak *laboratorium*, w którym wybuchła mąka.'
  ),
  noun(
    'strój',
    'наряд, костюм, форма одежды',
    'an outfit, a costume',
    'Dzejson przyszedł na siłownię w *stroju* tak błyszczącym, że wszyscy przestali ćwiczyć.',
    { also: ['ubiór'], like: ['przebranie', 'ubranie', 'kostium'] }
  ),
  other(
    'bezpiecznie',
    'безопасно',
    'safely',
    'Kierowca jechał tak *bezpiecznie*, że wyprzedził nas rowerzysta.'
  ),
  noun(
    'portal',
    'портал, сайт',
    'a web portal',
    'Na *portalu* z ogłoszeniami znalazłam szafę, którą sama sprzedałam w zeszłym roku.',
    { also: ['serwis'], like: ['strona', 'serwis'] }
  ),
  verb(
    'podróżować',
    'путешествовать',
    'to travel',
    'Karolina *podróżuje* z jednym plecakiem, a w plecaku ma głównie ładowarki.',
    { like: ['zwiedzać', 'jeździć'] }
  ),
  verb(
    'zawieść',
    'подвести, разочаровать',
    'to let down',
    'Obiecał, że przyniesie kawę, i nie *zawiódł*: przyniósł ziarna.'
  ),
  other(
    'piąty',
    'пятый',
    'fifth',
    'Mieszkamy na *piątym* piętrze bez windy, więc goście przychodzą rzadko i są głodni.'
  ),
  noun(
    'pierś',
    'грудь',
    'a breast, a chest',
    'Na obiad była *pierś* z kurczaka, ryż i surówka, czyli klasyka stołówki.'
  ),
  noun(
    'kontrakt',
    'контракт',
    'a contract',
    'Piłkarz podpisał nowy *kontrakt* i od razu kupił mamie pralkę.',
    { also: ['umowa'], like: ['umowa'] }
  ),
  noun(
    'zabójca',
    'убийца',
    'a killer',
    'W tym kryminale *zabójca* pojawia się już na drugiej stronie, tylko nikt go nie zauważa.',
    { also: ['morderca'], like: ['morderca'] }
  ),
  noun(
    'sekcja',
    'секция, отдел',
    'a section',
    'Zapisałam się do *sekcji* szachowej, bo tam można siedzieć.',
    { like: ['dział', 'oddział', 'stoisko', 'wydział'] }
  ),
  noun(
    'jajko',
    'яйцо',
    'an egg',
    'Profesor nastawił *jajko* na pięć minut i wrócił do niego po wykładzie.',
    { also: ['jajo'], like: ['jajo'] }
  ),
  other(
    'szczególny',
    'особенный, особый',
    'special, particular',
    'Dla profesora poniedziałek to dzień *szczególny*: nigdy nie wie, że już nadszedł.',
    { also: ['wyjątkowy', 'specjalny'], like: ['wyjątkowy', 'niezwykły', 'specjalny', 'dany'] }
  ),
  other(
    'wesoły',
    'весёлый',
    'cheerful',
    'Na urodzinach panował tak *wesoły* nastrój, że nawet pan Rudek raz klasnął.',
    { also: ['radosny'], like: ['zadowolony'] }
  ),
  noun(
    'zamach',
    'покушение; теракт',
    'an attack, an assassination attempt',
    'Na lekcji historii omawialiśmy *zamach* na króla, który cudem ocalał.',
    { like: ['atak', 'napaść', 'zaatakować'] }
  ),
  other(
    'idealnie',
    'идеально',
    'perfectly',
    'Spodnie leżą *idealnie*, o ile nie siadam i nie jem.',
    { also: ['doskonale'], like: ['doskonale', 'świetnie'] }
  ),
  noun(
    'dwójka',
    'двойка; двое, пара',
    'a two, a pair',
    'Mam *dwójkę* z chemii i nadzieję, że babcia o to nie zapyta.',
    { like: ['parę'] }
  ),
  noun(
    'dziennik',
    'дневник; выпуск новостей; газета',
    'a diary, the news, a daily',
    'Nauczyciel otworzył *dziennik* i nagle cała klasa zaczęła coś pilnie pisać.',
    { like: ['gazeta', 'wieść', 'codziennie', 'dziennie', 'codzienny'] }
  ),
  other(
    'gdzie indziej',
    'в другом месте',
    'somewhere else',
    'Nie ma tu miejsca, więc zaparkujmy *gdzie indziej*, na przykład w innym mieście.',
    { also: ['w innym miejscu'] }
  ),
  noun(
    'owoc',
    'фрукт; плод',
    'a fruit',
    'Profesor kupuje *owoce* co poniedziałek i co piątek odkrywa je w teczce.'
  ),
  other(
    'państwowy',
    'государственный',
    'state-owned, public',
    'W *państwowym* urzędzie zapytałam o toaletę i dostałam numerek.',
    { like: ['publiczny', 'publiczność'] }
  ),
  noun('handel', 'торговля', 'trade', '*Handel* kwitnie: brat sprzedaje mi moje własne kredki.', {
    like: ['sprzedaż', 'branża', 'handlowy'],
  }),
  other(
    'magiczny',
    'волшебный, магический',
    'magical',
    'Dzieci wierzą, że pilot do telewizora ma *magiczny* guzik od bajek.',
    { also: ['czarodziejski'] }
  ),
  verb(
    'odpuścić',
    'забить, махнуть рукой; отстать',
    'to let it go, to skip',
    'Dzisiaj pada, więc *odpuszczam* bieganie i z czystym sumieniem biorę ciastko.',
    { like: ['poddać się', 'zrezygnować', 'wbić', 'opuścić', 'pominąć'], pair: 'odpuszczać' }
  ),
  noun(
    'region',
    'регион, край',
    'a region',
    'Każdy *region* twierdzi, że tylko jego pierogi są prawdziwe.',
    { like: ['okolica', 'obszar', 'rejon', 'kraina', 'brzeg'] }
  ),
  verb('ukarać', 'наказать', 'to punish', 'Kot *ukarał* nas za późny powrót i usiadł tyłem.', {
    like: ['skazać'],
    pair: 'karać',
  }),
  verb(
    'uspokoić się',
    'успокоиться; успокаиваться',
    'to calm down',
    'Profesor *uspokoił się*, gdy znalazł okulary, i od razu zgubił długopis.',
    { pair: 'uspokajać się' }
  ),
  noun(
    'nieprawda',
    'неправда',
    'untruth, not true',
    '*Nieprawda*, że zjadłem całe ciasto: talerz został.',
    { also: ['kłamstwo', 'fałsz'], like: ['kłamstwo'] }
  ),
  noun(
    'zniszczenie',
    'разрушение, повреждение',
    'destruction, damage',
    'Po wizycie dwóch kotów straty i *zniszczenia* obejmują firankę i godność psa.',
    { also: ['uszkodzenie'], like: ['szkoda', 'uszkodzenie', 'uraz', 'uszkodzić'] }
  ),
  verb(
    'przeznaczyć',
    'выделить, предназначить',
    'to set aside, to allocate',
    'Całą premię *przeznaczyłam* na nową kanapę, bo stara zapadła się na środku.'
  ),
  noun(
    'społeczność',
    'сообщество, община',
    'a community',
    'Nasza *społeczność* sąsiedzka liczy dwadzieścia mieszkań i jedną wspólną drabinę.',
    { like: ['społeczeństwo', 'wspólnota'] }
  ),
  noun(
    'głupota',
    'глупость',
    'stupidity, a silly thing',
    'Kupić piąty kubek z napisem to *głupota*, ale ten ma ucho w kształcie kota.',
    { like: ['bzdura', 'szaleństwo'] }
  ),
  noun(
    'technika',
    'техника; приём, методика',
    'technique, technology',
    'Dzejson ma swoją *technikę* suszenia włosów, przy której suszy się też sufit.',
    { like: ['metoda', 'technologia', 'sposób', 'wizyta', 'odbiór', 'sprzęt'] }
  ),
  verb(
    'zmęczyć się',
    'устать; уставать',
    'to get tired',
    'Po trzech schodach *zmęczyłem się* tak, że na czwartym udaję, że szukam kluczy.',
    { also: ['męczyć się'], pair: 'męczyć się' }
  ),
  noun('etap', 'этап', 'a stage', 'Remont wszedł w *etap*, w którym herbatę pijemy na drabinie.', {
    like: ['faza', 'scena'],
  }),
  other(
    'hiszpański',
    'испанский',
    'Spanish',
    'Uczę się *hiszpańskiego* od roku i umiem już zamówić kawę, a nawet zapłacić.'
  ),
  noun(
    'pismo',
    'официальное письмо; почерк, письмо',
    'an official letter; handwriting',
    'Dostałem z urzędu *pismo* na trzy strony, a ważne było jedno zdanie.',
    { also: ['list'], like: ['list', 'pisanie'] }
  ),
  verb(
    'umyć',
    'вымыть; мыть',
    'to wash',
    '*Umyłem* okna i od razu zaczęło padać, więc to moja wina.',
    { also: ['myć'], like: ['zmywać'], pair: 'myć' }
  ),
  noun(
    'zima',
    'зима',
    'winter',
    '*Zima* zaskoczyła drogowców, jak co roku, mniej więcej w grudniu.'
  ),
  noun(
    'komunikacja',
    'транспорт; общение',
    'transport; communication',
    'W godzinach szczytu *komunikacja* miejska zbliża ludzi bardziej, niż by chcieli.',
    { like: ['transport'] }
  ),
  verb(
    'wycofać się',
    'отступить, выйти из дела',
    'to withdraw, to pull out',
    'Pan Rudek najpierw chciał śpiewać w chórze, a potem *wycofał się* pod pretekstem drzemki.',
    {
      also: ['wycofywać się'],
      like: ['zrezygnować', 'cofnąć się', 'wyciągnąć', 'wyrwać'],
      pair: 'wycofywać się',
    }
  ),
  verb(
    'nadawać się',
    'годиться, подходить',
    'to be suitable',
    'Ten sweter *nadaje się* już tylko do spania, i to z wyłączonym światłem.',
    { like: ['pasować'] }
  ),
  noun(
    'korzyść',
    'польза, выгода',
    'a benefit, an advantage',
    'Jedyna *korzyść* z zepsutej windy to mocne łydki całej klatki.',
    { also: ['pożytek'], like: ['zaleta', 'zysk', 'plus', 'interes', 'zasiłek', 'przewaga'] }
  ),
];

export const gaps: Record<string, Gap> = {
  handlowy: [
    'W tę niedzielę sklepy są otwarte, bo to niedziela ___. Teodor zaplanował ją co do minuty.',
    'handlowa | świąteczna | wielkanocna',
  ],
  dowódca: [
    'W wojsku rozkazy wydaje ___ oddziału, a szeregowi żołnierze je wykonują.',
    'dowódca | kucharz | kierowca',
  ],
  koszulka: [
    'Jest upał, więc zamiast swetra włóż bawełnianą ___ z krótkim rękawem.',
    'koszulkę | czapkę | rękawiczkę',
  ],
  porucznik: [
    'Kapitan wydał rozkaz, a niższy stopniem ___ natychmiast go wykonał.',
    'porucznik | generał | pułkownik',
  ],
  kompletnie: [
    'Wróciłem z tej ulewy ___ mokry: nawet ze skarpetek dało się wycisnąć wodę.',
    'kompletnie | trochę | lekko',
  ],
  brama: [
    'Samochód nie wyjedzie z podwórka, dopóki ktoś nie otworzy ___.',
    'bramy | piwnicy | skrzynki',
  ],
  sesja: [
    'Studenci nie śpią po nocach, bo zaczęła się ___ i w tym tygodniu mają cztery egzaminy.',
    'sesja | przerwa | rekrutacja',
  ],
  luty: ['Po styczniu, a przed marcem przychodzi ___.', 'luty | maj | sierpień'],
  królestwo: [
    'Król z bajki rządził swoim ___ mądrze, więc poddani żyli spokojnie.',
    'królestwem | koniem | płaszczem',
  ],
  podejrzewać: [
    'Nie mam dowodów, ale ___, że to kot zrzuca w nocy kubki ze stołu.',
    'podejrzewam | zapominam | obiecuję',
  ],
  maska: [
    'Na balu przebierańców miałam na twarzy ___, więc nikt mnie nie poznał.',
    'maskę | perukę | koronę',
  ],
  przesłuchanie: [
    'Policja wezwała świadka wypadku na ___, żeby zadać mu kilka pytań.',
    'przesłuchanie | przyjęcie | szkolenie',
  ],
  świnia: ['Na farmie różowa ___ taplała się w błocie i głośno chrumkała.', 'świnia | kura | owca'],
  okay: ['– Spotkamy się o szóstej przed kinem? – ___, będę na pewno.', 'Okay | Nigdy | Wcale'],
  miecz: [
    'W filmie rycerz wyjął z pochwy długi, ciężki ___ i ruszył na smoka.',
    'miecz | łuk | hełm',
  ],
  teatr: [
    'Kupiłam bilety do ___ na nową sztukę. Aktorzy podobno grają świetnie.',
    'teatru | muzeum | basenu',
  ],
  miejscowy: [
    'Turyści jedzą na rynku, a ___ ludzie chodzą do małego baru za rogiem, bo mieszkają tu od lat i znają ceny.',
    'miejscowi | obcy | przyjezdni',
  ],
  nim: ['Umyj ręce, ___ siądziesz do stołu.', 'nim | odkąd | chociaż'],
  nielegalny: [
    'Jazda samochodem bez prawa jazdy jest ___ i grozi za nią wysoka grzywna.',
    'nielegalna | darmowa | obowiązkowa',
  ],
  'uśmiechnąć się': [
    'Dziewczynka ___ się od ucha do ucha, bo dostała wymarzony rower.',
    'uśmiechnęła | skrzywiła | zdenerwowała',
  ],
  flaga: ['Przed stadionem na maszcie powiewa biało-czerwona ___.', 'flaga | kurtka | firanka'],
  pozytywny: [
    'Recenzja była bardzo ___: krytyk chwalił aktorów, muzykę i scenografię.',
    'pozytywna | nudna | surowa',
  ],
  spalić: [
    'Stare gałęzie można ___ w ognisku na działce, jeśli pozwalają na to przepisy.',
    'spalić | utopić | zamrozić',
  ],
  skazać: ['Sąd może ___ złodzieja na dwa lata więzienia.', 'skazać | zaprosić | namówić'],
  lina: [
    'Alpiniści są połączeni mocną ___, więc jeśli jeden się poślizgnie, drugi go utrzyma.',
    'liną | gazetą | nitką',
  ],
  niebezpieczeństwo: [
    'Czerwona flaga na plaży ostrzega przed ___.',
    'niebezpieczeństwem | opóźnieniem | zmęczeniem',
  ],
  skala: [
    'Ocenił nową restaurację na osiem w ___ od jednego do dziesięciu.',
    'skali | klasie | sali',
  ],
  szaleństwo: [
    'Iść w góry zimą w trampkach to czyste ___.',
    'szaleństwo | bezpieczeństwo | kłamstwo',
  ],
  sportowy: ['Na wuef trzeba przynieść strój ___.', 'sportowy | wieczorowy | ślubny'],
  bezpośrednio: [
    'Nie piszcie przez sekretariat, przyjdźcie ___ do mnie.',
    'bezpośrednio | pośrednio | okrężnie',
  ],
  świadomość: [
    'Zasnęłam spokojnie dzięki ___, że drzwi są zamknięte na dwa zamki.',
    'świadomości | niepewności | obawie',
  ],
  robot: [
    'Ciasta nie muszę już zagniatać ręcznie, bo ___ kuchenny robi to za mnie.',
    'robot | nóż | stół',
  ],
  oryginalny: [
    'Urząd nie przyjmuje ksero, trzeba pokazać ___ dokument.',
    'oryginalny | podrobiony | skopiowany',
  ],
  grzech: [
    'Dla wierzących kradzież to nie tylko przestępstwo, ale także ___.',
    'grzech | obowiązek | zwyczaj',
  ],
  ocalić: [
    'Szybka reakcja sąsiada pozwoliła ___ dom przed pożarem.',
    'ocalić | podpalić | zburzyć',
  ],
  skrzydło: ['Gołąb złamał ___ i nie może latać.', 'skrzydło | pazur | dziób'],
  laboratorium: [
    'Próbkę krwi wysłano do ___, a wynik będzie jutro.',
    'laboratorium | księgarni | warsztatu',
  ],
  strój: [
    'Na bal przyszedł w ___ pirata, z przepaską na oku i w wielkim kapeluszu.',
    'stroju | statku | skarbcu',
  ],
  bezpiecznie: [
    'Po oblodzonym chodniku trzeba iść powoli, żeby ___ dojść do domu.',
    'bezpiecznie | niebezpiecznie | głośno',
  ],
  portal: [
    'Szukam mieszkania, więc codziennie loguję się na ___ z ogłoszeniami.',
    'portal | słup | targ',
  ],
  podróżować: [
    'Uwielbiam ___ po świecie, dlatego każdy urlop spędzam w innym kraju.',
    'podróżować | gotować | malować',
  ],
  zawieść: ['Liczę na ciebie, nie możesz mnie ___.', 'zawieść | pochwalić | pocieszyć'],
  piąty: ['Po czwartym piętrze jest ___, tam właśnie mieszkam.', 'piąte | trzecie | drugie'],
  pierś: [
    'Nie lubię udek, wolę białe, chude mięso, więc kupuję ___ z kurczaka.',
    'pierś | udko | wątróbkę',
  ],
  kontrakt: [
    'Po rozmowach klub i zawodnik podpisali ___ na trzy lata.',
    'kontrakt | paragon | przepis',
  ],
  zabójca: [
    'Kto zabił hrabiego? Dopiero w ostatnim odcinku poznamy nazwisko ___.',
    'zabójcy | ofiary | świadka',
  ],
  sekcja: [
    'W klubie powstała nowa ___ pływacka i zapisało się już trzydzieścioro dzieci.',
    'sekcja | kolekcja | nagroda',
  ],
  jajko: [
    'Na śniadanie usmażyłem dwa ___ na maśle, bo kura sąsiadki jest hojna.',
    'jajka | jabłka | pomidory',
  ],
  szczególny: [
    'To dla mnie ___ dzień, więc założyłem najlepszą koszulę.',
    'szczególny | zwyczajny | przeciętny',
  ],
  wesoły: [
    'Bociana od rana jest ___ i śpiewa, bo dostała główną rolę.',
    'wesoła | smutna | wściekła',
  ],
  zamach: [
    'Po ___ terrorystycznym zamknięto całe lotnisko, a pasażerów ewakuowano.',
    'zamachu | remoncie | koncercie',
  ],
  idealnie: [
    'Ta szafa pasuje ___: ani centymetra za dużo, ani za mało.',
    'idealnie | fatalnie | słabo',
  ],
  dwójka: [
    'Podjeżdża tramwaj numer dwa, więc wsiadam do ___ i za chwilę jestem w domu.',
    'dwójki | trójki | piątki',
  ],
  dziennik: [
    'Od dziecka piszę ___: każdego wieczoru notuję, co się wydarzyło.',
    'dziennik | rachunek | przepis',
  ],
  'gdzie indziej': [
    'W tej aptece nie mają tego leku, musimy poszukać ___.',
    'gdzie indziej | tutaj | nigdzie',
  ],
  owoc: ['Jabłko to ___, a marchewka to warzywo.', 'owoc | napój | grzyb'],
  państwowy: [
    'Ta szkoła jest ___, więc rodzice nie płacą czesnego.',
    'państwowa | prywatna | płatna',
  ],
  handel: [
    'Internet bardzo zmienił ___: coraz więcej rzeczy kupujemy bez wychodzenia z domu.',
    'handel | sport | teatr',
  ],
  magiczny: [
    'To nie jest zwykła lampa, ona jest ___: potrzyj ją, a wyskoczy dżin.',
    'magiczna | plastikowa | elektryczna',
  ],
  odpuścić: [
    'Mam katar i jestem wykończona, więc dziś ___ trening i kładę się spać.',
    'odpuszczam | zaczynam | prowadzę',
  ],
  region: [
    'Podhale to górski ___ na południu Polski: leżą w nim Zakopane, Nowy Targ i dziesiątki wsi.',
    'region | szczyt | hotel',
  ],
  ukarać: [
    'Sąd postanowił ___ firmę wysoką grzywną, bo zanieczyszczała rzekę.',
    'ukarać | wesprzeć | uspokoić',
  ],
  'uspokoić się': [
    'Weź kilka głębokich oddechów, żeby się ___ przed egzaminem.',
    'uspokoić | spóźnić | przeziębić',
  ],
  nieprawda: [
    '___! Nie mogłem być wczoraj w kinie, bo cały dzień leżałem w domu.',
    'Nieprawda | Zgoda | Racja',
  ],
  zniszczenie: [
    'Wichura przeszła nocą i zostawiła po sobie ogromne ___: połamane drzewa i zerwane dachy.',
    'zniszczenia | oszczędności | zakupy',
  ],
  przeznaczyć: [
    'Gmina postanowiła ___ te pieniądze na remont szkoły.',
    'przeznaczyć | zgubić | podrzeć',
  ],
  społeczność: [
    'Szkolna ___, czyli uczniowie, nauczyciele i rodzice, zebrała pieniądze na plac zabaw.',
    'społeczność | stołówka | tablica',
  ],
  głupota: [
    'Wejść na lód, który trzeszczy pod nogami, to straszna ___.',
    'głupota | ostrożność | nuda',
  ],
  technika: [
    'Żeby dobrze pływać kraulem, sama siła nie wystarczy, liczy się ___.',
    'technika | pogoda | moda',
  ],
  'zmęczyć się': [
    'Po godzinie biegania tak się ___, że ledwo stałem na nogach.',
    'zmęczyłem | wyspałem | ubrałem',
  ],
  etap: [
    'Przeszliśmy do kolejnego ___ rekrutacji: teraz czeka nas rozmowa.',
    'etapu | piętra | sklepu',
  ],
  hiszpański: [
    'W Madrycie przydał mi się kurs języka ___.',
    'hiszpańskiego | fińskiego | chińskiego',
  ],
  pismo: [
    'Profesor ma tak nieczytelne ___, że sam nie potrafi odczytać swoich notatek.',
    'pismo | biurko | ubranie',
  ],
  umyć: ['Przed jedzeniem trzeba ___ ręce ciepłą wodą z mydłem.', 'umyć | wysuszyć | posolić'],
  zima: ['Śnieg, mróz i narty kojarzą się z ___.', 'zimą | jesienią | latem'],
  komunikacja: [
    'Nie mam samochodu, więc po mieście jeżdżę ___ miejską.',
    'komunikacją | biblioteką | strażą',
  ],
  'wycofać się': [
    'Firma nie chce już płacić, więc ___ z umowy i zostawiła nas bez sponsora.',
    'wycofała się | ucieszyła się | pośmiała się',
  ],
  'nadawać się': [
    'Nie pij tej wody, ona ___ się tylko do podlewania kwiatów.',
    'nadaje | spieszy | przyznaje',
  ],
  korzyść: [
    'Regularne spacery przynoszą wiele ___: lepszy sen, więcej energii i mniej stresu.',
    'korzyści | kłopotów | kosztów',
  ],
};

export const signs: Record<string, Sign> = {
  brama: 'mdi:boom-gate-up',
  niebezpieczeństwo: 'mdi:bottle-tonic-skull',
  sportowy: 'mdi:basketball',
  robot: 'mdi:robot-vacuum',
  laboratorium: 'mdi:flask-round-bottom',
  podróżować: 'mdi:airballoon',
  kontrakt: 'mdi:signature-image',
  owoc: 'mdi:fruit-pear',
  zniszczenie: 'mdi:bulldozer',
  technika: 'mdi:cog-transfer',
  umyć: 'mdi:hand-water',
  zima: 'mdi:snowboard',
  komunikacja: 'mdi:transit-transfer',
};
