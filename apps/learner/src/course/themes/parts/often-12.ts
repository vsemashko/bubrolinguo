import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun('lot', 'полёт, авиарейс', 'a flight', '*Lot* trwał godzinę, a czekanie na walizkę dwie.'),
  other(
    'właściwy',
    'правильный, нужный, тот самый',
    'the right, proper',
    'To *właściwe* drzwi, tylko klucz jest od innych.',
    {
      also: ['odpowiedni'],
      like: ['odpowiedni', 'dobry', 'słuszny', 'ów', 'prawo', 'prawy', 'tuż'],
    }
  ),
  other(
    'żywy',
    'живой; яркий (о цвете)',
    'alive, lively, vivid',
    'Karp w wannie był *żywy* i miał własne plany na Wigilię.'
  ),
  other(
    'następnie',
    'затем, после этого',
    'then, next',
    'Wypełnij wniosek, *następnie* czekaj, aż o nim zapomnisz.',
    {
      also: ['potem', 'później'],
      like: ['potem', 'najbliższy', 'kolejny', 'następny', 'przyszły', 'wtedy', 'wówczas'],
    }
  ),
  noun(
    'ubranie',
    'одежда',
    'clothes, an outfit',
    'Po spacerze z psem całe *ubranie* mam w błocie, a pies jest czysty.',
    { also: ['ciuchy', 'odzież'], like: ['strój'] }
  ),
  noun('rzeka', 'река', 'a river', '*Rzeka* jest tak płytka, że kaczki chodzą po niej piechotą.'),
  noun(
    'papier',
    'бумага',
    'paper',
    '*Papier* wytrzyma wszystko, drukarka po trzeciej kartce już nie.'
  ),
  other(
    'medyczny',
    'медицинский',
    'medical',
    'Pakiet *medyczny* z pracy obejmuje wszystko oprócz wolnych terminów.',
    { also: ['lekarski'] }
  ),
  verb(
    'określić',
    'определить, точно указать',
    'to specify, to define',
    'Trudno *określić* kolor tej zupy, więc nazwijmy ją jesienną.',
    { like: ['ustalić', 'ocenić'], pair: 'określać' }
  ),
  other(
    'prosto',
    'прямо; просто, без сложностей',
    'straight, simply',
    'Idź *prosto*, a jak zobaczysz morze, to już za daleko.',
    { also: ['na wprost'], like: ['wprost', 'bezpośrednio', 'prosty'] }
  ),
  noun(
    'przyczyna',
    'причина того, что случилось',
    'a cause, a reason',
    '*Przyczyną* spóźnienia był budzik, a właściwie jego brak.',
    { also: ['powód'], like: ['powód', 'rozum', 'argument', 'powodować', 'wywołać'] }
  ),
  noun(
    'pociąg',
    'поезд',
    'a train',
    '*Pociąg* przyjechał punktualnie i zaskoczeni pasażerowie nie wsiedli.'
  ),
  other(
    'nieźle',
    'неплохо, вполне хорошо',
    'not bad, pretty well',
    '*Nieźle* gotuję, pod warunkiem że ktoś inny kupi, obierze i pozmywa.',
    { like: ['dość', 'dobrze', 'niezły'] }
  ),
  noun(
    'obiad',
    'обед',
    'dinner, the main midday meal',
    'Na *obiad* jest zupa z wczoraj i optymizm z dzisiaj.',
    { like: ['kolacja', 'lunch'] }
  ),
  other(
    'mądry',
    'умный, мудрый',
    'wise, clever',
    'Sowa wygląda na *mądrą*, bo nigdy nie zabiera głosu na zebraniu.',
    { also: ['inteligentny'], like: ['rozsądny', 'zdolny', 'inteligentny'] }
  ),
  other(
    'pański',
    'ваш (вежливо, к мужчине)',
    'your (formal, to a man)',
    'Czy to *pański* pies siedzi w moim fotelu i czyta moją gazetę?',
    { also: ['pana'], like: ['twój'] }
  ),
  noun(
    'maszyna',
    'машина, станок, механизм',
    'a machine',
    '*Maszyna* do kawy połknęła monetę i udaje, że nic się nie stało.',
    { also: ['urządzenie'], like: ['urządzenie', 'sprzęt', 'samochód', 'auto'] }
  ),
  verb(
    'oferować',
    'предлагать (услугу, товар)',
    'to offer',
    'Fotel w salonie *oferuje* drzemkę bez wcześniejszej rezerwacji.',
    { also: ['proponować'], like: ['zaproponować'], pair: 'zaoferować' }
  ),
  verb(
    'zamordować',
    'убить (преступно)',
    'to murder',
    'W tym kryminale ktoś chce *zamordować* aktora jeszcze przed premierą.',
    { also: ['zabić'], like: ['zabić', 'morderstwo'], pair: 'mordować' }
  ),
  verb(
    'rządzić',
    'править, управлять, командовать',
    'to rule, to govern, to boss',
    'W kuchni *rządzi* babcia i nikt nie zgłasza sprzeciwu.',
    { like: ['zarządzać', 'prowadzić', 'kierować', 'obsługiwać', 'szef', 'reguła'] }
  ),
  noun(
    'bilet',
    'билет (на поезд, в кино)',
    'a ticket',
    'Mam *bilet* na koncert, tylko nie pamiętam, w której kurtce.'
  ),
  noun(
    'obszar',
    'территория, область (пространство)',
    'an area, a region',
    'Cały *obszar* pod biurkiem należy do kabli i jednego ołówka.',
    {
      also: ['teren'],
      like: [
        'teren',
        'okolica',
        'dzielnica',
        'powierzchnia',
        'region',
        'strefa',
        'rejon',
        'terytorium',
        'kraina',
      ],
    }
  ),
  other(
    'zdrowy',
    'здоровый; полезный (о еде)',
    'healthy, well',
    'Jem *zdrowe* rzeczy, a potem coś na pocieszenie.',
    { like: ['przydatny', 'no', 'dobrze', 'cóż'] }
  ),
  noun(
    'komórka',
    'мобильник; клетка (организма)',
    'a mobile phone; a cell',
    'Dzwoniłem na *komórkę*, a ona dzwoniła pod poduszką.',
    { also: ['telefon'], like: ['telefon'] }
  ),
  noun(
    'cud',
    'чудо',
    'a miracle, a wonder',
    'To istny *cud*: wyprałem parę skarpetek i obie wróciły.',
    { like: ['zastanowić się'] }
  ),
  noun(
    'przyjemność',
    'удовольствие',
    'pleasure',
    'Spanie do dziesiątej to *przyjemność*, na którą stać mnie dwa razy w roku.',
    { like: ['radość'] }
  ),
  other(
    'rodzinny',
    'семейный; родной (о доме, городе)',
    'family, home',
    '*Rodzinny* obiad kończy się, gdy ktoś pyta, kto pozmywa.',
    { like: ['dom', 'rodzina'] }
  ),
  other(
    'cicho',
    'тихо',
    'quietly, quiet',
    'Dzieci siedzą w kuchni bardzo *cicho*, czyli słoik z dżemem jest w niebezpieczeństwie.',
    { like: ['spokojnie', 'spokojny', 'cichy'] }
  ),
  noun(
    'uniwersytet',
    'университет',
    'a university',
    'Na *uniwersytecie* nauczyłem się, gdzie jest najtańsza kawa.',
    { also: ['uczelnia'], like: ['uczelnia'] }
  ),
  verb(
    'kierować',
    'руководить; направлять',
    'to manage, to direct',
    'Teodor *kieruje* zespołem, a zespołem po cichu kieruje ekspres do kawy.',
    {
      like: [
        'zarządzać',
        'rządzić',
        'prowadzić',
        'dać radę',
        'udać się',
        'poradzić sobie',
        'bezpośredni',
      ],
      pair: 'skierować',
    }
  ),
  noun(
    'efekt',
    'результат, эффект',
    'an effect, a result',
    '*Efekt* diety: schudł tylko mój portfel.',
    {
      also: ['skutek', 'rezultat'],
      like: ['skutek', 'wynik', 'rezultat', 'wynikać', 'wpływ', 'działanie'],
    }
  ),
  noun(
    'diabeł',
    'чёрт, дьявол',
    'a devil',
    'Na balu przebierańców *diabeł* grzecznie czekał w kolejce po sok.'
  ),
  other(
    'cudowny',
    'чудесный, замечательный',
    'wonderful, marvellous',
    'Mam *cudowny* plan na sobotę i obejmuje on głównie poduszkę.',
    { also: ['wspaniały'], like: ['wspaniały', 'niezwykły', 'doskonały', 'świetny'] }
  ),
  other(
    'przyszły',
    'будущий, следующий (о времени)',
    'future, next',
    'Mój *przyszły* szef zapytał, gdzie widzę siebie za pięć lat. Odparłem, że na urlopie.',
    { also: ['następny'], like: ['następny', 'najbliższy', 'kolejny', 'następnie', 'przyszłość'] }
  ),
  other(
    'głównie',
    'в основном, главным образом',
    'mainly, mostly',
    'W weekend *głównie* odpoczywam od planów na weekend.',
    { like: ['przede wszystkim', 'zwłaszcza'] }
  ),
  verb(
    'kosztować',
    'стоить (о цене)',
    'to cost',
    'Sam ekspres *kosztuje* niewiele, to kapsułki jedzą moją pensję.',
    { like: ['koszt'] }
  ),
  noun(
    'rozkaz',
    'приказ',
    'an order, a command',
    'Pies słucha *rozkazu* „jedz” bez wahania. Z innymi jest gorzej.',
    { like: ['polecenie', 'nakaz', 'zamówić', 'porządek', 'kazać', 'zamówienie', 'dowodzić'] }
  ),
  other(
    'codziennie',
    'ежедневно, каждый день',
    'every day, daily',
    '*Codziennie* obiecuję sobie, że pójdę spać wcześniej.',
    { like: ['dziennie', 'dziennik', 'codzienny'] }
  ),
  other(
    'niewiele',
    'мало, немного',
    'not much, not many',
    'Do szczęścia trzeba mi *niewiele*: ciszy, koca i cudzego obiadu.',
    { also: ['mało'], like: ['mało', 'trochę'] }
  ),
  noun(
    'kuchnia',
    'кухня (и еда)',
    'a kitchen, a cuisine',
    'Impreza zawsze kończy się w *kuchni*, choćby salon był wielki jak boisko.'
  ),
  noun(
    'kwiat',
    'цветок',
    'a flower',
    'Dostał *kwiat* w doniczce i od tej pory boi się go skrzywdzić.'
  ),
  noun('kłamstwo', 'ложь', 'a lie', '„Zaraz wstaję” to moje najczęstsze *kłamstwo*.', {
    like: ['nieprawda', 'kłamać', 'leżeć'],
  }),
  noun(
    'mina',
    'выражение лица; мина',
    'a face, an expression; a mine',
    'Po *minie* kucharza widzę, że nie należy pytać o zupę.',
    { like: ['wyraz', 'mój', 'kopalnia', 'twarz', 'oblicze'] }
  ),
  noun(
    'autobus',
    'автобус',
    'a bus',
    '*Autobus* przyjeżdża punktualnie tylko wtedy, gdy się spóźniam.'
  ),
  other(
    'wyjątkowy',
    'особенный, исключительный',
    'exceptional, special',
    'To *wyjątkowy* dzień: autobus przyjechał przed czasem.',
    { also: ['niezwykły'], like: ['niezwykły', 'specjalny', 'doskonały', 'cudowny', 'szczególny'] }
  ),
  other(
    'naturalny',
    'естественный, натуральный',
    'natural',
    'Mój *naturalny* stan to leżenie z książką na brzuchu.'
  ),
  noun(
    'ucho',
    'ухо; ручка (у чашки)',
    'an ear; a handle',
    'Filiżanka bez *ucha* awansowała na doniczkę.',
    { like: ['pokrętło'] }
  ),
  noun(
    'urodziny',
    'день рождения',
    'a birthday',
    'Na *urodziny* chcę tylko spokój i żeby nikt nie śpiewał w biurze.'
  ),
  noun(
    'rozwój',
    'развитие',
    'development, growth',
    '*Rozwój* osobisty zaczęłam od kupienia notesu i na razie na tym skończyłam.',
    { also: ['postęp'], like: ['postęp'] }
  ),
  other(
    'gorący',
    'горячий, жаркий',
    'hot',
    'Na plaży piasek jest tak *gorący*, że sam prosi o klapki.',
    { like: ['ciepły', 'pikantny', 'gorąco'] }
  ),
  other(
    'spoko',
    'ок, без проблем, норм',
    'no worries, cool',
    'Spóźnisz się? *Spoko*, ja jeszcze nie wyszłam.',
    { also: ['w porządku'], like: ['okej', 'okay', 'fajny'] }
  ),
  noun('seria', 'серия, череда', 'a series', 'Po *serii* porażek w kuchni przeszłam na kanapki.', {
    like: ['cykl', 'szereg', 'ciąg', 'odcinek'],
  }),
  verb(
    'dołączyć',
    'присоединиться; приложить',
    'to join; to attach',
    'Do naszej kolejki *dołączył* jeszcze pies z gazetą w zębach.',
    { also: ['przyłączyć się'], like: ['zapisać się', 'przyłączyć się', 'połączyć'] }
  ),
  verb(
    'wywołać',
    'вызвать (реакцию); проявить (плёнку)',
    'to cause, to provoke',
    'Jedno słowo „sprzątamy” może *wywołać* u domowników nagłą senność.',
    {
      also: ['spowodować'],
      like: ['powodować', 'sprawić', 'wezwać', 'sprowadzić', 'wykazać', 'powód', 'przyczyna'],
      pair: 'wywoływać',
    }
  ),
  noun('umysł', 'ум, рассудок', 'the mind', 'Mój *umysł* budzi się dopiero po drugiej kawie.', {
    like: ['rozum', 'mózg'],
  }),
  noun('nos', 'нос', 'a nose', '*Nos* mówi mi, że ktoś na klatce właśnie smaży cebulę.'),
  other(
    'światowy',
    'мировой, всемирный',
    'world, global',
    'Mój bigos to sukces na skalę *światową*, czyli od kuchni do przedpokoju.',
    { like: ['międzynarodowy', 'świat'] }
  ),
  other(
    'przeciw',
    'против',
    'against',
    'Głosowanie było szybkie: dwie ręce za, jedna *przeciw*, a pies się wstrzymał.',
    { also: ['przeciwko'], like: ['wbrew'] }
  ),
  noun(
    'wydział',
    'факультет; отдел (в учреждении)',
    'a faculty, a department',
    'Nasz *wydział* ma osiem pięter, jedną windę i ani jednej strzałki.',
    { like: ['dział', 'oddział', 'departament', 'stoisko', 'sekcja'] }
  ),
  other(
    'wystarczająco',
    'достаточно',
    'enough, sufficiently',
    'Śpię *wystarczająco* długo, żeby nie pamiętać, o której wstałem.',
    { also: ['dość', 'dosyć'], like: ['dość', 'przynajmniej', 'dosyć'] }
  ),
  other(
    'lokalny',
    'местный, локальный',
    'local',
    '*Lokalne* wiadomości o dziurze na rondzie czytam jak serial.',
    { also: ['miejscowy'], like: ['miejscowy'] }
  ),
  noun(
    'naród',
    'народ, нация',
    'a nation, a people',
    'Profesor opowiada, jak *naród* budował państwo, a ja buduję wieżę z długopisów.',
    { like: ['społeczeństwo'] }
  ),
  noun('zło', 'зло', 'evil', 'Mniejsze *zło* to zjeść całą czekoladę od razu i mieć to z głowy.'),
  other(
    'znacznie',
    'значительно, гораздо',
    'considerably, much',
    'Poranki są *znacznie* łatwiejsze, kiedy jest niedziela.',
    { also: ['dużo'], like: ['o wiele', 'wiele', 'dużo'] }
  ),
  other(
    'okej',
    'ладно, окей',
    'okay',
    '*Okej*, pozmywam, ale dopiero kiedy skończy się ten odcinek.',
    { also: ['dobrze', 'w porządku'], like: ['spoko', 'dobrze', 'okay'] }
  ),
  other(
    'niczym',
    'словно, будто',
    'like, as if',
    'Wstał z kanapy *niczym* król z tronu i poszedł po chipsy.',
    { also: ['jak'], like: ['jak', 'jakby', 'lubić', 'niby'] }
  ),
  other(
    'mniej',
    'меньше',
    'less, fewer',
    'Im *mniej* mam czasu, tym dokładniej czytam etykiety na płatkach.'
  ),
  noun(
    'kariera',
    'карьера',
    'a career',
    'Moja *kariera* w chórze skończyła się na pierwszej próbie.'
  ),
  noun(
    'narkotyk',
    'наркотик',
    'a drug (illegal)',
    'Na lotnisku specjalnie szkolony pies szuka *narkotyków* w bagażach.'
  ),
  noun(
    'sprawiedliwość',
    'справедливость, правосудие',
    'justice, fairness',
    '*Sprawiedliwość* przy stole: jeden kroi tort, drugi wybiera pierwszy.'
  ),
];

