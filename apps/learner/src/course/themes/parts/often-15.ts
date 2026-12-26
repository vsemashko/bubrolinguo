import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'zakończenie',
    'конец, концовка',
    'an ending',
    'Film ma tak smutne *zakończenie*, że widzowie wychodzą w ciszy.',
    { like: ['wynik', 'koniec', 'finał'] }
  ),
  noun(
    'produkt',
    'продукт, изделие',
    'a product',
    'Ten *produkt* ma świetną reklamę i bardzo krótką gwarancję.',
    { like: ['towar', 'środek'] }
  ),
  noun('mięso', 'мясо', 'meat', 'Pies patrzy na *mięso* na blacie i udaje, że patrzy w okno.'),
  verb(
    'przerwać',
    'прервать, перебить',
    'to interrupt',
    'Przepraszam, że *przerywam*, ale pani mikrofon jest wyłączony.',
    { like: ['wtrącać się', 'przeszkadzać', 'przestać', 'zatrzymać'], pair: 'przerywać' }
  ),
  other(
    'podejrzany',
    'подозрительный',
    'suspicious, dubious',
    'Ten jogurt ma *podejrzany* zapach i datę z zeszłego miesiąca.',
    { like: ['dziwny'] }
  ),
  other(
    'oficjalny',
    'официальный',
    'official',
    'Na *oficjalnej* stronie urzędu formularz jest, tylko trzeba go szukać godzinę.',
    { like: ['urzędnik', 'funkcjonariusz'] }
  ),
  other(
    'zarówno',
    'как…, так и…',
    'both … and …',
    'Teodor sprawdza *zarówno* bilety, jak i to, czy bilety są sprawdzone.'
  ),
  noun(
    'liceum',
    'лицей, старшие классы',
    'a secondary school',
    'Mój brat chodzi do *liceum* i wie wszystko oprócz tego, gdzie są jego buty.',
    { like: ['szkoła'] }
  ),
  noun(
    'śniadanie',
    'завтрак',
    'breakfast',
    '*Śniadanie* jem na stojąco, bo budzik i ja mamy różne plany.',
    { like: ['posiłek'] }
  ),
  noun(
    'śledztwo',
    'следствие, расследование',
    'an investigation',
    '*Śledztwo* w sprawie zniknięcia ostatniego ciastka prowadzi mama.',
    { like: ['dochodzenie', 'skutek'] }
  ),
  noun(
    'wyjątek',
    'исключение',
    'an exception',
    'Nie jem słodyczy, z *wyjątkiem* dni, które mają w nazwie literę „a”.'
  ),
  verb(
    'sprowadzić',
    'привезти издалека, вызвать',
    'to bring in, to import',
    '*Sprowadziłem* z Włoch ekspres do kawy, a wszyscy goście proszą o herbatę.',
    {
      like: [
        'przywieźć',
        'dostarczyć',
        'przynieść',
        'ściągnąć',
        'wezwać',
        'wywołać',
        'wprowadzić',
        'wnieść',
      ],
      pair: 'sprowadzać',
    }
  ),
  noun('charakter', 'характер, нрав', 'character', 'Kot ma trudny *charakter* i łatwe życie.', {
    like: ['osobowość', 'postać'],
  }),
  noun(
    'emocja',
    'эмоция, волнение',
    'an emotion',
    'Po takich *emocjach* należy mi się kanapa i herbata.',
    { like: ['wrażliwy', 'uczucie'] }
  ),
  noun(
    'fala',
    'волна',
    'a wave',
    'Zbudowaliśmy piękny zamek z piasku, a *fala* przyszła go obejrzeć.',
    { like: ['pomachać'] }
  ),
  noun(
    'dyskusja',
    'обсуждение, спор по делу',
    'a discussion, a debate',
    '*Dyskusja* o tym, kto wyniesie śmieci, trwa dłużej niż samo wynoszenie.',
    { like: ['kłótnia', 'rozmowa', 'debata', 'spór'] }
  ),
  other(
    'gdyż',
    'так как, поскольку (книжн.)',
    'because, since (formal)',
    'Proszę nie dzwonić przed dziesiątą, *gdyż* jeszcze nie jestem sobą.',
    { also: ['ponieważ', 'bo', 'albowiem'], like: ['ponieważ', 'bo', 'skoro', 'od'] }
  ),
  noun(
    'prezes',
    'председатель, глава компании',
    'a chairman, a company president',
    '*Prezes* przyjechał rowerem i cały parking nie wie, co o tym myśleć.',
    { like: ['kierownik', 'dyrektor', 'właściciel', 'szef', 'przewodniczący'] }
  ),
  other(
    'do zobaczenia',
    'до свидания, увидимся',
    'see you',
    'Miło się rozmawiało, *do zobaczenia* przy następnym korku.',
    { also: ['na razie', 'do widzenia'], like: ['na razie', 'cześć', 'do widzenia'] }
  ),
  verb(
    'zdradzić',
    'выдать (секрет); изменить, предать',
    'to give away a secret, to betray',
    'Nie *zdradzaj* mi zakończenia, bo dopiero zaczęłam czytać.',
    { like: ['oszukać', 'ujawnić', 'zmienić'], pair: 'zdradzać' }
  ),
  noun('ptak', 'птица', 'a bird', 'Jakiś *ptak* wstaje o czwartej i uważa, że wszyscy powinni.'),
  noun(
    'alkohol',
    'алкоголь, спиртное',
    'alcohol',
    '*Alkoholu* na festynie nie ma, za to lemoniada leje się wiadrami.'
  ),
  verb(
    'nadać',
    'отправить (посылку); придать',
    'to post or send off, to give',
    '„Chcę *nadać* paczkę” – powiedziałem w okienku. I wtedy zobaczyłem, że nie mam jej ze sobą.',
    { like: ['wysłać', 'przesłać', 'dać', 'sprawić', 'udzielić'], pair: 'nadawać' }
  ),
  verb('latać', 'летать', 'to fly', 'Po kuchni *lata* mucha i kontroluje każdy talerz.', {
    like: ['lecieć', 'mucha'],
  }),
  verb(
    'wrzucić',
    'бросить внутрь, закинуть',
    'to drop in, to throw in',
    '*Wrzuciłem* czerwoną skarpetkę do białego prania i mam teraz różowy tydzień.',
    { like: ['rzucić', 'włożyć'], pair: 'wrzucać' }
  ),
  other(
    'wczesny',
    'ранний',
    'early',
    'Mam tak *wczesny* lot, że muszę wstać, zanim zdążę zasnąć.',
    { like: ['ranny', 'wcześnie'] }
  ),
  other(
    'zapewne',
    'вероятно, надо полагать',
    'presumably',
    'Nie ma go i nie dzwoni: *zapewne* stoi w korku albo śpi.',
    {
      also: ['pewnie', 'prawdopodobnie'],
      like: ['pewnie', 'chyba', 'prawdopodobnie', 'widocznie', 'raczej'],
    }
  ),
  other(
    'czwarty',
    'четвёртый',
    'fourth',
    'Mieszkam na *czwartym* piętrze bez windy, więc na siłownię już nie chodzę.'
  ),
  noun(
    'sobota',
    'суббота',
    'Saturday',
    'W *sobotę* chciałem pospać do południa, ale sąsiad akurat kupił wiertarkę.'
  ),
  noun(
    'kumpel',
    'приятель, дружок (разг.)',
    'a mate, a buddy',
    '*Kumpel* pomógł mi w przeprowadzce, to znaczy zjadł pizzę i nosił poduszkę.',
    { also: ['kolega'], like: ['kolega', 'przyjaciel', 'koleś', 'znajomy'] }
  ),
  verb(
    'ściągnąć',
    'стащить, стянуть; скачать, списать',
    'to pull off; to download, to crib',
    'Kot *ściągnął* obrus ze stołu i wygląda na zdziwionego.',
    { like: ['zdjąć', 'pobrać'], pair: 'ściągać' }
  ),
  noun(
    'wymiar',
    'размер, габарит; измерение',
    'a dimension',
    'Znam *wymiary* szafy na pamięć, szkoda, że nie znałem wymiarów drzwi.',
    { like: ['rozmiar', 'wysokość', 'wielkość'] }
  ),
  other(
    'miejski',
    'городской',
    'municipal, city',
    '*Miejski* rower ma koszyk, dzwonek i własne zdanie o hamowaniu.',
    { like: ['miasto'] }
  ),
  verb(
    'przysięgać',
    'клясться',
    'to swear, to vow',
    '*Przysięgam*, że to moje ostatnie ciastko. Z tego talerza.',
    { like: ['obiecać'] }
  ),
  verb(
    'wystawić',
    'выставить; выписать (документ)',
    'to put out; to issue',
    '*Wystawiłem* starą kanapę przed dom i po kwadransie spał na niej ktoś obcy.',
    { like: ['postawić', 'zgasić', 'sprawa', 'kwestia', 'wydanie'], pair: 'wystawiać' }
  ),
  noun('wiatr', 'ветер', 'wind', '*Wiatr* ułożył mi fryzurę, której nie zamawiałem.'),
  noun(
    'zarzut',
    'обвинение, упрёк',
    'an accusation, a charge',
    'Jedyny *zarzut* wobec tego tortu: zniknął, zanim zdążyłem przyjść.',
    { like: ['skarga', 'oskarżenie', 'ładować', 'ładunek'] }
  ),
  noun(
    'agencja',
    'агентство',
    'an agency',
    '*Agencja* obiecała mieszkanie z widokiem i słowa dotrzymała: widać z niego agencję.',
    { like: ['biuro'] }
  ),
  other(
    'pięknie',
    'красиво, прекрасно',
    'beautifully',
    'Dzieci *pięknie* posprzątały: wszystko jest pod łóżkiem.',
    { also: ['ładnie', 'cudownie'], like: ['ładnie', 'doskonale', 'cudownie', 'wspaniale'] }
  ),
  noun(
    'lato',
    'лето',
    'summer',
    '*Lato* trwało w tym roku od wtorku do czwartku i bardzo się udało.',
    { like: ['wakacje', 'letni'] }
  ),
  noun(
    'łazienka',
    'ванная',
    'a bathroom',
    'W *łazience* mam małe okno, duże lustro i ani jednego suchego ręcznika.',
    { like: ['toaleta'] }
  ),
  noun(
    'ekipa',
    'бригада, команда (разг.)',
    'a crew, a team',
    'Pan z *ekipy* remontowej powiedział „jutro” i nie dodał, którego roku.',
    { like: ['zespół', 'drużyna', 'załoga', 'grupa'] }
  ),
  noun(
    'wątpliwość',
    'сомнение',
    'a doubt',
    'Mam *wątpliwości*, czy to jest zupa, ale zjem z szacunku.',
    { like: ['obawa', 'wątpić'] }
  ),
  other(
    'niewinny',
    'невиновный; невинный, безобидный',
    'innocent, harmless',
    'Pies ma *niewinną* minę i pół kapcia w pysku.'
  ),
  noun(
    'bzdura',
    'чепуха, чушь',
    'nonsense, rubbish',
    'W tym poradniku jest tyle *bzdur*, że czytam go dla przyjemności.',
    { like: ['głupota', 'nieprawda', 'śmieci'] }
  ),
  verb(
    'płynąć',
    'плыть; течь',
    'to sail or swim, to flow',
    'Kaczki *płyną* w naszą stronę, bo zobaczyły bułkę.',
    { like: ['pływać', 'ciec'], pair: 'popłynąć' }
  ),
  noun('marzec', 'март', 'March', 'W *marcu* wyjąłem sandały i tego samego dnia spadł śnieg.', {
    like: ['marsz'],
  }),
  noun(
    'księżyc',
    'луна, месяц на небе',
    'the moon',
    '*Księżyc* świecił mi prosto w oczy, więc spałem w okularach przeciwsłonecznych.'
  ),
  other(
    'wyłącznie',
    'исключительно, только лишь',
    'exclusively, solely',
    'Jem *wyłącznie* zdrowe rzeczy, od rana do pierwszej lodówki.',
    { also: ['tylko', 'jedynie'], like: ['tylko', 'jedynie'] }
  ),
  other(
    'doskonale',
    'отлично, превосходно',
    'perfectly',
    '*Doskonale* pamiętam, że gdzieś to schowałem.',
    {
      also: ['świetnie', 'znakomicie'],
      like: ['świetnie', 'pięknie', 'wspaniale', 'cudownie', 'idealnie', 'super'],
    }
  ),
  noun(
    'stworzenie',
    'создание, существо; сотворение',
    'a creature, creation',
    'Na parapecie siedzi małe zielone *stworzenie* i żadne z nas nie wie, co robić.',
    { like: ['istota', 'zwierzę', 'tworzenie'] }
  ),
  other(
    'owszem',
    'да, конечно; отчего же',
    'yes, indeed',
    'Czy sprzątałem? *Owszem*, raz, i do dziś to wspominam.',
    { also: ['tak', 'i owszem'], like: ['tak', 'oczywiście', 'pewnie', 'faktycznie'] }
  ),
  noun(
    'książę',
    'князь, принц',
    'a prince, a duke',
    'Czekałam na *księcia*, przyszedł kurier i też się ucieszyłam.'
  ),
  noun(
    'okoliczność',
    'обстоятельство; случай, повод',
    'a circumstance, an occasion',
    'Zjadłem cały sernik, ale są *okoliczności* łagodzące: był pyszny.',
    { like: ['sytuacja', 'okazja', 'przypadek'] }
  ),
  other('zimny', 'холодный', 'cold', 'Mam *zimne* stopy i ciepłe plany na wieczór pod kocem.', {
    like: ['zimno'],
  }),
  verb(
    'zajść',
    'закатиться (о солнце); произойти',
    'to set (of the sun); to occur',
    'Słońce *zaszło*, a ja wciąż szukam drugiego klapka.',
    {
      like: ['zdarzyć się', 'wydarzyć się', 'nastąpić', 'zadać', 'zestaw', 'wyznaczyć'],
      pair: 'zachodzić',
    }
  ),
  other(
    'prawny',
    'правовой, юридический',
    'legal',
    'Zaczęło się od jednego zdania o płocie, a skończyło na poradzie *prawnej*.',
    { like: ['legalny'] }
  ),
  verb(
    'przekroczyć',
    'превысить; перейти (границу, порог)',
    'to exceed, to cross',
    '*Przekroczyłem* próg cukierni tylko po to, żeby się przywitać.',
    { like: ['przejść', 'krzyż'], pair: 'przekraczać' }
  ),
  noun(
    'kandydat',
    'кандидат, претендент',
    'a candidate, an applicant',
    '*Kandydat* na lokatora nie pali, nie gra i właśnie wnosi perkusję.'
  ),
  noun(
    'stosunek',
    'отношение; соотношение',
    'an attitude, relations, ratio',
    'Mój *stosunek* do poniedziałków zależy od tego, czy jest jeszcze kawa.',
    { like: ['relacja', 'podejście', 'postawa'] }
  ),
  other(
    'dany',
    'данный, конкретный',
    'given, particular',
    'Gotuję z tego, co *danego* dnia znajdę w lodówce. Dziś będzie musztarda.',
    { like: ['pewny', 'konkretny', 'pewien', 'szczególny'] }
  ),
  other(
    'boski',
    'божественный; чудесный (разг.)',
    'divine, heavenly',
    'Po całym dniu w butach kapcie są po prostu *boskie*.',
    { like: ['cudowny', 'wspaniały', 'doskonały'] }
  ),
  noun(
    'chęć',
    'желание, охота',
    'willingness, a wish',
    'Mam szczerą *chęć* pobiegać, tylko nogi głosują inaczej.',
    { like: ['wola', 'zamiar', 'polowanie', 'marzenie', 'życzyć'] }
  ),
  noun(
    'plus',
    'плюс, преимущество',
    'a plus, an advantage',
    'Ta praca ma jeden *plus*: z okna widać, jak inni idą na urlop.',
    { like: ['zaleta', 'korzyść', 'przewaga'] }
  ),
  verb(
    'skontaktować się',
    'связаться (с кем-то)',
    'to get in touch, to contact',
    'Żeby *skontaktować się* z człowiekiem na infolinii, trzeba najpierw przekonać automat.',
    { like: ['odezwać się', 'zadzwonić po', 'dzwonić', 'kontakt'], pair: 'kontaktować się' }
  ),
];

