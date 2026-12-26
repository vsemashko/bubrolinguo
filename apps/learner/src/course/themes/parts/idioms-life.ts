import type { Gap, Word } from '../../vocabulary.ts';
import { verb, other } from './make.ts';
import type { Sign } from './signs.ts';

export const vocabulary: Word[] = [
  other(
    'bułka z masłem',
    'пара пустяков, проще простого',
    'a piece of cake',
    'Wymiana kranu to *bułka z masłem*, mówił mąż. Od wczoraj mamy w łazience basen.',
    { also: ['pestka'], like: ['łatwy', 'prosty'] }
  ),
  verb(
    'trzymać kciuki',
    'держать кулачки, желать удачи',
    'to keep one’s fingers crossed',
    'Cała klatka schodowa *trzyma kciuki* za mój egzamin. Boję się wrócić do domu.'
  ),
  verb(
    'robić z igły widły',
    'делать из мухи слона',
    'to make a mountain out of a molehill',
    'Zgubiłem jedną łyżeczkę, a ciotka dzwoni po całej rodzinie. Ona zawsze *robi z igły widły*.',
    { like: ['przesadzać', 'burza w szklance wody'] }
  ),
  verb(
    'owijać w bawełnę',
    'ходить вокруг да около',
    'to beat about the bush',
    'Nie *owijaj w bawełnę*: ile kosztowała ta lampa i czy powinnam usiąść?',
    { like: ['lać wodę'] }
  ),
  verb(
    'wpaść jak śliwka w kompot',
    'крупно влипнуть, попасть впросак',
    'to get into a fine mess',
    'Miałam tylko potrzymać dziecko i *wpadłam jak śliwka w kompot*: rodzice wracają o północy.'
  ),
  verb(
    'spaść z nieba',
    'появиться как нельзя кстати',
    'to be a godsend',
    'Mam trzy walizki, a winda nie działa. Dzejson po prostu *spadł* mi z nieba.',
    { like: ['w samą porę'], pair: 'spadać z nieba' }
  ),
  verb(
    'rzucać słowa na wiatr',
    'бросать слова на ветер',
    'to make empty promises',
    'Brat odda dług w piątek, tylko nie mówi w który. Po co *rzucać słowa na wiatr*?'
  ),
  verb(
    'nabić w butelkę',
    'обвести вокруг пальца, надуть',
    'to take somebody for a ride',
    'Autor kursu „Zostań bogaczem” *nabił w butelkę* trzysta osób. Sam bogaczem już został.',
    { also: ['zrobić w konia', 'wykiwać'], like: ['oszukać'], pair: 'nabijać w butelkę' }
  ),
  verb(
    'lać wodę',
    'лить воду, говорить не по делу',
    'to waffle',
    'Autor *leje wodę* już od trzystu stron. Jutro czytam ostatnią i dowiem się, o czym to.',
    { like: ['owijać w bawełnę'] }
  ),
  other(
    'co ma piernik do wiatraka',
    'при чём тут это?',
    'what’s that got to do with it?',
    'Zapomniałeś o rocznicy, bo był wiatr? *Co ma piernik do wiatraka*?'
  ),
  verb(
    'pójść po rozum do głowy',
    'взяться за ум, одуматься',
    'to come to one’s senses',
    'Wujek *poszedł po rozum do głowy* i sprzedał jacht. Mieszka przecież w górach.',
    { like: ['zastanowić się', 'przemyśleć'] }
  ),
  verb(
    'dolać oliwy do ognia',
    'подлить масла в огонь',
    'to add fuel to the fire',
    'Słowa „tylko się nie denerwuj” *dolały oliwy do ognia*. Kolację jem dziś sam.',
    { pair: 'dolewać oliwy do ognia' }
  ),
  verb(
    'wyjść na jaw',
    'открыться, всплыть (о тайне)',
    'to come to light',
    'Na weselu *wyszło na jaw*, że babcine pierogi zawsze były ze sklepu.',
    { like: ['okazać się', 'ujawnić'], pair: 'wychodzić na jaw' }
  ),
  other(
    'nie mój cyrk, nie moje małpy',
    'не моё дело, меня это не касается',
    'not my circus, not my problem',
    'Kuzyni znowu dzielą działkę. *Nie mój cyrk, nie moje małpy*, ja przyszłam na ciasto.',
    { also: ['to nie moja sprawa'] }
  ),
  verb(
    'upiec dwie pieczenie na jednym ogniu',
    'одним выстрелом убить двух зайцев',
    'to kill two birds with one stone',
    'Uczę się słówek na bieżni. Albo *upiekę dwie pieczenie na jednym ogniu*, albo spadnę.',
    { also: ['upiec dwie pieczenie przy jednym ogniu'] }
  ),
  verb(
    'kupić kota w worku',
    'купить кота в мешке',
    'to buy a pig in a poke',
    'Biuro podróży poleca „hotel niespodziankę”. *Kupuję kota w worku* i pakuję śpiwór.',
    { pair: 'kupować kota w worku' }
  ),
  verb(
    'mieć pełne ręce roboty',
    'быть по уши в делах',
    'to have one’s hands full',
    'Mama *ma pełne ręce roboty*: jutro Wigilia, a choinka jeszcze na targu.',
    { like: ['zajęty'] }
  ),
  verb(
    'wziąć nogi za pas',
    'пуститься наутёк, дать дёру',
    'to take to one’s heels',
    'Klient zobaczył rachunek za naprawę i *wziął nogi za pas*. Auto zostało w warsztacie.',
    { like: ['uciec'], pair: 'brać nogi za pas' }
  ),
  verb(
    'szukać igły w stogu siana',
    'искать иголку в стоге сена',
    'to look for a needle in a haystack',
    'Znaleźć klucze w tej torebce? *Szukam igły w stogu siana*, na razie mam bilet z lipca.'
  ),
  verb(
    'szukać dziury w całym',
    'придираться на пустом месте',
    'to nitpick, to find fault for no reason',
    'Klient *szuka dziury w całym*: pizza jest okrągła, a pudełko kwadratowe.',
    { like: ['krytykować', 'narzekać'] }
  ),
  other(
    'od deski do deski',
    'от корки до корки',
    'from cover to cover',
    'Przeczytałem instrukcję *od deski do deski*. Umiem ją złożyć, szafy nadal nie.'
  ),
  other(
    'na pierwszy rzut oka',
    'на первый взгляд',
    'at first glance',
    '*Na pierwszy rzut oka* w lodówce nic nie ma. Na drugi też nie.',
    { like: ['na oko'] }
  ),
  other(
    'na czarną godzinę',
    'на чёрный день',
    'for a rainy day',
    'Trzymałam czekoladę *na czarną godzinę*. Czarna godzina wybiła dziś o dziesiątej.',
    { like: ['na zapas', 'na wszelki wypadek'] }
  ),
  other(
    'jak grom z jasnego nieba',
    'как гром среди ясного неба',
    'like a bolt from the blue',
    'Słowa „zróbmy remont” spadły na mnie *jak grom z jasnego nieba*. Właśnie usiadłem.',
    { like: ['nagle'] }
  ),
  other(
    'strzał w dziesiątkę',
    'в самую точку, идеальный выбор',
    'spot on, exactly the right choice',
    'Nasz syn gra na perkusji. Prezent na jego urodziny to był *strzał w dziesiątkę*: słuchawki dla nas.',
    { also: ['strzałem w dziesiątkę'] }
  ),
  other(
    'prosto z mostu',
    'прямо в лоб, без обиняков',
    'straight out, bluntly',
    'Powiem *prosto z mostu*: zupa jest pyszna, tylko że to miał być tort.',
    { like: ['wprost', 'szczerze', 'otwarcie'] }
  ),
  other(
    'kropla w morzu',
    'капля в море',
    'a drop in the ocean',
    'Odkurzyłam pod kanapą. *Kropla w morzu*: mamy jeszcze trzy pokoje i psa.'
  ),
  verb(
    'mieć związane ręce',
    'руки связаны, ничего не поделать',
    'to have one’s hands tied',
    '„Chętnie dałbym wam wolny piątek, ale *mam związane ręce*”, mówi szef. Firma jest jego.'
  ),
  other(
    'burza w szklance wody',
    'буря в стакане воды',
    'a storm in a teacup',
    'Wujek i ciocia kłócą się o rodzynki w serniku. *Burza w szklance wody*, ale sernika już nie ma.',
    { like: ['robić z igły widły', 'awantura'] }
  ),
  verb(
    'mieć z głowy',
    'разделаться с чем-то',
    'to have over and done with',
    'Zakupy na święta *mam z głowy*. Zostały już tylko prezenty, sprzątanie i święta.'
  ),
  verb(
    'utknąć w martwym punkcie',
    'зайти в тупик, застрять (о деле)',
    'to reach a deadlock, to grind to a halt',
    'Remont *utknął w martwym punkcie*. Martwy punkt siedzi w kuchni i pije trzecią kawę.',
    { like: ['tkwić'] }
  ),
  other(
    'od ręki',
    'сразу на месте, при клиенте',
    'on the spot, while you wait',
    'Ślusarz mówi, że *od ręki* tego nie zrobi, bo jest kolejka. Stoję w niej sam.',
    { like: ['od razu', 'natychmiast', 'na miejscu', 'w mgnieniu oka'] }
  ),
  other(
    'na oko',
    'на глаз, примерно',
    'roughly, by eye',
    'Kucharz w telewizji soli *na oko*. On ma dobre oko, a ja mam słoną zupę.',
    { like: ['około', 'na pierwszy rzut oka'] }
  ),
  other(
    'na własną rękę',
    'самостоятельно, по своей инициативе',
    'on one’s own, without asking anyone',
    'Pan Rudek *na własną rękę* powiesił w windzie tabliczkę „Strefa ciszy”.',
    { like: ['sam'] }
  ),
  other(
    'krok po kroku',
    'шаг за шагом',
    'step by step',
    '*Krok po kroku* wracam do formy. Dziś zeszłam po pizzę schodami.',
    { also: ['krok za krokiem'], like: ['powoli', 'stopniowo'] }
  ),
  other(
    'klamka zapadła',
    'всё решено, пути назад нет',
    'the die is cast, there’s no going back',
    '*Klamka zapadła*: w lipcu przyjeżdżają teściowie. Kanapa jeszcze o niczym nie wie.',
    { like: ['ostatecznie'] }
  ),
  verb(
    'iść jak po maśle',
    'идти как по маслу',
    'to go like clockwork',
    'Moja dieta *idzie jak po maśle*. Może dlatego, że jem głównie masło.'
  ),
  other(
    'gra niewarta świeczki',
    'игра не стоит свеч',
    'it isn’t worth the trouble',
    'Godzina w korku po tańsze pomidory? *Gra niewarta świeczki*, ale sałatka dobra.',
    { also: ['gra nie warta świeczki', 'gra nie jest warta świeczki'] }
  ),
  other(
    'flaki z olejem',
    'скука смертная, тоска зелёная',
    'something as dull as ditchwater',
    'Ten film to *flaki z olejem*. Zasnął nawet bileter.',
    { also: ['nudny jak flaki z olejem', 'nudne jak flaki z olejem'], like: ['nudny', 'nuda'] }
  ),
  other(
    'musztarda po obiedzie',
    'поздно, поезд уже ушёл',
    'too late to be of any use',
    'Hotel dał nam mapę miasta w dniu wyjazdu. To się nazywa *musztarda po obiedzie*.',
    { like: ['późno'] }
  ),
  other(
    'w mgnieniu oka',
    'в мгновение ока',
    'in the blink of an eye',
    'Urlop minął *w mgnieniu oka*. Poniedziałek trwa już czwarty dzień.',
    { like: ['natychmiast', 'szybko', 'od razu', 'od ręki'] }
  ),
];

