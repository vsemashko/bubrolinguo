import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'alfa',
    'альфа',
    'alpha',
    'Nasz jamnik uważa się za samca *alfa*, dopóki ktoś nie włączy odkurzacza.'
  ),
  verb(
    'zapowiadać',
    'объявлять, предвещать',
    'to announce, to forecast',
    'Radio *zapowiada* ocieplenie, więc pan Rudek na wszelki wypadek wyjął grubszy sweter.',
    { like: ['ogłosić', 'prognoza'], pair: 'zapowiedzieć' }
  ),
  noun(
    'dział',
    'отдел, раздел',
    'a department, a section',
    'W naszym *dziale* wszyscy piją herbatę, tylko czajnik jest jeden.',
    { like: ['oddział', 'sekcja', 'wydział', 'departament', 'stoisko', 'podział'] }
  ),
  noun(
    'zapalenie',
    'воспаление',
    'an inflammation',
    'Lekarka posłuchała, jak oddycham, i wykluczyła *zapalenie* płuc.',
    { also: ['stan zapalny'] }
  ),
  noun(
    'prokuratura',
    'прокуратура',
    'a prosecutor’s office',
    '*Prokuratura* bada sprawę i na razie jej nie komentuje.'
  ),
  noun(
    'stadion',
    'стадион',
    'a stadium',
    'Bociana ćwiczy arie tak głośno, że słychać ją chyba aż na *stadionie*.',
    { like: ['boisko'] }
  ),
  other(
    'agresywny',
    'агрессивный',
    'aggressive',
    'Gęś u cioci jest tak *agresywna*, że listonosz wrzuca listy przez płot.',
    { like: ['brutalny', 'złośliwy'] }
  ),
  other(
    'niedobrze',
    'нехорошо, тошнит',
    'not good, sick',
    '*Niedobrze*: goście będą za godzinę, a ciasto wciąż jest płynne.',
    { also: ['źle'], like: ['chory'] }
  ),
  noun(
    'bestia',
    'зверь, чудовище',
    'a beast',
    'Ta *bestia*, która w nocy drapała w drzwi, waży dwa kilo i głośno mruczy.',
    { also: ['potwór'] }
  ),
  verb(
    'uświadomić',
    'дать понять, осознать',
    'to make someone realise',
    'Dopiero waga bagażu *uświadomiła* mi, że spakowałam pięć par butów.',
    { like: ['wyjaśnić', 'rozumieć'] }
  ),
  noun(
    'trudność',
    'трудность',
    'a difficulty',
    'Największą *trudność* sprawia mi wstawanie, reszta dnia jest prosta.',
    { like: ['przeszkoda', 'wyzwanie', 'problem', 'kłopot'] }
  ),
  noun(
    'naczynie',
    'посуда, сосуд',
    'a dish, a vessel',
    'Brudne *naczynia* czekają w zlewie na kogoś o silnej woli.',
    { like: ['danie'] }
  ),
  noun(
    'ciastko',
    'пирожное, печенька',
    'a pastry, a biscuit',
    'Do kawy dostaliśmy jedno *ciastko*, a jest nas dwoje.',
    { also: ['ciasteczko'], like: ['deser'] }
  ),
  noun(
    'poranek',
    'утро',
    'a morning',
    'W niedzielny *poranek* pan Rudek marzy o ciszy, a ktoś piętro wyżej skręca szafę.',
    { also: ['rano', 'ranek'], like: ['świt', 'ranek', 'ranny'] }
  ),
  noun(
    'jesień',
    'осень',
    'autumn',
    '*Jesienią* park jest żółty i piękny, a moje buty codziennie mokre.'
  ),
  noun(
    'dawka',
    'доза',
    'a dose',
    '*Dawka* kawy, jakiej potrzebuję w poniedziałek, nie mieści się w kubku.',
    { like: ['porcja'] }
  ),
  other(
    'aktualnie',
    'в настоящее время',
    'currently',
    '*Aktualnie* nie mogę rozmawiać, bo mam w ustach całego pieroga.',
    { also: ['obecnie', 'teraz'], like: ['na razie', 'tymczasem', 'obecnie'] }
  ),
  other(
    'mile',
    'приятно, мило',
    'pleasantly',
    'Byłem *mile* zaskoczony: pani w urzędzie pamiętała moje nazwisko.',
    { also: ['miło', 'przyjemnie'], like: ['miło'] }
  ),
  other(
    'brutalny',
    'жестокий, грубый',
    'brutal, rough',
    'Ten film jest zbyt *brutalny* dla dzieci, więc włączyliśmy bajkę.',
    { like: ['agresywny', 'okrutny', 'szorstki'] }
  ),
  noun(
    'niepodległość',
    'независимость',
    'independence',
    'Polska odzyskała *niepodległość* w 1918 roku.',
    { like: ['wolność'] }
  ),
  noun(
    'pożyczka',
    'заём, ссуда',
    'a loan',
    '*Pożyczka* od brata nie ma odsetek, za to ma pytania przy każdym obiedzie.',
    { like: ['kredyt', 'dług'] }
  ),
  noun(
    'płacz',
    'плач',
    'crying',
    'Przez ścianę słychać *płacz* niemowlęcia i kołysankę, trochę fałszywą.'
  ),
  other(
    'biologiczny',
    'биологический',
    'biological',
    'Mój zegar *biologiczny* twierdzi, że sobota zaczyna się w południe.'
  ),
  other(
    'kredytowy',
    'кредитный',
    'credit',
    'Kartą *kredytową* płaci się bez bólu, a potem przychodzi wyciąg.'
  ),
  noun(
    'odcisk',
    'отпечаток; мозоль',
    'a print; a corn',
    'Na ekranie zostały *odciski* palców i chyba trochę dżemu.',
    { like: ['ślad', 'wydrukować'] }
  ),
  noun(
    'negocjacje',
    'переговоры',
    'negotiations',
    '*Negocjacje* z dzieckiem w sprawie mycia zębów trwały do dziewiątej.',
    { like: ['rozmowa'] }
  ),
  verb(
    'rozdawać',
    'раздавать',
    'to hand out',
    'Przed sklepem *rozdają* próbki sera, więc nagle wszyscy mają tędy po drodze.',
    { like: ['podzielić'], pair: 'rozdać' }
  ),
  noun(
    'potwierdzenie',
    'подтверждение',
    'a confirmation',
    'Bez *potwierdzenia* przelewu pani w okienku nie uwierzy ani jednemu słowu.',
    { like: ['zaświadczenie', 'dowód'] }
  ),
  verb(
    'narazić',
    'подвергнуть риску',
    'to expose to risk',
    'Nie chcę *narażać* sąsiadów na hałas, więc wiercę tylko w południe.',
    { like: ['ryzykować'], pair: 'narażać' }
  ),
  noun(
    'protokół',
    'протокол',
    'a report, minutes',
    'Z zebrania wspólnoty powstał *protokół*: trzy strony o jednej żarówce.',
    { like: ['notatka', 'raport', 'zgłosić', 'relacja'] }
  ),
  verb(
    'zrzucić',
    'сбросить, уронить сверху',
    'to drop, to throw off',
    'Wiatr *zrzucił* z balkonu moje pranie prosto na głowę pana Rudka.',
    { like: ['upuścić', 'spadek', 'paść'] }
  ),
  noun(
    'filozofia',
    'философия',
    'philosophy',
    'Moja *filozofia* sprzątania jest prosta: czego nie widać, to nie istnieje.'
  ),
  noun(
    'troska',
    'забота',
    'care, concern',
    'Babcia z *troską* pyta, czy coś jadłem, już trzeci raz w ciągu godziny.',
    { like: ['niepokój', 'opieka', 'dotyczyć'] }
  ),
  noun('wódka', 'водка', 'vodka', 'Do ciasta na faworki Szarlotka dodaje łyżkę *wódki*.'),
  noun(
    'imigrant',
    'иммигрант',
    'an immigrant',
    'W naszym bloku mieszka *imigrant* z Wietnamu, który świetnie mówi po polsku.',
    { like: ['cudzoziemiec'] }
  ),
  other(
    'przypadkowy',
    'случайный',
    'accidental, random',
    '*Przypadkowy* przechodzień wskazał nam drogę, niestety w złą stronę.'
  ),
  verb(
    'komentować',
    'комментировать',
    'to comment on',
    'Nie *komentuj* mojej fryzury, dopóki nie wyschnie.',
    { pair: 'skomentować' }
  ),
  noun(
    'poprawa',
    'улучшение',
    'an improvement',
    'W prognozie widać *poprawę* pogody, niestety od dnia po urlopie.',
    { like: ['postęp'] }
  ),
  noun(
    'rejestr',
    'реестр; регистр голоса',
    'a register',
    'Urzędniczka wpisała moją firmę do *rejestru* i życzyła mi powodzenia.',
    { like: ['lista', 'księga'] }
  ),
  noun(
    'mówienie',
    'говорение, речь',
    'speaking',
    '*Mówienie* po polsku idzie mi coraz lepiej, zwłaszcza gdy nikt nie słucha.',
    { like: ['rozmowa', 'mowa'] }
  ),
  noun('orzeł', 'орёл', 'an eagle', 'Na monecie wypadł *orzeł*, więc to ja dziś zmywam.'),
  other(
    'koniecznie',
    'обязательно, непременно',
    'be sure to',
    'Musisz *koniecznie* spróbować tego sernika, zanim zrobi to ktoś inny.',
    { also: ['obowiązkowo'], like: ['na pewno'] }
  ),
  noun(
    'jaskinia',
    'пещера',
    'a cave',
    'W tej *jaskini* mieszkają nietoperze, więc przewodnik mówi szeptem.',
    { also: ['grota'] }
  ),
  other(
    'głupio',
    'глупо; неловко',
    'stupidly; awkward',
    '*Głupio* mi: szukałam telefonu i świeciłam sobie telefonem.',
    { also: ['niezręcznie'], like: ['wstyd'] }
  ),
  other(
    'grecki',
    'греческий',
    'Greek',
    'Na obiad robię sałatkę *grecką*, bo nic w niej nie trzeba gotować.'
  ),
  noun(
    'debata',
    'дебаты',
    'a debate',
    'O kolorze ścian na klatce odbyła się *debata*, która trwała trzy wieczory.',
    { like: ['dyskusja', 'rozmowa', 'spór'] }
  ),
  noun(
    'oskarżony',
    'обвиняемый, подсудимый',
    'the accused',
    '*Oskarżony* twierdzi, że w tym czasie był u dentysty.',
    { like: ['podejrzany'] }
  ),
  other(
    'beznadziejny',
    'безнадёжный; ужасный',
    'hopeless, awful',
    'Mam *beznadziejną* pamięć do imion, więc do wszystkich mówię „hej”.',
    { also: ['fatalny'], like: ['okropny', 'straszny'] }
  ),
  noun(
    'transakcja',
    'сделка, операция',
    'a transaction',
    'Bank zatrzymał *transakcję*, bo uznał, że osiem par butów to nie w moim stylu.',
    { like: ['umowa', 'interes', 'operacja'] }
  ),
  other(
    'profesjonalny',
    'профессиональный',
    'professional',
    'Dzejson ma *profesjonalną* suszarkę, głośną jak mały samolot.',
    { also: ['fachowy'], like: ['zawodowy'] }
  ),
  noun(
    'przysługa',
    'услуга, одолжение',
    'a favour',
    'Zrób mi małą *przysługę* i przechowaj przez weekend moje trzy fikusy.',
    { like: ['usługa', 'prośba'] }
  ),
  noun(
    'opiekun',
    'сопровождающий, опекун',
    'a carer, a guardian',
    'Dzieci poniżej siedmiu lat wchodzą na basen tylko z *opiekunem*.'
  ),
  noun(
    'komiks',
    'комикс',
    'a comic',
    'Dzejson twierdzi, że *komiks* o fryzjerze w pelerynie to literatura fachowa.'
  ),
  other(
    'indywidualny',
    'индивидуальный',
    'individual',
    'Chodzę na *indywidualne* lekcje: tylko ja, nauczycielka i jej pies.',
    { like: ['osobisty', 'prywatny', 'pojedynczy', 'jednostka'] }
  ),
  noun(
    'prywatność',
    'приватность, личное пространство',
    'privacy',
    'W małym mieszkaniu *prywatność* kończy się tam, gdzie pies otwiera drzwi łazienki.'
  ),
  noun('dym', 'дым', 'smoke', 'Z komina idzie *dym*, więc sąsiedzi wreszcie rozpalili w piecu.', {
    like: ['palić'],
  }),
  other(
    'moralny',
    'моральный, нравственный',
    'moral',
    'Mam *moralny* dylemat: zostało jedno ciastko i nikt nie patrzy.'
  ),
  noun(
    'potencjał',
    'потенциал',
    'potential',
    '„Ta kawalerka ma *potencjał*” – mówi pośrednik i zasłania plamę na ścianie.',
    { like: ['możliwość', 'potencjalny'] }
  ),
  other(
    'zgodny',
    'соответствующий; дружный',
    'in line with; harmonious',
    'Rodzeństwo było wyjątkowo *zgodne*: nikt nie chciał zmywać.'
  ),
  noun(
    'priorytet',
    'приоритет',
    'a priority',
    'Dziś moim *priorytetem* jest kanapa, reszta może poczekać.',
    { like: ['cel'] }
  ),
  noun(
    'panika',
    'паника',
    'panic',
    'Nie mogłam znaleźć kluczy i już rosła *panika*, gdy coś brzęknęło w kieszeni.',
    { like: ['strach', 'niepokój'] }
  ),
  noun(
    'zakupy',
    'покупки',
    'shopping',
    'Wyszłam po chleb, a wróciłam z *zakupami* za dwieście złotych i bez chleba.',
    { like: ['zakup', 'handlowy'] }
  ),
  noun(
    'kostium',
    'костюм (карнавальный, купальный)',
    'a costume',
    '*Kostium* królowej leży na Bocianie idealnie, tylko korona nie mieści się w drzwiach.',
    { like: ['przebranie', 'garnitur', 'strój'] }
  ),
  other(
    'pokojowy',
    'мирный; комнатный',
    'peaceful; indoor',
    '*Pokojowe* rozwiązanie sporu o pilota: dziś ja, jutro też ja.'
  ),
  other(
    'dowolny',
    'любой, на выбор',
    'any you like',
    'Przepis mówi: dodaj *dowolne* owoce. Dodałem ogórka, bo to też owoc.',
    { also: ['jakikolwiek', 'każdy'], like: ['wszelki', 'jakikolwiek'] }
  ),
  other(
    'wygodnie',
    'удобно',
    'comfortably',
    'Tu mi *wygodnie* i nigdzie nie idę, proszę mnie omijać odkurzaczem.'
  ),
  other(
    'wzajemnie',
    'взаимно, и вам того же',
    'mutually; same to you',
    '– Smacznego! – *Wzajemnie*, choć u mnie to tylko sucha bułka.',
    { also: ['nawzajem'] }
  ),
  noun(
    'mechanizm',
    'механизм',
    'a mechanism',
    '*Mechanizm* starego zegara działa do dziś, tylko spóźnia się z godnością.',
    { like: ['urządzenie', 'maszyna'] }
  ),
  noun(
    'oszustwo',
    'обман, мошенничество',
    'a fraud, a cheat',
    'Sms o niedopłacie za paczkę to często *oszustwo*, więc nie klikaj w link.',
    { like: ['kłamstwo', 'przestępstwo', 'oszukać'] }
  ),
  noun(
    'mit',
    'миф',
    'a myth',
    'Porządek na moim biurku to *mit*: wszyscy słyszeli, nikt nie widział.',
    { like: ['legenda'] }
  ),
  other(
    'końcowy',
    'конечный, итоговый',
    'final',
    'Do egzaminu *końcowego* został tydzień, a do paniki pięć minut.',
    { also: ['ostatni'], like: ['ostateczny', 'finał'] }
  ),
];

