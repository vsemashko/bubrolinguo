import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'nierówność',
    'неравенство',
    'inequality',
    'Autor artykułu pisze o *nierównościach* w dostępie do lekarzy: inaczej jest w mieście, inaczej na wsi.',
    { like: ['różnica', 'dyskryminacja'] }
  ),
  noun(
    'tolerancja',
    'терпимость, толерантность',
    'tolerance',
    '*Tolerancja* zaczyna się wtedy, gdy ktoś myśli inaczej niż ja, a ja mimo to słucham do końca.',
    { like: ['szacunek', 'zrozumienie'] }
  ),
  noun(
    'uprzedzenie',
    'предубеждение, предвзятость',
    'a prejudice',
    'Kiedy poznaliśmy się bliżej, wszystkie *uprzedzenia* zniknęły i zostały tylko wspólne żarty.',
    { like: ['stereotyp'] }
  ),
  noun(
    'stereotyp',
    'стереотип',
    'a stereotype',
    '*Stereotyp* mówi, że śpiewaczki krzyczą. Bociana szeptem prosi, żeby w to nie wierzyć.',
    { like: ['uprzedzenie'] }
  ),
  noun(
    'samotność',
    'одиночество',
    'loneliness, being alone',
    'Starsza pani zapisała się na kurs tańca, bo *samotność* dokuczała jej bardziej niż kolano.'
  ),
  noun(
    'uzależnienie',
    'зависимость, пристрастие',
    'an addiction',
    '*Uzależnienie* to choroba, którą można leczyć, także na NFZ.',
    { also: ['nałóg'], like: ['nawyk'] }
  ),
  noun(
    'migracja',
    'миграция, переселение',
    'migration',
    '*Migracja* ze wsi do miast w dziewiętnastym wieku zmieniła Łódź nie do poznania.',
    { like: ['przeprowadzka'] }
  ),
  noun(
    'wolontariat',
    'волонтёрство',
    'volunteering',
    'W ramach *wolontariatu* czytam dzieciom bajki na dobranoc. Zawsze zasypiam pierwsza.',
    { like: ['dobroczynność'] }
  ),
  noun(
    'dobroczynność',
    'благотворительность',
    'charity, charitable giving',
    'Dochód z loterii idzie na *dobroczynność*, a główną nagrodą jest słoik ogórków od dyrektora.',
    {
      also: ['filantropia', 'działalność charytatywna'],
      like: ['wolontariat', 'pomoc', 'fundacja'],
    }
  ),
  noun(
    'globalizacja',
    'глобализация',
    'globalisation',
    'Dzięki *globalizacji* tę samą kawę wypijesz w Tokio, w Paryżu i na dworcu w Kutnie.'
  ),
  noun(
    'konsumpcjonizm',
    'потребительство, культ вещей',
    'consumerism',
    'Pisałem pracę o *konsumpcjonizmie*, ale przerwałem, bo zaczęła się wyprzedaż.'
  ),
  noun(
    'wykluczenie',
    'изоляция, исключённость из общества',
    'exclusion (from society)',
    'Brak internetu oznacza dziś *wykluczenie*: bez sieci trudno załatwić wiele spraw.',
    { also: ['izolacja'] }
  ),
  noun(
    'wrażliwość',
    'чуткость, чувствительность',
    'sensitivity',
    'Dzejson ma wielkie ramiona i jeszcze większą *wrażliwość*: strzyże i słucha o rozstaniach.',
    { like: ['zrozumienie'] }
  ),
  noun(
    'dezinformacja',
    'дезинформация',
    'disinformation',
    'Radio ostrzega przed *dezinformacją* i prosi, żeby sprawdzać źródła.',
    { like: ['plotka', 'kłamstwo', 'oszustwo'] }
  ),
  noun(
    'ubóstwo',
    'нищета, бедность (официально)',
    'poverty (formal)',
    'Program pomaga rodzinom, które żyją w *ubóstwie* i nie mają pieniędzy na leki.',
    { also: ['nędza'], like: ['bieda'] }
  ),
  noun(
    'bezdomność',
    'бездомность',
    'homelessness',
    'Zimą miasto otwiera dodatkowe miejsca dla osób w kryzysie *bezdomności*.'
  ),
  noun(
    'mniejszość',
    'меньшинство',
    'a minority',
    'Ci, którzy lubią wstawać przed szóstą, są u nas w *mniejszości*. Należy do niej tylko budzik.'
  ),
  noun(
    'różnorodność',
    'разнообразие',
    'diversity, variety',
    'Nasza szafka z herbatą to wzór *różnorodności*: dwadzieścia smaków i ani jednej zwykłej.',
    { like: ['wybór', 'odmiana'] }
  ),
  noun(
    'równouprawnienie',
    'равноправие',
    'equal rights',
    'W naszym domu panuje pełne *równouprawnienie*: nikt nie lubi odkurzać.',
    { also: ['równe prawa'] }
  ),
  noun(
    'dyskryminacja',
    'дискриминация',
    'discrimination',
    'Niższa płaca za tę samą pracę tylko z powodu płci to *dyskryminacja*.'
  ),
  noun(
    'przepaść',
    'пропасть, огромный разрыв',
    'a gulf, a precipice',
    'Między tym, co planuję w niedzielę, a tym, co robię w poniedziałek, jest *przepaść*.',
    { like: ['różnica', 'nierówność', 'zginąć', 'zaginąć', 'zatoka'] }
  ),
  noun(
    'przełom',
    'перелом, прорыв (в событиях)',
    'a breakthrough, a turning point',
    'Nastąpił *przełom* w moich rozmowach z pralką: po trzech praniach sama otworzyła drzwiczki.',
    { also: ['punkt zwrotny'], like: ['zmiana', 'postęp', 'odkrycie', 'rewolucja'] }
  ),
  noun(
    'dostępność',
    'доступность, наличие',
    'accessibility, availability',
    'Sprawdziłam *dostępność* pokoi nad morzem. Zostało jedno miejsce, na ręczniku.'
  ),
  noun(
    'niepełnosprawność',
    'инвалидность',
    'a disability',
    'Nasze kino jest dostosowane do potrzeb osób z *niepełnosprawnościami*.'
  ),
  noun(
    'przywilej',
    'привилегия',
    'a privilege',
    'Pan Rudek uważa drzemkę po obiedzie za prawo człowieka, a nie za *przywilej*.',
    { like: ['prawo', 'korzyść'] }
  ),
  noun(
    'niedobór',
    'нехватка, дефицит',
    'a shortage, a deficiency',
    'Lekarka stwierdziła u mnie *niedobór* witaminy D i nadmiar seriali.',
    { also: ['deficyt', 'brak'], like: ['brak', 'brakować'] }
  ),
  noun(
    'obojętność',
    'равнодушие, безразличие',
    'indifference',
    'Kot przyjął mój powrót z urlopu z pełną *obojętnością*. Walizkę powitał serdeczniej.'
  ),
  noun(
    'przynależność',
    'принадлежность (к группе)',
    'belonging, membership',
    'Szalik w barwach klubu pokazuje *przynależność*, a w styczniu także rozsądek.',
    { also: ['członkostwo'] }
  ),
  other(
    'zrównoważony',
    'устойчивый, сбалансированный',
    'balanced, sustainable',
    'Moja dieta jest *zrównoważona*: w jednej ręce jabłko, w drugiej drożdżówka.',
    { like: ['trwały', 'rozsądny'] }
  ),
  other(
    'kontrowersyjny',
    'спорный, вызывающий споры',
    'controversial',
    'Pizza z ogórkiem kiszonym to w naszej rodzinie temat bardziej *kontrowersyjny* niż spadek.',
    { also: ['sporny'] }
  ),
  other(
    'narażony',
    'подверженный (риску), под угрозой',
    'exposed to, at risk of',
    'Parapet *narażony* na słońce, deszcz i gołębie trzeba malować co roku.',
    { like: ['wrażliwy'] }
  ),
  other(
    'skłonny',
    'склонный, готовый (на что-то)',
    'inclined, willing',
    'Pan Rudek jest *skłonny* wybaczyć hałas, pod warunkiem że robi go ekspres do kawy.',
    { also: ['chętny'], like: ['gotowy'] }
  ),
  other(
    'nadmierny',
    'чрезмерный',
    'excessive',
    '*Nadmierny* pośpiech to ostatnia rzecz, o którą można podejrzewać naszą windę.',
    { like: ['zbędny'] }
  ),
  other(
    'nieunikniony',
    'неизбежный',
    'inevitable, unavoidable',
    'Poniedziałek jest *nieunikniony*, ale co tydzień udaję, że mnie zaskoczył.',
    { also: ['nieuchronny'], like: ['pewny', 'konieczny'] }
  ),
  other(
    'korzystny',
    'выгодный, благоприятный',
    'favourable, advantageous',
    'To *korzystna* zamiana: ja oddałam mikser, a Szarlotka oddaje mi ciasta.',
    { also: ['opłacalny'], like: ['przydatny', 'dobry', 'atrakcyjny', 'pozytywny'] }
  ),
  other(
    'rozpowszechniony',
    'распространённый',
    'widespread, common',
    'Najbardziej *rozpowszechniony* sport w naszym bloku to bieganie za autobusem.',
    { also: ['powszechny'], like: ['zwykły', 'powszechny', 'popularny', 'znany', 'wspólny'] }
  ),
  other(
    'stopniowo',
    'постепенно',
    'gradually',
    'Do porannego biegania przyzwyczajam się *stopniowo*: na razie oglądam buty.',
    { like: ['krok po kroku', 'powoli'] }
  ),
  other(
    'stosunkowo',
    'относительно, сравнительно',
    'relatively, comparatively',
    'Narada była *stosunkowo* krótka: kolor ściany wybraliśmy jeszcze przed północą. Biały.',
    { also: ['względnie', 'relatywnie'], like: ['dość', 'dosyć', 'całkiem', 'raczej', 'odnośnie'] }
  ),
  other(
    'powszechnie',
    'повсеместно, всеми',
    'commonly, universally',
    '*Powszechnie* wiadomo, że „zaraz wracam” na drzwiach może oznaczać wtorek.',
    { like: ['wszędzie', 'zwykle', 'często', 'ogólnie', 'zazwyczaj'] }
  ),
  verb(
    'przyczynić się',
    'внести вклад, поспособствовать',
    'to contribute to',
    'Kiermasz ciast *przyczynił się* do remontu szkoły. Wszyscy jedli z poczucia obowiązku.',
    { like: ['sprzyjać', 'powodować', 'doprowadzić', 'pomóc', 'wspierać'], pair: 'przyczyniać się' }
  ),
  verb(
    'uwzględnić',
    'учесть',
    'to take into account, to allow for',
    'Teodor *uwzględnił* w planie wycieczki wszystko, nawet dziesięć minut na narzekanie.',
    { like: ['wziąć pod uwagę', 'zastanowić się', 'pamiętać'], pair: 'uwzględniać' }
  ),
  verb(
    'starzeć się',
    'стареть',
    'to age, to grow old',
    'Serial o wampirach ma jeden problem: bohaterowie się nie *starzeją*, a aktorzy tak.',
    { like: ['wiek'], pair: 'zestarzeć się' }
  ),
  verb(
    'przeciwdziałać',
    'противодействовать, предотвращать',
    'to counteract, to prevent',
    'Miasto *przeciwdziała* samotności seniorów: otwiera kluby i organizuje wspólne obiady.',
    { like: ['sprzeciwić się', 'zapobiec', 'walczyć'] }
  ),
  verb(
    'nadużywać',
    'злоупотреблять',
    'to abuse, to overuse',
    'Karolina *nadużywa* słowa „absolutnie”. Absolutnie się z tym nie zgadza.',
    { like: ['przesadzać', 'wykorzystać'], pair: 'nadużyć' }
  ),
  verb(
    'sprzyjać',
    'благоприятствовать, способствовать',
    'to favour, to be conducive to',
    'Pogoda *sprzyja* spacerom, więc wracam z pracy okrężną drogą, przez lodziarnię.',
    { like: ['przyczynić się', 'wspierać', 'pomóc', 'łaska', 'przysługa'] }
  ),
  verb(
    'sprzeciwić się',
    'воспротивиться, выступить против',
    'to oppose, to object to',
    'Zaproponowałam sałatkę zamiast tortu i cała rodzina *sprzeciwiła się*, zgodnie jak nigdy.',
    { like: ['przeciwdziałać', 'odmawiać', 'mieć coś przeciwko'], pair: 'sprzeciwiać się' }
  ),
  verb(
    'potępić',
    'осудить (морально)',
    'to condemn',
    'Gazety w całym kraju *potępiły* atak na dziennikarzy.',
    { like: ['krytykować', 'skazać'], pair: 'potępiać' }
  ),
];

