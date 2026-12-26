import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'katolicki',
    'католический',
    'Catholic',
    'Ta szkoła jest *katolicka*, ale przyjmują wszystkich, którzy zdadzą test.'
  ),
  noun(
    'gubernator',
    'губернатор',
    'a governor',
    '*Gubernator* stanu odwiedził szkołę i odpowiedział na pytania uczniów.'
  ),
  noun(
    'morda',
    'морда',
    'a muzzle, a mug',
    'Pies położył *mordę* na stole i patrzy na kotlet bez słowa.',
    { like: ['łeb', 'twarz'] }
  ),
  noun(
    'postawa',
    'осанка; отношение, позиция',
    'posture, an attitude',
    'Od siedzenia przy biurku popsuła mi się *postawa*.',
    { like: ['zachowanie', 'podejście', 'stosunek', 'pozycja'] }
  ),
  noun(
    'utwór',
    'произведение',
    'a piece of music or writing',
    'Ten *utwór* trwa trzy minuty, a siedzi w głowie cały tydzień.',
    { like: ['dzieło'] }
  ),
  noun(
    'powstanie',
    'восстание; возникновение',
    'an uprising, the origin',
    'W liceum pisałam wypracowanie o *powstaniu* styczniowym.',
    { like: ['pochodzenie'] }
  ),
  noun(
    'biblia',
    'Библия',
    'the Bible',
    'Na półce u babci stoi stara *Biblia* z datami urodzin całej rodziny.'
  ),
  noun(
    'siedzenie',
    'сиденье',
    'a seat',
    'Na tylnym *siedzeniu* jedzie wielki fikus i wygląda przez okno.',
    { like: ['miejsce', 'siedziba'] }
  ),
  noun(
    'organizm',
    'организм',
    'an organism, your body',
    'Mój *organizm* budzi się o dziewiątej, niezależnie od budzika.',
    { like: ['ciało'] }
  ),
  noun(
    'klimat',
    'климат; атмосфера',
    'a climate, a mood',
    'Ta kawiarnia ma fajny *klimat*: stare fotele i cisza.',
    { like: ['nastrój', 'atmosfera', 'humor'] }
  ),
  noun(
    'centrala',
    'головной офис; коммутатор',
    'head office, a switchboard',
    'Oddział nic nie wie, *centrala* wie jeszcze mniej.',
    { like: ['siedziba'] }
  ),
  other(
    'szary',
    'серый',
    'grey',
    'Niebo jest *szare*, chodnik szary, tylko Dzejson w różowej koszuli.'
  ),
  other(
    'cywilny',
    'гражданский',
    'civil, civilian',
    'Po ślubie *cywilnym* poszliśmy prosto na pierogi, ja w garniturze, żona w welonie.'
  ),
  other(
    'kluczowy',
    'ключевой, решающий',
    'key, crucial',
    '*Kluczowe* pytanie brzmi: kto ma klucz?',
    { like: ['główny', 'niezbędny', 'ważny', 'istotny', 'klucz'] }
  ),
  noun(
    'wprowadzenie',
    'введение',
    'an introduction',
    '*Wprowadzenie* do tej książki jest dłuższe niż reszta.',
    { also: ['wstęp'], like: ['wstęp'] }
  ),
  other(
    'słuszny',
    'правильный, справедливый',
    'right, justified',
    'To *słuszna* uwaga, szkoda, że po remoncie.',
    { like: ['właściwy', 'sprawiedliwy', 'prawo', 'odpowiedni', 'prawy', 'tuż'] }
  ),
  noun(
    'poprawka',
    'поправка; переэкзаменовка',
    'a correction, a resit',
    'Naniosłam ostatnią *poprawkę*, czyli przedostatnią.',
    { like: ['korekta'] }
  ),
  noun(
    'argument',
    'довод, аргумент',
    'an argument, a reason',
    'Sernik to mocny *argument*, żebym została jeszcze godzinę.',
    { like: ['powód', 'dowód', 'przyczyna', 'rozum'] }
  ),
  noun(
    'wampir',
    'вампир',
    'a vampire',
    '*Wampir* w tym serialu pracuje na nocną zmianę i bardzo sobie chwali.'
  ),
  noun(
    'depresja',
    'депрессия',
    'depression',
    '*Depresja* to choroba i leczy się ją u specjalisty.'
  ),
  noun(
    'kostka',
    'кубик; лодыжка',
    'a cube, an ankle',
    'Wrzuciłam *kostkę* lodu do herbaty i teraz czekam, aż ostygnie do końca.'
  ),
  noun('litość', 'жалость', 'pity, mercy', 'Miej *litość* i nie opowiadaj końca filmu!', {
    like: ['żal'],
  }),
  other(
    'gdziekolwiek',
    'где угодно; куда угодно',
    'anywhere, wherever',
    'Z taką walizką mogę jechać *gdziekolwiek*, byle windą.',
    { like: ['wszędzie', 'gdzieś'] }
  ),
  other(
    'wiecznie',
    'вечно, постоянно',
    'forever, always',
    'Teodor nie rozumie, jak można *wiecznie* gubić klucze.',
    { like: ['ciągle', 'zawsze', 'wciąż'] }
  ),
  other(
    'starożytny',
    'древний, античный',
    'ancient',
    'Profesor zna *starożytne* języki, a w automacie z biletami się gubi.'
  ),
  other('różowy', 'розовый', 'pink', 'Dzejson ma *różową* suszarkę i nie zamierza się tłumaczyć.'),
  noun('rzut', 'бросок', 'a throw', 'Trzeci *rzut* był celny, papierek w końcu trafił do kosza.', {
    like: ['rzucić'],
  }),
  noun(
    'wezwanie',
    'вызов, повестка; призыв',
    'a summons, a call',
    '*Wezwanie* z urzędu przyszło w piątek, żeby było o czym myśleć przez weekend.',
    { like: ['wyzwanie', 'połączenie', 'dzwonić', 'nazwać', 'wezwać', 'wołać'] }
  ),
  noun(
    'inspektor',
    'инспектор',
    'an inspector',
    '*Inspektor* zajrzał do lodówki i długo nic nie mówił.',
    { like: ['komisarz'] }
  ),
  noun(
    'pułapka',
    'ловушка',
    'a trap',
    'Promocja „trzy w cenie dwóch” to *pułapka*, w którą wpadam z radością.',
    { like: ['uwięzić'] }
  ),
  other(
    'powszechny',
    'всеобщий, повсеместный',
    'universal, widespread',
    'Radość z piątku jest *powszechna*, nawet szef się uśmiecha.'
  ),
  other(
    'słynny',
    'знаменитый',
    'famous',
    'Szarlotka upiekła swój *słynny* sernik, czyli ten, co zawsze pęka.',
    { also: ['sławny', 'znany'], like: ['sławny', 'znany'] }
  ),
  other(
    'brązowy',
    'коричневый; бронзовый',
    'brown, bronze',
    'Dzejson ma *brązowe* oczy i pilnuje, żeby wszyscy to zauważyli.'
  ),
  noun('gniew', 'гнев', 'anger, wrath', '*Gniew* minął mu w połowie drugiej kanapki.', {
    like: ['złość'],
  }),
  noun('smok', 'дракон', 'a dragon', '*Smok* z bajki zieje ogniem, więc nie musi kupować zapałek.'),
  other(
    'codzienny',
    'ежедневный, повседневный',
    'daily, everyday',
    'Mój *codzienny* sport to bieg do tramwaju.',
    { like: ['codziennie', 'dziennik', 'dziennie'] }
  ),
  other('naprzód', 'вперёд', 'forward, onwards', 'Krok *naprzód*: profesor znalazł jeden but.', {
    also: ['do przodu'],
    like: ['przesłać'],
  }),
  other(
    'wczorajszy',
    'вчерашний',
    'yesterday’s',
    '*Wczorajsza* zupa jest dziś lepsza i nie pyta o pozwolenie.'
  ),
  noun(
    'autostrada',
    'автомагистраль',
    'a motorway',
    'Na *autostradzie* stoimy tak długo, że dzieci urządziły w aucie piknik.'
  ),
  other(
    'czym',
    'чем',
    'what with, with what',
    'Nie ma *czym* kroić, więc Teodor dzieli tort nitką.',
    { like: ['niż'] }
  ),
  noun(
    'aresztowanie',
    'арест',
    'an arrest',
    'Film kończy się *aresztowaniem* i długo wyczekiwaną kawą dla komisarza.',
    { like: ['areszt', 'aresztować'] }
  ),
  other(
    'środkowy',
    'средний, центральный',
    'middle, central',
    'Zostało *środkowe* miejsce, między panem z kanapką a panią z psem.',
    { like: ['centralny', 'średni', 'środek'] }
  ),
  noun(
    'flota',
    'флот, парк машин',
    'a fleet',
    'Syn zbudował z papieru całą *flotę* statków i od rana wanna jest zajęta.'
  ),
  noun(
    'zdrada',
    'измена; предательство',
    'betrayal, infidelity',
    'Szarlotka uznała sernik z cukierni za osobistą *zdradę*.'
  ),
  noun(
    'unia',
    'союз, уния',
    'a union',
    'Dzięki przepisom *Unii* Europejskiej jedna ładowarka pasuje do wszystkich nowych telefonów.',
    { like: ['związek', 'sojusz'] }
  ),
  noun(
    'cykl',
    'цикл, серия',
    'a cycle, a series',
    'Pranie ma swój *cykl*: brudne, mokre, na krześle.',
    { also: ['seria'], like: ['seria', 'odcinek', 'szereg'] }
  ),
  noun(
    'wyprawa',
    'поход, экспедиция',
    'an expedition, a trip',
    '*Wyprawa* do piwnicy po słoik trwała godzinę i wymagała latarki.',
    { like: ['wycieczka', 'podróż', 'wyjazd', 'potknąć się'] }
  ),
  other(
    'kobiecy',
    'женский',
    'women’s, feminine',
    'W radiu szukają *kobiecego* głosu do reklamy wiertarek.'
  ),
  other(
    'odpowiednio',
    'соответственно; как следует',
    'suitably, properly',
    'Dzejson ubrał się *odpowiednio* do pogody, czyli w okulary i szalik.'
  ),
  noun('róża', 'роза', 'a rose', 'Pan Rudek sadzi *róże*, żeby nikt nie przechodził przez płot.'),
  verb(
    'wkurzyć',
    'разозлить, взбесить (разг.)',
    'to annoy, to tick off (slang)',
    '*Wkurzyła* mnie drukarka, więc teraz ja wkurzam wszystkich.',
    { also: ['zdenerwować', 'wkurzać'], like: ['denerwować się'], pair: 'wkurzać' }
  ),
  verb(
    'ukończyć',
    'окончить, завершить (учёбу, курс)',
    'to complete, to graduate from',
    'Teodor *ukończył* kurs gotowania i nadal zamawia pizzę.',
    { also: ['skończyć'], like: ['skończyć', 'zakończyć', 'całkowity', 'kompletny'] }
  ),
  other(
    'potencjalny',
    'потенциальный, возможный',
    'potential',
    'Każdy gość to *potencjalny* pomocnik przy zmywaniu.',
    { like: ['możliwy', 'potencjał'] }
  ),
  other(
    'porządny',
    'приличный, добротный; порядочный',
    'decent, solid',
    'Zjadłbym w końcu *porządny* obiad, a nie paluszki nad klawiaturą.',
    { like: ['uczciwy'] }
  ),
  other(
    'online',
    'онлайн, в интернете',
    'online',
    'Na spotkaniu *online* wszyscy są eleganccy od pasa w górę.',
    { also: ['w internecie'], like: ['internetowy'] }
  ),
  other(
    'słabo',
    'слабо; плохо',
    'weakly, poorly',
    'Wi-Fi działa *słabo*, więc wszyscy siedzą na schodach.',
    { like: ['źle'] }
  ),
  verb(
    'rozwalić',
    'разломать, разнести (разг.)',
    'to smash, to wreck (slang)',
    'Kto *rozwalił* wieżę z klocków? Winny ma dwa lata i śpi.',
    { like: ['zniszczyć', 'stłuc', 'rozbić'] }
  ),
  noun(
    'personel',
    'персонал',
    'staff',
    '*Personel* hotelu był miły i udawał, że nie widzi naszych sześciu toreb.',
    { like: ['zespół', 'obsługa', 'załoga'] }
  ),
  noun(
    'doradca',
    'советник, консультант',
    'an adviser',
    'Mój *doradca* od diety siedzi w lodówce i nazywa się sernik.'
  ),
  noun('kurtka', 'куртка', 'a jacket', '*Kurtka* wisi na krześle od marca i czeka na zimę.', {
    like: ['marynarka'],
  }),
  noun(
    'parking',
    'стоянка, парковка',
    'a car park',
    'Na *parkingu* pod marketem znalazłam miejsce, tylko daleko od marketu.'
  ),
  noun('sok', 'сок', 'juice', '*Sok* z malin leczy wszystko, przynajmniej u babci.'),
  other(
    'pojedynczy',
    'одиночный, отдельный',
    'single, individual',
    'Po zimie zostały mi same *pojedyncze* rękawiczki, każda inna.',
    { like: ['jedyny', 'samotny', 'jednostka'] }
  ),
  noun(
    'wzgórze',
    'холм',
    'a hill',
    'Dom na *wzgórzu* ma piękny widok i dwieście stopni do drzwi.',
    { also: ['pagórek'], like: ['góra'] }
  ),
  noun('raj', 'рай', 'paradise', 'Sklep z przecenionymi garnkami to dla Szarlotki *raj*.'),
  noun(
    'administracja',
    'администрация, управление домом',
    'administration, building management',
    '*Administracja* obiecała naprawić windę „wkrótce”.',
    { like: ['rząd', 'zarząd'] }
  ),
  verb(
    'zrealizować',
    'осуществить; отоварить (рецепт)',
    'to carry out, to fill a prescription',
    'W tym roku *zrealizowałem* jeden plan: kupiłem kalendarz na plany.',
    {
      also: ['realizować'],
      like: ['spełnić', 'wykonać', 'dokonać', 'przeprowadzić'],
      pair: 'realizować',
    }
  ),
  noun(
    'żywność',
    'продовольствие, продукты питания',
    'food, foodstuffs',
    'Cała nasza *żywność* na dziś to pół słoika musztardy.',
    { like: ['jedzenie'] }
  ),
  noun(
    'sprzeciw',
    'возражение, протест',
    'an objection',
    'Zaproponowałam sprzątanie i usłyszałam zgodny *sprzeciw*.',
    { like: ['protest'] }
  ),
  noun(
    'postępowanie',
    'поведение; производство по делу',
    'conduct, proceedings',
    'Twoje *postępowanie* z moimi czekoladkami wymaga wyjaśnień.',
    { like: ['zachowanie', 'przeprowadzić'] }
  ),
  noun(
    'napad',
    'нападение, налёт; приступ',
    'a hold-up, a fit',
    'Miałam w kinie *napad* śmiechu w najsmutniejszej scenie.',
    { like: ['atak', 'napaść', 'dopasować'] }
  ),
  noun(
    'położenie',
    'расположение; положение, ситуация',
    'a location, a situation',
    '*Położenie* mieszkania jest świetne: nad samą piekarnią.',
    { also: ['lokalizacja'], like: ['sytuacja', 'pozycja', 'lokalizacja'] }
  ),
  other(
    'nareszcie',
    'наконец-то',
    'at long last',
    '„*Nareszcie* piątek”, mówi pan Rudek, który w tym tygodniu pracował jeden dzień.',
    { also: ['wreszcie', 'w końcu'], like: ['wreszcie', 'w końcu'] }
  ),
  noun(
    'wspólnota',
    'сообщество, товарищество жильцов',
    'a community',
    '*Wspólnota* dwie godziny ustalała kolor wycieraczki.',
    { like: ['społeczność'] }
  ),
  verb(
    'funkcjonować',
    'функционировать',
    'to function, to operate',
    'Bez kawy nie *funkcjonuję*, tylko stoję przy biurku.',
    { like: ['działać', 'funkcja', 'obsługiwać'] }
  ),
  noun(
    'zjawisko',
    'явление',
    'a phenomenon',
    'Czysta kuchnia po kolacji to u nas rzadkie *zjawisko*.',
    { like: ['wydarzenie'] }
  ),
  noun(
    'aktywność',
    'активность, деятельность',
    'activity',
    'Moja wieczorna *aktywność* to marsz od kanapy do lodówki.',
    { like: ['działalność', 'działanie'] }
  ),
  noun(
    'czynnik',
    'фактор',
    'a factor',
    'Zapach ciasta to ważny *czynnik*, kiedy wybieram, komu pomóc w kuchni.'
  ),
  noun(
    'korona',
    'корона; крона',
    'a crown',
    'W przedszkolu każdy solenizant dostaje *koronę* z papieru.'
  ),
  other(
    'górny',
    'верхний',
    'upper, top',
    'Czekoladę trzymam na *górnej* półce, żeby udawać, że jej nie ma.',
    { like: ['góra'] }
  ),
  verb(
    'dopuścić',
    'допустить',
    'to admit, to allow',
    'Do kuchni *dopuszczam* każdego, do przypraw nikogo.',
    { also: ['dopuszczać'], like: ['pozwolić', 'przyznać się', 'przyznać'], pair: 'dopuszczać' }
  ),
  verb(
    'przysłać',
    'прислать',
    'to send (here)',
    '*Przyślij* mi zdjęcie tego kranu, to powiem, że się nie znam.',
    { also: ['przysyłać', 'wysłać'], like: ['wysłać', 'przesłać'], pair: 'przysyłać' }
  ),
  other('suchy', 'сухой', 'dry', 'Ten chleb jest tak *suchy*, że Teodor tnie go piłką.', {
    like: ['schnąć'],
  }),
  noun(
    'placówka',
    'учреждение, отделение, филиал',
    'a branch, an establishment',
    'Nasza *placówka* pocztowa jest czynna do szesnastej, czyli dokładnie tyle, ile ja pracuję.',
    { like: ['oddział', 'instytucja', 'urząd', 'gałąź'] }
  ),
];