export const gaps: Record<string, Gap> = {
  alfa: ['Teodor zna rozkład jazdy od ___ do omegi, łącznie ze świętami.', 'alfy | gammy | delty'],
  zapowiadać: [
    'Synoptycy ___ na weekend upały, więc wyciągamy z piwnicy wentylator.',
    'zapowiadają | odwołują | żegnają',
  ],
  dział: [
    'Reklamację proszę zgłosić w ___ obsługi klienta, na drugim piętrze.',
    'dziale | przedziale | rozdziale',
  ],
  zapalenie: [
    'Lekarz przepisał antybiotyk i po kilku dniach ___ ucha minęło.',
    'zapalenie | uczulenie | złamanie',
  ],
  prokuratura: [
    '___ oskarżyła go o oszustwo, ale sąd uznał, że jest niewinny.',
    'Prokuratura | Obrona | Umowa',
  ],
  stadion: [
    'Czterdzieści tysięcy kibiców oglądało mecz na ___ w naszym mieście.',
    'stadionie | basenie | siłowni',
  ],
  agresywny: ['Nie głaszcz tego psa, bo bywa ___ i potrafi ugryźć.', 'agresywny | senny | zabawny'],
  niedobrze: [
    'Po trzeciej jeździe na karuzeli jest mi ___ i kręci mi się w głowie.',
    'niedobrze | wygodnie | przytulnie',
  ],
  bestia: [
    'W piwnicy coś warczało jak groźna ___, a to była tylko stara zamrażarka.',
    'bestia | kura | pszczoła',
  ],
  uświadomić: [
    'Dopiero pusta lodówka ___ mi, że od tygodnia nie robię zakupów.',
    'uświadomiła | obiecała | pozwoliła',
  ],
  trudność: [
    'Słoik był tak mocno zakręcony, że otworzyłam go z ___ i do teraz bolą mnie ręce.',
    'trudnością | łatwością | przyjemnością',
  ],
  naczynie: [
    'Po obiedzie ktoś musi pozmywać ___, inaczej do kolacji nie będzie czystych talerzy.',
    'naczynia | dywany | okna',
  ],
  ciastko: ['Do kawy zamówiłam ___ z kremem i malinami.', 'ciastko | mięso | masło'],
  poranek: [
    'Sobotni ___ zaczynam od kawy w łóżku, zanim reszta domu się obudzi.',
    'poranek | zmierzch | zachód',
  ],
  jesień: ['Liście żółkną i spadają z drzew: przyszła ___.', 'jesień | wiosna | odwilż'],
  dawka: [
    'Przed podaniem leku sprawdź w ulotce, jaka ___ jest odpowiednia dla dziecka.',
    'dawka | opłata | zniżka',
  ],
  aktualnie: [
    'Numer, pod który pan dzwoni, jest ___ niedostępny, proszę spróbować za chwilę.',
    'aktualnie | wiecznie | zawsze',
  ],
  mile: [
    'Goście z dziećmi są u nas zawsze ___ widziani, nawet jeśli dzieci rysują po ścianach.',
    'mile | krzywo | rzadko',
  ],
  brutalny: [
    'To była ___ gra: sędzia pokazał aż trzy czerwone kartki za faule.',
    'brutalna | grzeczna | spokojna',
  ],
  niepodległość: [
    'Jedenastego listopada Polacy obchodzą Święto ___.',
    'Niepodległości | Pracy | Konstytucji',
  ],
  pożyczka: [
    'Na remont łazienki wzięliśmy w banku ___, którą będziemy spłacać przez dwa lata.',
    'pożyczkę | zniżkę | premię',
  ],
  płacz: ['Dziecko zgubiło ulubionego misia i wybuchnęło ___.', 'płaczem | śmiechem | śpiewem'],
  biologiczny: [
    'Po powrocie z Japonii mój zegar ___ zupełnie zwariował: o trzeciej w nocy jem śniadanie.',
    'biologiczny | słoneczny | piaskowy',
  ],
  kredytowy: [
    'Bank sprawdził moją zdolność ___ i uznał, że na pałac jeszcze mnie nie stać.',
    'kredytową | językową | ruchową',
  ],
  odcisk: [
    'Kiedy składałam wniosek o paszport, urzędnik pobrał ode mnie ___ palców.',
    'odciski | paznokcie | rysunki',
  ],
  negocjacje: [
    '___ w sprawie ceny auta trwały dwie godziny, w końcu sprzedawca opuścił tysiąc złotych.',
    'Negocjacje | Zawody | Wakacje',
  ],
  rozdawać: [
    'Chłopak przed pizzerią ___ przechodniom ulotki, aż mu się skończyły.',
    'rozdawał | czytał | tłumaczył',
  ],
  potwierdzenie: [
    'Po zapłaceniu dostałem mailem ___ rezerwacji, więc mogę spokojnie pakować walizkę.',
    'potwierdzenie | odwołanie | wypowiedzenie',
  ],
  narazić: [
    'Nie wchodź na cienki lód, bo ___ się na zimną kąpiel.',
    'narażasz | obrażasz | gniewasz',
  ],
  protokół: [
    'Po stłuczce policjant spisał ___ i dał nam go do podpisania.',
    'protokół | przepis | rozkład',
  ],
  zrzucić: ['Uważaj z tym łokciem, żeby nie ___ wazonu z parapetu.', 'zrzucić | podlać | wytrzeć'],
  filozofia: [
    'Na zajęciach z ___ czytamy Platona i kłócimy się o to, czym jest prawda.',
    'filozofii | geografii | chemii',
  ],
  troska: ['Mama dzwoni codziennie z ___ o moje zdrowie.', 'troski | radości | nudy'],
  wódka: ['Tradycyjną polską ___ robi się z żyta albo z ziemniaków.', 'wódkę | herbatę | śmietanę'],
  imigrant: [
    'On nie przyjechał tu na urlop, tylko na stałe: to ___.',
    'imigrant | turysta | wczasowicz',
  ],
  przypadkowy: [
    'Nie umawialiśmy się, to było ___ spotkanie na przystanku.',
    'przypadkowe | zaplanowane | służbowe',
  ],
  komentować: [
    'Mecze w naszym radiu od lat ___ ten sam dziennikarz i opisuje każde podanie.',
    'komentuje | ogląda | wygrywa',
  ],
  poprawa: [
    'Po miesiącu ćwiczeń widać dużą ___: mówię szybciej i mniej się mylę.',
    'poprawę | stratę | przerwę',
  ],
  rejestr: [
    'Każda spółka z o.o. musi być wpisana do ___ przedsiębiorców.',
    'rejestru | rozkładu | podręcznika',
  ],
  mówienie: [
    'Na egzaminie z polskiego jest też ___, czyli rozmowa z komisją.',
    'mówienie | pisanie | czytanie',
  ],
  orzeł: ['Rzucamy monetą: ___ czy reszka?', 'orzeł | bocian | gołąb'],
  koniecznie: [
    'Jak będziesz w Toruniu, ___ kup pierniki, bo inaczej babcia ci nie wybaczy.',
    'koniecznie | niechętnie | rzadko',
  ],
  jaskinia: [
    'W głębi ___ było zimno i ciemno, a z góry zwisały stalaktyty.',
    'jaskini | kawiarni | łazienki',
  ],
  głupio: [
    'Zapomniałem o urodzinach przyjaciela i teraz jest mi ___.',
    'głupio | wygodnie | wesoło',
  ],
  grecki: [
    'Do sałatki ___ daję pomidory, ogórka, oliwki i ser feta.',
    'greckiej | jarzynowej | owocowej',
  ],
  debata: [
    'W telewizji trwa ___: dwoje gości spiera się o przyszłość miast.',
    'debata | prognoza | reklama',
  ],
  oskarżony: [
    'Sędzia zapytał ___, czy przyznaje się do winy.',
    'oskarżonego | świadka | dziennikarza',
  ],
  beznadziejny: [
    'Film był ___: połowa sali wyszła przed końcem.',
    'beznadziejny | doskonały | wspaniały',
  ],
  transakcja: [
    'Przyłożyłem kartę, terminal zapiszczał i pokazał napis: „___ odrzucona”.',
    'Transakcja | Reklamacja | Rekrutacja',
  ],
  profesjonalny: [
    'Zdjęcia wyglądają jak z drogiego magazynu: od razu widać ___ robotę.',
    'profesjonalną | amatorską | dziecinną',
  ],
  przysługa: [
    'Cały urlop podlewałaś mi kwiaty, więc jestem ci winna ___.',
    'przysługę | odmowę | reklamację',
  ],
  opiekun: [
    'Na wycieczkę jedzie trzydzieścioro dzieci, a z nimi dwóch ___, żeby nikt się nie zgubił.',
    'opiekunów | turystów | widzów',
  ],
  komiks: [
    'Ten ___ ma mało tekstu i dużo rysunków z dymkami, więc nawet ja daję radę po polsku.',
    'komiks | wiersz | wywiad',
  ],
  indywidualny: [
    'To nie są zajęcia w grupie, tylko lekcje ___: jeden uczeń i jeden nauczyciel.',
    'indywidualne | wspólne | masowe',
  ],
  prywatność: [
    'Strona prosi o zgodę na ciasteczka i zapewnia, że szanuje naszą ___.',
    'prywatność | wymowę | kondycję',
  ],
  dym: [
    'Spaliłam naleśniki i teraz w całej kuchni jest ___, trzeba otworzyć okna.',
    'dym | kurz | mróz',
  ],
  moralny: [
    'Żadne przepisy nie każą mi nosić sąsiadce zakupów, ale czuję ___ obowiązek.',
    'moralny | prawny | służbowy',
  ],
  potencjał: [
    'Trener mówi, że ten młody bramkarz ma ogromny ___ i za rok może grać w kadrze.',
    'potencjał | pech | dług',
  ],
  zgodny: [
    'Ten opis nie jest ___ z prawdą: mieszkanie „blisko centrum” leży godzinę za miastem.',
    'zgodny | szczery | wierny',
  ],
  priorytet: [
    'Firma ma teraz nowy ___: najpierw bezpieczeństwo, a dopiero potem zysk.',
    'priorytet | paragon | procent',
  ],
  panika: [
    'Kiedy ktoś krzyknął „pożar”, w kinie wybuchła ___ i wszyscy pobiegli do wyjścia.',
    'panika | nuda | cisza',
  ],
  zakupy: [
    'W sobotę jedziemy do marketu i robimy ___ na cały tydzień.',
    'zakupy | notatki | zdjęcia',
  ],
  kostium: [
    'Na bal przebierańców uszyłam synowi ___ smoka z długim ogonem.',
    'kostium | guzik | pasek',
  ],
  pokojowy: [
    'Sąsiedzi zakończyli spór o płot w sposób ___: bez krzyków i bez sądu.',
    'pokojowy | brutalny | agresywny',
  ],
  dowolny: [
    'Możesz wybrać ___ kolor ścian, właścicielowi mieszkania jest wszystko jedno.',
    'dowolny | jedyny | zakazany',
  ],
  wygodnie: ['Usiądź ___, bo to długa historia.', 'wygodnie | nerwowo | krótko'],
  wzajemnie: ['– Wesołych świąt! – Dziękuję, ___!', 'wzajemnie | niestety | przesadnie'],
  mechanizm: [
    'W zegarku zepsuł się ___: jedno małe kółko przestało się kręcić.',
    'mechanizm | pasek | ekran',
  ],
  oszustwo: [
    'Ktoś dzwoni „z banku” i prosi o kod BLIK? To na pewno ___!',
    'oszustwo | szczęście | zaproszenie',
  ],
  mit: [
    'To tylko ___, że jeż nosi jabłka na kolcach – naprawdę tego nie robi.',
    'mit | fakt | wniosek',
  ],
  końcowy: [
    'Nie wychodź jeszcze z kina: po napisach ___ jest dodatkowa scena.',
    'końcowych | początkowych | zbędnych',
  ],
};

export const signs: Record<string, Sign> = {
  ciastko: 'mdi:cookie-clock',
  biologiczny: 'mdi:bio',
  kredytowy: 'mdi:credit-card',
  zrzucić: 'mdi:basket-unfill',
  komentować: 'mdi:comment-bookmark',
  rejestr: 'mdi:phone-log',
  grecki: 'mdi:alphabet-greek',
  transakcja: 'mdi:contactless-payment',
  opiekun: 'mdi:human-male-girl',
  komiks: 'mdi:message-image',
  dym: 'mdi:smoke-detector',
  mechanizm: 'mdi:piston',
};