export const gaps: Record<string, Gap> = {
  'bułka z masłem': [
    'Test był banalnie łatwy, po prostu ___. Skończyłem przed czasem i jeszcze zjadłem jabłko.',
    'bułka z masłem | flaki z olejem | musztarda po obiedzie',
  ],
  'trzymać kciuki': [
    'Jutro o ósmej mam egzamin na prawo jazdy. Trzymaj za mnie ___!',
    'kciuki | palce | łokcie',
  ],
  'robić z igły widły': [
    'W raporcie brakuje jednego przecinka, a kierownik zwołuje zebranie. Jak zwykle ___.',
    'robi z igły widły | patrzy przez palce | bierze nogi za pas',
  ],
  'owijać w bawełnę': [
    'Powiedz wprost, o co ci chodzi, i nie owijaj w ___.',
    'bawełnę | jedwab | wełnę',
  ],
  'wpaść jak śliwka w kompot': [
    'Powiedziałem szefowi, że jestem chory, i spotkałem go w kinie. Wpadłem jak śliwka w ___.',
    'kompot | barszcz | rosół',
  ],
  'spaść z nieba': [
    'Spadłaś mi z ___! Zamknęłam klucze w aucie, a tylko ty masz zapasowe.',
    'nieba | księżyca | dachu',
  ],
  'rzucać słowa na wiatr': [
    'Obiecał, że pomoże nam o szóstej rano, i już stoi pod drzwiami. On nie rzuca słów na ___.',
    'wiatr | deszcz | śnieg',
  ],
  'nabić w butelkę': [
    'Dałem się nabić w ___: ten „srebrny” łańcuszek po tygodniu zrobił się zielony.',
    'butelkę | szklankę | miskę',
  ],
  'lać wodę': [
    'Karolina nie znała odpowiedzi, więc przez trzy strony ___. Egzaminator podkreślił jedno zdanie.',
    'lała wodę | trzymała kciuki | zadzierała nosa',
  ],
  'co ma piernik do wiatraka': [
    'Nie umyłeś naczyń, bo jesteś spod znaku Wodnika? A co ma ___ do wiatraka?',
    'piernik | sernik | makowiec',
  ],
  'pójść po rozum do głowy': [
    'Przez rok stałem codziennie w korku, aż wreszcie ___ i przesiadłem się na rower.',
    'poszedłem po rozum do głowy | zapomniałem języka w gębie | dolałem oliwy do ognia',
  ],
  'dolać oliwy do ognia': [
    'Rodzice prawie się już pogodzili, ale ciocia ___: spytała, kto wybrał ten dywan.',
    'dolała oliwy do ognia | poszła po rozum do głowy | trzymała język za zębami',
  ],
  'wyjść na jaw': [
    'Dopiero po latach ___, że słynny obraz w tym muzeum jest kopią.',
    'wyszło na jaw | weszło w życie | doszło do skutku',
  ],
  'nie mój cyrk, nie moje małpy': [
    'W biurze obok znowu kłócą się o klimatyzację. Nie mój cyrk, nie moje ___!',
    'małpy | lwy | słonie',
  ],
  'upiec dwie pieczenie na jednym ogniu': [
    'Pojadę do pracy rowerem i upiekę dwie ___ na jednym ogniu: ominę korki i trochę się poruszam.',
    'pieczenie | bułki | pizze',
  ],
  'kupić kota w worku': [
    'Podpisać umowę bez oglądania mieszkania? Przecież to jak ___!',
    'kupować kota w worku | robić z igły widły | szukać igły w stogu siana',
  ],
  'mieć pełne ręce roboty': [
    'W grudniu kurierzy ___: rozwożą paczki od rana do nocy.',
    'mają pełne ręce roboty | mają związane ręce | mają dwie lewe ręce',
  ],
  'wziąć nogi za pas': [
    'Kiedy łabędź wyszedł z wody i zaczął syczeć, wzięliśmy ___ za pas.',
    'nogi | ręce | głowy',
  ],
  'szukać igły w stogu siana': [
    'Szukać taniego pokoju w Krakowie tydzień przed październikiem to jak ___.',
    'szukać igły w stogu siana | robić z igły widły | szukać dziury w całym',
  ],
  'szukać dziury w całym': [
    'Kolacja wyszła świetnie, a kuzyn i tak szuka ___ w całym.',
    'dziury | igły | plamy',
  ],
  'od deski do deski': [
    'Tym razem przeczytałam umowę ___, nawet to, co napisano małym drukiem.',
    'od deski do deski | na pierwszy rzut oka | na chybił trafił',
  ],
  'na pierwszy rzut oka': [
    '___ mieszkanie wyglądało idealnie. Dopiero po godzinie zauważyliśmy, że nie ma kuchni.',
    'Na pierwszy rzut oka | Krok po kroku | Na własną rękę',
  ],
  'na czarną godzinę': [
    'Nigdy nie wiadomo, co się stanie, więc co miesiąc odkładam sto złotych na czarną ___.',
    'godzinę | minutę | noc',
  ],
  'jak grom z jasnego nieba': [
    'Wiadomość o zwolnieniach spadła na nas ___. Jeszcze rano szef chwalił wyniki.',
    'jak grom z jasnego nieba | jak dwie krople wody | jak po maśle',
  ],
  'strzał w dziesiątkę': [
    'Prezent dla babci to był strzał w ___: nosi ten szal nawet w lipcu.',
    'dziesiątkę | piątkę | setkę',
  ],
  'prosto z mostu': [
    'Nie szukał delikatnych słów, tylko powiedział ___, że mój pomysł jest zły.',
    'prosto z mostu | od deski do deski | na czarną godzinę',
  ],
  'kropla w morzu': [
    'Zebraliśmy tysiąc złotych, a nowy dach kosztuje sto tysięcy. To kropla w ___ potrzeb.',
    'morzu | jeziorze | studni',
  ],
  'mieć związane ręce': [
    'Przepisy na to nie pozwalają, więc urzędniczka ___, choć bardzo chce pomóc.',
    'ma związane ręce | ma dwie lewe ręce | ma pełne ręce roboty',
  ],
  'burza w szklance wody': [
    'Ta cała kłótnia o otwarte okno to burza w ___ wody. Za godzinę nikt nie będzie pamiętał.',
    'szklance | butelce | wannie',
  ],
  'mieć z głowy': [
    'Zeznanie podatkowe już wysłałam, więc na rok mam to ___.',
    'z głowy | na głowie | przed sobą',
  ],
  'utknąć w martwym punkcie': [
    'Rozmowy o podwyżkach ___: żadna strona nie chce ustąpić.',
    'utknęły w martwym punkcie | poszły jak po maśle | weszły w życie',
  ],
  'od ręki': [
    'Nie musi pani wracać jutro. Zaświadczenie wydajemy ___, to potrwa pięć minut.',
    'od ręki | na raty | na pamięć',
  ],
  'na oko': [
    'Nie mam w kuchni wagi, więc mąkę odmierzam ___. Ciasto za każdym razem jest inne.',
    'na oko | na głos | na czczo',
  ],
  'na własną rękę': [
    'Biuro podróży było za drogie, więc pojechaliśmy do Gruzji na własną ___.',
    'rękę | nogę | głowę',
  ],
  'krok po kroku': [
    'Proszę się nie bać, pokażę panu wszystko ___: najpierw włączamy komputer, potem wpisujemy hasło.',
    'krok po kroku | rok po roku | dzień po dniu',
  ],
  'klamka zapadła': [
    'Umowa podpisana, więc ___ zapadła: już nie mogę zmienić zdania.',
    'klamka | noc | cisza',
  ],
  'iść jak po maśle': [
    'Bałam się przeprowadzki, a wszystko idzie jak po ___: skończymy godzinę przed czasem.',
    'maśle | grudzie | oleju',
  ],
  'gra niewarta świeczki': [
    'Dwie godziny w kolejce, żeby zaoszczędzić trzy złote? Gra niewarta ___.',
    'świeczki | lampki | zapałki',
  ],
  'flaki z olejem': [
    'Wykład był nudny jak flaki z ___, połowa sali spała.',
    'olejem | makaronem | octem',
  ],
  'musztarda po obiedzie': [
    'Goście już wyszli, a ty dopiero kroisz tort? To ___!',
    'musztarda po obiedzie | bułka z masłem | burza w szklance wody',
  ],
  'w mgnieniu oka': [
    'Postawiłam na stole naleśniki i odwróciłam się po talerze. Zniknęły ___.',
    'w mgnieniu oka | na pierwszy rzut oka | krok po kroku',
  ],
};

export const signs: Record<string, Sign> = {};
