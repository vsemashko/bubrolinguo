import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'halo',
    'алло',
    'hello (on the phone)',
    '*Halo*? Tak, to ja. Nie, fotowoltaiki na balkonie nie planuję.',
    { like: ['hej'] }
  ),
  noun(
    'towarzystwo',
    'компания; общество (объединение)',
    'company, a society',
    'W takim *towarzystwie* nawet mycie okien mija szybko.',
    {
      like: [
        'zespół',
        'grupa',
        'społeczeństwo',
        'stowarzyszenie',
        'organizacja',
        'firma',
        'spółka',
        'przedsiębiorstwo',
      ],
    }
  ),
  noun(
    'generał',
    'генерал',
    'a general',
    'W filmie *generał* patrzy na mapę i mówi, że mamy mało czasu.',
    { like: ['ogólny', 'generalny'] }
  ),
  verb('biec', 'бежать', 'to run', 'Muszę *biec*, za dwie minuty zamykają pocztę.', {
    like: ['pędzić', 'lecieć', 'biegać', 'zarządzać', 'bieg'],
    pair: 'pobiec',
  }),
  noun(
    'teza',
    'тезис, утверждение',
    'a thesis, a claim',
    'Profesor broni *tezy*, że porządek na biurku szkodzi myśleniu.',
    { like: ['zdanie', 'pogląd', 'założenie', 'teoria', 'twierdzić'] }
  ),
  other(
    'ładnie',
    'красиво, хорошо (о поступке)',
    'nicely, prettily',
    'Szarlotka *ładnie* zapakowała ciasto, więc nikt nie śmie go rozpakować.',
    { also: ['pięknie'], like: ['pięknie', 'miło', 'fajnie'] }
  ),
  noun(
    'piątek',
    'пятница',
    'Friday',
    'W *piątek* po południu w biurze słychać tylko zamykane szuflady.'
  ),
  noun(
    'wzrost',
    'рост',
    'height, growth',
    'Przy tym *wzroście* Dzejson sięga na najwyższą półkę bez drabiny.',
    { like: ['wysokość', 'rozwój'] }
  ),
  noun(
    'przód',
    'перёд, передняя часть',
    'the front',
    'Sweter włożony tyłem na *przód* też grzeje, tylko dziwnie drapie.',
    { like: ['front'] }
  ),
  other(
    'akurat',
    'как раз, именно сейчас',
    'just then, exactly',
    'Kurier dzwoni *akurat* wtedy, kiedy mam głowę w szamponie.',
    { like: ['właśnie', 'dokładnie'] }
  ),
  noun(
    'tyłek',
    'попа (разговорное)',
    'a bum, a backside',
    'Siodełko jest wąskie, trasa długa, a *tyłek* tylko jeden.'
  ),
  noun(
    'produkcja',
    'производство',
    'production',
    '*Produkcja* pierogów stanęła, bo skończyła się mąka.',
    { like: ['tworzenie', 'przemysł'] }
  ),
  verb(
    'rozpocząć',
    'начать (официально)',
    'to begin, to commence',
    'Dyrektorka chciała *rozpocząć* zebranie, ale mikrofon miał inne plany.',
    {
      also: ['zacząć', 'zaczynać'],
      like: ['zacząć', 'zaczynać', 'ruszyć', 'startować'],
      pair: 'rozpoczynać',
    }
  ),
  noun(
    'oficer',
    'офицер',
    'an officer (military)',
    'Młody *oficer* zasalutował tak energicznie, że spadła mu czapka.',
    { like: ['funkcjonariusz'] }
  ),
  other(
    'szalony',
    'сумасшедший, безумный',
    'crazy, mad',
    'To był *szalony* tydzień: przeprowadzka, egzamin i pożyczona koza.'
  ),
  verb(
    'wpłynąć',
    'повлиять; поступить (о деньгах)',
    'to affect; to arrive (of money)',
    '„Pogoda może *wpłynąć* na frekwencję” – powiedział organizator do pustego parku.',
    { like: ['dotrzeć', 'zmienić', 'przyjechać', 'nadejść', 'przybyć'], pair: 'wpływać' }
  ),
  verb(
    'kontynuować',
    'продолжать',
    'to continue',
    'Pan Rudek zamierza *kontynuować* drzemkę po krótkiej przerwie na obiad.'
  ),
  noun(
    'zwycięstwo',
    'победа',
    'a victory',
    'Po *zwycięstwie* w krzyżówkach dziadek żąda osobnego fotela.',
    { also: ['wygrana'], like: ['sukces'] }
  ),
  noun(
    'trener',
    'тренер',
    'a coach, a trainer',
    '*Trener* kazał zrobić jeszcze dziesięć przysiadów i sam usiadł.'
  ),
  other(
    'rzeczywiście',
    'действительно, в самом деле',
    'indeed, really',
    'Mówiłaś, że ta zupa jest ostra. *Rzeczywiście*, przestałem czuć uszy.',
    { also: ['faktycznie', 'naprawdę'], like: ['naprawdę', 'faktycznie', 'owszem'] }
  ),
  other(
    'finansowy',
    'финансовый',
    'financial',
    'Mój plan *finansowy* kończy się dziesiątego, a wypłata przychodzi ostatniego.',
    { like: ['ekonomiczny'] }
  ),
  verb(
    'zaakceptować',
    'принять, одобрить',
    'to accept, to approve',
    'Trudno *zaakceptować*, że urlop się skończył, a opalenizna znika.',
    { like: ['zgadzać się', 'przyjąć', 'uznać', 'podjąć'], pair: 'akceptować' }
  ),
  noun(
    'artysta',
    'художник, артист',
    'an artist',
    '*Artysta* patrzy na pustą ścianę i mówi, że to jego najlepsza praca.',
    { like: ['malarz', 'aktor', 'muzyk', 'twórca'] }
  ),
  other(
    'któryś',
    'кто-то из, какой-нибудь из',
    'one of, some (of several)',
    '*Któryś* z tych kabli musi pasować, zostało już tylko dwadzieścia.',
    { like: ['ktoś', 'jakiś', 'pewien', 'jeden', 'niektóry'] }
  ),
  noun(
    'bok',
    'бок, боковая сторона',
    'a side, a flank',
    'Przewracam się z *boku* na bok i liczę, ile godzin zostało do budzika.',
    { like: ['strona'] }
  ),
  noun(
    'model',
    'модель; образец',
    'a model',
    'Mój telefon to *model*, którego nazwy nie pamięta już nawet producent.',
    { like: ['wzór', 'typ', 'wersja', 'próbka'] }
  ),
  verb(
    'wydarzyć się',
    'произойти, случиться',
    'to happen',
    'Wczoraj na poczcie *wydarzył się* cud: nie było kolejki.',
    {
      also: ['zdarzyć się', 'stać się'],
      like: ['stać się', 'zdarzyć się', 'dziać się', 'zajść', 'nastąpić'],
    }
  ),
  noun(
    'rodzice',
    'родители',
    'parents',
    '*Rodzice* przyjechali na weekend i od progu pytają, czy coś jem.'
  ),
  noun(
    'rak',
    'рак (болезнь и животное)',
    'cancer; a crayfish',
    'Naukowcy testują nowy lek na *raka*, a wyniki dają nadzieję.'
  ),
  verb(
    'wyrazić',
    'выразить',
    'to express',
    'Trudno *wyrazić* słowami, jak pachnie chleb o szóstej rano.',
    { pair: 'wyrażać' }
  ),
  noun(
    'opcja',
    'вариант, опция',
    'an option',
    'Jest jeszcze *opcja*, żeby nic nie robić, i ta kusi najbardziej.',
    { like: ['możliwość', 'wybór', 'wersja', 'propozycja'] }
  ),
  noun('niedziela', 'воскресенье', 'Sunday', 'W *niedzielę* budzik ma wolne i dobrze o tym wie.'),
  noun(
    'królowa',
    'королева',
    'a queen',
    'W naszej kuchni rządzi *królowa* i jest nią, niestety, zmywarka.'
  ),
  noun(
    'odpowiedzialność',
    'ответственность',
    'responsibility',
    '*Odpowiedzialność* za kwiatki wziął na siebie Teodor i założył dla nich tabelkę.',
    { like: ['obowiązek'] }
  ),
  noun(
    'sąsiad',
    'сосед',
    'a neighbour',
    '*Sąsiad* ma klucz, podlewa kwiaty i zna już wszystkie nasze plotki.'
  ),
  other(
    'popularny',
    'популярный',
    'popular',
    'To imię było tak *popularne*, że na zawołanie odwracało się pół klasy.',
    { like: ['znany', 'sławny', 'słynny', 'modny'] }
  ),
  verb(
    'powrócić',
    'вернуться (торжественно)',
    'to return, to come back',
    'W poniedziałek chcę *powrócić* do porannych biegów. Nie mówię, w który.',
    {
      also: ['wrócić'],
      like: ['wrócić', 'zawrócić', 'zwrot', 'powrót', 'zwrócić'],
      pair: 'powracać',
    }
  ),
  other(
    'średni',
    'средний',
    'medium, average',
    'Proszę o *średnią* kawę w dużym kubku, lubię mieć zapas miejsca.',
    { like: ['środkowy', 'medium'] }
  ),
  verb(
    'popierać',
    'поддерживать (идею, кого-то)',
    'to support, to back',
    '*Popieram* każdy pomysł, który zaczyna się od słowa „pizza”.',
    {
      like: [
        'wspierać',
        'zgadzać się',
        'wsparcie',
        'utrzymać',
        'poparcie',
        'tył',
        'plecy',
        'tylny',
      ],
      pair: 'poprzeć',
    }
  ),
  noun(
    'propozycja',
    'предложение (идея)',
    'a proposal, a suggestion',
    'Najlepsza *propozycja* na weekend: telefon zostaje w domu, a my jedziemy nad jezioro.',
    { like: ['oferta', 'pomysł', 'wniosek', 'rada', 'zdanie'] }
  ),
  verb(
    'sugerować',
    'намекать, подсказывать',
    'to suggest, to hint',
    'Pies siada przy smyczy i zdaje się *sugerować* godzinę spaceru.',
    { like: ['zaproponować', 'doradzić', 'wskazówka'] }
  ),
  noun(
    'wujek',
    'дядя',
    'an uncle',
    '*Wujek* opowiada tę samą historię, ale za każdym razem ryba jest większa.'
  ),
  noun(
    'autor',
    'автор',
    'an author',
    '*Autor* kryminału sam podobno nie wie, gdzie zostawił klucze.',
    { like: ['pisarz', 'twórca'] }
  ),
  other(
    'internetowy',
    'интернет-, онлайн- (магазин, сайт)',
    'online, internet',
    'Mój bank *internetowy* prosi o nowe hasło częściej niż ja o urlop.',
    { like: ['online', 'internet'] }
  ),
  noun(
    'obecność',
    'присутствие; посещаемость',
    'presence, attendance',
    'Kot zaznaczył swoją *obecność*, siadając dokładnie na klawiaturze.',
    { like: ['udział'] }
  ),
  noun(
    'kampania',
    'кампания (акция)',
    'a campaign',
    '*Kampania* zachęca do picia wody, ale lemoniada się nie przejęła.',
    { like: ['akcja'] }
  ),
  noun(
    'powiedzenie',
    'поговорка, присловье',
    'a saying',
    '*Powiedzenie* „jutro też jest dzień” co wieczór ratuje mnie przed zmywaniem.'
  ),
  noun(
    'obiekt',
    'объект, сооружение',
    'an object, a facility',
    'Dla kota każde pudełko to *obiekt* do natychmiastowego zajęcia.',
    { like: ['budynek', 'przedmiot', 'rzecz'] }
  ),
  verb(
    'obejmować',
    'обнимать; охватывать, включать',
    'to embrace; to include',
    'Babcia *obejmuje* wszystkich naraz i nikogo nie wypuszcza głodnego.',
    { like: ['przytulić', 'zawierać', 'otoczyć', 'puszczać', 'włączyć'], pair: 'objąć' }
  ),
  verb(
    'docenić',
    'оценить по достоинству',
    'to appreciate',
    'Zwykłą kanapkę można naprawdę *docenić* dopiero na szczycie góry.',
    { like: ['szanować', 'ocenić'], pair: 'doceniać' }
  ),
  verb(
    'przejmować się',
    'переживать, принимать близко к сердцу',
    'to worry, to take to heart',
    'Nie ma sensu *przejmować się* deszczem, który będzie dopiero w przyszłym tygodniu.',
    { like: ['martwić się', 'denerwować się', 'obawa'] }
  ),
  noun(
    'wakacje',
    'каникулы, летний отпуск',
    'holidays, summer break',
    '*Wakacje* trwają dwa miesiące, a pytanie „co robimy” pada już drugiego dnia.',
    { like: ['urlop'] }
  ),
  noun(
    'element',
    'элемент, деталь',
    'an element, a part',
    'Ostatni *element* układanki leżał od tygodnia pod nogą stołu.',
    { like: ['część', 'szczegół', 'fragment', 'kawałek', 'składnik', 'rola'] }
  ),
  other('sto', 'сто', 'a hundred', 'W tej szufladzie jest *sto* długopisów i żaden nie pisze.', {
    like: ['setka'],
  }),
  noun('nóż', 'нож', 'a knife', '*Nóż* do chleba zniknął, więc bochenek przeżył jeszcze godzinę.'),
  noun(
    'morderca',
    'убийца',
    'a murderer',
    'W tym kryminale *mordercę* poznajemy dopiero na ostatniej stronie.',
    { like: ['zabójca'] }
  ),
  noun('herbata', 'чай', 'tea', '*Herbata* stygnie, a ja wciąż czekam na idealny moment.'),
  noun(
    'kula',
    'шар; пуля',
    'a ball; a bullet',
    'Dzieci toczą śniegową *kulę* większą od siebie i nie mają planu.',
    { like: ['piłka', 'pocisk', 'bal'] }
  ),
  other(
    'stały',
    'постоянный',
    'constant, regular',
    'Teodor ma *stały* stolik, choć nikt mu go nie przyznał.',
    { like: ['trwały', 'ciągły'] }
  ),
  verb(
    'wypuścić',
    'выпустить, отпустить',
    'to let out, to release',
    'Proszę *wypuścić* kota z szafy, zanim uzna ją za swoją.',
    { like: ['uwolnić', 'puszczać'], pair: 'wypuszczać' }
  ),
  other(
    'letni',
    'летний; чуть тёплый',
    'summer; lukewarm',
    'Mam jedną *letnią* sukienkę i sześć swetrów, bo znam nasz klimat.',
    { like: ['ciepły', 'lato'] }
  ),
  other(
    'szkolny',
    'школьный',
    'school (adj.)',
    'Mój *szkolny* plecak przeżył trzy szkoły i jedną przeprowadzkę.',
    { like: ['szkoła'] }
  ),
  noun(
    'media',
    'СМИ; коммуналка',
    'the media; utilities',
    '*Media* ogłosiły koniec zimy, a my dopłacamy za ogrzewanie.',
    { like: ['prasa'] }
  ),
  noun(
    'zero',
    'ноль',
    'zero',
    'Na moim koncie jest dużo *zer*, niestety bez żadnej cyfry na początku.'
  ),
  other(
    'ranny',
    'раненый; утренний, ранний',
    'wounded; early, morning',
    'Na szczęście nikt nie jest *ranny*, ucierpiał tylko płot.',
    { like: ['wczesny', 'wcześnie', 'ranek', 'poranek'] }
  ),
  other(
    'naukowy',
    'научный',
    'scientific, academic',
    'Mój bałagan ma podstawy *naukowe*, tylko nikt ich jeszcze nie opublikował.'
  ),
  noun(
    'masa',
    'масса, куча (много)',
    'mass; loads of',
    'Po przeprowadzce mamy *masę* pudeł i ani jednej łyżki.',
    { like: ['mnóstwo', 'dużo', 'tona', 'masowy'] }
  ),
  verb(
    'tańczyć',
    'танцевать',
    'to dance',
    'Pan Rudek *tańczy* tylko wtedy, kiedy myśli, że nikt nie widzi.',
    { like: ['taniec'] }
  ),
];

