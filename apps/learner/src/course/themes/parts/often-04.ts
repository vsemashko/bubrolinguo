import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'telefon',
    'телефон; звонок',
    'a phone; a phone call',
    'Cały dzień czekałam na *telefon*, a on leżał wyciszony pod poduszką.',
    { also: ['komórka', 'smartfon'], like: ['połączenie', 'telefoniczny'] }
  ),
  noun(
    'pokój',
    'комната; мир (не война)',
    'a room; peace',
    '*Pokój* jest tak mały, że gość i walizka wchodzą po kolei.',
    { also: ['pomieszczenie'], like: ['sypialnia', 'spokój', 'świat', 'miejsce'] }
  ),
  noun(
    'wojna',
    'война',
    'a war',
    'Dziadek pamiętał *wojnę*, ale wolał opowiadać o tym, co było po niej.',
    { like: ['walka', 'wojenny'] }
  ),
  other('razem', 'вместе', 'together', 'Gotujemy *razem*: ja kroję, on mówi, że za grubo.', {
    also: ['wspólnie'],
    like: ['naraz', 'jednocześnie', 'wspólny'],
  }),
  other(
    'wciąż',
    'всё ещё, по-прежнему',
    'still',
    '*Wciąż* czekam na hydraulika. Miał być za pięć minut, w marcu.',
    { also: ['nadal', 'ciągle', 'dalej'], like: ['ciągle', 'jeszcze', 'znowu', 'mimo to'] }
  ),
  noun('plan', 'план', 'a plan', 'Mam *plan* na weekend: nie mieć żadnych planów.', {
    like: ['plany', 'cel', 'pomysł', 'grafik', 'rozkład jazdy', 'program', 'zaplanować'],
  }),
  noun(
    'informacja',
    'информация, справка',
    'information, a piece of information',
    'Na dworcu wisi *informacja*, że informacja jest dziś nieczynna.',
    { like: ['wiadomość', 'ogłoszenie', 'powiadomienie', 'wiedza', 'zaświadczenie'] }
  ),
  noun(
    'ciało',
    'тело',
    'a body',
    'Po pierwszym treningu odkryłam w swoim *ciele* mięśnie, o których nie uczyli w szkole.',
    { like: ['organ'] }
  ),
  other(
    'jeżeli',
    'если',
    'if',
    '*Jeżeli* ktoś mówi „to zajmie pięć minut”, odwołaj plany na wieczór.',
    { also: ['jeśli'], like: ['pod warunkiem, że', 'gdyby', 'skoro', 'chyba że', 'jeśli', 'czy'] }
  ),
  other(
    'zaraz',
    'сейчас, через минуту',
    'in a moment, right away',
    '„*Zaraz* wracam” – taka kartka wisi na drzwiach warsztatu od wtorku.',
    {
      also: ['za chwilę', 'za moment'],
      like: ['od razu', 'natychmiast', 'wkrótce', 'moment', 'już'],
    }
  ),
  other('mało', 'мало', 'little, few, not much', 'Na diecie jem *mało*, za to co pół godziny.', {
    also: ['niewiele'],
    like: ['brakować', 'kilka', 'parę', 'mały', 'trochę'],
  }),
  other(
    'dokładnie',
    'точно; тщательно',
    'exactly; carefully',
    'Profesor *dokładnie* pamięta datę bitwy pod Grunwaldem, ale nie datę swojego wykładu.',
    {
      also: ['precyzyjnie', 'starannie'],
      like: ['dosłownie', 'punktualnie', 'dokładny', 'na pewno', 'właśnie', 'ostrożnie'],
    }
  ),
  noun('żona', 'жена', 'a wife', 'Mąż gotuje, *żona* próbuje, a potem razem idą do restauracji.', {
    also: ['małżonka'],
    like: ['małżeństwo'],
  }),
  verb('umrzeć', 'умереть', 'to die', 'Pisarz *umarł* młodo, ale jego książki czytamy do dziś.', {
    like: ['wyginąć'],
    pair: 'umierać',
  }),
  other(
    'źle',
    'плохо, неправильно',
    'badly, wrongly',
    '*Źle* zapięłam pierwszy guzik i cała reszta poszła za nim.',
    { also: ['niedobrze', 'kiepsko'] }
  ),
  verb(
    'dowiedzieć się',
    'узнать (получить информацию)',
    'to find out, to learn',
    'O zebraniu *dowiedziałem się* ostatni, już po zebraniu.',
    {
      like: ['odkryć', 'usłyszeć', 'sprawdzić', 'poznać', 'rozpoznać', 'uczyć się'],
      pair: 'dowiadywać się',
    }
  ),
  verb(
    'zajmować się',
    'заниматься (чем-то), присматривать',
    'to deal with, to look after',
    'W tygodniu *zajmuję się* księgowością, a w weekend wyłącznie leżeniem.',
    { like: ['opiekować się', 'załatwić', 'pilnować'], pair: 'zająć się' }
  ),
  noun(
    'sytuacja',
    'ситуация, положение',
    'a situation',
    '*Sytuacja* jest pod kontrolą, tylko nikt nie wie, pod czyją.',
    { like: ['przypadek', 'wydarzenie', 'okazja', 'pozycja'] }
  ),
  verb(
    'dzwonić',
    'звонить',
    'to call, to ring',
    'Mama *dzwoni* na minutę. Ta minuta trwa do kolacji.',
    {
      also: ['telefonować'],
      like: [
        'oddzwonić',
        'zadzwonić po',
        'połączenie',
        'nazwać',
        'wezwać',
        'wołać',
        'wezwanie',
        'krąg',
        'pierścień',
      ],
      pair: 'zadzwonić',
    }
  ),
  other(
    'między',
    'между',
    'between',
    'Pociąg stanął *między* stacjami, dokładnie tam, gdzie nie ma zasięgu.',
    { also: ['pomiędzy'], like: ['pomiędzy', 'w środku'] }
  ),
  noun(
    'facet',
    'мужик, парень (разговорное)',
    'a guy',
    'Jakiś *facet* pytał o ciebie. Miał kwiaty i bardzo mokry garnitur.',
    { also: ['gość', 'mężczyzna', 'koleś', 'chłop'], like: ['chłopak', 'gość'] }
  ),
  verb(
    'potrafić',
    'уметь, быть способным',
    'can, to be able to',
    'Bociana *potrafi* obudzić cały blok jednym „dzień dobry”.',
    { also: ['umieć'], like: ['dać radę', 'umiejętność', 'zdolny', 'poradzić sobie', 'puszka'] }
  ),
  noun(
    'książka',
    'книга',
    'a book',
    'Pożyczyłam mu *książkę*. Wróciła po roku, z cudzą zakładką w połowie.',
    { like: ['powieść', 'podręcznik', 'słownik', 'zarezerwować'] }
  ),
  noun(
    'zmiana',
    'изменение, перемена; смена',
    'a change; a shift',
    'Lubię *zmiany*, pod warunkiem że wszystko zostanie po staremu.',
    { like: ['zmienić', 'na zmianę', 'różnica', 'dyżur', 'reszta'] }
  ),
  noun(
    'firma',
    'фирма, компания',
    'a company, a firm',
    '*Firma* jest mała: szef, sekretarka i roślina, która pamięta poprzedniego szefa.',
    {
      also: ['przedsiębiorstwo', 'spółka'],
      like: ['działalność', 'marka', 'branża', 'towarzystwo'],
    }
  ),
  other(
    'jakby',
    'как будто, словно',
    'as if, like',
    'Pan Rudek otworzył drzwi z taką miną, *jakby* pukała do niego zima.',
    { also: ['jak gdyby'], like: ['gdyby', 'podobno', 'lubić'] }
  ),
  noun(
    'cześć',
    'привет; пока',
    'hi; bye',
    'Powiedziałam *cześć* nowemu dyrektorowi. Teraz wszyscy mówią mu cześć.',
    { also: ['hej', 'siema'], like: ['witać', 'na razie', 'dopóki', 'póki'] }
  ),
  other(
    'następny',
    'следующий',
    'next',
    '*Następny* pociąg jest za godzinę, a ten właśnie macha nam ostatnim wagonem.',
    { also: ['kolejny', 'przyszły'], like: ['najbliższy', 'następnie'] }
  ),
  noun(
    'dobro',
    'добро, благо',
    'good, the good',
    'W bajkach *dobro* zawsze wygrywa, a potem jest kolacja i spać.',
    { like: ['dobry'] }
  ),
  noun(
    'miłość',
    'любовь',
    'love',
    'Prawdziwa *miłość*: oddać ostatni kawałek pizzy i nawet nie westchnąć.',
    { like: ['zakochać się', 'przyjaźń', 'związek', 'uwielbiać', 'kochać'] }
  ),
  noun(
    'przypadek',
    'случай, случайность',
    'a case; chance',
    'To czysty *przypadek*, że zawsze dzwonisz, kiedy wyjmuję ciasto z pieca.',
    { also: ['traf'], like: ['okazja', 'sytuacja', 'wydarzenie', 'przykład', 'szansa'] }
  ),
  verb(
    'poznać',
    'познакомиться; узнать (в лицо)',
    'to meet, to get to know; to recognise',
    'Po wizycie u fryzjera nie *poznał* mnie nawet mój własny telefon.',
    {
      also: ['rozpoznać'],
      like: ['rozpoznać', 'dowiedzieć się', 'przedstawić', 'odkryć', 'zawody'],
      pair: 'poznawać',
    }
  ),
  verb(
    'bać się',
    'бояться',
    'to be afraid',
    'Teodor nie *boi się* niczego oprócz tabelki, w której nie zgadza się suma.',
    { like: ['strach', 'przestraszyć się', 'martwić się'] }
  ),
  other(
    'jutro',
    'завтра',
    'tomorrow',
    'Biegać zaczynam *jutro*. Buty już kupiłem, więc połowa za mną.',
    { like: ['pojutrze', 'wkrótce'] }
  ),
  other(
    'przecież',
    'ведь, же',
    'after all, but you know',
    '*Przecież* mówiłam, że ławka jest świeżo malowana. Ładne spodnie, takie w paski.',
    { like: ['zresztą', 'jednak', 'skoro', 'zaś'] }
  ),
  verb(
    'sądzić',
    'думать, полагать; судить',
    'to think, to believe; to judge',
    'Nie *sądzę*, żeby ten fotel zmieścił się w drzwiach. Zmieścił się. Do połowy.',
    {
      also: ['myśleć', 'uważać'],
      like: ['uważać', 'twierdzić', 'wydawać się', 'ocenić', 'sędzia', 'uwierzyć'],
    }
  ),
  other(
    'oba',
    'оба, обе',
    'both',
    '*Oba* zegary pokazują inną godzinę, więc Teodor wierzy trzeciemu.',
    { also: ['obydwa'] }
  ),
  verb(
    'nazwać',
    'назвать',
    'to name, to call',
    'Swój stary rower *nazwałam* Rakietą. Pod górę prowadzę Rakietę za kierownicę.',
    { like: ['połączenie', 'dzwonić', 'wezwać', 'wołać', 'wezwanie', 'nazwa'], pair: 'nazywać' }
  ),
  noun(
    'środek',
    'середина; средство',
    'the middle; a product, a remedy',
    'W *środku* nocy przypomniałam sobie odpowiedź z matury. Tylko po co?',
    { like: ['w środku', 'połowa', 'lek', 'środkowy', 'produkt', 'lekarstwo'] }
  ),
  other(
    'znowu',
    'снова, опять',
    'again',
    'Masło *znowu* było w szafie, a koszula w lodówce. Profesor już się nawet nie dziwi.',
    { also: ['znów', 'ponownie'], like: ['wciąż', 'ciągle', 'powtórzyć', 'znów'] }
  ),
  noun(
    'chłopak',
    'парень',
    'a boy, a boyfriend',
    'Mój *chłopak* gotuje tylko w niedziele, za to używa wtedy wszystkich garnków.',
    { also: ['chłopiec'], like: ['facet', 'nastolatek'] }
  ),
  verb(
    'płacić',
    'платить',
    'to pay',
    'Kto *płaci*, ten wybiera pizzę. Dlatego od miesiąca jemy z ananasem.',
    {
      like: ['opłata', 'wydać', 'wpłacić', 'spłacić', 'dopłacić', 'wypłata', 'płaca'],
      pair: 'zapłacić',
    }
  ),
  noun('gra', 'игра', 'a game', 'To tylko *gra*, mówi tata i od godziny nie oddaje nam konsoli.', {
    like: ['gra planszowa', 'mecz', 'szachy', 'rozrywka', 'zawody', 'partia'],
  }),
  noun(
    'system',
    'система',
    'a system',
    'Teodor ma *system*: niebieskie pudełka na kable, szare na pudełka.',
    { like: ['program', 'sieć', 'zasada', 'porządek', 'układ'] }
  ),
  other(
    'skąd',
    'откуда',
    'where from; how come',
    '*Skąd* masz moją kurtkę? I dlaczego leży na tobie lepiej niż na mnie?',
    { like: ['dokąd', 'stąd'] }
  ),
  other(
    'często',
    'часто',
    'often',
    'Karolina *często* mówi „ostatnie pytanie”. Wywiad trwa już drugą godzinę.',
    { like: ['zwykle', 'ciągle'] }
  ),
  verb(
    'mieszkać',
    'жить (где-то), проживать',
    'to live (somewhere)',
    '*Mieszkam* nad piekarnią. Zamiast budzika mam zapach bułek, niestety już o czwartej.',
    { like: ['wynajmować', 'zadomowić się', 'na żywo'] }
  ),
  noun(
    'spotkanie',
    'встреча',
    'a meeting',
    '*Spotkanie* miało trwać kwadrans, a my właśnie zamawiamy kolację.',
    { like: ['zebranie', 'wizyta', 'randka', 'termin'] }
  ),
  verb(
    'siedzieć',
    'сидеть',
    'to sit',
    'Bociana *siedzi* w pierwszym rzędzie i cicho poprawia śpiewaków. Jej zdaniem cicho.'
  ),
  other(
    'niektóry',
    'некоторые, не все',
    'some, not all',
    '*Niektórzy* wstają o piątej, żeby pobiegać. Inni ich za to podziwiają, na leżąco.',
    { like: ['większość', 'któryś'] }
  ),
  verb(
    'istnieć',
    'существовать',
    'to exist',
    'Idealny kompromis *istnieje*: nikt nie jest zadowolony, ale wszyscy po równo.',
    { like: ['trwać', 'znajdować się'] }
  ),
  verb(
    'witać',
    'приветствовать, встречать',
    'to greet, to welcome',
    'Pies *wita* mnie jak bohaterkę, chociaż wyszłam tylko wyrzucić śmieci.',
    { also: ['powitać', 'pozdrawiać'], like: ['cześć'], pair: 'przywitać' }
  ),
  noun(
    'twarz',
    'лицо',
    'a face',
    '„Znam tę *twarz*”, mówi profesor do lustra i uprzejmie się kłania.',
    { like: ['policzek', 'wygląd', 'osoba', 'mina'] }
  ),
  verb(
    'odpowiedzieć',
    'ответить',
    'to answer, to reply',
    'Zapytałam, czy mnie słucha. *Odpowiedział* po minucie: „Tak, z cukrem”.',
    { like: ['odpisać', 'odezwać się', 'oddzwonić', 'pasować', 'odpowiedź'], pair: 'odpowiadać' }
  ),
  noun(
    'początek',
    'начало',
    'a beginning, a start',
    'Na *początku* Dzejson chciał tylko trochę wyrównać grzywkę. Teraz mam ładne czoło.',
    { like: ['zacząć', 'zaczynać', 'źródło', 'startować'] }
  ),
  other(
    'cóż',
    'ну что ж; что же',
    'well, oh well; what',
    'Przepis był na sześć osób. No *cóż*, zjadłam za sześciu.',
    { like: ['niestety', 'jaki', 'dobrze', 'zdrowy', 'trudno'] }
  ),
  noun(
    'moment',
    'момент, минутка',
    'a moment',
    '„Zajmę państwu tylko *moment*”, powiedział profesor i wyjął sto dwadzieścia slajdów.',
    { like: ['chwila', 'zaraz'] }
  ),
  verb(
    'zamknąć',
    'закрыть',
    'to close, to lock',
    'Poczta *zamyka* okienko punktualnie. Ja też jestem punktualna, tylko minutę później.',
    {
      like: ['zamknięty', 'zakręcić', 'wyłączyć', 'zablokować', 'blisko', 'bliski'],
      pair: 'zamykać',
    }
  ),
  noun(
    'głos',
    'голос',
    'a voice; a vote',
    'Karolina mówi tak spokojnym *głosem*, że korek na autostradzie brzmi jak wakacje.',
    { like: ['dźwięk', 'słuch', 'głosować', 'głosowanie'] }
  ),
  noun(
    'program',
    'программа, передача',
    'a programme, a program',
    'Szarlotka ogląda *program* o gotowaniu i głośno kłóci się z ekranem.',
    { like: ['aplikacja', 'system', 'plan', 'odcinek', 'przedstawienie'] }
  ),
  verb(
    'walczyć',
    'бороться, сражаться',
    'to fight, to struggle',
    'Od rana *walczę* z folią na ogórku. Na razie wygrywa folia.',
    { like: ['walka', 'pokonać', 'starać się'] }
  ),
  noun(
    'walka',
    'борьба, бой',
    'a fight, a struggle',
    '*Walka* o miejsce przy oknie trwała krótko. Babcia wygrała ją torbą.',
    { like: ['walczyć', 'wojna', 'kłótnia', 'mecz', 'zawody'] }
  ),
  noun(
    'wieczór',
    'вечер',
    'an evening',
    '*Wieczór* miał być spokojny, ale Bociana dostała nową rolę.',
    { like: ['zmierzch'] }
  ),
  other(
    'wolny',
    'свободный; медленный',
    'free; slow',
    'Mam *wolny* dzień i siedemnaście planów, więc zacznę od drzemki.',
    { also: ['powolny'], like: ['dostępny', 'wolność', 'luźny'] }
  ),
  noun('tata', 'папа', 'a dad', '*Tata* nie śpi na kanapie, tylko ogląda mecz przez powieki.', {
    also: ['tatuś', 'ojciec'],
  }),
  other(
    'rano',
    'утром',
    'in the morning',
    '*Rano* pan Rudek jest w złym humorze. Po południu też, ale wyspany.',
    { like: ['świt'] }
  ),
];