export const gaps: Record<string, Gap> = {
  zakończenie: [
    'Książka była świetna, ale ___ mnie rozczarowało: wszystko okazało się tylko snem.',
    'zakończenie | zaproszenie | ogłoszenie',
  ],
  produkt: [
    'Na etykiecie piszą, że ten ___ zawiera orzechy, więc nie mogę go zjeść.',
    'produkt | paragon | przepis',
  ],
  mięso: [
    'Jestem wegetarianką i nie jem ___, nawet szynki na święta u babci.',
    'mięsa | miodu | masła',
  ],
  przerwać: [
    'Zaczęło lać, więc sędzia ___ mecz w połowie i wszyscy uciekli do szatni.',
    'przerwał | wygrał | zaczął',
  ],
  podejrzany: [
    'Ten e-mail z banku jest ___: dziwny adres, błędy i prośba o hasło.',
    'podejrzany | wiarygodny | oficjalny',
  ],
  oficjalny: [
    'To jeszcze nie jest ___ wiadomość: szefowa ogłosi to dopiero w piątek.',
    'oficjalna | prywatna | smutna',
  ],
  zarówno: [
    'Lubię ___ góry, jak i morze, więc co roku nie mogę się zdecydować.',
    'zarówno | albo | ani',
  ],
  liceum: [
    'Po podstawówce poszłam do ___, a dopiero po maturze na studia.',
    'liceum | przedszkola | żłobka',
  ],
  śniadanie: [
    'Nastaw budzik, bo hotel podaje ___ od szóstej do dziewiątej rano.',
    'śniadanie | obiad | kolację',
  ],
  śledztwo: [
    'Po pożarze magazynu prokuratura wszczęła ___.',
    'śledztwo | przestępstwo | więzienie',
  ],
  wyjątek: [
    'Nie przyjmujemy zwrotów bez paragonu, ale dla pani zrobię ___.',
    'wyjątek | kłopot | bałagan',
  ],
  sprowadzić: [
    'Tej części nie ma w żadnym polskim sklepie, trzeba ją ___ z Japonii.',
    'sprowadzić | sprzedać | wyrzucić',
  ],
  charakter: [
    'Ten piesek jest malutki, ale ma taki ___, że rządzi całym podwórkiem.',
    'charakter | rozmiar | wiek',
  ],
  emocja: [
    'Mecz był nudny jak instrukcja pralki: zero ___ od pierwszej do ostatniej minuty.',
    'emocji | nudy | spokoju',
  ],
  fala: ['Nagle nadeszła wielka ___ i zmyła nam ręczniki z plaży.', 'fala | mgła | cisza'],
  dyskusja: [
    'Po wykładzie wywiązała się gorąca ___: ludzie się spierali i nikt nie chciał wyjść.',
    'dyskusja | drzemka | cisza',
  ],
  gdyż: ['Czytelnia będzie w piątek nieczynna, ___ trwa w niej remont.', 'gdyż | chociaż | żeby'],
  prezes: [
    'Tak dużą umowę musi podpisać sam ___, kierownik nie ma do tego prawa.',
    'prezes | kurier | lokator',
  ],
  'do zobaczenia': [
    'Muszę już lecieć. ___ w poniedziałek!',
    'Do zobaczenia | Dzień dobry | Smacznego',
  ],
  zdradzić: [
    'Czy może mi pani ___ przepis na ten sernik? Nikomu nie powiem.',
    'zdradzić | posolić | pokroić',
  ],
  ptak: ['Za oknem od świtu śpiewa jakiś ___ i nie daje mi spać.', 'ptak | jeż | pająk'],
  alkohol: [
    'Biorę antybiotyk, więc nie wolno mi teraz pić ___, nawet piwa.',
    'alkoholu | soku | mleka',
  ],
  nadać: [
    'Muszę dziś ___ tę paczkę, żeby doszła do cioci przed świętami.',
    'nadać | rozpakować | ukryć',
  ],
  latać: [
    'Pingwin to ptak, który nie umie ___, za to świetnie pływa.',
    'latać | chodzić | oddychać',
  ],
  wrzucić: [
    'Żeby odblokować wózek w markecie, trzeba ___ do niego monetę.',
    'wrzucić | wydać | zarobić',
  ],
  wczesny: ['Wstaję o czwartej rano, bo mam bardzo ___ pociąg.', 'wczesny | późny | wygodny'],
  zapewne: ['Światła u sąsiadów zgasły już godzinę temu, ___ śpią.', 'zapewne | wcale | nigdy'],
  czwarty: ['Kwiecień to ___ miesiąc roku.', 'czwarty | trzeci | piąty'],
  sobota: ['Dziś jest piątek, więc jutro będzie ___.', 'sobota | niedziela | środa'],
  kumpel: ['To mój ___ z liceum, znamy się od pierwszej klasy.', 'kumpel | wnuk | zięć'],
  ściągnąć: ['Pomóż mi ___ te buty, bo same nie chcą zejść.', 'ściągnąć | zawiązać | wyczyścić'],
  wymiar: [
    'Zanim zamówisz zmywarkę, sprawdź ___ wnęki, bo może się nie zmieścić.',
    'wymiary | kolory | zapachy',
  ],
  miejski: ['Samochód mam w warsztacie, więc jeżdżę komunikacją ___.', 'miejską | morską | domową'],
  przysięgać: [
    '___, że to nie ja zjadłem twój jogurt! Mogę to powtórzyć z ręką na sercu.',
    'Przysięgam | Narzekam | Wątpię',
  ],
  wystawić: ['Lekarz może ___ receptę także przez internet.', 'wystawić | wyleczyć | połknąć'],
  wiatr: ['Silny ___ porwał mi kapelusz i poniósł go przez cały rynek.', 'wiatr | deszcz | mróz'],
  zarzut: [
    'Obrońca mówił, że ___ wobec jego klienta nie ma żadnych podstaw.',
    'zarzut | świadek | adwokat',
  ],
  agencja: [
    'Mieszkanie znalazłam przez ___ nieruchomości i zapłaciłam jej prowizję.',
    'agencję | drużynę | wystawę',
  ],
  pięknie: [
    'Bociana śpiewała tak ___, że widzowie płakali ze wzruszenia.',
    'pięknie | niewyraźnie | nudno',
  ],
  lato: ['W tym roku ___ było tak gorące, że asfalt się topił.', 'lato | śniadanie | jezioro'],
  łazienka: [
    'Nie mogę wziąć prysznica, bo ___ od godziny jest zajęta.',
    'łazienka | kuchnia | winda',
  ],
  ekipa: [
    'Remont robi nam trzyosobowa ___: majster i dwóch pomocników.',
    'ekipa | kolejka | wystawa',
  ],
  wątpliwość: [
    'Jeśli macie jeszcze jakieś ___, pytajcie teraz, bo potem nie będzie czasu.',
    'wątpliwości | odpowiedzi | umiejętności',
  ],
  niewinny: [
    'Sąd uznał, że oskarżony jest ___, i od razu go wypuścił.',
    'niewinny | winny | niebezpieczny',
  ],
  bzdura: [
    'Że od czytania przy lampce się ślepnie? To ___, oczy się tylko męczą.',
    'bzdura | prawda | racja',
  ],
  płynąć: ['Prom ___ powoli w stronę portu.', 'płynie | jedzie | leci'],
  marzec: [
    'Kalendarzowa wiosna zaczyna się w ___, dwudziestego pierwszego.',
    'marcu | maju | lutym',
  ],
  księżyc: ['W nocy było bardzo jasno, bo ___ był w pełni.', 'księżyc | wiatr | deszcz'],
  wyłącznie: [
    'Ta kasa przyjmuje ___ karty, więc z banknotem nie ma tu czego szukać.',
    'wyłącznie | również | zwłaszcza',
  ],
  doskonale: [
    'Nie musisz mi tłumaczyć, ___ cię rozumiem, bo mam tak samo.',
    'doskonale | rzadko | słabo',
  ],
  stworzenie: [
    'Jamnik to dziwne ___: krótkie nogi, długi tułów i wielkie serce.',
    'stworzenie | ogłoszenie | wydarzenie',
  ],
  owszem: [
    '– Zna pan ten film? – ___, widziałem go dwa razy i dwa razy zasnąłem.',
    'Owszem | Skądże | Wcale',
  ],
  książę: [
    'Na balu syn króla, czyli młody ___, zatańczył z Kopciuszkiem.',
    'książę | ogrodnik | kominiarz',
  ],
  okoliczność: [
    'Sąd wziął pod uwagę ___ łagodzące: oskarżony sam się zgłosił.',
    'okoliczności | krople | maści',
  ],
  zimny: ['Zupa stała godzinę na stole i jest już zupełnie ___.', 'zimna | gorąca | świeża'],
  zajść: ['Słońce już ___ i na działce od razu zrobiło się chłodno.', 'zaszło | świeciło | grzało'],
  prawny: [
    'Nie wiem, czy mogę już wypowiedzieć umowę, więc szukam porady ___.',
    'prawnej | lekarskiej | kulinarnej',
  ],
  przekroczyć: [
    'Kierowca dostał mandat, bo ___ prędkość o trzydzieści kilometrów.',
    'przekroczył | zmniejszył | obliczył',
  ],
  kandydat: [
    'Na to jedno stanowisko zgłosiło się stu ___, więc firma miała z kogo wybierać.',
    'kandydatów | kibiców | dostawców',
  ],
  stosunek: [
    'Mamy z sąsiadami dobre ___: pożyczamy sobie cukier i pilnujemy kwiatów.',
    'stosunki | wyniki | ceny',
  ],
  dany: [
    'Cena przejazdu zależy od tego, ile osób chce w ___ chwili zamówić taksówkę.',
    'danej | długiej | miłej',
  ],
  boski: ['Ten sernik jest po prostu ___, biorę już trzeci kawałek.', 'boski | gorzki | surowy'],
  chęć: ['Po całym dniu w pracy nie mam już ___ na sprzątanie.', 'chęci | wiedzy | skargi'],
  plus: [
    'Mieszkanie jest małe, ale ma jeden ogromny ___: okna wychodzą na park.',
    'plus | minus | błąd',
  ],
  'skontaktować się': [
    'W razie pytań proszę się ___ z nami mailowo albo telefonicznie.',
    'skontaktować | pożegnać | pokłócić',
  ],
};

export const signs: Record<string, Sign> = {
  przerwać: 'mdi:pause-circle',
  śniadanie: 'mdi:egg-fried',
  fala: 'mdi:tsunami',
  ptak: 'mdi:duck',
  latać: 'mdi:paragliding',
  wrzucić: 'mdi:archive-arrow-up',
  ściągnąć: 'mdi:download',
  wiatr: 'mdi:windsock',
  łazienka: 'mdi:shower',
  bzdura: 'mdi:emoticon-poop',
  płynąć: 'mdi:kayaking',
  księżyc: 'mdi:moon-waxing-crescent',
  zajść: 'mdi:weather-moonset-down',
  przekroczyć: 'mdi:car-speed-limiter',
  kandydat: 'mdi:account-file',
  plus: 'mdi:plus-network',
  'skontaktować się': 'mdi:contacts',
};
