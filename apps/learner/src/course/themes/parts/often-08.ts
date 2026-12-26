import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'choroba',
    'болезнь',
    'an illness, a disease',
    'Ta *choroba* nie jest groźna, ale trzeba tydzień zostać w domu.',
    { also: ['schorzenie'] }
  ),
  other(
    'były',
    'бывший',
    'former, ex-',
    'Mój *były* szef do dziś przysyła mi życzenia. Te same co roku.',
    { also: ['dawny'], like: ['dawny', 'poprzedni'] }
  ),
  noun(
    'nazwa',
    'название',
    'a name (of a thing)',
    'Ta zupa ma piękną *nazwę* i niestety smak szpinaku.',
    { like: ['tytuł', 'nazwać'] }
  ),
  verb(
    'podjąć',
    'принять (решение, меры)',
    'to take (a decision, steps)',
    '*Podjąłem* decyzję: wstaję o szóstej. Od poniedziałku. Któregoś.',
    { like: ['zaakceptować', 'trwać', 'wziąć', 'brać', 'zająć'], pair: 'podejmować' }
  ),
  other(
    'dawno',
    'давно',
    'long ago, for a long time',
    '*Dawno* się nie widzieliśmy. Wyglądasz tak samo, tylko masz psa.',
    { like: ['kiedyś'] }
  ),
  verb(
    'traktować',
    'обращаться с кем-то, относиться как',
    'to treat',
    'Szarlotka *traktuje* zakwas jak członka rodziny. Ma nawet imię.',
    { like: ['leczyć'], pair: 'potraktować' }
  ),
  other('wśród', 'среди', 'among', '*Wśród* skarpetek znalazłam pilota. Nie pytajcie.', {
    also: ['pośród'],
    like: ['między innymi', 'między', 'pomiędzy'],
  }),
  noun(
    'dzieciak',
    'ребёнок, пацан (разг.)',
    'a kid',
    '*Dzieciaki* obiecały siedzieć cicho. Siedzą, pod stołem, z farbami.',
    { also: ['dziecko', 'maluch'], like: ['dziecko', 'nastolatek', 'chłopiec'] }
  ),
  noun(
    'zwierzę',
    'животное',
    'an animal',
    'Kot nie uważa się za *zwierzę*, tylko za właściciela mieszkania.'
  ),
  verb(
    'posiadać',
    'обладать, иметь (офиц.)',
    'to possess, to own',
    'Czy *posiada* pan kartę stałego klienta? Nie, ale posiadam wielki głód.',
    { like: ['mieć', 'należeć', 'własny'] }
  ),
  noun(
    'kasa',
    'касса; бабки (разг.)',
    'a checkout; cash',
    'Przy *kasie* przypomniałam sobie, że torby zostały w domu. Wszystkie osiem.',
    { also: ['forsa', 'pieniądze'], like: ['okienko', 'kantor', 'gotówka', 'pieniądze'] }
  ),
  noun(
    'wersja',
    'версия, вариант',
    'a version',
    'To trzecia *wersja* tej historii i ryba jest już większa od łódki.',
    { like: ['odmiana'] }
  ),
  noun(
    'podstawa',
    'основа; подставка',
    'a basis; a base',
    '*Podstawa* dobrego dnia to kawa i to, że nikt nie dzwoni przed nią.',
    { like: ['powód', 'baza', 'zasada', 'grunt'] }
  ),
  noun(
    'skarb',
    'сокровище, клад',
    'a treasure',
    'Na strychu szukaliśmy *skarbu*, a znaleźliśmy rachunki sprzed trzydziestu lat.',
    { like: ['kochanie'] }
  ),
  other(
    'publiczny',
    'общественный, публичный',
    'public',
    'Biblioteka *publiczna* jest darmowa, płaci się tylko za roztargnienie.',
    { like: ['wspólny', 'państwowy', 'społeczny', 'publiczność'] }
  ),
  other(
    'angielski',
    'английский',
    'English',
    'Uczę się *angielskiego* z seriali, więc umiem głównie przepraszać i mdleć.',
    { like: ['brytyjski'] }
  ),
  noun(
    'zabawa',
    'игра, веселье; гулянка',
    'fun, play; a party',
    '*Zabawa* w chowanego skończyła się, gdy tata naprawdę zasnął w szafie.',
    { like: ['impreza', 'rozrywka', 'radość', 'gra', 'przyjęcie', 'bawić się', 'grać', 'odgrywać'] }
  ),
  noun(
    'auto',
    'машина, авто (разг.)',
    'a car',
    '*Auto* jest w świetnym stanie, tylko nie jeździ.',
    { also: ['samochód'], like: ['samochód', 'wóz', 'pojazd', 'maszyna', 'samochodowy'] }
  ),
  verb(
    'zaatakować',
    'напасть, атаковать',
    'to attack',
    'O trzeciej w nocy *zaatakował* mnie komar. Walka trwała do rana.',
    { like: ['napaść', 'uderzyć', 'atak', 'zamach'], pair: 'atakować' }
  ),
  verb(
    'zdarzyć się',
    'случиться, произойти',
    'to happen',
    'Czy *zdarzyło* ci się kiedyś wyjść z domu w dwóch różnych butach?',
    { also: ['wydarzyć się', 'stać się'], like: ['stać się', 'wydarzyć się'], pair: 'zdarzać się' }
  ),
  noun(
    'znak',
    'знак',
    'a sign, a mark',
    'Kot usiadł na walizce. To *znak*, że wyjazd trzeba przemyśleć.',
    { like: ['ślad', 'sygnał', 'symbol', 'podpisać', 'napis', 'tablica', 'ocena', 'zaznaczyć'] }
  ),
  noun(
    'duch',
    'дух; привидение',
    'a spirit; a ghost',
    'Na strychu coś stuka. Albo *duch*, albo Dzejson szuka hantli.',
    { like: ['nastrój', 'atmosfera'] }
  ),
  other(
    'dzisiejszy',
    'сегодняшний',
    'today’s',
    '*Dzisiejszy* obiad to wczorajszy obiad z nową nazwą.',
    { like: ['obecny', 'nowoczesny', 'współczesny', 'aktualny'] }
  ),
  other(
    'daleki',
    'далёкий, дальний',
    'far, distant',
    'To mój *daleki* kuzyn: widzimy się na weselach i udajemy, że pamiętamy imiona.',
    { like: ['o wiele', 'daleko'] }
  ),
  other(
    'drogi',
    'дорогой',
    'expensive; dear',
    '*Drogi* był ten tort, więc jemy go małymi łyżeczkami i z powagą.',
    { also: ['kosztowny'], like: ['cenny'] }
  ),
  noun(
    'pozycja',
    'позиция, положение',
    'a position',
    'W tej *pozycji* mogę leżeć do wieczora. W jodze nazywa się to chyba relaks.',
    { like: ['stanowisko', 'miejsce', 'położenie', 'sytuacja', 'postawa'] }
  ),
  noun(
    'forma',
    'форма (вид; тонус)',
    'a form, a shape',
    'Po świętach wracam do *formy*. Na razie to forma kulki.',
    { like: ['kształt', 'kondycja', 'postać', 'sposób', 'formularz', 'utworzyć'] }
  ),
  noun(
    'kwestia',
    'вопрос (дело, о котором речь)',
    'a matter, an issue',
    'Czy ananas pasuje do pizzy, to *kwestia*, której nie poruszamy przy stole.',
    { like: ['sprawa', 'problem', 'temat', 'pytanie', 'zależeć', 'wystawić', 'wydanie'] }
  ),
  noun(
    'para',
    'пара; пар',
    'a pair, a couple; steam',
    'Mam jedną *parę* eleganckich butów i oba są lewe.',
    { like: ['dwójka', 'parę'] }
  ),
  noun(
    'kawa',
    'кофе',
    'coffee',
    'Najpierw *kawa*, potem pytania. Po drugiej kawie nawet odpowiedzi.'
  ),
  verb(
    'przeprowadzić',
    'провести (опрос, опыт, разговор)',
    'to carry out, to conduct',
    'Muszę *przeprowadzić* z kotem poważną rozmowę o firankach.',
    {
      like: ['wykonać', 'prowadzić', 'spędzić', 'dokonać', 'zrealizować', 'postępowanie'],
      pair: 'przeprowadzać',
    }
  ),
  verb(
    'przyznać',
    'признать; присудить',
    'to admit; to award',
    'Muszę *przyznać*, że twoja zupa jest lepsza, niż wygląda.',
    { like: ['przyznać się', 'nadać', 'uznać', 'dopuścić'], pair: 'przyznawać' }
  ),
  other(
    'obok',
    'рядом, возле',
    'next to, nearby',
    'Usiadłem *obok* grzejnika i już mnie stąd nie ruszycie.',
    { also: ['koło', 'przy', 'niedaleko'], like: ['blisko', 'pomiędzy', 'przy'] }
  ),
  other(
    'czysty',
    'чистый',
    'clean; pure',
    '*Czyste* okna mam raz w roku i zwykle tego dnia pada.',
    { like: ['oczyścić'] }
  ),
  noun(
    'materiał',
    'материал; ткань',
    'material; fabric',
    'Z tego *materiału* miała być sukienka, a wyszły dwie poduszki.'
  ),
  noun(
    'okres',
    'период, срок',
    'a period',
    'To był *okres*, kiedy profesor jadł tylko pierogi. Trwał od studiów do wczoraj.',
    { like: ['czas', 'pora roku', 'wiek', 'etap', 'pora'] }
  ),
  verb(
    'wprowadzić',
    'ввести',
    'to introduce, to bring in',
    'Teodor *wprowadził* w domu grafik zmywania. Sam zmywa w tabelce.',
    { like: ['przedstawić', 'sprowadzić', 'wnieść'], pair: 'wprowadzać' }
  ),
  noun(
    'kapitan',
    'капитан',
    'a captain',
    '*Kapitan* drużyny przyszedł pierwszy, bo tylko on ma klucz do szatni.',
    { like: ['dowódca'] }
  ),
  noun(
    'las',
    'лес',
    'a forest, woods',
    'Poszliśmy do *lasu* na grzyby i przynieśliśmy piękny patyk.'
  ),
  verb(
    'zatrzymać',
    'остановить; оставить себе',
    'to stop; to keep',
    '*Zatrzymaj* resztę. Całe dwadzieścia groszy, nie szalej.',
    {
      like: [
        'zatrzymać się',
        'zostawić',
        'trzymać',
        'powstrzymać',
        'zachować',
        'przestać',
        'stanąć',
        'dotrzymać',
      ],
      pair: 'zatrzymywać',
    }
  ),
  noun(
    'podróż',
    'поездка, путешествие',
    'a journey, a trip',
    '*Podróż* minęła szybko, bo przespałam ją razem ze swoją stacją.',
    { like: ['wycieczka', 'wyjazd', 'wyprawa', 'potknąć się'] }
  ),
  noun(
    'krok',
    'шаг',
    'a step',
    'Do lodówki mam dwadzieścia *kroków*. Aplikacja liczy je jako sport.',
    { like: ['stopień', 'etap', 'ruch'] }
  ),
  other(
    'prywatny',
    'частный, личный',
    'private',
    'To moja *prywatna* czekolada, biurowa stoi obok i już się skończyła.',
    { like: ['własny', 'osobisty'] }
  ),
  verb(
    'ufać',
    'доверять',
    'to trust',
    '*Ufam* mojej nawigacji. Dzięki niej znam już wszystkie ślepe uliczki w mieście.',
    { like: ['uwierzyć', 'zaufanie'], pair: 'zaufać' }
  ),
  noun(
    'słońce',
    'солнце',
    'the sun',
    '*Słońce* wyszło w poniedziałek o dziewiątej, czyli kiedy wszyscy weszli do biura.'
  ),
  noun(
    'nauczyciel',
    'учитель, преподаватель',
    'a teacher',
    'Mój *nauczyciel* tańca jest bardzo cierpliwy. Ostatnio tylko usiadł i westchnął.'
  ),
  other(
    'dawny',
    'давний, прежний',
    'old, former',
    'Spotkałam *dawną* koleżankę. Poznała mnie po tym, że szukałam kluczy.',
    { also: ['były'], like: ['były', 'poprzedni', 'stary'] }
  ),
  other(
    'idealny',
    'идеальный',
    'ideal, perfect',
    '*Idealny* współlokator zmywa, płaci i często wyjeżdża.',
    { also: ['doskonały', 'świetny'], like: ['doskonały', 'świetny', 'wspaniały', 'idea'] }
  ),
  noun(
    'wrażenie',
    'впечатление',
    'an impression',
    'Mam *wrażenie*, że to biurko rośnie. Albo papierów przybywa.',
    { like: ['uczucie'] }
  ),
  noun(
    'służba',
    'служба',
    'service, duty',
    'Pies sąsiadki ma nocną *służbę* przy drzwiach i melduje każdy ruch windy.',
    { like: ['obowiązek', 'dyżur', 'praca', 'obsługa', 'usługa'] }
  ),
  noun(
    'mowa',
    'речь',
    'speech',
    'Teść przygotował krótką *mowę* weselną. Goście zdążyli zjeść obiad i deser.',
    { like: ['język'] }
  ),
  other(
    'normalny',
    'нормальный, обычный',
    'normal, ordinary',
    'Chcę *normalnej* kawy: bez pianki, bez serduszka i bez przemówienia.',
    { like: ['zwykły', 'zwyczajny', 'typowy', 'naturalny'] }
  ),
  other(
    'ponownie',
    'снова, повторно',
    'again',
    'Proszę *ponownie* uruchomić komputer. To nasz jedyny pomysł.',
    { also: ['znowu', 'jeszcze raz', 'na nowo'], like: ['znów', 'znowu'] }
  ),
  verb(
    'przeżyć',
    'пережить; прожить',
    'to survive, to experience',
    '*Przeżyłem* remont, przeprowadzkę i pytanie, gdzie jest taśma.',
    {
      like: ['przetrwać', 'doświadczyć', 'doświadczenie', 'odczuwać', 'przeżycie'],
      pair: 'przeżywać',
    }
  ),
  other(
    'całkowicie',
    'полностью, совсем',
    'completely',
    '*Całkowicie* się z tobą zgadzam. Jeszcze tylko powiedz, o czym mówimy.',
    {
      also: ['zupełnie', 'kompletnie', 'całkiem'],
      like: ['całkiem', 'zupełnie', 'kompletnie', 'absolutnie', 'w ogóle', 'wcale'],
    }
  ),
  noun(
    'armia',
    'армия',
    'an army',
    'W tym filmie całą *armię* zagrali mieszkańcy naszego miasteczka.',
    { also: ['wojsko'], like: ['wojsko'] }
  ),
  other(
    'bądź',
    'будь (повелит.); или',
    'be (imperative); or',
    '*Bądź* tak miły i oddaj mi ładowarkę. Tę, której nigdy nie brałeś.',
    { like: ['albo', 'lub', 'być', 'stanowić'] }
  ),
  noun(
    'test',
    'тест',
    'a test, a quiz',
    'Zrobiłam *test*, jakim jestem warzywem. Wyszła marchewka i mam zastrzeżenia.',
    { like: ['sprawdzian', 'egzamin', 'próba', 'badanie', 'testować'] }
  ),
  other(
    'sześć',
    'шесть',
    'six',
    'Zaprosiłem *sześć* osób i kupiłem sześć krzeseł. Przyszło czternaście.'
  ),
  verb(
    'wstać',
    'встать (на ноги, с постели)',
    'to get up, to stand up',
    '*Wstałem* o szóstej. Dwie godziny później wstałem naprawdę.',
    { like: ['stanąć'], pair: 'wstawać' }
  ),
  verb(
    'zapewnić',
    'обеспечить; заверить',
    'to ensure, to assure',
    'Hotel *zapewnia* ręczniki i ciszę. Ręczniki są na pewno.',
    { like: ['obiecać', 'gwarantować'], pair: 'zapewniać' }
  ),
  noun(
    'polityka',
    'политика',
    'politics, a policy',
    'Przy tym stole nie rozmawiamy o *polityce*, bo szkoda dobrego obiadu.'
  ),
  other(
    'zabawny',
    'забавный, смешной',
    'funny, amusing',
    'Dziadek opowiada *zabawne* historie. Znamy je na pamięć i nadal się śmiejemy.',
    { also: ['śmieszny', 'wesoły'], like: ['śmieszny'] }
  ),
  noun(
    'dokument',
    'документ',
    'a document',
    '*Dokument* jest ważny do marca, a kolejka do okienka do kwietnia.',
    { like: ['dowód osobisty', 'zaświadczenie', 'pismo', 'papier'] }
  ),
  other(
    'niesamowity',
    'невероятный, потрясающий',
    'amazing, incredible',
    'Szarlotka ma *niesamowity* węch: czuje, że ktoś otworzył jej ciastka.',
    {
      also: ['niezwykły', 'niebywały'],
      like: ['niezwykły', 'fantastyczny', 'cudowny', 'wspaniały'],
    }
  ),
  noun(
    'suma',
    'сумма',
    'a sum, a total',
    '*Suma* na rachunku była tak duża, że przeliczyłam ją dwa razy. Nie zmalała.',
    { like: ['kwota', 'wynik', 'całkowity'] }
  ),
  noun(
    'scena',
    'сцена',
    'a stage; a scene',
    'Na *scenie* Bociana czuje się jak w domu, tylko ma lepsze światło.',
    { like: ['etap', 'faza'] }
  ),
];