export const gaps: Record<string, Gap> = {
  katolicki: [
    'Papież stoi na czele Kościoła ___.',
    'katolickiego | prawosławnego | ewangelickiego',
  ],
  gubernator: ['W USA na czele każdego stanu stoi ___.', 'gubernator | sołtys | dyrektor'],
  morda: ['Pies wsadził ___ do garnka i w pół minuty zjadł całą zupę.', 'mordę | ogon | smycz'],
  postawa: [
    'Siedzisz zgarbiony jak znak zapytania. Popraw ___, bo będą cię boleć plecy.',
    'postawę | fryzurę | wymowę',
  ],
  utwór: ['Orkiestra zagrała na koniec krótki ___ Chopina.', 'utwór | obraz | wiersz'],
  powstanie: [
    'Pierwszego sierpnia o siedemnastej w Warszawie wyją syreny: to rocznica wybuchu ___.',
    'powstania | wulkanu | pożaru',
  ],
  biblia: ['Stary i Nowy Testament to dwie części ___.', 'Biblii | encyklopedii | konstytucji'],
  siedzenie: [
    'Położyłem tort na tylnym ___ i zapomniałem, że wiozę też psa.',
    'siedzeniu | kole | błotniku',
  ],
  organizm: [
    'Po nocy bez snu mój ___ domaga się kawy i poduszki.',
    'organizm | telefon | kalendarz',
  ],
  klimat: ['Na Saharze panuje gorący i suchy ___.', 'klimat | deszcz | mróz'],
  centrala: [
    'Pracownik banku sam nie może o tym zdecydować i musi zadzwonić do ___.',
    'centrali | przychodni | szkoły',
  ],
  szary: ['Kiedy miesza się czarną farbę z białą, wychodzi kolor ___.', 'szary | różowy | zielony'],
  cywilny: [
    'Najpierw wzięli ślub ___ w urzędzie, a tydzień później w kościele.',
    'cywilny | kościelny | górski',
  ],
  kluczowy: [
    'Świadek widział wszystko, więc jego zeznania mają ___ znaczenie.',
    'kluczowe | niewielkie | symboliczne',
  ],
  wprowadzenie: [
    'Książka zaczyna się od krótkiego ___, które wyjaśnia, jak z niej korzystać.',
    'wprowadzenia | ogłoszenia | zażalenia',
  ],
  słuszny: ['Miałaś rację, twoja uwaga była całkiem ___.', 'słuszna | zbędna | błędna'],
  poprawka: [
    'Nauczycielka znalazła w tekście błąd i czerwonym długopisem naniosła ___.',
    'poprawkę | przerwę | zaliczkę',
  ],
  argument: [
    'Nie przekonasz mnie krzykiem, podaj choć jeden sensowny ___.',
    'argument | termin | przepis',
  ],
  wampir: [
    'W tym filmie ___ nie odbija się w lustrze i boi się czosnku.',
    'wampir | rycerz | smok',
  ],
  depresja: [
    'Lekarz rozpoznał u niego ___ i skierował go do psychologa na terapię.',
    'depresję | anginę | grypę',
  ],
  kostka: ['Herbata jest gorzka, wrzuć jeszcze jedną ___ cukru.', 'kostkę | kroplę | kromkę'],
  litość: ['Miej ___ i wyłącz tę piosenkę, leci już dziesiąty raz.', 'litość | nadzieję | rację'],
  gdziekolwiek: ['Usiądź ___, wszystkie miejsca są wolne.', 'gdziekolwiek | nigdzie | skądkolwiek'],
  wiecznie: [
    'Karolina ___ szuka okularów: rano, w południe i wieczorem.',
    'wiecznie | rzadko | chwilowo',
  ],
  starożytny: [
    'Koloseum to ___ budowla: ma prawie dwa tysiące lat.',
    'starożytna | nowoczesna | tymczasowa',
  ],
  różowy: ['Flamingi zawdzięczają swój ___ kolor temu, co jedzą.', 'różowy | niebieski | zielony'],
  rzut: ['Za faul w polu karnym sędzia podyktował ___ karny.', 'rzut | skok | bieg'],
  wezwanie: [
    'Przyszło ___: mam się stawić w urzędzie w piątek o dziewiątej.',
    'wezwanie | zaświadczenie | pozwolenie',
  ],
  inspektor: [
    'Jutro do restauracji przyjdzie ___ z sanepidu sprawdzić kuchnię.',
    'inspektor | kelner | listonosz',
  ],
  pułapka: [
    'W piwnicy są myszy, więc Teodor ustawił ___ z kawałkiem sera.',
    'pułapkę | doniczkę | latarkę',
  ],
  powszechny: [
    'W Polsce podstawówka jest obowiązkowa, więc dostęp do niej jest ___: ma go każde dziecko.',
    'powszechny | płatny | ograniczony',
  ],
  słynny: [
    'Toruń jest ___ z pierników, znają je w całej Polsce.',
    'słynny | wdzięczny | zazdrosny',
  ],
  brązowy: ['Białe buty po spacerze w błocie są teraz całe ___.', 'brązowe | różowe | niebieskie'],
  gniew: ['Szef aż poczerwieniał z ___, kiedy zobaczył ten rachunek.', 'gniewu | zimna | nudy'],
  smok: ['Pod Wawelem stoi ___, który co kilka minut zieje ogniem.', 'smok | bocian | żubr'],
  codzienny: [
    'Mycie zębów to mój ___ obowiązek, rano i wieczorem.',
    'codzienny | roczny | jednorazowy',
  ],
  naprzód: [
    'Proszę się nie cofać, tylko iść ___, bo za panem stoją ludzie.',
    'naprzód | wstecz | boso',
  ],
  wczorajszy: [
    'Dziś jest środa, a to gazeta z wtorku, czyli ___.',
    'wczorajsza | jutrzejsza | dzisiejsza',
  ],
  autostrada: [
    'Na ___ nie ma przejść dla pieszych ani świateł, a samochody jadą bardzo szybko.',
    'autostradzie | rynku | podwórku',
  ],
  czym: ['___ się pani zajmuje: uczy pani czy leczy?', 'Czym | Co | Czego'],
  aresztowanie: [
    'Policja złapała włamywacza, a sąd zdecydował o jego ___ na trzy miesiące.',
    'aresztowaniu | zaproszeniu | wynagrodzeniu',
  ],
  środkowy: [
    'Z trzech szuflad otwiera się tylko ___, ta między górną a dolną.',
    'środkowa | ostatnia | boczna',
  ],
  flota: [
    'Firma kurierska ma całą ___ żółtych samochodów dostawczych.',
    'flotę | załogę | orkiestrę',
  ],
  zdrada: [
    'Kiedy dowiedziała się o ___ męża, spakowała walizkę i wyprowadziła się do siostry.',
    'zdradzie | awansie | sukcesie',
  ],
  unia: ['Polska weszła do ___ Europejskiej w 2004 roku.', 'Unii | Strefy | Armii'],
  cykl: [
    'To już trzeci wykład z ___ o polskich rzekach, a będzie ich w sumie sześć.',
    'cyklu | atlasu | egzaminu',
  ],
  wyprawa: ['Polscy alpiniści wyruszyli zimą na ___ w Himalaje.', 'wyprawę | premierę | rozmowę'],
  kobiecy: ['W turnieju ___ grają tylko zawodniczki.', 'kobiecym | męskim | mieszanym'],
  odpowiednio: [
    'Przed rozmową o pracę warto się ___ ubrać, a piżamę zostawić w domu.',
    'odpowiednio | dziwnie | niechlujnie',
  ],
  róża: ['Uwaga na kolce! Ta ___ jest piękna, ale potrafi ukłuć.', 'róża | stokrotka | lilia'],
  wkurzyć: [
    'Trzeci raz przełożyli mi wizytę i teraz trzaskam drzwiami, tak mnie to ___.',
    'wkurzyło | ucieszyło | uśpiło',
  ],
  ukończyć: [
    'Żeby ___ studia, trzeba zdać egzaminy i obronić pracę.',
    'ukończyć | przerwać | opuścić',
  ],
  potencjalny: [
    'Jeszcze nic nie kupił, ale pytał o cenę, więc to ___ klient.',
    'potencjalny | stały | były',
  ],
  porządny: [
    'Te buty rozpadły się po tygodniu, więc teraz kupię wreszcie ___.',
    'porządne | papierowe | dziurawe',
  ],
  online: [
    'Nie muszę iść do banku, przelew zrobię ___ w telefonie.',
    'online | pieszo | listownie',
  ],
  słabo: ['Mów głośniej, bo cię ___ słychać.', 'słabo | świetnie | wyraźnie'],
  rozwalić: ['Nie skacz po tym łóżku, bo je ___!', 'rozwalisz | pościelisz | wywietrzysz'],
  personel: [
    'W szpitalu cały ___ – lekarze, pielęgniarki i salowe – nosi identyfikatory.',
    'personel | pacjent | budynek',
  ],
  doradca: [
    'Przed wzięciem kredytu umówiłam się z ___, który porównał mi oferty banków.',
    'doradcą | hydraulikiem | fryzjerem',
  ],
  kurtka: ['Na dworze mróz, załóż ciepłą ___ z kapturem.', 'kurtkę | spódnicę | bieliznę'],
  parking: [
    'Przed sklepem nie ma gdzie stanąć, bo cały ___ jest zajęty.',
    'parking | peron | korytarz',
  ],
  sok: ['Wycisnąłem pomarańcze i mam całą szklankę świeżego ___.', 'soku | mleka | mięsa'],
  pojedynczy: [
    'Zostały już tylko pokoje ___, dla jednej osoby.',
    'pojedyncze | podwójne | rodzinne',
  ],
  wzgórze: ['Zamek stoi na ___, więc widać go z całej okolicy.', 'wzgórzu | dnie | podwórku'],
  raj: [
    'Uwielbiam czytać, więc biblioteka z miękkimi fotelami to dla mnie ___ na ziemi.',
    'raj | koszmar | piekło',
  ],
  administracja: [
    'W bloku nie ma ciepłej wody, trzeba zadzwonić do ___ osiedla.',
    'administracji | przychodni | biblioteki',
  ],
  zrealizować: ['Z receptą idę do apteki, żeby ją ___.', 'zrealizować | wypisać | zgubić'],
  żywność: [
    'Do banku ___ można przynieść makaron, ryż i konserwy.',
    'żywności | odzieży | zabawek',
  ],
  sprzeciw: [
    'Nikt nie był przeciw, więc uchwałę przyjęto bez ___.',
    'sprzeciwu | podpisu | rachunku',
  ],
  postępowanie: [
    'Sąd wszczął ___ w sprawie niezapłaconych faktur.',
    'postępowanie | szkolenie | głosowanie',
  ],
  napad: [
    'W wiadomościach mówili o ___ na bank: sprawcy uciekli z pieniędzmi.',
    'napadzie | remoncie | koncercie',
  ],
  położenie: [
    'Hotel ma świetne ___: z pokoju do plaży jest sto metrów.',
    'położenie | menu | wyżywienie',
  ],
  nareszcie: [
    'Czekałyśmy na autobus czterdzieści minut i ___ przyjechał!',
    'nareszcie | jutro | rzadko',
  ],
  wspólnota: [
    'Właściciele mieszkań w naszym bloku tworzą ___ mieszkaniową.',
    'wspólnotę | drużynę | orkiestrę',
  ],
  funkcjonować: [
    'Mimo remontu biblioteka ___ normalnie: można wypożyczać i oddawać książki.',
    'funkcjonuje | odpoczywa | drożeje',
  ],
  zjawisko: [
    'Zorza polarna to piękne ___, które w Polsce widać bardzo rzadko.',
    'zjawisko | zwierzę | urządzenie',
  ],
  aktywność: [
    'Lekarz zalecił mi więcej ___ fizycznej: spacery, rower i basen.',
    'aktywności | pracy | wiedzy',
  ],
  czynnik: ['Stres to jeden z ___, które pogarszają sen.', 'czynników | leków | napojów'],
  korona: ['W bajce król chodzi w złotej ___ na głowie.', 'koronie | ramie | karecie'],
  górny: [
    'Słoik stoi na ___ półce, więc nie dosięgnę go bez krzesła.',
    'górnej | dolnej | najniższej',
  ],
  dopuścić: [
    'Bez badań lekarskich nie mogą cię ___ do pracy.',
    'dopuścić | przyzwyczaić | namówić',
  ],
  przysłać: ['Nie mam twojego adresu, więc ___ mi go sms-em.', 'przyślij | podpisz | przeczytaj'],
  suchy: ['Pranie wisi od rana na słońcu, więc jest już całkiem ___.', 'suche | mokre | brudne'],
  placówka: [
    'Bank zamknął ___ na naszej ulicy i teraz do okienka jadę dwa przystanki.',
    'placówkę | aptekę | szkołę',
  ],
};

export const signs: Record<string, Sign> = {
  utwór: 'mdi:archive-music',
  biblia: 'mdi:book-cross',
  siedzenie: 'mdi:car-seat',
  klimat: 'mdi:sun-wireless',
  centrala: 'mdi:phone-dial',
  poprawka: 'mdi:eraser',
  wampir: 'mdi:bat',
  kostka: 'mdi:octahedron',
  starożytny: 'mdi:pyramid',
  rzut: 'mdi:handball',
  słynny: 'mdi:star-four-points-box',
  cykl: 'mdi:sync-circle',
  rozwalić: 'mdi:axe',
  parking: 'mdi:parking',
  wzgórze: 'mdi:image-filter-hdr',
  funkcjonować: 'mdi:cog-play',
  zjawisko: 'mdi:aurora',
  dopuścić: 'mdi:boom-gate-arrow-up',
  przysłać: 'mdi:send-circle',
  suchy: 'mdi:tumble-dryer',
};