export const gaps: Record<string, Gap> = {
  lot: [
    'Nasz ___ do Gdańska trwa godzinę, więc nie zdążysz nawet porządnie zasnąć w samolocie.',
    'lot | spacer | marsz',
  ],
  właściwy: [
    'Przez kwadrans stałem w złej kolejce, bo ___ okienko dla mojej sprawy było piętro wyżej.',
    'właściwe | błędne | przypadkowe',
  ],
  żywy: [
    'Myślałam, że jeż na trawniku to zabawka, ale był ___: sapał i szedł prosto do miski kota.',
    'żywy | sztuczny | drewniany',
  ],
  następnie: [
    'Najpierw obierz cebulę i pokrój ją drobno, ___ wrzuć na patelnię z masłem.',
    'następnie | przedtem | wcześniej',
  ],
  ubranie: [
    'Syn wraca z piaskownicy cały brudny, więc zawsze mam w plecaku zapasowe ___: spodnie i bluzę.',
    'ubranie | jedzenie | picie',
  ],
  rzeka: ['Przez nasze miasto płynie ___, dlatego mamy aż trzy mosty.', 'rzeka | droga | ulica'],
  papier: [
    'Drukarka nie drukuje, bo skończył się w niej ___. Tusz jest, prąd też.',
    'papier | klej | ołówek',
  ],
  medyczny: [
    'Siostra chce zostać lekarką i w przyszłym roku zdaje na studia ___.',
    'medyczne | prawnicze | artystyczne',
  ],
  określić: [
    'Proszę dokładnie ___ godzinę dostawy, bo nie mogę czekać w domu cały dzień.',
    'określić | przespać | przegapić',
  ],
  prosto: [
    'Do apteki proszę iść cały czas ___, a przy fontannie skręcić w lewo.',
    'prosto | wstecz | nisko',
  ],
  przyczyna: [
    'Strażacy ustalili, że ___ pożaru był stary czajnik.',
    'przyczyną | skutkiem | celem',
  ],
  pociąg: [
    '___ do Poznania stoi już na torach przy peronie drugim, proszę wsiadać.',
    'Pociąg | Prom | Samolot',
  ],
  nieźle: [
    'Jak na pierwszy raz wyszło ci ___: ciasto jest trochę krzywe, ale wszyscy wzięli dokładkę.',
    'nieźle | fatalnie | koszmarnie',
  ],
  obiad: [
    'Jest druga po południu, pora na ___: zupę i drugie danie.',
    'obiad | śniadanie | kolację',
  ],
  mądry: [
    'Dziadek zawsze dawał ___ rady i rzadko się mylił, więc pytała go cała wieś.',
    'mądre | głupie | fatalne',
  ],
  pański: [
    'Przepraszam pana, to chyba ___ portfel: w środku jest pana zdjęcie.',
    'pański | mój | nasz',
  ],
  maszyna: [
    'Od rana w fabryce huczy wielka ___, która sama pakuje ciastka do pudełek.',
    'maszyna | winda | drabina',
  ],
  oferować: [
    'Sklep chce ___ klientom darmową dostawę, żeby częściej robili zakupy.',
    'zaoferować | wypomnieć | ukraść',
  ],
  zamordować: [
    'W tym kryminale ktoś ___ starego antykwariusza, a detektyw przez osiem odcinków szuka sprawcy.',
    'zamordował | uratował | odwiedził',
  ],
  rządzić: [
    'U nas w domu ___ najmłodsza siostra: ona decyduje, co oglądamy i kto siedzi przy oknie.',
    'rządzi | zmywa | gotuje',
  ],
  bilet: [
    'Bez ważnego ___ nie wolno jechać, kontroler wystawi mandat.',
    'biletu | bagażu | rozkładu',
  ],
  obszar: [
    'Cały ten ___ między rzeką a torami to park, więc nic się tu nie buduje.',
    'obszar | budynek | tunel',
  ],
  zdrowy: [
    'Lekarz powiedział, że jestem już całkiem ___ i mogę wracać na treningi.',
    'zdrowy | chory | słaby',
  ],
  komórka: [
    'Zostawiłem ___ w domu i przez cały dzień nikt nie mógł się do mnie dodzwonić.',
    'komórkę | kurtkę | legitymację',
  ],
  cud: [
    'To prawdziwy ___, że w sobotę po południu znalazło się wolne miejsce przed sklepem.',
    'cud | obowiązek | problem',
  ],
  przyjemność: [
    'Czytanie w wannie to dla mnie wielka ___, dopóki książka nie wpadnie do wody.',
    'przyjemność | przykrość | trudność',
  ],
  rodzinny: [
    'Na święta wracam do ___ domu: tam się wychowałem i tam mama wciąż trzyma mój stary pokój.',
    'rodzinnego | służbowego | studenckiego',
  ],
  cicho: [
    'Mów ___, bo mała właśnie zasnęła i mamy może kwadrans spokoju.',
    'cicho | głośno | śmiało',
  ],
  uniwersytet: [
    'Kuzyn po maturze idzie na ___, bo chce studiować historię.',
    'uniwersytet | stadion | dworzec',
  ],
  kierować: [
    'Nowa dyrektorka od roku ___ naszą szkołą: planuje, zatrudnia nauczycieli i podpisuje dokumenty.',
    'kieruje | handluje | gardzi',
  ],
  efekt: [
    'Po miesiącu ćwiczeń widać już ___: wchodzę na czwarte piętro bez przystanku.',
    'efekt | kryzys | upadek',
  ],
  diabeł: [
    'W jasełkach mój brat gra ___: ma rogi, ogon i czerwone widły.',
    'diabła | anioła | pasterza',
  ],
  cudowny: [
    'Mamy dziś ___ pogodę: słońce, ciepło i ani jednej chmury.',
    'cudowną | paskudną | fatalną',
  ],
  przyszły: [
    'W sierpniu byliśmy nad morzem, a w ___ roku chcemy pojechać w góry.',
    'przyszłym | zeszłym | ubiegłym',
  ],
  głównie: [
    'Jem ___ warzywa i kaszę, mięso trafia na talerz tylko od święta.',
    'głównie | wcale | dopiero',
  ],
  kosztować: [
    'Ten płaszcz ___ czterysta złotych, więc poczekam na wyprzedaż.',
    'kosztuje | waży | mierzy',
  ],
  rozkaz: ['Żołnierz nie dyskutuje, tylko wykonuje ___ dowódcy.', 'rozkaz | awans | urlop'],
  codziennie: [
    'Biorę ten lek ___: w poniedziałek, we wtorek, w środę i tak do niedzieli.',
    'codziennie | rzadko | nigdy',
  ],
  niewiele: ['Zostało nam ___ czasu: pociąg odjeżdża za trzy minuty.', 'niewiele | dużo | sporo'],
  kuchnia: [
    'W ___ stoją lodówka, kuchenka i stół, przy którym jemy śniadania.',
    'kuchni | łazience | windzie',
  ],
  kwiat: [
    'Na Dzień Kobiet kupiłem mamie bukiet ___: trzy tulipany i gałązkę czegoś zielonego.',
    'kwiatów | owoców | balonów',
  ],
  kłamstwo: [
    'To ___! W sobotę byłem w domu i mam na to świadków.',
    'kłamstwo | zaproszenie | pytanie',
  ],
  mina: [
    'Dziecko spróbowało cytryny i zrobiło taką ___, że wszyscy wybuchnęli śmiechem.',
    'minę | karierę | różnicę',
  ],
  autobus: [
    'Na przystanek podjechał czerwony ___ numer sto siedemnaście i otworzył drzwi.',
    'autobus | samolot | statek',
  ],
  wyjątkowy: [
    'To była ___ zima: śnieg sypał jeszcze w maju, czego nie pamiętają nawet najstarsi sąsiedzi.',
    'wyjątkowa | zwyczajna | przeciętna',
  ],
  naturalny: [
    'Ten jogurt ma ___ smak, bez cukru i bez żadnych dodatków.',
    'naturalny | sztuczny | chemiczny',
  ],
  ucho: ['Mów trochę głośniej, bo na jedno ___ słabo słyszę.', 'ucho | oko | kolano'],
  urodziny: [
    'Dzisiaj są moje ___, więc na torcie płonie trzydzieści świeczek.',
    'urodziny | wakacje | wybory',
  ],
  rozwój: [
    'Rodzice z dumą obserwują ___ córki: niedawno ledwo siedziała, a teraz już biega.',
    'rozwój | odpoczynek | upadek',
  ],
  gorący: ['Uważaj, zupa jest jeszcze ___, dopiero zdjąłem ją z ognia.', 'gorąca | zimna | letnia'],
  spoko: [
    'Nowy kierownik jest ___: nie krzyczy, a kawę robi sobie sam.',
    'spoko | okropny | nieznośny',
  ],
  seria: [
    'Po długiej ___ zwycięstw nasza drużyna w końcu przegrała, i to pięć do zera.',
    'serii | przerwie | podróży',
  ],
  dołączyć: [
    'Jeśli chcesz ___ do naszej drużyny, przyjdź w czwartek na trening.',
    'dołączyć | zadzwonić | napisać',
  ],
  wywołać: [
    'Nowa opłata za parkowanie może ___ protesty, bo nikomu się nie podoba.',
    'wywołać | uciszyć | przespać',
  ],
  umysł: ['Krzyżówki ćwiczą ___, a przysiady nogi. Ja wybieram krzyżówki.', 'umysł | nos | brzuch'],
  nos: ['Mam katar i zupełnie zatkany ___, więc oddycham przez usta.', 'nos | kran | zlew'],
  światowy: [
    'To już ___ problem: dotyczy Europy, Azji i obu Ameryk.',
    'światowy | lokalny | osiedlowy',
  ],
  przeciw: [
    'Dwanaście osób było za, tylko jedna ___, więc plac zabaw powstanie.',
    'przeciw | przez | dla',
  ],
  wydział: [
    'Siostra studiuje na ___ prawa i całymi dniami czyta kodeksy.',
    'wydziale | egzaminie | parkingu',
  ],
  wystarczająco: [
    'Mam ___ pieniędzy na bilet, więc nie musisz mi nic pożyczać.',
    'wystarczająco | niewiele | mało',
  ],
  lokalny: [
    'Kupuję jajka od ___ rolnika, który mieszka dwie wsie dalej.',
    'lokalnego | zagranicznego | dalekiego',
  ],
  naród: [
    'Hymn Polski to pieśń, którą zna i śpiewa cały ___, od Bałtyku po Tatry.',
    'naród | chór | peron',
  ],
  zło: [
    'Każda bajka kończy się tak samo: dobro wygrywa, a ___ przegrywa.',
    'zło | szczęście | zdrowie',
  ],
  znacznie: [
    'Nowy telefon jest ___ droższy od starego, zapłaciłam prawie dwa razy tyle.',
    'znacznie | bardzo | zbyt',
  ],
  okej: [
    '___, zgadzam się, pójdę z tobą na ten horror, tylko siadam przy wyjściu.',
    'Okej | Akurat | Skądże',
  ],
  niczym: [
    'Biegł na przystanek ___ olimpijski sprinter, a autobus i tak odjechał.',
    'niczym | albo | ani',
  ],
  mniej: [
    'Odkąd mam psa, siedzę ___ przed komputerem, bo ciągle trzeba wychodzić na spacery.',
    'mniej | więcej | dłużej',
  ],
  kariera: [
    'Po studiach chciała zrobić ___ w dużej firmie i szybko zostać dyrektorką.',
    'karierę | przerwę | awanturę',
  ],
  narkotyk: [
    'Posiadanie ___ jest w Polsce przestępstwem i grozi za to kara.',
    'narkotyków | papierosów | słowników',
  ],
  sprawiedliwość: [
    'Dzieliliśmy czekoladę co do kostki, żeby ___ stało się zadość i nikt nie płakał.',
    'sprawiedliwości | cierpliwości | odporności',
  ],
};

export const signs: Record<string, Sign> = {
  lot: 'mdi:airplane-clock',
  ubranie: 'mdi:wardrobe',
  papier: 'mdi:script',
  medyczny: 'mdi:medication',
  pociąg: 'mdi:train',
  maszyna: 'mdi:robot-industrial',
  zdrowy: 'mdi:nutrition',
  komórka: 'mdi:cellphone',
  kosztować: 'mdi:currency-gbp',
  kuchnia: 'mdi:countertop',
  kwiat: 'mdi:flower',
  mina: 'mdi:mine',
  autobus: 'mdi:bus',
  gorący: 'mdi:thermometer-chevron-up',
  dołączyć: 'mdi:attachment',
  lokalny: 'mdi:near-me',
  narkotyk: 'mdi:cannabis',
};