export const gaps: Record<string, Gap> = {
  nierówność: [
    'Jedni uczniowie mają laptop i korepetycje, a inni nie mają nawet biurka. Nauczyciele mówią o rosnącej ___.',
    'nierówności | punktualności | pracowitości',
  ],
  tolerancja: [
    'Można się z kimś nie zgadzać i nadal go szanować. Właśnie na tym polega ___.',
    'tolerancja | zazdrość | dyskryminacja',
  ],
  uprzedzenie: [
    'Nie zna nikogo z tego miasta, ale twierdzi, że mieszkają tam sami niemili ludzie. To zwykłe ___.',
    'uprzedzenie | doświadczenie | współczucie',
  ],
  stereotyp: [
    'Nie każdy informatyk siedzi po nocach w piwnicy. To tylko ___: mój brat informatyk uczy tanga.',
    'stereotyp | wynalazek | kompromis',
  ],
  samotność: [
    'Po przeprowadzce nikogo tu nie znałem i wieczorami najbardziej dokuczała mi ___.',
    'samotność | popularność | przyjaźń',
  ],
  uzależnienie: [
    'Nie odkłada telefonu nawet w nocy, a bez internetu robi się nerwowy. Psycholog mówi, że to już ___.',
    'uzależnienie | przeziębienie | wykształcenie',
  ],
  migracja: [
    'Miliony ludzi przeniosły się wtedy ze wsi do miast. Książka dokładnie opisuje tę wielką ___.',
    'migrację | wyprzedaż | epidemię',
  ],
  wolontariat: [
    'Dwa razy w tygodniu robi zakupy starszym osobom i nie bierze za to ani grosza. To jego ___.',
    'wolontariat | zarobek | awans',
  ],
  dobroczynność: [
    'Szpital dostał nowe łóżka od kogoś, kto nie chciał podać nazwiska. Tak wygląda prawdziwa ___.',
    'dobroczynność | obojętność | konkurencja',
  ],
  globalizacja: [
    'Te same filmy, sklepy i buty na wszystkich kontynentach to jeden ze skutków ___.',
    'globalizacji | izolacji | rekrutacji',
  ],
  konsumpcjonizm: [
    'Szafa pęka, a my dalej kupujemy rzeczy, których nie potrzebujemy. To się nazywa ___.',
    'konsumpcjonizm | recykling | wolontariat',
  ],
  wykluczenie: [
    'Do wsi nie jeździ już żaden autobus ani pociąg. Dla osób bez samochodu oznacza to ___.',
    'wykluczenie | przyspieszenie | ułatwienie',
  ],
  wrażliwość: [
    'Zauważyła, że nowy kolega je obiad sam, i od razu się dosiadła. Cenię jej ___ na innych.',
    'wrażliwość | odporność | złość',
  ],
  dezinformacja: [
    'Ktoś celowo wysyła ludziom fałszywe komunikaty o braku wody. To nie pomyłka, tylko ___.',
    'dezinformacja | reklamacja | promocja',
  ],
  ubóstwo: [
    'Rodziny, których nie stać na jedzenie, leki i ogrzewanie, żyją w skrajnym ___.',
    'ubóstwie | luksusie | pośpiechu',
  ],
  bezdomność: [
    'Fundacja pomaga wyjść z ___: najpierw daje nocleg, a potem wsparcie w szukaniu pracy i mieszkania.',
    'bezdomności | nieśmiałości | rutyny',
  ],
  mniejszość: [
    'Z trzydziestu osób tylko cztery, w tym ja, chciały zebrania o siódmej. Byliśmy w wyraźnej ___.',
    'mniejszości | większości | przewadze',
  ],
  różnorodność: [
    'W jednym lesie naliczyliśmy sto gatunków roślin. Biolog był zachwycony taką ___.',
    'różnorodnością | monotonią | pustką',
  ],
  równouprawnienie: [
    'Kobiety chciały głosować i studiować tak samo jak mężczyźni. Walczyły o ___.',
    'równouprawnienie | zwolnienie | wyróżnienie',
  ],
  dyskryminacja: [
    'Nie dostała tej pracy tylko dlatego, że skończyła pięćdziesiąt lat. To ___, której zabrania prawo.',
    'dyskryminacja | przysługa | kradzież',
  ],
  przepaść: [
    'Dyrektor zarabia w jeden dzień tyle, ile pracownicy przez cały miesiąc. Dzieli ich ogromna ___.',
    'przepaść | zgoda | przyjaźń',
  ],
  przełom: [
    'Przez lata szukano leku na tę chorobę i wreszcie się udało. Naukowcy mówią o ___.',
    'przełomie | kryzysie | pechu',
  ],
  dostępność: [
    'Winda, podjazd i szerokie drzwi: w nowym urzędzie zadbano o ___ dla osób na wózkach.',
    'dostępność | zniżkę | rozrywkę',
  ],
  niepełnosprawność: [
    'Tańszy bilet dostaję na podstawie orzeczenia o ___, więc przy kontroli pokazuję ten dokument.',
    'niepełnosprawności | nieobecności | uprzejmości',
  ],
  przywilej: [
    'Najmłodszy wnuk ma u babci wyjątkowy ___: tylko jemu wolno jeść w łóżku.',
    'przywilej | zakaz | obowiązek',
  ],
  niedobór: [
    'Od maja nie padało i studnie są prawie puste. Z powodu ___ wody nie wolno podlewać ogródków.',
    'niedoboru | nadmiaru | zapachu',
  ],
  obojętność: [
    'Ktoś upadł na chodniku, a wszyscy szli dalej. Ta ___ bardzo mnie zasmuciła.',
    'obojętność | serdeczność | gościnność',
  ],
  przynależność: [
    'Po roku w chórze czuję, że to moi ludzie. Dobrze jest mieć takie poczucie ___.',
    'przynależności | samotności | winy',
  ],
  zrównoważony: [
    'Warzywa, kasza, trochę ryby, a czasem coś słodkiego. Tak wygląda ___ dieta.',
    'zrównoważona | jednostronna | płynna',
  ],
  kontrowersyjny: [
    'Nowy pomnik na rynku jest ___: połowa miasta go chwali, a druga połowa chce go zasłonić.',
    'kontrowersyjny | niewidoczny | nieznany',
  ],
  narażony: [
    'Kto cały dzień pracuje na dachu w słońcu, jest ___ na udar i musi pić dużo wody.',
    'narażony | odporny | obojętny',
  ],
  skłonny: [
    'Po obiedzie szef jest bardziej ___ do zgody, dlatego o urlop pytam dopiero po czternastej.',
    'skłonny | niezdolny | podobny',
  ],
  nadmierny: [
    'Dostał mandat za ___ prędkość: jechał osiemdziesiąt tam, gdzie wolno pięćdziesiąt.',
    'nadmierną | dozwoloną | minimalną',
  ],
  nieunikniony: [
    'Mieszkanie jest małe, a dzieci coraz większe. Przeprowadzka jest ___, pytanie tylko kiedy.',
    'nieunikniona | niemożliwa | zbędna',
  ],
  korzystny: [
    'Nowa umowa jest dla nas ___: płacimy mniej, a dostajemy więcej.',
    'korzystna | szkodliwa | obojętna',
  ],
  rozpowszechniony: [
    'Ten zwyczaj jest bardzo ___: prawie w każdym domu pod wigilijnym obrusem leży sianko.',
    'rozpowszechniony | nietypowy | zapomniany',
  ],
  stopniowo: [
    'Nie wchodź do zimnej wody od razu. Rób to ___: najpierw stopy, potem kolana, na końcu reszta.',
    'stopniowo | natychmiast | nagle',
  ],
  stosunkowo: [
    'To ___ młoda firma. Działa dopiero cztery lata, a jej najstarszy konkurent ponad sto.',
    'stosunkowo | niezbyt | dawniej',
  ],
  powszechnie: [
    'Telefonów używa się dziś ___: w szkole, w pracy, a nawet na szczycie góry.',
    'powszechnie | rzadko | niechętnie',
  ],
  'przyczynić się': [
    'Jasne lampy i nowe pasy ___ się do tego, że na tej ulicy jest mniej wypadków.',
    'przyczyniły | przyzwyczaiły | przygotowały',
  ],
  uwzględnić: [
    'Kierownik ___ moje wtorkowe lekcje polskiego: w nowym grafiku mam wolny każdy wtorek.',
    'uwzględnił | przeoczył | zlekceważył',
  ],
  'starzeć się': [
    'Na zdjęciu sprzed dwudziestu lat wygląda tak samo jak dziś. Ona chyba wcale się nie ___.',
    'starzeje | uczy | spóźnia',
  ],
  przeciwdziałać: [
    'Miasto sadzi drzewa i zbiera deszczówkę, żeby ___ suszy.',
    'przeciwdziałać | sprzyjać | ulegać',
  ],
  nadużywać: [
    'Lubi ostrą paprykę, ale tak jej ___, że nikt poza nią nie może zjeść tej zupy.',
    'nadużywa | unika | żałuje',
  ],
  sprzyjać: [
    'Cisza i dobre światło ___ nauce, dlatego przed egzaminem wyłączam telewizor i zapalam lampkę.',
    'sprzyjają | zagrażają | szkodzą',
  ],
  'sprzeciwić się': [
    'Rodzice stanowczo ___ się pomysłowi, żeby lekcje zaczynały się o szóstej rano. Uczniowie też.',
    'sprzeciwili | przyjrzeli | poddali',
  ],
  potępić: [
    'Autorka listu ostro ___ obrażanie ludzi w internecie i prosi o zwykłą uprzejmość.',
    'potępia | poleca | chwali',
  ],
};