export const gaps: Record<string, Gap> = {
  choroba: [
    'Ospa to ___ zakaźna, dlatego połowa przedszkola siedzi dziś w domu.',
    'choroba | szczepionka | przychodnia',
  ],
  były: [
    'To nasz ___ sąsiad: rok temu wyprowadził się do Gdyni, ale klucz od piwnicy dalej ma.',
    'były | przyszły | obecny',
  ],
  nazwa: [
    'Na szyldzie nad wejściem jest tylko ___ sklepu: „Mydło i Powidło”.',
    'nazwa | adres | data',
  ],
  podjąć: [
    'Długo się wahałam, ale w końcu ___ decyzję: biorę to mieszkanie.',
    'podjęłam | odłożyłam | zrobiłam',
  ],
  dawno: ['Byłam tu tak ___, że nie poznaję naszej starej ulicy.', 'dawno | niedawno | często'],
  traktować: [
    'W pracy ___ mnie poważnie dopiero od dnia, kiedy naprawiłem ekspres do kawy.',
    'traktują | znają | zatrudniają',
  ],
  wśród: [
    'Na weselu od razu było mi wesoło, bo posadzili mnie ___ samych znajomych.',
    'wśród | bez | zamiast',
  ],
  dzieciak: [
    'Ośmioletni ___ z parteru gra w piłkę i udaje, że nie słyszy mamy.',
    'dzieciak | dziadek | dyrektor',
  ],
  zwierzę: [
    'Jeż to małe ___, które śpi całą zimę i nie płaci za ogrzewanie.',
    'zwierzę | drzewo | warzywo',
  ],
  posiadać: [
    'Kto ___ psa, ten musi po nim sprzątać: tak stoi w regulaminie.',
    'posiada | unika | szuka',
  ],
  kasa: [
    'Za zakupy płaci się przy ___, a nie przy wyjściu, i ochroniarz to potwierdzi.',
    'kasie | półce | wadze',
  ],
  wersja: [
    'Wysłałam ci starą ___ umowy, w nowej jest już inna kaucja.',
    'wersję | kaucję | pieczątkę',
  ],
  podstawa: [
    'Ta opłata nie ma żadnej ___ prawnej, więc piszę odwołanie.',
    'podstawy | pomocy | porady',
  ],
  skarb: [
    'Dziadek zapewniał, że pod jabłonią leży ___: skrzynia złotych monet.',
    'skarb | dług | śnieg',
  ],
  publiczny: [
    'To jest park ___, więc każdy może tu wejść bez biletu i bez zaproszenia.',
    'publiczny | prywatny | zamknięty',
  ],
  angielski: [
    'To tradycyjne ___ śniadanie: jajka, fasola i tosty, prosto z Londynu.',
    'angielskie | polskie | włoskie',
  ],
  zabawa: [
    'Dzieci tak lubią ___ w piratów, że nie chcą wracać na obiad.',
    'zabawę | pracę | naukę',
  ],
  auto: [
    'Moje ___ stoi u mechanika, więc do pracy jadę dziś tramwajem.',
    'auto | biurko | mieszkanie',
  ],
  zaatakować: [
    'Wirus może ___ komputer przez dziwny załącznik w mailu.',
    'zaatakować | naprawić | wyczyścić',
  ],
  'zdarzyć się': [
    'Takie pomyłki ___ się każdemu, nawet kasjerkom z długim stażem.',
    'zdarzają | przedstawiają | przyglądają',
  ],
  znak: [
    'Przed szkołą stoi ___ ograniczenia prędkości, więc trzeba zwolnić.',
    'znak | dzwonek | płot',
  ],
  duch: [
    'W starym zamku podobno straszy ___ dawnej właścicielki i o północy brzęczy kluczami.',
    'duch | kurz | mróz',
  ],
  dzisiejszy: [
    'Poproszę ___ gazetę: chcę wiedzieć, co dzieje się teraz, a nie rok temu.',
    'dzisiejszą | zeszłoroczną | jutrzejszą',
  ],
  daleki: [
    'Od nas do morza jest ___ droga, więc wyjedźmy przed świtem.',
    'daleka | krótka | bliska',
  ],
  drogi: [
    'Ten hotel jest dla nas za ___: jedna noc kosztuje tyle co nasz czynsz.',
    'drogi | tani | mały',
  ],
  pozycja: ['Po wygranej nasza drużyna zajmuje drugą ___ w tabeli.', 'pozycję | bramkę | koszulkę'],
  forma: [
    'Po roku bez treningów jestem w słabej ___ i dyszę już na drugim piętrze.',
    'formie | cenie | okolicy',
  ],
  kwestia: ['Na pewno się nauczysz, to tylko ___ czasu i praktyki.', 'kwestia | przerwa | cisza'],
  para: ['Kupiłem ___ butów zimowych i już żałuję, że nie dwie.', 'parę | tubkę | kostkę'],
  kawa: ['Rano muszę wypić mocną ___, inaczej nie wiem, gdzie mam biuro.', 'kawę | wodę | zupę'],
  przeprowadzić: [
    'Studenci muszą ___ ankietę wśród stu osób, a na razie mają dwie: mamę i tatę.',
    'przeprowadzić | podpisać | pożyczyć',
  ],
  przyznać: [
    'Jury postanowiło ___ pierwszą nagrodę pani, której sernik zniknął w minutę.',
    'przyznać | zdobyć | wygrać',
  ],
  obok: ['Apteka jest tuż ___ piekarni, drzwi w drzwi.', 'obok | bez | dla'],
  czysty: [
    'Możesz pić z tego kubka, jest ___: dopiero co wyszedł ze zmywarki.',
    'czysty | brudny | pęknięty',
  ],
  materiał: [
    'Ten płaszcz jest z grubego ___, w sam raz na styczeń.',
    'materiału | guzika | rękawa',
  ],
  okres: ['Umowa jest na ___ jednego roku, a potem można ją przedłużyć.', 'okres | moment | powód'],
  wprowadzić: [
    'Od stycznia miasto chce ___ płatne parkowanie także w soboty.',
    'wprowadzić | zaparkować | zwiedzić',
  ],
  kapitan: ['Na statku o kursie decyduje ___, a nie pasażerowie.', 'kapitan | fryzjer | kelner'],
  las: [
    'Dziki mieszkają w ___, ale na kolację przychodzą do naszych śmietników.',
    'lesie | jeziorze | morzu',
  ],
  zatrzymać: [
    'Proszę ___ samochód przed hotelem, wysiądziemy tutaj.',
    'zatrzymać | wynająć | umyć',
  ],
  podróż: [
    'Przed nami długa ___ pociągiem, więc weź kanapki i coś do czytania.',
    'podróż | zima | kolejka',
  ],
  krok: ['Jeszcze jeden ___ do tyłu i usiądziesz prosto w tort!', 'krok | rok | dzień'],
  prywatny: [
    'To moja ___ sprawa, więc szef nie musi nic o niej wiedzieć.',
    'prywatna | publiczna | służbowa',
  ],
  ufać: [
    'Nie bój się, możesz mi ___: nikomu nie powiem, gdzie chowasz klucz.',
    'zaufać | przeszkodzić | pogratulować',
  ],
  słońce: [
    'Jest tak jasno, że ___ świeci mi prosto w ekran i nic nie widzę.',
    'słońce | drzewo | błoto',
  ],
  nauczyciel: [
    'Nowy ___ od matematyki zadaje mniej i tłumaczy wolniej.',
    'nauczyciel | egzamin | zeszyt',
  ],
  dawny: [
    'W ___ czasach nie było tu bloków, tylko pola i jedna studnia.',
    'dawnych | przyszłych | dzisiejszych',
  ],
  idealny: [
    'Pogoda na spacer jest ___: ciepło, sucho i żadnego wiatru.',
    'idealna | fatalna | śliska',
  ],
  wrażenie: [
    'Nowa dyrektorka zrobiła na nas dobre ___: słuchała i nie patrzyła w telefon.',
    'wrażenie | ciasto | zdjęcie',
  ],
  służba: [
    'Strażak nie mógł przyjść na wesele, bo miał w tym czasie ___ w remizie.',
    'służbę | szafkę | drabinę',
  ],
  mowa: [
    'Po kilku lekcjach ___ polska przestała brzmieć jak jeden długi szelest.',
    'mowa | kuchnia | tablica',
  ],
  normalny: [
    'Po świętach sklep wraca do ___ godzin otwarcia, czyli od ósmej do dwudziestej, jak przez cały rok.',
    'normalnych | dziwnych | skróconych',
  ],
  ponownie: [
    'Hasło było błędne, więc wpisałam je ___, tym razem powoli.',
    'ponownie | wcześniej | rzadko',
  ],
  przeżyć: [
    'Jakoś ___ te dwa dni bez internetu, choć było naprawdę ciężko.',
    'przeżyliśmy | kupiliśmy | zgubiliśmy',
  ],
  całkowicie: [
    'Mój telefon jest ___ rozładowany, nie włączy się nawet na sekundę.',
    'całkowicie | prawie | częściowo',
  ],
  armia: [
    'Na lekcji historii czytaliśmy, że król zebrał wielką ___ i ruszył na granicę.',
    'armię | ankietę | kolekcję',
  ],
  bądź: ['___ spokojna, zamknęłam okna i sprawdziłam to dwa razy.', 'Bądź | Zrób | Weź'],
  test: [
    'W piątek mamy ___ z angielskich czasowników: dwadzieścia pytań na kartce.',
    'test | koncert | remont',
  ],
  sześć: ['Sześcian ma ___ ścian, co widać choćby po kostce do gry.', 'sześć | pięć | osiem'],
  wstać: [
    'Zaspałem: ___ dopiero o dziewiątej, a pociąg miałem o ósmej.',
    'wstałem | zasnąłem | wróciłem',
  ],
  zapewnić: [
    'Organizatorzy obiecują ___ każdemu uczestnikowi nocleg i ciepły posiłek.',
    'zapewnić | odmówić | zabronić',
  ],
  polityka: [
    'Ten minister często jeździ na rozmowy do innych krajów, bo ___ zagraniczna to jego praca.',
    'polityka | muzyka | kuchnia',
  ],
  zabawny: [
    'To naprawdę ___ komedia: śmialiśmy się do łez od pierwszej minuty.',
    'zabawna | nudna | smutna',
  ],
  dokument: [
    'Proszę podpisać ___ na dole drugiej strony, długopis leży obok.',
    'dokument | zszywacz | stolik',
  ],
  niesamowity: [
    'To ___ szczęście: zgubiony portfel wrócił z całą gotówką.',
    'niesamowite | żadne | smutne',
  ],
  suma: ['Trzy plus cztery to siedem i ta ___ zgadza się nawet u mnie.', 'suma | różnica | połowa'],
  scena: [
    'Kurtyna poszła w górę i na środku ___ zobaczyliśmy tylko krzesło i tenora.',
    'sceny | szatni | windy',
  ],
};

export const signs: Record<string, Sign> = {
  choroba: 'mdi:thermometer',
  kasa: 'mdi:point-of-sale',
  zabawa: 'mdi:pinwheel',
  auto: 'mdi:car-estate',
  zaatakować: 'mdi:shark',
  kawa: 'mdi:coffee-maker',
  czysty: 'mdi:silverware-clean',
  las: 'mdi:pine-tree-box',
  zatrzymać: 'mdi:stop-circle',
  podróż: 'mdi:wallet-travel',
  słońce: 'mdi:brightness-5',
  mowa: 'mdi:speaker-message',
  test: 'mdi:checkbox-multiple-marked',
  zabawny: 'mdi:emoticon-wink',
  dokument: 'mdi:clipboard-file',
  suma: 'mdi:sigma',
  scena: 'mdi:spotlight-beam',
};
