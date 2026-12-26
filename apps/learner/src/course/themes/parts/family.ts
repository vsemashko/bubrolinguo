import type { Gap, Word } from '../../vocabulary.ts';
import { noun, verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  noun(
    'rodzeństwo',
    'братья и сёстры',
    'brothers and sisters, siblings',
    'Mam czworo *rodzeństwa*, więc do dziś jem szybko i pilnuję talerza.',
    { also: ['bracia i siostry'] }
  ),
  noun(
    'teściowa',
    'тёща, свекровь',
    'a mother-in-law',
    'Co niedzielę gram z *teściową* w szachy. Prowadzi sto do zera i udaje, że to przypadek.'
  ),
  noun(
    'wnuk',
    'внук',
    'a grandson',
    '*Wnuk* pokazał babci, jak wysyłać zdjęcia. Teraz codziennie dostaje dwadzieścia, wszystkie z kotem.',
    { also: ['wnuczek'] }
  ),
  noun(
    'rozwód',
    'развод',
    'a divorce',
    'Po *rozwodzie* widują się częściej niż przedtem, bo oboje chodzą na spacery z tym samym psem.'
  ),
  verb(
    'urodzić się',
    'родиться',
    'to be born',
    'Profesor *urodził się* dwudziestego dziewiątego lutego i raz na cztery lata zapomina o urodzinach.',
    { also: ['przyjść na świat'], pair: 'rodzić się' }
  ),
  verb(
    'wychować',
    'воспитать, вырастить',
    'to bring up, to raise',
    'Babcia *wychowała* sześcioro dzieci, więc żaden szef nie robi na niej wrażenia.',
    { pair: 'wychowywać' }
  ),
  verb(
    'opiekować się',
    'заботиться, присматривать',
    'to look after',
    'W sierpniu *opiekuję się* kotem sąsiadów. Kot uważa, że jest odwrotnie.',
    { also: ['zajmować się', 'troszczyć się'], pair: 'zaopiekować się' }
  ),
  verb(
    'kłócić się',
    'ссориться',
    'to quarrel, to argue',
    'Moi bracia *kłócą się* o wszystko, nawet o to, kto zaczął.',
    { also: ['sprzeczać się'], pair: 'pokłócić się' }
  ),
  verb(
    'pogodzić się',
    'помириться',
    'to make up after a quarrel',
    'Rano była wielka kłótnia, ale przed obiadem się *pogodzili*, bo ktoś musiał obrać ziemniaki.',
    { like: ['dogadać się'], pair: 'godzić się' }
  ),
  verb(
    'zakochać się',
    'влюбиться',
    'to fall in love',
    'Teodor *zakochał się* w niej od razu, kiedy zobaczył, jak równo układa ręczniki.',
    { pair: 'zakochiwać się' }
  ),
  other(
    'dorosły',
    'взрослый',
    'grown-up, adult',
    'Jestem *dorosłym* człowiekiem, więc mogę zjeść tort na śniadanie. I nikomu o tym nie powiem.'
  ),
  other(
    'podobny',
    'похожий',
    'similar, alike',
    'Bliźniacy są do siebie tak *podobni*, że babcia na wszelki wypadek obu karmi dwa razy.'
  ),
  noun(
    'dzieciństwo',
    'детство',
    'childhood',
    'W *dzieciństwie* nikt nie chce spać po obiedzie, a potem każdy marzy o tym całe życie.'
  ),
  noun(
    'rocznica',
    'годовщина',
    'an anniversary',
    'Zapomniał o *rocznicy* ślubu, więc kupił trzy bukiety: za ten rok, za zeszły i na zapas.'
  ),
  noun(
    'wspomnienie',
    'воспоминание',
    'a memory',
    'Moje najmilsze *wspomnienie* z gór to dzień, kiedy padało i nikt nie kazał mi chodzić.'
  ),
  noun(
    'przyjaźń',
    'дружба',
    'a friendship',
    'Ich *przyjaźń* zaczęła się w windzie, która stanęła między piętrami na dwie godziny.'
  ),
  noun(
    'małżeństwo',
    'брак (супружество)',
    'a marriage',
    'Ich *małżeństwo* trwa, bo każde ma własnego pilota do telewizora.'
  ),
  noun(
    'wesele',
    'свадьба (праздник)',
    'a wedding reception',
    'Na *weselu* wujek tańczył tak długo, że wrócił do domu w jednym bucie.'
  ),
  noun(
    'synowa',
    'невестка (жена сына)',
    'a daughter-in-law',
    'Moja *synowa* gotuje świetnie, ale jej przepisy są chronione hasłem.'
  ),
  noun(
    'zięć',
    'зять (муж дочери)',
    'a son-in-law',
    'Mój *zięć* naprawił kran i od tej pory jest ulubieńcem całej rodziny.'
  ),
  noun(
    'przodek',
    'предок',
    'an ancestor',
    'Profesor twierdzi, że jego *przodek* też szukał okularów, które miał na nosie.'
  ),
  noun(
    'pokolenie',
    'поколение',
    'a generation',
    'Młodsze *pokolenie* już czwarty raz tłumaczy starszemu, jak wysłać zdjęcie.'
  ),
  noun(
    'niemowlę',
    'младенец',
    'a baby',
    '*Niemowlę* spało spokojnie, dopóki wszyscy nie zaczęli szeptać.'
  ),
  noun(
    'nastolatek',
    'подросток',
    'a teenager',
    'Nasz *nastolatek* odpowiada na pytania jednym słowem, i to nie zawsze.'
  ),
  verb(
    'dorastać',
    'взрослеть',
    'to grow up',
    'Dzieci *dorastają*, a rodzice dalej pytają, czy zjadły obiad.',
    { pair: 'dorosnąć' }
  ),
  noun(
    'ciąża',
    'беременность',
    'a pregnancy',
    'W *ciąży* siostra jadła ogórki z miodem i nikomu nie pozwalała tego komentować.'
  ),
  noun(
    'przedszkole',
    'детский сад',
    'a nursery school',
    'W *przedszkolu* córka nauczyła się piosenki i śpiewa ją od szóstej rano.'
  ),
  noun(
    'bajka',
    'сказка',
    'a fairy tale',
    'W tej *bajce* smok nikogo nie zjada, bo przeszedł na dietę z kapusty.'
  ),
  verb(
    'rozpieszczać',
    'баловать',
    'to spoil (a child)',
    'Szarlotka tak *rozpieszcza* gości, że nikt nie chce wracać do domu.',
    { pair: 'rozpieścić' }
  ),
  verb(
    'przytulić',
    'обнять и прижать к себе',
    'to cuddle, to hug',
    '*Przytuliłam* brata, a on zapytał, czego tym razem potrzebuję.',
    { pair: 'przytulać' }
  ),
  verb(
    'pocałować',
    'поцеловать',
    'to kiss',
    'Dzejson *pocałował* swoje nowe nożyczki i od razu się tego wyparł.',
    { pair: 'całować' }
  ),
  verb(
    'ożenić się',
    'жениться',
    'to get married (of a man)',
    'Mój wujek *ożenił się* z dentystką i od tamtej pory myje zęby trzy razy dziennie.',
    { pair: 'żenić się' }
  ),
  verb(
    'rozstać się',
    'расстаться',
    'to split up',
    '*Rozstali się* spokojnie i tylko o ekspres do kawy walczyli miesiąc.',
    { pair: 'rozstawać się' }
  ),
  noun(
    'związek',
    'отношения пары, союз',
    'a relationship, a link',
    'Ich *związek* przetrwał nawet wspólne malowanie kuchni.'
  ),
  noun(
    'randka',
    'свидание (романтическое)',
    'a date',
    'Na pierwszą *randkę* Teodor przyszedł z planem awaryjnym na wypadek deszczu.'
  ),
  other(
    'wierny',
    'верный, преданный',
    'faithful, loyal',
    'Nasz *wierny* budzik dzwoni o szóstej, także w niedzielę.'
  ),
  verb(
    'przyjaźnić się',
    'дружить',
    'to be friends',
    '*Przyjaźnię się* z piekarzem i nie jest to zupełnie bezinteresowne.',
    { pair: 'zaprzyjaźnić się' }
  ),
  noun(
    'młodość',
    'молодость',
    'youth',
    'W *młodości* pan Rudek podobno tańczył i nawet się przy tym uśmiechał.'
  ),
  noun(
    'teść',
    'тесть, свёкор',
    'a father-in-law',
    '*Teść* chwali mój bigos, ale po dokładkę sięga tylko do garnka teściowej.',
    { like: ['szwagier', 'zięć'] }
  ),
  noun(
    'szwagier',
    'шурин, деверь, муж сестры',
    'a brother-in-law',
    '*Szwagier* powiedział, że naprawi kran w pięć minut. To było w sobotę, dziś jest środa.',
    { like: ['teść', 'zięć'] }
  ),
  noun(
    'szwagierka',
    'золовка, свояченица, жена брата',
    'a sister-in-law',
    '*Szwagierka* pyta przez telefon, kiedy wpadniemy, a w tle słyszę, że brat już chowa ciasto.',
    { also: ['bratowa'], like: ['synowa', 'teściowa'] }
  ),
  noun(
    'narzeczony',
    'жених',
    'a fiancé',
    'Mój *narzeczony* zna już moją mamę, moje wady i nasz wspólny kredyt. Można brać ślub.',
    { like: ['chłopak', 'partner', 'narzeczona'] }
  ),
  noun(
    'narzeczona',
    'невеста',
    'a fiancée',
    'Moja *narzeczona* zaplanowała wesele w tabeli. Ja jestem w wierszu czterdziestym drugim.',
    { like: ['dziewczyna', 'panna', 'narzeczony'] }
  ),
  noun(
    'chrzest',
    'крещение, крестины',
    'a christening, a baptism',
    'Na *chrzest* syna przyjechała cała rodzina, nawet wujek z Kanady.',
    { also: ['chrzciny'] }
  ),
];