export const gaps: Record<string, Gap> = {
  telefon: [
    'Dzwoniłaś trzy razy? Nie słyszałam, bo mój ___ leżał wyciszony w torebce.',
    'telefon | portfel | klucz',
  ],
  pokój: [
    'W hotelu został jeden wolny ___, więc mama śpi na łóżku, a ja w wannie.',
    'pokój | stolik | rower',
  ],
  wojna: ['Druga ___ światowa wybuchła pierwszego września 1939 roku.', 'wojna | wystawa | podróż'],
  razem: ['Chodźmy na to zebranie ___, bo sama na pewno tam zasnę.', 'razem | osobno | później'],
  wciąż: [
    'Minęła godzina, a zupy ___ nie ma. Chyba dopiero sieją marchewkę.',
    'wciąż | wreszcie | natychmiast',
  ],
  plan: [
    'Teodor ma ___ na cały urlop: o szóstej pobudka, o ósmej muzeum, o dziesiątej kwadrans odpoczynku.',
    'plan | bilet | samochód',
  ],
  informacja: [
    'Nie wiem, z którego peronu mamy pociąg. Zapytajmy w okienku, tam udzielają ___.',
    'informacji | kredytów | wywiadów',
  ],
  ciało: ['Skóra to największy organ ludzkiego ___, waży kilka kilogramów.', 'ciała | oka | mózgu'],
  jeżeli: [
    '___ nie oddasz książki w terminie, biblioteka naliczy karę.',
    'Jeżeli | Chociaż | Zanim',
  ],
  zaraz: ['Nie wychodź, ___ będzie obiad! Już nalewam zupę.', 'zaraz | pojutrze | kiedyś'],
  mało: [
    'Śpię ___, tylko cztery godziny na dobę, więc rano mówię „dzień dobry” lodówce.',
    'mało | dużo | długo',
  ],
  dokładnie: [
    'Zmierz okno ___, co do milimetra, bo szybę robią na wymiar.',
    'dokładnie | krzywo | niedbale',
  ],
  żona: ['Teść to ojciec męża albo ___.', 'żony | siostry | wnuczki'],
  umrzeć: [
    'Gdy stary poeta ___, na jego pogrzeb przyszło całe miasto.',
    'umarł | wyjechał | wyzdrowiał',
  ],
  źle: ['Spałam ___, co godzinę budziła mnie muzyka z dołu.', 'źle | świetnie | głęboko'],
  'dowiedzieć się': [
    'Zadzwonię do przychodni i ___ się, kiedy przyjmuje lekarz, bo na stronie nic nie ma.',
    'dowiem | zastanowię | domyślę',
  ],
  'zajmować się': [
    'Kiedy pracuję, dziećmi ___ się babcia: karmi je, kładzie spać i uczy gwizdać.',
    'zajmuje | chwali | nudzi',
  ],
  sytuacja: [
    'Goście już dzwonią do drzwi, a zupa jest na suficie. ___ jest poważna.',
    'Sytuacja | Pogoda | Godzina',
  ],
  dzwonić: ['___ do ciebie pięć razy, ale ciągle było zajęte.', 'Dzwoniłem | Pisałem | Machałem'],
  między: [
    'Apteka jest ___ pocztą a bankiem. Idź powoli, bo łatwo ją przegapić.',
    'między | przed | pod',
  ],
  facet: [
    'Ten ___ z siwą brodą i skrzynką narzędzi to nasz nowy dozorca.',
    'facet | chłopiec | nastolatek',
  ],
  potrafić: [
    'Ćwiczyłam cały miesiąc i udało się: wreszcie ___ ulepić pieroga, który nie pęka.',
    'potrafię | zapominam | odmawiam',
  ],
  książka: [
    'Pożyczyłam z biblioteki grubą ___ i czytam ją już drugi miesiąc.',
    'książkę | okładkę | półkę',
  ],
  zmiana: [
    'W rozkładzie jazdy są ___: od poniedziałku autobus odjeżdża dziesięć minut wcześniej.',
    'zmiany | korki | zniżki',
  ],
  firma: ['Po studiach założyła własną ___ i zatrudniła pięć osób.', 'firmę | rodzinę | sukienkę'],
  jakby: [
    'Dzejson je tak, ___ nie widział jedzenia od tygodnia, a przecież obiad był o pierwszej.',
    'jakby | żeby | chociaż',
  ],
  cześć: [
    'Ciocia właśnie weszła. Powiedz jej ___ i weź od niej ciasto, zanim zrobi to wujek.',
    'cześć | dobranoc | do widzenia',
  ],
  następny: [
    'Nie zdążyliśmy na ten autobus, poczekamy na ___, będzie za kwadrans.',
    'następny | poprzedni | wczorajszy',
  ],
  dobro: [
    'Przeciwieństwem kłamstwa jest prawda, a przeciwieństwem zła jest ___.',
    'dobro | piękno | bogactwo',
  ],
  miłość: [
    'To była ___ od pierwszego wejrzenia, ślub wzięli po trzech miesiącach.',
    'miłość | kłótnia | wizyta',
  ],
  przypadek: [
    'Znalazłam te zdjęcia zupełnie przez ___, kiedy szukałam w szafie żelazka.',
    'przypadek | tydzień | telefon',
  ],
  poznać: [
    'Na kursie tańca ___ swojego przyszłego męża, wcześniej nigdy go nie widziała.',
    'poznała | zapomniała | pożegnała',
  ],
  'bać się': ['Zostaw zapalone światło, synek ___ się ciemności.', 'boi | domaga | uczy'],
  jutro: [
    'Dziś jest środa, więc egzamin, który mamy w czwartek, jest już ___.',
    'jutro | wczoraj | pojutrze',
  ],
  przecież: [
    'Nie musisz mi przedstawiać Karoliny, ___ znam ją od dziecka!',
    'przecież | wreszcie | dopiero',
  ],
  sądzić: [
    'Obejrzyj moje nowe zasłony i powiedz szczerze, co o nich ___.',
    'sądzisz | czytasz | śpiewasz',
  ],
  oba: [
    'Kraków i Gdańsk: ___ miasta są piękne, ale tylko w jednym jest morze.',
    'oba | trzy | cztery',
  ],
  nazwać: [
    'Znaleźliśmy w ogrodzie jeża i ___ go Generałem, bo chodzi tak poważnie.',
    'nazwaliśmy | nakarmiliśmy | obudziliśmy',
  ],
  środek: [
    'Stół stoi w samym ___ pokoju, równie daleko od każdej ściany.',
    'środku | rogu | kącie',
  ],
  znowu: [
    'Wczoraj padało i dziś ___ pada. Kalosze nie zdążyły wyschnąć.',
    'znowu | dopiero | rzadko',
  ],
  chłopak: [
    'Jesteśmy parą od roku i dopiero wczoraj mój ___ poznał moich rodziców.',
    'chłopak | kolega | brat',
  ],
  płacić: ['Nie mam przy sobie gotówki, czy mogę ___ kartą?', 'zapłacić | zadzwonić | zaparkować'],
  gra: [
    'Zainstalowałem w telefonie nową ___ i do trzeciej w nocy budowałem zamek.',
    'grę | kartę | baterię',
  ],
  system: [
    'Proszę poczekać, ___ się zawiesił i nie mogę wydrukować biletu.',
    'system | peron | bagaż',
  ],
  skąd: ['___ wracacie tacy opaleni, znad morza czy z gór?', 'Skąd | Dokąd | Którędy'],
  często: [
    'Autobusy jeżdżą tu ___, co pięć minut, więc nie biegnij.',
    'często | rzadko | wyjątkowo',
  ],
  mieszkać: ['Wpiszę pana adres do umowy. Na jakiej ulicy pan ___?', 'mieszka | parkuje | wysiada'],
  spotkanie: [
    'O dziesiątej mam ___ z klientem, potrwa około godziny.',
    'spotkanie | zdjęcie | pranie',
  ],
  siedzieć: [
    'Jest tylko jedno krzesło, więc babcia ___, a my stoimy obok.',
    'siedzi | leży | biega',
  ],
  niektóry: [
    '___ sklepy są w niedzielę otwarte, ale większość jest zamknięta.',
    'Niektóre | Wszystkie | Oba',
  ],
  istnieć: ['Smoki nie ___, można je spotkać tylko w bajkach.', 'istnieją | rosną | śpią'],
  witać: [
    'Gospodyni stoi w drzwiach i ___ gości, którzy właśnie przyjechali.',
    'wita | żegna | budzi',
  ],
  twarz: ['Umyj ___, masz czekoladę na nosie i na policzkach.', 'twarz | szyję | dłoń'],
  odpowiedzieć: [
    'Proszę ___ na pytanie jednym słowem: tak albo nie.',
    'odpowiedzieć | poczekać | spojrzeć',
  ],
  początek: [
    'Spóźniliśmy się kwadrans do kina, więc nie widzieliśmy ___ filmu.',
    'początku | środka | końca',
  ],
  cóż: ['Przegraliśmy dziesięć do zera. No ___, za rok też jest turniej.', 'cóż | kto | nikt'],
  moment: [
    'Proszę nie odkładać słuchawki i poczekać ___, już łączę z lekarzem.',
    'moment | tydzień | miesiąc',
  ],
  zamknąć: ['Zimno tu i strasznie wieje, ___ okno!', 'zamknij | otwórz | umyj'],
  głos: [
    'Kibice tak krzyczeli, że stracili ___ i teraz mówią tylko szeptem.',
    'głos | słuch | wzrok',
  ],
  program: [
    'W telewizji leci ciekawy ___ o wielorybach, siadaj szybko.',
    'program | artykuł | podręcznik',
  ],
  walczyć: [
    'Strażacy przez całą noc ___ z ogniem i nad ranem go ugasili.',
    'walczyli | rozmawiali | współpracowali',
  ],
  walka: [
    'Po dwunastu rundach ___ się skończyła i sędzia podniósł rękę zwycięzcy.',
    'walka | rozmowa | podróż',
  ],
  wieczór: [
    'Słońce zachodzi, ptaki cichną, zaczyna się ___ i karaoke piętro niżej.',
    'wieczór | poranek | dzień',
  ],
  wolny: ['Toaleta jest już ___, może pani wejść.', 'wolna | zajęta | zamknięta'],
  tata: ['Mama mojego ___ to moja babcia, ta, która hoduje kury.', 'taty | brata | kolegi'],
  rano: [
    'Po bułki chodzę ___, zaraz po otwarciu piekarni i jeszcze przed śniadaniem.',
    'rano | wieczorem | po południu',
  ],
};

export const signs: Record<string, Sign> = {
  telefon: 'mdi:deskphone',
  pokój: 'mdi:floor-lamp',
  wojna: 'mdi:tank',
  informacja: 'mdi:information',
  facet: 'mdi:account-cowboy-hat',
  zmiana: 'mdi:autorenew',
  firma: 'mdi:domain',
  nazwać: 'mdi:rename-box',
  płacić: 'mdi:contactless-payment-circle',
  gra: 'mdi:controller-classic',
  siedzieć: 'mdi:seat-passenger',
  odpowiedzieć: 'mdi:reply-circle',
  zamknąć: 'mdi:locker',
  głos: 'mdi:volume-medium',
  walczyć: 'mdi:kabaddi',
  wieczór: 'mdi:weather-moonset',
  wolny: 'mdi:speedometer-slow',
  tata: 'mdi:human-male-boy',
};
