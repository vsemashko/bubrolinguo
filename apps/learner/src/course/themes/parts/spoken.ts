import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'daj spokój',
    'да брось, оставь это',
    'come on, let it go',
    '*Daj spokój*, nie będziesz mi przecież oddawać dwóch złotych. Trzy to co innego.',
    {
      also: ['dajcie spokój', 'dajże spokój'],
      like: [
        'przestać',
        'odpuścić',
        'no weź',
        'no co ty',
        'bez przesady',
        'wyluzować',
        'spokojna głowa',
        'zostawić w spokoju',
        'przejmować się',
        'na luzie',
      ],
    }
  ),
  other(
    'no weź',
    'ну ты чего, ну давай',
    'aw, come on',
    '*No weź*, chodź z nami do kina. Ten serial nie ucieknie, ma osiem sezonów.',
    {
      also: ['weź', 'no weźcie', 'weź przestań', 'no weź przestań'],
      like: ['daj spokój', 'no co ty', 'dawaj', 'bez przesady', 'prosić', 'przestać', 'żartować'],
    }
  ),
  other(
    'nie ma sprawy',
    'не вопрос, без проблем',
    'no problem, no worries',
    '*Nie ma sprawy*, pożyczę ci wiertarkę. I tak boję się jej włączyć.',
    {
      also: ['nie ma problemu', 'spoko', 'żaden problem'],
      like: ['spoko', 'okej', 'oczywiście', 'spokojna głowa', 'chętnie', 'zgoda', 'daj spokój'],
    }
  ),
  noun(
    'masakra',
    'жесть, кошмар',
    'a nightmare, a total mess',
    'Poniedziałek, siódma rano, jedna kasa czynna. *Masakra*.',
    {
      also: ['koszmar', 'tragedia', 'dramat'],
      like: [
        'koszmar',
        'katastrofa',
        'tragedia',
        'szok',
        'żenada',
        'obciach',
        'okropny',
        'straszny',
        'chaos',
      ],
    }
  ),
  noun(
    'ściema',
    'враньё, развод',
    'a scam, a load of rubbish',
    '„Ostatnia sztuka” to *ściema*: w magazynie leży ich jeszcze czterdzieści.',
    {
      also: ['kit', 'bujda', 'lipa'],
      like: [
        'kłamstwo',
        'oszustwo',
        'bajer',
        'bzdura',
        'nieprawda',
        'ściemniać',
        'wymówka',
        'gadać bzdury',
        'rozwód',
      ],
    }
  ),
  other(
    'na luzie',
    'спокойно, без напряга',
    'laid-back, relaxed',
    'Egzamin zdałam *na luzie*, dopiero potem trzęsły mi się ręce.',
    {
      also: ['na luzaka', 'swobodnie'],
      like: ['spokojnie', 'spoko', 'wyluzować', 'powoli', 'spokojny', 'łatwo', 'daj spokój'],
    }
  ),
  noun(
    'obciach',
    'стыдоба, полный отстой',
    'an embarrassment, so uncool',
    'Tata tańczy sam na środku sali. Jaki *obciach*? Po trzeciej piosence tańczą wszyscy.',
    { also: ['siara', 'wstyd'], like: ['wstyd', 'żenada', 'wpadka', 'masakra', 'głupio'] }
  ),
  noun(
    'żenada',
    'кринж, позорище',
    'cringe, pathetic',
    'Prezenter śmieje się z własnych żartów. Sam. *Żenada*.',
    {
      also: ['żal', 'wstyd', 'kompromitacja'],
      like: ['obciach', 'wstyd', 'masakra', 'żałosny', 'kiepski', 'żal', 'beznadziejny', 'wpadka'],
    }
  ),
  noun(
    'knajpa',
    'кафешка, бар, ресторанчик',
    'a pub, a place to eat out',
    'Ta *knajpa* ma pięć stolików i kolejkę jak na poczcie w grudniu.',
    { also: ['knajpka', 'lokal'], like: ['lokal', 'restauracja', 'bar', 'klub'] }
  ),
  noun(
    'stówa',
    'сотня, сто злотых',
    'a hundred zlotys',
    'Rozmieniłem *stówę*, żeby kupić bułkę. Bułki już nie ma, reszty też.',
    { also: ['stówka', 'setka', 'sto złotych'], like: ['setka', 'sto', 'kwota', 'gotówka'] }
  ),
  noun(
    'dycha',
    'десятка, десять злотых',
    'a tenner, ten zlotys',
    'Parking kosztuje *dychę*, a ja mam tylko kartę i dobre chęci.',
    { also: ['dyszka', 'dziesiątka', 'dziesięć złotych'], like: ['dziesięć', 'kwota', 'gotówka'] }
  ),
  noun(
    'piątka',
    'пятёрка; «дай пять»',
    'a five; a high five',
    'Przybij *piątkę*! Egzamin na prawo jazdy zdany, a egzaminator krzyknął tylko raz.',
    { also: ['piona', 'pięć'], like: ['pięć', 'ocena', 'moneta'] }
  ),
  noun(
    'kumpela',
    'подружка, приятельница',
    'a mate, a friend (a woman)',
    '*Kumpela* zna wszystkie moje tajemnice. Na szczęście ma słabą pamięć.',
    {
      also: ['kumpelka', 'koleżanka', 'psiapsióła'],
      like: [
        'przyjaciółka',
        'koleżanka',
        'kumpel',
        'znajomy',
        'przyjaciel',
        'dziewczyna',
        'kolega',
      ],
    }
  ),
  noun(
    'fucha',
    'халтурка, подработка',
    'a side job, a gig',
    'Elektryk wziął *fuchę* w sobotę wieczorem. Od tej pory światło mamy tylko w lodówce.',
    {
      also: ['chałtura', 'dorywcza praca'],
      like: ['robota', 'praca', 'zlecenie', 'zajęcie', 'etat', 'nadgodziny'],
    }
  ),
  noun(
    'gęba',
    'рожа, физиономия; рот',
    'a mug (face); a gob (mouth)',
    'Ma *gębę* jak gangster z filmu, a hoduje orchidee i płacze na reklamach.',
    { also: ['morda', 'pysk'], like: ['twarz', 'morda', 'usta', 'mina', 'frajer', 'kubek'] }
  ),
  noun(
    'bajer',
    'крутая примочка; трёп, лапша',
    'a cool extra; sweet talk, a line',
    'Nowa lodówka ma sto *bajerów*, ale po masło nadal trzeba wstać.',
    {
      also: ['gadżet', 'wodotrysk'],
      like: [
        'dodatek',
        'ściema',
        'atrakcja',
        'kłamstwo',
        'funkcja',
        'urządzenie',
        'linia',
        'linijka',
      ],
    }
  ),
  noun(
    'nudziarz',
    'зануда',
    'a bore',
    'Obok mnie usiadł *nudziarz* i do samego Gdańska opowiadał o swojej drukarce.',
    { also: ['nudziara', 'smęciarz'], like: ['nudny', 'gaduła', 'nuda'] }
  ),
  noun(
    'wpadka',
    'прокол, ляп',
    'a slip-up, a blunder',
    'Mała *wpadka*: życzenia dla szefa poszły do całej firmy. Razem z serduszkiem.',
    {
      also: ['gafa'],
      like: ['błąd', 'pomyłka', 'porażka', 'obciach', 'żenada', 'wstyd', 'nieporozumienie'],
    }
  ),
  verb(
    'wyluzować',
    'расслабиться, не париться',
    'to chill out, to lighten up',
    '*Wyluzuj*, to tylko wizyta u fryzjera, a nie egzamin państwowy.',
    {
      also: ['wrzucić na luz', 'wyluzować się'],
      like: [
        'uspokoić się',
        'odpocząć',
        'odpuścić',
        'na luzie',
        'daj spokój',
        'bez przesady',
        'przejmować się',
        'denerwować się',
        'spokojna głowa',
      ],
    }
  ),
  verb(
    'zwariować',
    'сойти с ума, рехнуться',
    'to go mad',
    'Można *zwariować*: trzy piloty i żaden nie włącza telewizora.',
    { also: ['oszaleć', 'ześwirować'], like: ['szaleć', 'szalony', 'wkurzyć'] }
  ),
  verb(
    'kombinować',
    'мудрить, ловчить',
    'to look for a way round, to scheme',
    'Przepis ma dwa zdania, a ty *kombinujesz* od godziny. To tylko budyń.',
    {
      also: ['główkować', 'cwaniakować'],
      like: [
        'wymyślić',
        'oszukać',
        'starać się',
        'spróbować',
        'ściemniać',
        'majsterkować',
        'myśleć',
      ],
    }
  ),
  verb(
    'załapać',
    'сообразить, просечь',
    'to catch on, to get it',
    'Dzejson *załapał* dowcip dopiero po godzinie, za to śmiał się najgłośniej.',
    {
      also: ['zajarzyć', 'skumać', 'zrozumieć', 'zatrybić'],
      like: [
        'rozumieć',
        'czaić',
        'domyślić się',
        'zorientować się',
        'złapać',
        'ogarnąć',
        'zgadnąć',
      ],
    }
  ),
  verb(
    'czaić',
    'врубаться, сечь',
    'to get it, to follow (slang)',
    '*Czaisz*? Robot sam sprząta, a ja sprzątam, żeby miał gdzie jeździć.',
    {
      also: ['kumać', 'łapać', 'ogarniać', 'rozumieć', 'jarzyć'],
      like: ['rozumieć', 'załapać', 'wiedzieć', 'ogarnąć', 'znać', 'śledzić', 'podążać'],
    }
  ),
  verb(
    'nawalić',
    'сломаться; подвести',
    'to pack up; to let somebody down',
    'Internet *nawalił* w piątek wieczorem, więc rodzina poznała się trochę bliżej.',
    {
      also: ['zawieść', 'zepsuć się', 'wysiąść', 'popsuć się'],
      like: [
        'zepsuć się',
        'zawieść',
        'zawiesić się',
        'awaria',
        'usterka',
        'zniszczyć',
        'rozwalić',
        'walić',
      ],
      pair: 'nawalać',
    }
  ),
  verb(
    'padać z nóg',
    'валиться с ног',
    'to be dead on your feet',
    '*Padam z nóg*, a dzieci właśnie odkryły, że mamy w domu bęben.',
    {
      also: ['ledwo żyć', 'ledwo stać na nogach', 'padać ze zmęczenia', 'słaniać się na nogach'],
      like: ['zmęczyć się', 'zmęczony', 'padać', 'upaść', 'przewrócić się'],
    }
  ),
  verb(
    'gadać bzdury',
    'нести чушь',
    'to talk nonsense',
    'Prognoza *gada bzdury*: miało być słońce, a po podwórku pływa leżak.',
    {
      also: [
        'gadać głupoty',
        'pleść bzdury',
        'pleść głupoty',
        'opowiadać bzdury',
        'mówić bzdury',
        'bredzić',
      ],
      like: [
        'bzdura',
        'zmyślić',
        'kłamać',
        'żartować',
        'ściemniać',
        'lać wodę',
        'gadać',
        'przesadzać',
        'głupota',
      ],
    }
  ),
  verb(
    'wkręcić',
    'вкрутить; разыграть',
    'to screw in; to have somebody on',
    'Brat *wkręcił* mnie, że w tym jeziorze są delfiny. Wzięłam lornetkę.',
    {
      also: ['nabrać', 'przykręcić'],
      like: ['przykręcić', 'zakręcić', 'nabrać', 'oszukać', 'żartować', 'ściemniać', 'kręcić'],
      pair: 'wkręcać',
    }
  ),
  verb(
    'ściemniać',
    'заливать, привирать, темнить',
    'to bluff, to make things up',
    'Mówi przez telefon, że już jedzie, ale *ściemnia*. Słychać suszarkę do włosów.',
    {
      also: ['kłamać', 'wciskać kit', 'bajerować', 'kręcić'],
      like: [
        'kłamać',
        'oszukać',
        'udawać',
        'zmyślić',
        'ściema',
        'gadać bzdury',
        'wkręcić',
        'kombinować',
        'żartować',
        'zdradzić',
      ],
    }
  ),
  verb(
    'dać znać',
    'дать знать, сообщить',
    'to let somebody know',
    '*Daj znać*, kiedy będziesz wsiadać do tramwaju, to wstawię pierogi.',
    {
      also: ['powiadomić', 'zawiadomić', 'poinformować', 'odezwać się'],
      like: [
        'poinformować',
        'odezwać się',
        'powiedzieć',
        'dzwonić',
        'pisać',
        'zgłosić',
        'powiadomienie',
        'ostrzec',
        'donieść',
      ],
      pair: 'dawać znać',
    }
  ),
  verb(
    'strzelić focha',
    'надуться, надуть губы',
    'to go off in a huff',
    'Kuzynka *strzeliła focha*, bo nikt nie zauważył nowej grzywki. Różnica: dwa milimetry.',
    {
      also: ['strzelać focha', 'obrazić się', 'walnąć focha'],
      like: ['obrażać się', 'mieć pretensje', 'złość', 'wściekły', 'mieć muchy w nosie'],
    }
  ),
  other(
    'na maksa',
    'по максимуму, на полную',
    'to the max, totally',
    'Radio *na maksa*, okna otwarte, a ja śpiewam nie tę zwrotkę.',
    {
      also: ['na całego', 'na full', 'maksymalnie', 'do oporu'],
      like: [
        'bardzo',
        'całkiem',
        'kompletnie',
        'całkowicie',
        'strasznie',
        'mocno',
        'zupełnie',
        'na bank',
      ],
    }
  ),
  other(
    'bez przesady',
    'не преувеличивай, без фанатизма',
    'steady on, within reason',
    'Codziennie basen o szóstej? *Bez przesady*, o szóstej pływam jeszcze w kołdrze.',
    {
      also: ['nie przesadzaj', 'nie przesadzajmy'],
      like: [
        'przesadzać',
        'daj spokój',
        'spokojnie',
        'no weź',
        'no co ty',
        'wyluzować',
        'nie ma mowy',
      ],
    }
  ),
  other(
    'no właśnie',
    'вот именно, в том-то и дело',
    'exactly, that’s just it',
    'Pytasz, czemu wróciłam bez zakupów? *No właśnie*, lista została na stole.',
    {
      also: ['właśnie', 'dokładnie', 'otóż to', 'właśnie tak'],
      like: [
        'właśnie',
        'dokładnie',
        'tak',
        'racja',
        'oczywiście',
        'faktycznie',
        'na bank',
        'rzeczywiście',
        'akurat',
      ],
    }
  ),
  other(
    'dawaj',
    'давай!, ну же!',
    'come on!, go on!',
    '*Dawaj*, jeszcze dwa schodki! Ten fortepian sam na górę nie wejdzie.',
    { also: ['dawajcie', 'dalej', 'dajesz', 'śmiało'], like: ['no weź', 'dać', 'naprzód'] }
  ),
  other(
    'trzymaj się',
    'пока; держись',
    'take care; hang in there',
    '*Trzymaj się*, zadzwonię w niedzielę. Najpóźniej za trzy niedziele.',
    {
      also: ['trzymajcie się', 'na razie', 'trzym się', 'pa'],
      like: [
        'cześć',
        'na razie',
        'do zobaczenia',
        'do widzenia',
        'trzymać',
        'żegnać się',
        'dopóki',
        'póki',
      ],
    }
  ),
  other(
    'jak leci',
    'как жизнь?, как оно?',
    'how’s it going?',
    '*Jak leci*? U mnie szybko: dopiero był poniedziałek, a już jest piątek.',
    {
      also: ['co słychać', 'jak tam', 'co tam', 'jak się masz', 'jak żyjesz'],
      like: ['co słychać', 'cześć'],
    }
  ),
  other(
    'spokojna głowa',
    'не переживай, всё схвачено',
    'don’t worry, it’s all under control',
    '*Spokojna głowa*, mam mapę, kompas i numer do mamy.',
    {
      also: ['bez obaw', 'nie martw się', 'spokojnie'],
      like: [
        'nie ma sprawy',
        'spoko',
        'spokojnie',
        'daj spokój',
        'martwić się',
        'na bank',
        'wyluzować',
        'na pewno',
      ],
    }
  ),
  other(
    'na bank',
    'стопудово, точно',
    'for sure, definitely',
    'Klucze *na bank* są w kurtce. A kurtka jest w pralni.',
    {
      also: ['na pewno', 'na sto procent', 'z pewnością', 'na stówę'],
      like: [
        'na pewno',
        'oczywiście',
        'pewnie',
        'zdecydowanie',
        'naprawdę',
        'koniecznie',
        'no właśnie',
        'pewny',
        'spokojna głowa',
        'na maksa',
        'dokładnie',
      ],
    }
  ),
  other(
    'co słychać',
    'как дела?, что нового?',
    'how are things?, what’s new?',
    '*Co słychać*? U nas od poniedziałku głównie remont.',
    {
      also: ['co nowego', 'co tam', 'jak leci', 'co u ciebie', 'jak się masz'],
      like: ['jak leci', 'słychać', 'cześć'],
    }
  ),
  other(
    'nie ma mowy',
    'и речи быть не может, ни за что',
    'no way, out of the question',
    'Karaoke? *Nie ma mowy*. Najpierw niech zaśpiewa pan Rudek.',
    {
      also: ['mowy nie ma', 'nie ma szans', 'wykluczone', 'w życiu'],
      like: ['nigdy', 'odmawiać', 'niemożliwy', 'no co ty', 'zakaz', 'bez przesady', 'wcale'],
    }
  ),
  other(
    'no co ty',
    'да ты что!, да ну!',
    'you’re kidding!, of course not!',
    'Obrażony? *No co ty*. Po prostu od wczoraj interesuje mnie widok z okna.',
    {
      also: ['co ty', 'no coś ty', 'coś ty', 'co ty gadasz', 'żartujesz'],
      like: [
        'daj spokój',
        'no weź',
        'serio',
        'naprawdę',
        'żartować',
        'nie ma mowy',
        'bez przesady',
        'skąd',
        'wcale',
      ],
    }
  ),
  other(
    'i tyle',
    'и всё, вот и весь сказ',
    'and that’s it, and that’s that',
    'Przepis na jajecznicę: jajka, masło *i tyle*. Resztę zrobi głód.',
    {
      also: ['i już', 'i koniec', 'i kropka', 'i wszystko'],
      like: ['tylko', 'koniec', 'już', 'tyle', 'wystarczyć', 'w końcu'],
    }
  ),
];