export const gaps: Record<string, Gap> = {
  rodzeństwo: [
    'Nie mam ___: ani brata, ani siostry. Dlatego w domu zawsze winny był pies.',
    'rodzeństwa | doświadczenia | zaproszenia',
  ],
  teściowa: [
    'Moja siostra i jej ___, czyli mama męża, co środę chodzą we dwie na siłownię.',
    'teściowa | przychodnia | kolejka',
  ],
  wnuk: [
    'Córka sąsiadki urodziła synka. Sąsiadka ma więc ___ i już trzysta zdjęć w telefonie.',
    'wnuka | hydraulika | właściciela',
  ],
  rozwód: [
    'Nie są już małżeństwem, bo wzięli ___, ale ekspres do kawy nadal mają wspólny.',
    'rozwód | paragon | prysznic',
  ],
  'urodzić się': [
    'Kiedy nasza córka się ___, ważyła trzy kilo i od razu miała własne zdanie.',
    'urodziła | rozłączyła | upewniła',
  ],
  wychować: [
    'Dziadkowie ___ pięcioro dzieci w dwóch pokojach. Nikt nie miał swojego, nawet dziadek.',
    'wychowali | podpisali | zarezerwowali',
  ],
  'opiekować się': [
    'Kiedy wyjeżdżam, babcia ___ się moim kotem. Potem kot nie chce wracać, bo u niej jadł rosół.',
    'opiekuje | rozłącza | psuje',
  ],
  'kłócić się': [
    'Rodzice znowu się ___ o to, kto zgubił pilota, a pilot leży w lodówce.',
    'kłócą | zapisują | wprowadzają',
  ],
  'pogodzić się': [
    'Najpierw on przeprosił, potem ona i w końcu się ___. Nikt już nie pamięta, o co poszło.',
    'pogodzili | przesłyszeli | przydali',
  ],
  'zakochać się': [
    'Dzejson ___ się w dziewczynie z piekarni i codziennie kupuje trzy chleby, choć mieszka sam.',
    'zakochał | zapisał | upewnił',
  ],
  dorosły: [
    'To bilet dla dzieci, a pan jest ___. Żona mówi co innego? I tak musi pan dopłacić.',
    'dorosły | umeblowany | zatłoczony',
  ],
  podobny: [
    'Syn jest bardzo ___ do ojca: ten sam nos, ten sam śmiech i to samo „zaraz”.',
    'podobny | aktualny | nieczynny',
  ],
  dzieciństwo: [
    'Znamy się od ___: w piaskownicy zabrał mi łopatkę i do dziś jej nie oddał.',
    'dzieciństwa | zaświadczenia | pokrętła',
  ],
  rocznica: [
    'W sobotę mamy piątą ___ ślubu. Mąż pamięta, bo kartka wisi na lodówce od stycznia.',
    'rocznicę | gwarancję | żarówkę',
  ],
  wspomnienie: [
    'Telefon ze zdjęciami wpadł do morza, ale ___ z tych wakacji nadal mam w głowie.',
    'wspomnienia | wiadra | piętra',
  ],
  przyjaźń: [
    'Od przedszkola mówią sobie wszystko i nigdy się nie obrażają. Prawdziwa ___ zdarza się rzadko.',
    'przyjaźń | przesiadka | żarówka',
  ],
  małżeństwo: [
    'Ślub wzięli wiosną, a już jesienią ich ___ przeszło ciężką próbę: razem składali szafę.',
    'małżeństwo | wesele | dzieciństwo',
  ],
  wesele: [
    'Po ślubie w urzędzie było ___ na sto osób: obiad, orkiestra i tańce do rana.',
    'wesele | zebranie | śniadanie',
  ],
  synowa: [
    'Nasz syn się ożenił i teraz mamy ___, która naprawdę lubi nasze rodzinne obiady.',
    'synową | teściową | bratową',
  ],
  zięć: [
    'Córka wyszła za stolarza i teraz mój ___ robi mi półki za darmo.',
    'zięć | teść | dziadek',
  ],
  przodek: [
    'Babcia mówi, że nasz ___ sprzed trzystu lat był rycerzem. Dokumenty twierdzą, że pasł gęsi.',
    'przodek | wnuk | zięć',
  ],
  pokolenie: [
    'Pod jednym dachem mieszkają tu trzy ___: babcia, jej córka i mały wnuczek.',
    'pokolenia | małżeństwa | niemowlęta',
  ],
  niemowlę: [
    'Szukam prezentu dla trzymiesięcznego ___. Książka kucharska odpada, może więc grzechotka?',
    'niemowlęcia | nastolatka | studenta',
  ],
  nastolatek: [
    'Nasz syn ma już piętnaście lat. Jak każdy ___ śpi do południa i wie wszystko lepiej.',
    'nastolatek | przedszkolak | emeryt',
  ],
  dorastać: [
    'Córka wyraźnie ___: sama gotuje, płaci rachunki i pyta mnie, czy wzięłam szalik.',
    'dorasta | marudzi | zasypia',
  ],
  ciąża: [
    'Lekarz potwierdził, że to ___, więc za osiem miesięcy zostaniemy rodzicami.',
    'ciąża | grypa | alergia',
  ],
  przedszkole: [
    'Nasz czteroletni syn chodzi już do ___ i codziennie przynosi nam nową piosenkę.',
    'przedszkola | liceum | urzędu',
  ],
  bajka: [
    'Tata czytał córce ___ o smoku tak długo, że sam zasnął, a ona czekała na zakończenie.',
    'bajkę | instrukcję | umowę',
  ],
  rozpieszczać: [
    'Dziadkowie strasznie ___ wnuczkę: wolno jej wszystko, a na śniadanie dostaje lody.',
    'rozpieszczają | krytykują | męczą',
  ],
  przytulić: [
    'Córka płakała po złym śnie, więc mama mocno ją ___ i siedziała przy niej, aż zasnęła.',
    'przytuliła | obudziła | ukarała',
  ],
  pocałować: [
    'Żaba czekała, aż ktoś ją ___, bo liczyła, że wtedy zamieni się w księcia.',
    'pocałuje | nakarmi | narysuje',
  ],
  'ożenić się': [
    'Mój brat ___ z koleżanką z pracy i od soboty ma żonę, a ja wreszcie bratową.',
    'ożenił się | rozwiódł się | pokłócił się',
  ],
  'rozstać się': [
    'Byli razem pięć lat, ale w maju ___ i każde poszło w swoją stronę.',
    'rozstali się | pobrali się | poznali się',
  ],
  związek: [
    'Nie są małżeństwem, ale od trzech lat są razem i dobrze im ze sobą. To bardzo udany ___.',
    'związek | ślub | rozwód',
  ],
  randka: [
    'Umył włosy, włożył nową koszulę i kupił różę, bo wieczorem ma z koleżanką z biura pierwszą ___.',
    'randkę | kłótnię | rozprawę',
  ],
  wierny: [
    'Pies czekał na panią pod sklepem dwie godziny w deszczu. Trudno o bardziej ___ przyjaciela.',
    'wiernego | niecierpliwego | nieśmiałego',
  ],
  'przyjaźnić się': [
    'Z Karoliną ___ od przedszkola: znamy swoje sekrety i pożyczamy sobie sukienki.',
    'przyjaźnimy się | mijamy się | sądzimy się',
  ],
  młodość: [
    'W ___ dziadek tańczył do rana, a teraz zasypia w fotelu przed wiadomościami.',
    'młodości | starości | przyszłości',
  ],
  teść: [
    'Ojciec mojej żony to mój ___, ale na ryby jeździmy jak dwaj koledzy.',
    'teść | zięć | wujek',
  ],
  szwagier: [
    'Moja siostra wyszła za mąż i mam teraz ___, który zna się absolutnie na wszystkim.',
    'szwagra | zięcia | teścia',
  ],
  szwagierka: [
    'Mój brat się ożenił, więc mam wreszcie ___, z którą mogę na niego narzekać.',
    'szwagierkę | synową | teściową',
  ],
  narzeczony: [
    'Ten wysoki to jeszcze nie mąż mojej siostry, tylko ___. Ślub biorą dopiero w czerwcu.',
    'narzeczony | kuzyn | szwagier',
  ],
  narzeczona: [
    'Zapytał, ona powiedziała „tak” i dostała pierścionek, więc to już nie jego dziewczyna, tylko ___.',
    'narzeczona | koleżanka | siostra',
  ],
  chrzest: [
    'Siostra urodziła synka. W niedzielę jest jego ___ i to ja będę matką chrzestną.',
    'chrzest | ślub | egzamin',
  ],
};