export const gaps: Record<string, Gap> = {
  halo: ['___, czy mnie słychać? Chyba znowu tracę zasięg.', 'Halo | Brawo | Hura'],
  towarzystwo: [
    'W kolejce do lekarza nie było nudno: pan Rudek dotrzymał mi ___ i opowiedział o obu kolanach.',
    'towarzystwa | terminu | zwolnienia',
  ],
  generał: [
    'Najwyższy stopień w tej armii ma ___, więc nawet pułkownik musi go słuchać.',
    'generał | kapral | kucharz',
  ],
  biec: ['Tramwaj już rusza, muszę ___, inaczej spóźnię się do pracy.', 'biec | stać | czekać'],
  teza: [
    'Profesor postawił śmiałą ___, że ziewanie pomaga myśleć, i teraz szuka dowodów.',
    'tezę | zagadkę | ankietę',
  ],
  ładnie: [
    'Dziecko ___ poprosiło, więc dostało drugi kawałek ciasta.',
    'ładnie | niegrzecznie | późno',
  ],
  piątek: [
    'Po czwartku zawsze przychodzi ___, a po nim wreszcie sobota i długie spanie.',
    'piątek | wtorek | poniedziałek',
  ],
  wzrost: [
    'Ten koszykarz ma dwa metry ___, więc w starym tramwaju musi się schylać.',
    'wzrostu | wagi | szerokości',
  ],
  przód: ['W metrze noszę plecak nie na plecach, tylko z ___, na brzuchu.', 'przodu | tyłu | góry'],
  akurat: ['Chciałam wyjść na spacer, a tu ___ zaczęło padać.', 'akurat | jutro | zawsze'],
  tyłek: [
    'Siedzę na tej twardej ławce już drugą godzinę i nie czuję ___.',
    'tyłka | łokcia | języka',
  ],
  produkcja: [
    'W tej fabryce ruszyła ___ nowych autobusów: pierwszy już zjechał z taśmy.',
    'produkcja | naprawa | wyprzedaż',
  ],
  rozpocząć: [
    'Koncert jeszcze się nie zaczął: dyrygent czeka z podniesioną ręką, żeby go ___.',
    'rozpocząć | przerwać | powtórzyć',
  ],
  oficer: [
    'Po szkole wojskowej został ___ i teraz dowodzi setką żołnierzy.',
    'oficerem | strażakiem | listonoszem',
  ],
  szalony: [
    'To ___ pomysł, żeby w styczniu spać nad morzem w namiocie: przecież zamarzniemy!',
    'szalony | rozsądny | ostrożny',
  ],
  wpłynąć: [
    'Przelew jeszcze nie ___ na konto, więc na razie jemy to, co zostało w lodówce.',
    'wpłynął | wypłynął | wyjechał',
  ],
  kontynuować: [
    'Przerwa się skończyła, możemy ___ lekcję od miejsca, w którym stanęliśmy.',
    'kontynuować | odwołać | przespać',
  ],
  zwycięstwo: [
    'Wygraliśmy trzy do zera! Po takim ___ drużyna świętowała do rana.',
    'zwycięstwie | remisie | upadku',
  ],
  trener: [
    'Nasz ___ każe nam biegać w deszczu, bo na meczu też może padać.',
    'trener | kibic | dentysta',
  ],
  rzeczywiście: [
    'Mówili, że film jest długi, i ___: wyszliśmy z kina o północy.',
    'rzeczywiście | podobno | wcale',
  ],
  finansowy: [
    'Remont musi poczekać z powodów ___: na koncie mamy czterdzieści złotych.',
    'finansowych | rodzinnych | pogodowych',
  ],
  zaakceptować: [
    'Bank nie chciał ___ mojego podpisu, bo wyglądał inaczej niż w dowodzie.',
    'zaakceptować | odrzucić | przetłumaczyć',
  ],
  artysta: ['Malarz, śpiewak, aktor: każdy z nich to ___.', 'artysta | urzędnik | sportowiec'],
  któryś: ['___ z was zjadł mój jogurt i chcę wiedzieć kto.', 'Któryś | Każdy | Żaden'],
  bok: ['Śpię zwykle na ___, raz na prawym, raz na lewym.', 'boku | brzuchu | nosie'],
  model: [
    'To najnowszy ___ tej pralki: ma dwadzieścia programów, a my i tak używamy jednego.',
    'model | paragon | przepis',
  ],
  'wydarzyć się': [
    'Co się tu ___? Cała kuchnia w mące, a ciasta nie widać.',
    'wydarzyło | spodobało | opłaciło',
  ],
  rodzice: [
    'Mama i tata, czyli moi ___, przyjeżdżają w sobotę i na pewno obejrzą lodówkę.',
    'rodzice | dziadkowie | wnukowie',
  ],
  rak: ['___ ma twardy pancerz, szczypce i mieszka na dnie czystej rzeki.', 'Rak | Żółw | Jeż'],
  wyrazić: [
    'Nie umiem ___ wdzięczności słowami, więc po prostu upiekłem ciasto.',
    'wyrazić | poczuć | zważyć',
  ],
  opcja: ['Są dwie ___: idziemy pieszo albo czekamy godzinę na autobus.', 'opcje | linie | ceny'],
  niedziela: [
    'Jutro ___, większość sklepów będzie zamknięta, więc chleb kupuję dzisiaj.',
    'niedziela | środa | sobota',
  ],
  królowa: [
    'Żona króla to ___, więc nawet on czasem musi jej słuchać.',
    'królowa | księżniczka | służąca',
  ],
  odpowiedzialność: [
    'Kto bierze psa ze schroniska, bierze na siebie ___ za niego, także o szóstej rano w deszczu.',
    'odpowiedzialność | obietnicę | wymówkę',
  ],
  sąsiad: [
    '___ zza ściany ćwiczy na perkusji, więc znam już cały jego repertuar.',
    'Sąsiad | Listonosz | Kelner',
  ],
  popularny: [
    'Ta kawiarnia jest bardzo ___, stolik trzeba rezerwować tydzień wcześniej.',
    'popularna | pusta | nudna',
  ],
  powrócić: [
    'Bociany co roku ___ do tego samego gniazda, kiedy tylko zrobi się ciepło.',
    'powracają | należą | pasują',
  ],
  średni: [
    'Mała pizza to za mało, a duża za dużo, więc poproszę ___.',
    'średnią | największą | najmniejszą',
  ],
  popierać: [
    'Twój pomysł ze wspólnym ogródkiem bardzo mi się podoba i chętnie go ___.',
    'poprę | skrytykuję | odrzucę',
  ],
  propozycja: ['Mam ___: ja zrobię kolację, a ty pozmywasz.', 'propozycję | pretensję | wymówkę'],
  sugerować: [
    'Czy ___, że to ja zjadłem ostatni kawałek? Oblizuję się zupełnie przypadkiem.',
    'sugerujesz | obiecujesz | marzysz',
  ],
  wujek: ['Brat mojej mamy to mój ___ i zna się chyba na wszystkim.', 'wujek | kuzyn | dziadek'],
  autor: [
    'Kto napisał tę książkę? Nazwisko ___ jest na okładce.',
    'autora | drukarza | czytelnika',
  ],
  internetowy: [
    'Buty kupiłam w sklepie ___, więc przyniósł je kurier i przymierzyłam je dopiero w domu.',
    'internetowym | obuwniczym | sportowym',
  ],
  obecność: [
    'Na początku zajęć profesor sprawdza ___: czyta listę nazwisk i patrzy, kto przyszedł.',
    'obecność | wiedzę | pocztę',
  ],
  kampania: [
    'Miasto prowadzi ___ o segregowaniu śmieci: plakaty wiszą na każdym przystanku.',
    'kampanię | ustawę | komedię',
  ],
  powiedzenie: [
    'Dziadek ma swoje ulubione ___: „Bez pracy nie ma kołaczy”. Powtarza je przy każdym sprzątaniu.',
    'powiedzenie | pytanie | zwolnienie',
  ],
  obiekt: ['Basen, hala i boisko to ___ sportowe.', 'obiekty | przepisy | wyniki'],
  obejmować: [
    'Cena biletu ___ też zwiedzanie wieży, więc nie trzeba płacić osobno.',
    'obejmuje | skraca | opóźnia',
  ],
  docenić: [
    'Ludzie często ___ ciepłą wodę dopiero wtedy, kiedy jej zabraknie.',
    'doceniają | wylewają | marnują',
  ],
  'przejmować się': [
    'Karolina za bardzo się ___ opinią innych: przez jeden złośliwy komentarz nie spała całą noc.',
    'przejmuje | chwali | dzieli',
  ],
  wakacje: ['W lipcu dzieci mają ___ i nie chodzą do szkoły.', 'wakacje | lekcje | klasówki'],
  element: [
    'W paczce brakuje jednego ___ i przez to szafa nie chce stać.',
    'elementu | paragonu | klienta',
  ],
  sto: ['Jeden metr to ___ centymetrów.', 'sto | tysiąc | dziesięć'],
  nóż: ['Masło jest, chleb jest, tylko nie mam ___, żeby go ukroić.', 'noża | kubka | widelca'],
  morderca: [
    'W ostatnim rozdziale detektyw udowadnia, że to ogrodnik zabił hrabiego. To on jest ___.',
    'mordercą | świadkiem | adwokatem',
  ],
  herbata: [
    'Zalewam wrzątkiem liście i po pięciu minutach ___ jest gotowa.',
    'herbata | sałata | kanapka',
  ],
  kula: [
    'Dzieci ulepiły ze śniegu trzy ___: dużą, średnią i małą na głowę.',
    'kule | kałuże | nitki',
  ],
  stały: ['Jestem tu ___ klientem: przychodzę codziennie od lat.', 'stałym | nowym | przypadkowym'],
  wypuścić: [
    'Pies drapie w drzwi i piszczy, bo chce na dwór, więc ___ go na chwilę.',
    'wypuść | wykąp | pochwal',
  ],
  letni: [
    'Kawa stała godzinę i jest już tylko ___, ani gorąca, ani zimna.',
    'letnia | świeża | mocna',
  ],
  szkolny: [
    'Dzwonek ___ dzwoni o ósmej i uczniowie biegną do klas.',
    'szkolny | rowerowy | sklepowy',
  ],
  media: ['Czynsz to tysiąc złotych plus ___, czyli prąd, woda i gaz.', 'media | meble | odsetki'],
  zero: [
    'Na termometrze jest ___: woda w kałuży właśnie zaczyna zamarzać.',
    'zero | sto | trzydzieści',
  ],
  ranny: [
    'Profesor to ___ ptaszek: o piątej ma już za sobą kawę i gazetę.',
    'ranny | wędrowny | śpiący',
  ],
  naukowy: [
    'To nie są plotki, tylko wyniki badań: przeczytałam o nich artykuł ___.',
    'naukowy | reklamowy | satyryczny',
  ],
  masa: [
    'Mam przed świętami ___ roboty: okna, pierogi i jeszcze choinkę.',
    'masę | kroplę | szczyptę',
  ],
  tańczyć: [
    'Orkiestra zagrała walca, więc wszyscy wstali od stołu, żeby ___.',
    'tańczyć | siedzieć | jeść',
  ],
};

export const signs: Record<string, Sign> = {
  rozpocząć: 'mdi:play-box',
  oficer: 'mdi:chess-bishop',
  kontynuować: 'mdi:skip-next-circle',
  model: 'mdi:cube-scan',
  królowa: 'mdi:chess-queen',
  sąsiad: 'mdi:fence-electric',
  powrócić: 'mdi:redo',
  autor: 'mdi:fountain-pen-tip',
  internetowy: 'mdi:wifi',
  obecność: 'mdi:clipboard-account',
  wakacje: 'mdi:tower-beach',
  nóż: 'mdi:box-cutter',
  herbata: 'mdi:tea',
  kula: 'mdi:billiards',
  media: 'mdi:radio-tower',
  naukowy: 'mdi:beaker',
  masa: 'mdi:weight-gram',
  tańczyć: 'mdi:shoe-ballet',
};