export const gaps: Record<string, Gap> = {
  'daj spokój': [
    'Daj ___, to tylko mała plamka. Nie będziesz przecież z jej powodu zmieniać całej sukienki.',
    'spokój | przykład | prezent',
  ],
  'no weź': [
    '___, nie bądź taka, zostań jeszcze pół godziny. Zaraz wyjmuję ciasto z piekarnika.',
    'No weź | Co słychać | Do widzenia',
  ],
  'nie ma sprawy': [
    'Jasne, nie ma ___, chętnie ci pomogę z przeprowadzką. W sobotę i tak się nudzę.',
    'sprawy | mowy | zgody',
  ],
  masakra: [
    'Na drogach dziś ___: trzy godziny stania, wszyscy trąbią i nikt nie jedzie.',
    'masakra | pustka | cisza',
  ],
  ściema: [
    'Pisał, że stoi w korku, ale to ___. Widziałam go wtedy na tarasie z lodami.',
    'ściema | prawda | przygoda',
  ],
  'na luzie': [
    'Zostaw garnitur w szafie, u nas w firmie ubieramy się ___: dżinsy, bluza i już.',
    'na luzie | na galowo | na wesele',
  ],
  obciach: [
    'Dla nastolatka to ___, kiedy mama macha mu chusteczką pod szkołą. Ze wstydu udaje, że jej nie zna.',
    'obciach | zaszczyt | obowiązek',
  ],
  żenada: [
    'Spóźnili się godzinę, grali fałszywie i jeszcze obrazili publiczność. Co za ___, chcę zwrotu pieniędzy!',
    'żenada | przerwa | próba',
  ],
  knajpa: [
    'Nie chce nam się gotować, więc idziemy coś zjeść do ___ na rogu.',
    'knajpy | apteki | pralni',
  ],
  stówa: [
    'Strzyżenie kosztuje dokładnie sto złotych, więc daję ___ i nie czekam na resztę.',
    'stówę | dychę | złotówkę',
  ],
  dycha: [
    'Dwie drożdżówki po pięć złotych to razem ___. Zapłacę kartą.',
    'dycha | stówa | czwórka',
  ],
  piątka: [
    'Cała klasa pisała dyktando, a ___ dostała tylko moja córka: nie zrobiła ani jednego błędu.',
    'piątkę | jedynkę | dwójkę',
  ],
  kumpela: [
    'W piątek siedzę u ___: zjemy pizzę, poplotkujemy i nikt nie będzie patrzył na zegarek.',
    'kumpeli | dentystki | urzędniczki',
  ],
  fucha: [
    'Na co dzień pracuje w biurze, a w weekendy bierze ___: maluje ludziom mieszkania.',
    'fuchy | urlopy | kredyty',
  ],
  gęba: [
    'Nie gadaj z pełną ___, najpierw przełknij. Nikt nie wie, czy chcesz soli, czy pomocy.',
    'gębą | głową | torbą',
  ],
  bajer: [
    'Ten odkurzacz ma pełno ___: sam jeździ, gada po angielsku i wysyła mi zdjęcia podłogi.',
    'bajerów | worków | kabli',
  ],
  nudziarz: [
    'Unikam go na imprezach. To straszny ___, przez cały wieczór mówi o swoim kredycie.',
    'nudziarz | śpioch | siłacz',
  ],
  wpadka: [
    'Prezenterka zaliczyła ___: na początku programu powiedziała „dobranoc”.',
    'wpadkę | wycieczkę | zniżkę',
  ],
  wyluzować: [
    'Nie denerwuj się tak, ___! Do pociągu mamy jeszcze dwie godziny.',
    'wyluzuj | przyspiesz | pobiegnij',
  ],
  zwariować: [
    'Od tego wiercenia za ścianą można ___. Nie da się ani myśleć, ani spać.',
    'zwariować | zasnąć | wyzdrowieć',
  ],
  kombinować: [
    'Klucze zostały w środku, więc całą rodziną ___, jak by tu wejść przez balkon.',
    'kombinujemy | zapominamy | ukrywamy',
  ],
  załapać: [
    'Powtórz, proszę, bo nie ___. Najpierw wciskam zielony guzik czy czerwony?',
    'załapałam | zapomniałam | zaspałam',
  ],
  czaić: [
    'Nie ___, o co chodzi w tym filmie. Wytłumacz mi, kim jest ten gość i dlaczego gada z kaktusem.',
    'czaję | ukrywam | zdradzam',
  ],
  nawalić: [
    'Winda znowu ___, więc niesiemy wózek na szóste piętro.',
    'nawaliła | ruszyła | przyspieszyła',
  ],
  'padać z nóg': [
    'Po całym dniu przeprowadzki padam z ___ i marzę tylko o łóżku.',
    'nóg | rąk | pleców',
  ],
  'gadać bzdury': [
    'Nie słuchaj go, on ___. Od zimnej wody włosy wcale nie rosną szybciej.',
    'gada bzdury | mówi prawdę | ma rację',
  ],
  wkręcić: [
    'Ta żarówka jest przepalona. ___ nową, bo zaraz będziemy jeść kolację przy świetle telefonu.',
    'Wkręć | Zgaś | Stłucz',
  ],
  ściemniać: [
    'Nie ___, że nie masz czasu. Przecież od godziny oglądasz filmiki o pandach.',
    'ściemniaj | obiecuj | zgaduj',
  ],
  'dać znać': [
    'Jeśli coś się zmieni, daj ___ choćby SMS-em, żebym nie czekała na dworcu sama.',
    'znać | spać | jeść',
  ],
  'strzelić focha': [
    'Nie zaprosiliśmy wujka na grilla, więc ___ i od tygodnia nie odbiera telefonu.',
    'strzelił focha | strzelił bramkę | pękł ze śmiechu',
  ],
  'na maksa': [
    'Zmarzłam na przystanku, więc odkręciłam w domu kaloryfer ___. Zaraz będzie gorąco.',
    'na maksa | na niby | na raty',
  ],
  'bez przesady': [
    'Lubię porządek, ale ___: nie będę przecież prasować ręczników kuchennych.',
    'bez przesady | bez wątpienia | bez powodu',
  ],
  'no właśnie': [
    'Mówisz, że jest już późno na film. ___, dlatego wybrałam taki, który trwa godzinę.',
    'No właśnie | Nic podobnego | Ależ skąd',
  ],
  dawaj: [
    '___, biegniemy! Tramwaj już zamyka drzwi, a następny jest dopiero rano.',
    'Dawaj | Siadaj | Zwalniaj',
  ],
  'trzymaj się': [
    'Muszę lecieć na pociąg. ___ się, do jutra! I pozdrów ode mnie rodziców.',
    'Trzymaj | Obudź | Obraź',
  ],
  'jak leci': [
    'Cześć, jak ___? Wieki cię nie widziałem! Nadal grasz na perkusji?',
    'leci | wieje | smakuje',
  ],
  'spokojna głowa': [
    'Spokojna ___, bilety mam w telefonie, a telefon właśnie ładuję.',
    'głowa | noga | szyja',
  ],
  'na bank': [
    'Przyjdę ___. Bilet już kupiłam, a w pracy wzięłam wolne.',
    'na bank | na pamięć | na głos',
  ],
  'co słychać': [
    'Cześć! Co ___ u twoich rodziców? Tata dalej chodzi na kurs tańca?',
    'słychać | widać | czuć',
  ],
  'nie ma mowy': [
    'Nie ma ___, żebym skoczyła ze spadochronem. Boję się nawet krzesła na kółkach.',
    'mowy | sprawy | rady',
  ],
  'no co ty': [
    'Ja się boję? ___, wcale się nie boję! Po prostu wolę oglądać tego psa zza drzwi.',
    'No co ty | Masz rację | Zgadza się',
  ],
  'i tyle': [
    'Nie ma w tym żadnej tajemnicy: mieszasz, wsypujesz cukier, czekasz kwadrans i ___.',
    'tyle | wiele | ile',
  ],
};

export const signs: Record<string, Sign> = {};