export const signs: Record<string, Sign> = {
  rodzeństwo: 'people-circle',
  teściowa: 'woman',
  wnuk: 'mdi:human-male-child',
  rozwód: 'heart-dislike',
  'urodzić się': 'mdi:baby-bottle',
  wychować: 'arrow-up-circle',
  'opiekować się': 'shield',
  'kłócić się': 'mdi:message-flash',
  'pogodzić się': 'mdi:heart-plus',
  'zakochać się': 'heart',
  dorosły: 'man',
  podobny: 'duplicate',
  dzieciństwo: 'paper-plane',
  rocznica: 'calendar-number',
  wspomnienie: 'images',
  przyjaźń: 'mdi:account-heart',
  małżeństwo: 'mdi:ring',
  wesele: 'mdi:cake-layered',
  synowa: 'mdi:human-female',
  zięć: 'mdi:face-man',
  przodek: 'mdi:family-tree',
  pokolenie: 'mdi:timeline',
  niemowlę: 'mdi:baby',
  nastolatek: 'mdi:human-child',
  dorastać: 'mdi:elevation-rise',
  ciąża: 'mdi:human-pregnant',
  przedszkole: 'mdi:chair-school',
  bajka: 'mdi:castle',
  rozpieszczać: 'mdi:candy',
  przytulić: 'mdi:human-male-female',
  pocałować: 'mdi:lipstick',
  'ożenić się': 'mdi:gender-male',
  'rozstać się': 'mdi:scissors-cutting',
  związek: 'mdi:link-box',
  randka: 'mdi:glass-wine',
  wierny: 'mdi:dog',
  'przyjaźnić się': 'mdi:human-greeting-proximity',
  młodość: 'mdi:skateboard',
  narzeczony: 'fa:champagne-glasses',
  narzeczona: 'mdi:head-heart',
  chrzest: 'fa:church',
};