export const signs: Record<string, Sign> = {
  nierówność: 'mdi:not-equal-variant',
  samotność: 'mdi:island-variant',
  uzależnienie: 'fa:smoking',
  migracja: 'fa:person-walking-luggage',
  wolontariat: 'mdi:hand-heart',
  dobroczynność: 'mdi:charity-search',
  globalizacja: 'fa:globe',
  konsumpcjonizm: 'fa:bag-shopping',
  wykluczenie: 'fa:users-slash',
  mniejszość: 'mdi:circle-slice-1',
  różnorodność: 'mdi:palette-swatch-variant',
  równouprawnienie: 'fa:venus-mars',
  przełom: 'mdi:lightbulb-on-90',
  dostępność: 'fa:universal-access',
  niepełnosprawność: 'fa:wheelchair',
  przywilej: 'fa:crown',
  niedobór: 'mdi:battery-low',
  obojętność: 'fa:face-meh-blank',
  przynależność: 'mdi:puzzle-heart',
  zrównoważony: 'fa:scale-balanced',
  korzystny: 'fa:thumbs-up',
  stopniowo: 'fa:stairs',
  'przyczynić się': 'mdi:puzzle-star',
  uwzględnić: 'fa:clipboard-check',
  'starzeć się': 'fa:person-cane',
  przeciwdziałać: 'mdi:shield-sword',
  nadużywać: 'fa:beer-mug-empty',
  'sprzeciwić się': 'fa:hand',
  potępić: 'fa:thumbs-down',
};
