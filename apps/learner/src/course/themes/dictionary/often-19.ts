import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  handlowy: page(
    [
      'Związany z kupowaniem i sprzedawaniem: centrum handlowe, niedziela handlowa.',
      'Всё, что связано с куплей и продажей: торговый центр, торговое воскресенье.',
      'To do with buying and selling: a shopping centre, a Sunday when shops open.',
    ],
    [
      ['centrum *handlowe*', 'торговый центр', 'a shopping centre'],
      ['umowa *handlowa*', 'торговое соглашение', 'a trade agreement'],
      ['przedstawiciel *handlowy*', 'торговый представитель', 'a sales representative'],
      ['w dni *handlowe*', 'в дни, когда магазины открыты', 'on days when the shops are open'],
      ['w nowej galerii *handlowej*', 'в новом торговом центре', 'in the new shopping centre'],
    ],
    [
      [
        'Spotkajmy się w centrum *handlowym* przy wejściu od parkingu.',
        'Давай встретимся в торговом центре у входа со стороны парковки.',
        'Let’s meet at the shopping centre, by the car park entrance.',
      ],
      [
        'Karolina sprawdza, czy to niedziela *handlowa*, dopiero pod zamkniętymi drzwiami.',
        'Каролина проверяет, торговое ли это воскресенье, только перед закрытыми дверями.',
        'Karolina only checks whether it is a shopping Sunday once she is at the locked door.',
      ],
      [
        'Mój brat pracuje w dziale *handlowym* i nawet w domu negocjuje zmywanie.',
        'Мой брат работает в коммерческом отделе и даже дома торгуется из-за мытья посуды.',
        'My brother works in the sales department and even at home negotiates the washing up.',
      ],
    ],
    [
      ['niedziela *handlowa*', 'торговое воскресенье', 'a Sunday when shops are open'],
      ['galeria *handlowa*', 'торговый центр', 'a shopping mall'],
      ['sieć *handlowa*', 'торговая сеть', 'a retail chain'],
    ],
    [
      'Niedziela handlowa – воскресенье, когда магазины открыты: в Польше так бывает лишь несколько раз в году.',
      'Niedziela handlowa is a Sunday when shops may open: in Poland there are only a few a year.',
    ]
  ),
  dowódca: page(
    [
      'Ktoś, kto kieruje żołnierzami albo załogą i wydaje rozkazy.',
      'Тот, кто командует солдатами или экипажем и отдаёт приказы.',
      'The person who leads soldiers or a crew and gives the orders.',
    ],
    [
      ['*dowódca* oddziału', 'командир отряда', 'the commander of a unit'],
      ['rozkaz *dowódcy*', 'приказ командира', 'the commander’s order'],
      [
        'zameldować się u *dowódcy*',
        'явиться к командиру с докладом',
        'to report to the commander',
      ],
      ['został *dowódcą* okrętu', 'он стал командиром корабля', 'he took command of a warship'],
      ['narada *dowódców*', 'совещание командиров', 'a meeting of commanders'],
    ],
    [
      [
        'W tym filmie *dowódca* zawsze wchodzi do łodzi jako ostatni.',
        'В этом фильме командир всегда садится в лодку последним.',
        'In this film the commander is always the last into the boat.',
      ],
      [
        'Dziadek do dziś pamięta nazwisko swojego *dowódcy*.',
        'Дедушка до сих пор помнит фамилию своего командира.',
        'Grandpa still remembers his commander’s surname.',
      ],
      [
        'W grze wybrali mnie na *dowódcę*, bo tylko ja przeczytałem instrukcję.',
        'В игре меня выбрали командиром, потому что только я прочитал инструкцию.',
        'In the game they picked me as commander, as I was the only one who had read the rules.',
      ],
    ],
    [
      ['*dowódca* jednostki', 'командир части', 'a unit commander'],
      ['naczelny *dowódca*', 'главнокомандующий', 'the commander in chief'],
    ],
    [
      'Мужской род, но склоняется как женское слово: widzę dowódcę, rozmawiam z dowódcą. Определения – мужские: nowy dowódca.',
      'It is masculine but declines like a feminine noun: widzę dowódcę. Adjectives stay masculine: nowy dowódca.',
    ]
  ),
  koszulka: page(
    [
      'Lekka bluzka bez guzików, często z krótkim rękawem. Także cienka folia na dokumenty.',
      'Лёгкая трикотажная кофточка без пуговиц, футболка. А ещё так называют файлик для бумаг.',
      'A light top without buttons, often short-sleeved. Also a plastic sleeve for papers.',
    ],
    [
      ['biała *koszulka*', 'белая футболка', 'a white T-shirt'],
      ['przymierzyć *koszulkę*', 'примерить футболку', 'to try on a T-shirt'],
      ['chłopak w zielonej *koszulce*', 'парень в зелёной футболке', 'a boy in a green T-shirt'],
      ['trzy *koszulki* na tydzień', 'три футболки на неделю', 'three T-shirts for the week'],
      ['koszyk pełen *koszulek*', 'корзина, полная футболок', 'a basket full of T-shirts'],
    ],
    [
      [
        'Po praniu biała *koszulka* zrobiła się różowa, a winnych brak.',
        'После стирки белая футболка стала розовой, а виноватых нет.',
        'The white T-shirt came out of the wash pink, and nobody is to blame.',
      ],
      [
        'Na wycieczkę spakuj dodatkową *koszulkę*, bo ma być gorąco.',
        'Возьми на экскурсию запасную футболку, обещают жару.',
        'Pack a spare T-shirt for the trip, it is going to be hot.',
      ],
      [
        'Proszę włożyć każdy dokument do osobnej *koszulki*.',
        'Положите, пожалуйста, каждый документ в отдельный файлик.',
        'Please put each document in its own plastic sleeve.',
      ],
    ],
    [
      ['*koszulka* z krótkim rękawem', 'футболка с коротким рукавом', 'a short-sleeved top'],
      ['*koszulka* z nadrukiem', 'футболка с принтом', 'a printed T-shirt'],
    ],
    [
      'Koszulka – не рубашка: рубашка с пуговицами по-польски koszula.',
      'Koszulka is a T-shirt; a shirt with buttons is koszula.',
    ]
  ),
  porucznik: page(
    [
      'Stopień oficera w wojsku, niższy niż kapitan.',
      'Офицерское звание в армии, ниже капитана.',
      'An officer’s rank in the army, below a captain.',
    ],
    [
      ['młody *porucznik*', 'молодой лейтенант', 'a young lieutenant'],
      ['awansować na *porucznika*', 'получить звание лейтенанта', 'to be promoted to lieutenant'],
      [
        'meldunek dla pana *porucznika*',
        'донесение для господина лейтенанта',
        'a report for the lieutenant',
      ],
      ['rozmawiać z *porucznikiem*', 'разговаривать с лейтенантом', 'to speak to the lieutenant'],
      ['dwóch *poruczników*', 'два лейтенанта', 'two lieutenants'],
    ],
    [
      [
        '*Porucznik* pokazał dzieciom, jak się czyta mapę bez telefonu.',
        'Лейтенант показал детям, как читать карту без телефона.',
        'The lieutenant showed the children how to read a map without a phone.',
      ],
      [
        'Moja kuzynka jest *porucznikiem* i nawet grilla planuje co do minuty.',
        'Моя двоюродная сестра – лейтенант и даже шашлыки планирует по минутам.',
        'My cousin is a lieutenant and plans even a barbecue to the minute.',
      ],
      [
        'W tej książce stary *porucznik* wraca po latach do rodzinnego miasta.',
        'В этой книге старый лейтенант спустя годы возвращается в родной город.',
        'In this book an old lieutenant returns to his home town after many years.',
      ],
    ],
    [
      ['stopień *porucznika*', 'звание лейтенанта', 'the rank of lieutenant'],
      ['panie *poruczniku*', 'господин лейтенант', 'Lieutenant, sir'],
    ]
  ),
  kompletnie: page(
    [
      'Całkiem, na sto procent. Często z „nie”: kompletnie nie wiem.',
      'Целиком, на все сто. В разговоре часто с отрицанием: понятия не имею.',
      'Totally, one hundred per cent. In speech often with a negative: I have no idea at all.',
    ],
    [
      ['*kompletnie* nie wiem', 'понятия не имею', 'I have absolutely no idea'],
      ['to *kompletnie* bez sensu', 'это полная бессмыслица', 'that makes no sense at all'],
      ['*kompletnie* przemoczony', 'насквозь промокший', 'soaked through'],
      ['*kompletnie* o tym zapomniałem', 'я об этом начисто забыл', 'it went clean out of my head'],
      ['*kompletnie* co innego', 'совсем другое дело', 'a completely different thing'],
    ],
    [
      [
        'Teodor ma plan na każdy dzień roboczy, a na sobotę *kompletnie* żadnego, i to go niepokoi.',
        'У Теодора есть план на каждый рабочий день, а на субботу совсем никакого, и это его тревожит.',
        'Teodor has a plan for every weekday but none at all for Saturday, and that worries him.',
      ],
      [
        'Przepraszam, *kompletnie* wyleciało mi to z głowy.',
        'Извините, это совершенно вылетело у меня из головы.',
        'Sorry, it completely slipped my mind.',
      ],
      [
        'Po remoncie kuchnia wygląda *kompletnie* inaczej.',
        'После ремонта кухня выглядит совсем по-другому.',
        'After the renovation the kitchen looks completely different.',
      ],
    ],
    [
      ['*kompletnie* nic', 'ровным счётом ничего', 'nothing whatsoever'],
      ['*kompletnie* zniszczony', 'полностью разрушенный', 'completely ruined'],
    ]
  ),
  brama: page(
    [
      'Duże drzwi w płocie albo w murze, przez które można przejść lub przejechać.',
      'Большая дверь в заборе или стене, через которую ходят и ездят. Ещё так называют подворотню.',
      'A large door in a fence or wall that you walk or drive through.',
    ],
    [
      ['zamknąć *bramę*', 'закрыть ворота', 'to close the gate'],
      ['czekam przed *bramą*', 'я жду у ворот', 'I am waiting outside the gate'],
      ['stać w *bramie*', 'стоять в подворотне', 'to stand in the gateway'],
      ['kod do *bramy*', 'код от подъезда', 'the code for the street door'],
      ['stare *bramy* miasta', 'старые городские ворота', 'the old city gates'],
    ],
    [
      [
        'Proszę nie parkować przed *bramą*, tędy wyjeżdżamy.',
        'Не паркуйтесь, пожалуйста, перед воротами: мы здесь выезжаем.',
        'Please do not park in front of the gate, we drive out this way.',
      ],
      [
        'Schowaliśmy się przed deszczem w *bramie* starej kamienicy.',
        'Мы спрятались от дождя в подворотне старого дома.',
        'We sheltered from the rain in the gateway of an old tenement.',
      ],
      [
        'Pan Rudek zamyka *bramę* o ósmej, nawet jeśli goście są jeszcze po tej stronie.',
        'Рудек запирает ворота в восемь, даже если гости ещё по эту сторону.',
        'Rudek locks the gate at eight, even if the guests are still on this side of it.',
      ],
    ],
    [
      ['*brama* wjazdowa', 'въездные ворота', 'an entrance gate'],
      ['otworzyć *bramę* pilotem', 'открыть ворота пультом', 'to open the gate with a remote'],
    ],
    [
      'Brama – не только «ворота»: в городе это часто проход во двор или подъезд.',
      'In town brama often means the passage into a courtyard or the street entrance, not just a gate.',
    ]
  ),
  sesja: page(
    [
      'Czas egzaminów na studiach. Także jedno dłuższe spotkanie: sesja rady albo zdjęciowa.',
      'Время экзаменов в вузе. А ещё одно долгое заседание или фотосъёмка.',
      'The exam period at university. Also one sitting of a council, or a photo shoot.',
    ],
    [
      ['zimowa *sesja*', 'зимняя сессия', 'the winter exam period'],
      ['przed *sesją*', 'перед сессией', 'before the exams'],
      ['zdać *sesję*', 'сдать сессию', 'to get through the exams'],
      ['w czasie *sesji*', 'во время сессии', 'during the exam period'],
      ['dwie *sesje* w roku', 'две сессии в год', 'two exam periods a year'],
    ],
    [
      [
        'Zdałam *sesję* w pierwszym terminie i teraz nie wiem, co robić z wolnym czasem.',
        'Я сдала сессию с первого раза и теперь не знаю, что делать со свободным временем.',
        'I passed all my exams first time and now have no idea what to do with the free time.',
      ],
      [
        'Po ślubie mamy krótką *sesję* zdjęciową w parku.',
        'После свадьбы у нас небольшая фотосессия в парке.',
        'After the wedding we have a short photo shoot in the park.',
      ],
      [
        'Rada miasta na dzisiejszej *sesji* zajmie się nowymi przystankami.',
        'Городской совет на сегодняшнем заседании займётся новыми остановками.',
        'At today’s sitting the city council will deal with the new bus stops.',
      ],
    ],
    [
      ['*sesja* egzaminacyjna', 'экзаменационная сессия', 'the examination period'],
      ['*sesja* zdjęciowa', 'фотосессия', 'a photo shoot'],
      ['*sesja* poprawkowa', 'сессия пересдач', 'the resit period'],
    ]
  ),
  luty: page(
    [
      'Drugi miesiąc roku, najkrótszy: ma 28 albo 29 dni.',
      'Второй месяц года, самый короткий: в нём 28 или 29 дней.',
      'The second month of the year and the shortest, with 28 or 29 days.',
    ],
    [
      ['jest już *luty*', 'уже февраль', 'it is February already'],
      ['piąty *lutego*', 'пятое февраля', 'the fifth of February'],
      ['w *lutym*', 'в феврале', 'in February'],
      [
        'przed *lutym* nie zdążymy',
        'до февраля не успеем',
        'we will not manage it before February',
      ],
      [
        'nie mam nic przeciwko *lutemu*',
        'я ничего не имею против февраля',
        'I have nothing against February',
      ],
    ],
    [
      [
        'Czynsz rośnie od pierwszego *lutego*.',
        'Квартплата повышается с первого февраля.',
        'The rent goes up from the first of February.',
      ],
      [
        'W *lutym* dzień robi się wreszcie wyraźnie dłuższy.',
        'В феврале день наконец становится заметно длиннее.',
        'In February the days at last get noticeably longer.',
      ],
      [
        'Teodor urodził się dwudziestego dziewiątego *lutego* i tort dostaje co cztery lata.',
        'Теодор родился двадцать девятого февраля и торт получает раз в четыре года.',
        'Teodor was born on the twenty-ninth of February and gets a cake every four years.',
      ],
    ],
    [
      ['od *lutego*', 'с февраля', 'from February'],
      ['pod koniec *lutego*', 'в конце февраля', 'at the end of February'],
    ],
    [
      'Luty склоняется как прилагательное: lutego, w lutym. По-русски похоже на «лютый», но это просто месяц.',
      'Luty declines like an adjective: lutego, w lutym.',
    ]
  ),
  królestwo: page(
    [
      'Kraj, którym rządzi król lub królowa. Żartem: miejsce, gdzie ktoś rządzi po swojemu.',
      'Страна, где правит король или королева. В шутку – место, где кто-то полный хозяин.',
      'A country ruled by a king or queen. Jokingly, a place where someone is in charge.',
    ],
    [
      ['Zjednoczone *Królestwo*', 'Соединённое Королевство', 'the United Kingdom'],
      [
        'za siedmioma górami było *królestwo*',
        'за тридевять земель было королевство',
        'far beyond seven mountains there was a kingdom',
      ],
      ['władca *królestwa*', 'правитель королевства', 'the ruler of the kingdom'],
      ['w dalekim *królestwie*', 'в далёком царстве', 'in a faraway kingdom'],
      ['świat bajkowych *królestw*', 'мир сказочных королевств', 'a world of fairy-tale kingdoms'],
    ],
    [
      [
        'Na lekcji oglądaliśmy starą mapę *Królestwa* Polskiego.',
        'На уроке мы рассматривали старую карту Польского королевства.',
        'In class we looked at an old map of the Kingdom of Poland.',
      ],
      [
        'Garaż to *królestwo* Teodora: każda śrubka ma tam swój podpisany słoik.',
        'Гараж – царство Теодора: у каждого винтика там своя подписанная банка.',
        'The garage is Teodor’s kingdom: every screw there has its own labelled jar.',
      ],
      [
        'W *królestwie* zwierząt rekord snu należy chyba do mojego chomika.',
        'В царстве животных рекорд по сну, кажется, принадлежит моему хомяку.',
        'In the animal kingdom the sleep record probably belongs to my hamster.',
      ],
    ],
    [
      ['*królestwo* zwierząt', 'царство животных', 'the animal kingdom'],
      ['pół *królestwa*', 'полцарства', 'half the kingdom'],
      ['*królestwo* za kawę', 'полцарства за кофе', 'my kingdom for a coffee'],
    ]
  ),
  podejrzewać: page(
    [
      'Myślisz, że coś jest prawdą albo ktoś coś zrobił, ale nie masz pewności.',
      'Думаешь, что так и есть или что кто-то это сделал, но наверняка не знаешь.',
      'You think something is true, or somebody did it, but you are not sure.',
    ],
    [
      ['*podejrzewam*, że tak', 'подозреваю, что да', 'I suspect so'],
      ['o co mnie *podejrzewasz*?', 'в чём ты меня подозреваешь?', 'what do you suspect me of?'],
      [
        'lekarz *podejrzewa* alergię',
        'врач подозревает аллергию',
        'the doctor suspects an allergy',
      ],
      ['nikt niczego nie *podejrzewał*', 'никто ничего не подозревал', 'nobody suspected a thing'],
      [
        'nie *podejrzewałam* go o poczucie humoru',
        'я не предполагала, что у него есть чувство юмора',
        'I never suspected him of having a sense of humour',
      ],
    ],
    [
      [
        'Sąsiedzi niczego nie *podejrzewają*, więc urodzinowa niespodzianka się uda.',
        'Соседи ничего не подозревают, так что сюрприз на день рождения удастся.',
        'The neighbours suspect nothing, so the birthday surprise will work.',
      ],
      [
        '*Podejrzewam*, że w sobotę w sklepie będzie tłok, chodźmy dzisiaj.',
        'Подозреваю, что в субботу в магазине будет толпа, пойдём сегодня.',
        'I suspect the shop will be packed on Saturday, let’s go today.',
      ],
      [
        'Pana Rudka nikt nie *podejrzewał* o to, że po cichu chodzi na kurs tańca.',
        'Никто не подозревал Рудека в том, что он тайком ходит на танцы.',
        'Nobody suspected Rudek of secretly taking dance lessons.',
      ],
    ],
    [
      [
        '*podejrzewać* kogoś o kłamstwo',
        'подозревать кого-то во лжи',
        'to suspect somebody of lying',
      ],
      ['słusznie *podejrzewać*', 'подозревать не зря', 'to be right to suspect'],
    ],
    [
      'Подозревать в чём-то – podejrzewać o и винительный: o kradzież. Не „w”.',
      'Suspect somebody of something is podejrzewać o with the accusative: o kradzież.',
    ]
  ),
  maska: page(
    [
      'Coś, co zakrywa twarz. Także kosmetyk na włosy lub skórę i pokrywa silnika w aucie.',
      'То, что закрывает лицо. Ещё так называют средство для волос и крышку над мотором машины.',
      'Something that covers the face. Also a hair or face treatment, and a car’s bonnet.',
    ],
    [
      ['założyć *maskę*', 'надеть маску', 'to put on a mask'],
      ['*maska* na włosy', 'маска для волос', 'a hair mask'],
      [
        'kot śpi na *masce* samochodu',
        'кот спит на капоте машины',
        'the cat is asleep on the car bonnet',
      ],
      ['otworzyć *maskę*', 'открыть капот', 'to open the bonnet'],
      [
        'sklep z karnawałowymi *maskami*',
        'магазин карнавальных масок',
        'a shop selling carnival masks',
      ],
    ],
    [
      [
        'Nurek sprawdził *maskę* i płetwy, zanim wskoczył do wody.',
        'Ныряльщик проверил маску и ласты, прежде чем прыгнуть в воду.',
        'The diver checked his mask and flippers before jumping in.',
      ],
      [
        'Po zimie na *masce* auta zostały ślady kocich łap.',
        'После зимы на капоте остались следы кошачьих лап.',
        'After the winter there were paw prints on the car bonnet.',
      ],
      [
        'Dzieci zrobiły w przedszkolu *maski* z papierowych talerzy.',
        'Дети в садике сделали маски из бумажных тарелок.',
        'The children made masks out of paper plates at nursery.',
      ],
    ],
    [
      ['*maska* przeciwpyłowa', 'пылезащитная маска', 'a dust mask'],
      ['*maska* do snu', 'маска для сна', 'a sleep mask'],
      ['podnieść *maskę*', 'поднять капот', 'to raise the bonnet'],
    ],
    [
      'Капот машины по-польски maska, а kaptur – это капюшон.',
      'A car bonnet is maska; kaptur means a hood on your clothes.',
    ]
  ),
  przesłuchanie: page(
    [
      'Policja albo sąd zadaje komuś pytania. Także próba głosu lub gry przed komisją.',
      'Когда полиция или суд задаёт кому-то вопросы. А у артистов – проба перед комиссией.',
      'When the police or a court asks someone questions. Also singing or acting before a panel to be chosen.',
    ],
    [
      ['wezwać na *przesłuchanie*', 'вызвать на допрос', 'to call in for questioning'],
      ['protokół *przesłuchania*', 'протокол допроса', 'the record of the questioning'],
      [
        'na *przesłuchaniu* zjadła mnie trema',
        'на прослушивании меня одолело волнение',
        'stage fright got me at the audition',
      ],
      [
        'przed *przesłuchaniem* w operze',
        'перед прослушиванием в опере',
        'before the audition at the opera',
      ],
      [
        'trwają *przesłuchania* do filmu',
        'идёт кастинг в фильм',
        'auditions for the film are under way',
      ],
    ],
    [
      [
        'Po trzech minutach *przesłuchania* komisja poprosiła o następną piosenkę.',
        'Через три минуты прослушивания комиссия попросила спеть ещё одну песню.',
        'Three minutes into the audition the panel asked for another song.',
      ],
      [
        'Bociana idzie na *przesłuchanie* do opery i od rana rozmawia tylko szeptem.',
        'Бочана идёт на прослушивание в оперу и с утра разговаривает только шёпотом.',
        'Bociana is going to an audition at the opera and has only whispered since morning.',
      ],
      [
        'Mama wypytuje o mojego nowego chłopaka tak, że to już prawie *przesłuchanie*.',
        'Мама так расспрашивает о моём новом парне, что это уже почти допрос.',
        'My mum asks about my new boyfriend so thoroughly that it is almost an interrogation.',
      ],
    ],
    [
      ['*przesłuchanie* świadka', 'допрос свидетеля', 'the questioning of a witness'],
      ['przejść *przesłuchanie*', 'пройти прослушивание', 'to get through an audition'],
    ]
  ),
  świnia: page(
    [
      'Zwierzę hodowlane z ryjkiem. O człowieku: ktoś, kto postąpił bardzo brzydko.',
      'Домашнее животное с пятачком. О человеке – тот, кто поступил по-свински.',
      'A farm animal with a snout. About a person: someone who has behaved badly.',
    ],
    [
      ['gruba *świnia*', 'толстая свинья', 'a fat pig'],
      ['stado *świń*', 'стадо свиней', 'a herd of pigs'],
      ['karmić *świnie*', 'кормить свиней', 'to feed the pigs'],
      ['podłożyć komuś *świnię*', 'подложить кому-то свинью', 'to play a dirty trick on somebody'],
      ['dać jeść *świniom*', 'дать корм свиньям', 'to give the pigs their food'],
    ],
    [
      [
        'Dziadek miał na wsi dwie *świnie* i mówił do nich po imieniu.',
        'У дедушки в деревне были две свиньи, и он звал их по именам.',
        'Grandpa kept two pigs in the village and called them by name.',
      ],
      [
        'Ta *świnia* jest podobno mądrzejsza od mojego psa.',
        'Говорят, эта свинья умнее моей собаки.',
        'They say this pig is cleverer than my dog.',
      ],
      [
        'Zjadł mój jogurt, chociaż był podpisany. Co za *świnia*!',
        'Он съел мой йогурт, хотя тот был подписан. Ну и свинья!',
        'He ate my yoghurt even though it had my name on it. What a swine!',
      ],
    ],
    [
      ['*świnia* domowa', 'домашняя свинья', 'a domestic pig'],
      ['podłożyć *świnię*', 'подложить свинью', 'to play a dirty trick'],
    ],
    [
      'Свинина по-польски wieprzowina, а не от слова świnia.',
      'Pork is wieprzowina, not a word made from świnia.',
    ]
  ),
  okay: page(
    [
      'Potoczne „dobrze”, „zgoda”. Pisze się też ok albo okej.',
      'Разговорное «ладно», «хорошо». Пишут также ok или okej.',
      'A casual “all right”. Also written ok or okej.',
    ],
    [
      ['*okay*, rozumiem', 'ладно, понятно', 'okay, I see'],
      ['wszystko *okay*?', 'всё нормально?', 'is everything okay?'],
      ['ten hotel był *okay*', 'гостиница была ничего', 'the hotel was okay'],
      ['jest *okay*, nie przejmuj się', 'всё нормально, не переживай', 'it is fine, don’t worry'],
      ['czy to dla ciebie *okay*?', 'тебя это устраивает?', 'is that okay with you?'],
    ],
    [
      [
        'Nowy szef jest *okay*, tylko za bardzo lubi poniedziałkowe zebrania.',
        'Новый начальник ничего, только слишком любит собрания по понедельникам.',
        'The new boss is all right, only too fond of Monday meetings.',
      ],
      [
        '*Okay*, to ja gotuję, a ty zmywasz.',
        'Окей, тогда я готовлю, а ты моешь посуду.',
        'Okay, I’ll cook and you wash up.',
      ],
      [
        'Jeśli nie masz dziś czasu, to też *okay*.',
        'Если сегодня тебе некогда, тоже ничего страшного.',
        'If you have no time today, that is okay too.',
      ],
    ],
    [
      ['*okay*, umowa stoi', 'ладно, договорились', 'okay, it’s a deal'],
      ['no *okay*', 'ну ладно', 'oh, all right'],
    ]
  ),
  miecz: page(
    [
      'Dawna broń z długim, prostym ostrzem, używana przez rycerzy.',
      'Старинное оружие с длинным прямым клинком, которым сражались рыцари.',
      'An old weapon with a long straight blade, used by knights.',
    ],
    [
      ['ostry *miecz*', 'острый меч', 'a sharp sword'],
      ['ostrze *miecza*', 'клинок меча', 'the blade of a sword'],
      ['walczyć *mieczem*', 'сражаться мечом', 'to fight with a sword'],
      ['napis na *mieczu*', 'надпись на мече', 'an inscription on the sword'],
      ['wystawa dawnych *mieczy*', 'выставка старинных мечей', 'an exhibition of old swords'],
    ],
    [
      [
        'W muzeum wolno fotografować *miecze*, ale nie wolno ich dotykać.',
        'В музее мечи можно фотографировать, но трогать нельзя.',
        'In the museum you may photograph the swords but not touch them.',
      ],
      [
        'Dla mnie to *miecz* obosieczny: więcej pieniędzy, ale mniej wolnego czasu.',
        'Для меня это палка о двух концах: денег больше, а свободного времени меньше.',
        'For me it cuts both ways: more money but less free time.',
      ],
      [
        'Chłopiec robi *miecz* z kartonu i zaraz zostanie królem kuchni.',
        'Мальчик делает меч из картона и вот-вот станет королём кухни.',
        'The boy is making a cardboard sword and will soon be king of the kitchen.',
      ],
    ],
    [
      ['*miecz* świetlny', 'световой меч', 'a lightsaber'],
      ['*miecz* obosieczny', 'палка о двух концах', 'a double-edged sword'],
    ]
  ),
  teatr: page(
    [
      'Miejsce, gdzie aktorzy grają sztuki na żywo przed publicznością.',
      'Место, где актёры вживую играют спектакли перед зрителями.',
      'A place where actors perform plays live in front of an audience.',
    ],
    [
      ['iść do *teatru*', 'идти в театр', 'to go to the theatre'],
      ['występ w *teatrze*', 'выступление в театре', 'a performance at the theatre'],
      ['*teatr* lalek', 'кукольный театр', 'a puppet theatre'],
      ['przed *teatrem*', 'перед театром', 'in front of the theatre'],
      [
        'repertuar warszawskich *teatrów*',
        'репертуар варшавских театров',
        'what’s on at the Warsaw theatres',
      ],
    ],
    [
      [
        'W sobotę idziemy do *teatru*, więc trzeba wyprasować koszulę.',
        'В субботу мы идём в театр, так что надо погладить рубашку.',
        'We are going to the theatre on Saturday, so a shirt needs ironing.',
      ],
      [
        'Ten *teatr* daje studentom tańsze bilety na godzinę przed spektaklem.',
        'Этот театр продаёт студентам дешёвые билеты за час до спектакля.',
        'This theatre sells students cheaper tickets an hour before the show.',
      ],
      [
        'Kot udaje, że nie jadł od tygodnia. Co za *teatr*!',
        'Кот притворяется, что неделю не ел. Ну и спектакль!',
        'The cat is pretending it hasn’t eaten for a week. What a performance!',
      ],
    ],
    [
      ['*teatr* telewizji', 'телевизионный театр', 'television theatre'],
      ['*teatr* muzyczny', 'музыкальный театр', 'a musical theatre'],
    ],
    [
      '«В театр» – do teatru: idę do teatru. А w teatrze – это уже внутри, «в театре».',
      'To the theatre is do teatru; w teatrze means being inside.',
    ]
  ),
  miejscowy: page(
    [
      'Z tego miasta lub z tej wsi, gdzie jesteśmy, nie przyjezdny.',
      'Из того самого города или деревни, о которых речь, не приезжий.',
      'From the town or village in question, not from elsewhere.',
    ],
    [
      ['*miejscowy* lekarz', 'местный врач', 'the local doctor'],
      ['*miejscowa* gazeta', 'местная газета', 'the local paper'],
      ['według *miejscowego* czasu', 'по местному времени', 'local time'],
      ['zapytaj *miejscowych*', 'спроси у местных', 'ask the locals'],
      ['przy *miejscowej* szkole', 'при местной школе', 'at the local school'],
    ],
    [
      [
        'W górach lepiej posłuchać *miejscowych*, którzy wiedzą, kiedy idzie burza.',
        'В горах лучше слушать местных: они знают, когда идёт гроза.',
        'In the mountains listen to the locals, who know when a storm is coming.',
      ],
      [
        'Samolot ląduje o dziewiątej czasu *miejscowego*.',
        'Самолёт приземляется в девять по местному времени.',
        'The plane lands at nine local time.',
      ],
      [
        'Dentysta dał mi znieczulenie *miejscowe* i przez godzinę mówiłem jak niemowlę.',
        'Стоматолог сделал мне местную анестезию, и я час говорил как младенец.',
        'The dentist gave me a local anaesthetic and I talked like a baby for an hour.',
      ],
    ],
    [
      ['*miejscowy* plan zagospodarowania', 'местный план застройки', 'a local development plan'],
      ['znieczulenie *miejscowe*', 'местная анестезия', 'a local anaesthetic'],
    ]
  ),
  nim: page(
    [
      'To samo co „zanim”, trochę bardziej książkowe. Łączy dwa zdarzenia: jedno przed drugim.',
      'То же, что zanim, чуть более книжное: одно происходит раньше другого.',
      'The same as zanim, a bit more bookish: one thing happens before another.',
    ],
    [
      [
        '*nim* wyjdziesz, zamknij okno',
        'прежде чем выйти, закрой окно',
        'close the window before you go',
      ],
      [
        'minęła godzina, *nim* przyszedł',
        'прошёл час, прежде чем он пришёл',
        'an hour passed before he came',
      ],
      ['*nim* zapadnie zmrok', 'пока не стемнело', 'before it gets dark'],
      ['zastanów się, *nim* odpiszesz', 'подумай, прежде чем отвечать', 'think before you reply'],
    ],
    [
      [
        '*Nim* kupisz bilet, sprawdź, czy pociąg w ogóle jeździ w niedzielę.',
        'Прежде чем покупать билет, проверь, ходит ли поезд по воскресеньям.',
        'Before you buy a ticket, check that the train runs on Sundays at all.',
      ],
      [
        '*Nim* się obejrzeliśmy, było już po wakacjach.',
        'Мы и оглянуться не успели, как каникулы кончились.',
        'Before we knew it, the holidays were over.',
      ],
      [
        'Profesor wypił trzy herbaty, *nim* zauważył, że wykład już trwa.',
        'Профессор выпил три чашки чая, прежде чем заметил, что лекция уже идёт.',
        'The professor had three cups of tea before he noticed the lecture had started.',
      ],
    ],
    [
      ['*nim* się obejrzysz', 'оглянуться не успеешь', 'before you know it'],
      ['na długo *nim*', 'задолго до того, как', 'long before'],
    ],
    [
      'Nim бывает и формой местоимения: z nim – с ним, o nim – о нём.',
      'Nim is also a pronoun form: z nim, with him; o nim, about him.',
    ]
  ),
  nielegalny: page(
    [
      'Zabroniony przez prawo, robiony bez pozwolenia.',
      'Запрещённый законом, сделанный без разрешения.',
      'Forbidden by law, done without permission.',
    ],
    [
      ['*nielegalny* parking', 'незаконная стоянка', 'an illegal car park'],
      ['*nielegalna* budowa', 'самовольная стройка', 'an unauthorised building'],
      ['*nielegalne* zatrudnienie', 'работа без оформления', 'off-the-books employment'],
      [
        'walka z *nielegalnymi* wysypiskami',
        'борьба с незаконными свалками',
        'the fight against illegal dumps',
      ],
      ['za *nielegalne* kopiowanie', 'за незаконное копирование', 'for illegal copying'],
    ],
    [
      [
        'Palenie śmieci w piecu jest *nielegalne* i sąsiedzi mają prawo to zgłosić.',
        'Жечь мусор в печи незаконно, и соседи вправе об этом сообщить.',
        'Burning rubbish in the stove is illegal and the neighbours may report it.',
      ],
      [
        'W wiadomościach mówili o *nielegalnym* wysypisku pod lasem.',
        'В новостях говорили о незаконной свалке у леса.',
        'The news reported an illegal dump near the woods.',
      ],
      [
        'Ciasto Szarlotki jest tak dobre, że powinno być *nielegalne*.',
        'Пирог Шарлотки такой вкусный, что его надо запретить законом.',
        'Szarlotka’s cake is so good it ought to be illegal.',
      ],
    ],
    [
      ['*nielegalny* handel', 'незаконная торговля', 'illegal trade'],
      ['całkowicie *nielegalny*', 'совершенно незаконный', 'completely illegal'],
    ]
  ),
  'uśmiechnąć się': page(
    [
      'Podnieść kąciki ust, kiedy coś cię cieszy albo chcesz być miły.',
      'Приподнять уголки губ от радости или из вежливости.',
      'To lift the corners of your mouth when pleased or being friendly.',
    ],
    [
      ['*uśmiechnij się*', 'улыбнись', 'give us a smile'],
      ['*uśmiechnęła się* do mnie', 'она мне улыбнулась', 'she smiled at me'],
      ['zawsze *się uśmiecha*', 'он всегда улыбается', 'he is always smiling'],
      ['los *uśmiechnął się* do nas', 'нам улыбнулась удача', 'fortune smiled on us'],
      ['*uśmiechali się* uprzejmie', 'они вежливо улыбались', 'they smiled politely'],
    ],
    [
      [
        'Pani w okienku *uśmiechnęła się* i powiedziała, że brakuje jeszcze jednego zaświadczenia.',
        'Женщина в окошке улыбнулась и сказала, что не хватает ещё одной справки.',
        'The woman at the window smiled and said one more certificate was missing.',
      ],
      [
        'Proszę *się uśmiechnąć*, robimy zdjęcie całej grupy.',
        'Улыбнитесь, пожалуйста, фотографируем всю группу.',
        'Smile please, we are taking a photo of the whole group.',
      ],
      [
        'Kelner *uśmiecha się* najszerzej, kiedy podaje rachunek.',
        'Шире всего официант улыбается, когда приносит счёт.',
        'The waiter smiles widest when he brings the bill.',
      ],
    ],
    [
      ['*uśmiechać się* od ucha do ucha', 'улыбаться до ушей', 'to grin from ear to ear'],
      ['*uśmiechnąć się* pod nosem', 'ухмыльнуться про себя', 'to smile to oneself'],
    ],
    [
      'Улыбаться кому-то – do и родительный: uśmiechnął się do mnie, а не „mi”.',
      'Smile at somebody takes do with the genitive: uśmiechnął się do mnie.',
    ]
  ),
  flaga: page(
    [
      'Kawałek kolorowego materiału na maszcie, znak państwa, miasta lub ostrzeżenie.',
      'Цветное полотнище на древке: знак страны, города или сигнал.',
      'A piece of coloured cloth on a pole: the sign of a country or town, or a warning.',
    ],
    [
      ['wywiesić *flagę*', 'вывесить флаг', 'to hang out a flag'],
      ['kolory *flagi*', 'цвета флага', 'the colours of the flag'],
      ['orzeł na *fladze*', 'орёл на флаге', 'an eagle on the flag'],
      ['las *flag* na trybunach', 'лес флагов на трибунах', 'a forest of flags in the stands'],
      ['kibic z *flagą*', 'болельщик с флагом', 'a fan with a flag'],
    ],
    [
      [
        'Drugiego maja w Polsce jest Dzień *Flagi*.',
        'Второго мая в Польше отмечают День флага.',
        'The second of May is Flag Day in Poland.',
      ],
      [
        'Przy białej *fladze* wolno się kąpać, a przy czerwonej nie wolno.',
        'При белом флаге купаться можно, а при красном нельзя.',
        'You may swim under a white flag, but not under a red one.',
      ],
      [
        'Kibice owinęli się *flagami*, bo na stadionie wiało jak na dworcu.',
        'Болельщики завернулись во флаги, потому что на стадионе дуло, как на вокзале.',
        'The fans wrapped themselves in flags, as the stadium was as draughty as a station.',
      ],
    ],
    [
      ['*flaga* państwowa', 'государственный флаг', 'the national flag'],
      ['biała *flaga*', 'белый флаг', 'a white flag'],
    ]
  ),
  pozytywny: page(
    [
      'Dobry, na tak: pozytywna opinia, pozytywne nastawienie. W badaniu: coś wykryto.',
      'Хороший, со знаком «да»: отзыв, настрой. А в анализе это значит, что что-то нашли.',
      'Good, saying yes: a review, an attitude. In a test it means something was found.',
    ],
    [
      ['*pozytywny* wynik egzaminu', 'положительный результат экзамена', 'a pass in the exam'],
      ['*pozytywna* energia', 'позитивная энергия', 'positive energy'],
      ['*pozytywne* nastawienie', 'позитивный настрой', 'a positive attitude'],
      ['*pozytywną* stroną jest cena', 'плюс в цене', 'the good side is the price'],
      ['dużo *pozytywnych* opinii', 'много положительных отзывов', 'lots of positive reviews'],
    ],
    [
      [
        'Ten hotel ma same *pozytywne* opinie, wszystkie napisane tego samego dnia.',
        'У этой гостиницы сплошь положительные отзывы, все написаны в один день.',
        'This hotel has nothing but positive reviews, all written on the same day.',
      ],
      [
        'Bank wydał *pozytywną* decyzję w sprawie kredytu.',
        'Банк принял положительное решение по кредиту.',
        'The bank approved the loan.',
      ],
      [
        'Bociana to osoba tak *pozytywna*, że cieszy ją nawet deszcz na próbie w plenerze.',
        'Бочана такая позитивная, что радуется даже дождю на репетиции под открытым небом.',
        'Bociana is so positive that even rain at an outdoor rehearsal delights her.',
      ],
    ],
    [
      ['*pozytywne* myślenie', 'позитивное мышление', 'positive thinking'],
      ['*pozytywny* przykład', 'положительный пример', 'a good example'],
    ]
  ),
  spalić: page(
    [
      'Zniszczyć coś ogniem. O jedzeniu: trzymać za długo na ogniu. O kaloriach: zużyć.',
      'Уничтожить огнём; передержать еду на плите; потратить калории.',
      'To destroy with fire; to leave food on the heat too long; to use up calories.',
    ],
    [
      ['*spalić* stare listy', 'сжечь старые письма', 'to burn old letters'],
      ['znowu *spaliłem* grzanki', 'я опять сжёг тосты', 'I have burnt the toast again'],
      ['*spalisz* sobie plecy', 'ты сожжёшь себе спину', 'you will burn your back'],
      ['nie *spal* garnka', 'не сожги кастрюлю', 'don’t burn the pot'],
      [
        'na rowerze *spalimy* dużo kalorii',
        'на велосипеде мы сожжём много калорий',
        'we will burn lots of calories cycling',
      ],
    ],
    [
      [
        'Uważaj na żelazko, żeby nie *spalić* sobie nowej koszuli.',
        'Осторожнее с утюгом, не сожги новую рубашку.',
        'Careful with the iron, don’t burn your new shirt.',
      ],
      [
        'Teodor *spalił* kotlety, chociaż smażył je dokładnie tyle minut, ile kazał przepis.',
        'Теодор сжёг котлеты, хотя жарил их ровно столько минут, сколько велел рецепт.',
        'Teodor burnt the cutlets even though he fried them for exactly as long as the recipe said.',
      ],
      [
        'W filmie bohaterka *spaliła* wszystkie mosty i wyjechała nad morze.',
        'В фильме героиня сожгла все мосты и уехала к морю.',
        'In the film the heroine burnt all her bridges and moved to the seaside.',
      ],
    ],
    [
      ['*spalić* za sobą mosty', 'сжечь за собой мосты', 'to burn one’s bridges'],
      ['*spalić* kalorie', 'сжечь калории', 'to burn calories'],
    ],
    [
      'Spalić dowcip – испортить шутку, например заранее выдать конец. А spalić się ze wstydu – сгореть со стыда.',
      'Spalić dowcip means to ruin a joke; spalić się ze wstydu means to die of shame.',
    ]
  ),
  skazać: page(
    [
      'O sądzie: zdecydować, jaką karę ktoś dostanie. Także: nie dać innego wyjścia.',
      'О суде: назначить наказание. А ещё – не оставить другого выхода.',
      'Of a court: to give someone a punishment. Also to leave no other way out.',
    ],
    [
      ['*skazać* na grzywnę', 'приговорить к штрафу', 'to sentence to a fine'],
      [
        'sąd może go *skazać* na więzienie',
        'суд может приговорить его к тюрьме',
        'the court may send him to prison',
      ],
      ['sąd go *skazał*', 'суд его осудил', 'the court convicted him'],
      ['jeśli sąd ją *skaże*', 'если суд её осудит', 'if the court convicts her'],
      [
        '*skazaliście* nas na tę muzykę',
        'вы обрекли нас на эту музыку',
        'you have condemned us to this music',
      ],
    ],
    [
      [
        'Sędzia *skazał* oszusta na rok więzienia w zawieszeniu.',
        'Судья приговорил мошенника к году условно.',
        'The judge gave the fraudster a suspended one-year sentence.',
      ],
      [
        'Bez dowodów nikogo nie wolno *skazać*.',
        'Без доказательств никого нельзя осудить.',
        'Nobody may be convicted without evidence.',
      ],
      [
        'Awaria windy *skazała* nas na spacer na dziesiąte piętro.',
        'Поломка лифта обрекла нас на прогулку на одиннадцатый этаж.',
        'The broken lift condemned us to a walk up to the tenth floor.',
      ],
    ],
    [
      ['*skazać* na więzienie', 'приговорить к тюрьме', 'to sentence to prison'],
      ['*skazać* na porażkę', 'обречь на провал', 'to doom to failure'],
    ],
    [
      'Приговорить к чему-то – na и винительный: skazać na grzywnę, а не „do”.',
      'Sentence to something is skazać na with the accusative.',
    ]
  ),
  lina: page(
    [
      'Gruby, mocny sznur, który wytrzyma człowieka albo statek.',
      'Толстая прочная верёвка, способная удержать человека или корабль.',
      'A thick strong cord that can hold a person or a ship.',
    ],
    [
      ['gruba *lina*', 'толстый канат', 'a thick rope'],
      ['ciągnąć za *linę*', 'тянуть за канат', 'to pull on the rope'],
      ['chodzić po *linie*', 'ходить по канату', 'to walk a tightrope'],
      ['przywiązać *liną*', 'привязать канатом', 'to tie with a rope'],
      [
        'zawody w przeciąganiu *liny*',
        'соревнования по перетягиванию каната',
        'a tug-of-war contest',
      ],
    ],
    [
      [
        'Na festynie przeciągaliśmy *linę* i nasza drużyna wylądowała w trawie.',
        'На празднике мы перетягивали канат, и наша команда оказалась на траве.',
        'At the fair we had a tug of war and our team ended up on the grass.',
      ],
      [
        'Marynarz rzucił *linę* na brzeg i przywiązał statek.',
        'Матрос бросил канат на берег и пришвартовал судно.',
        'The sailor threw the rope ashore and moored the ship.',
      ],
      [
        'Po czterdziestce nauczyła się chodzić po *linie*, na razie pół metra nad trawnikiem.',
        'После сорока она научилась ходить по канату, пока в полуметре над газоном.',
        'After forty she learnt to walk a tightrope, for now half a metre above the lawn.',
      ],
    ],
    [
      ['przeciąganie *liny*', 'перетягивание каната', 'tug of war'],
      ['wspinać się po *linie*', 'лезть по канату', 'to climb a rope'],
    ]
  ),
  niebezpieczeństwo: page(
    [
      'Sytuacja, w której może się stać coś złego.',
      'Положение, в котором может случиться что-то плохое.',
      'A situation in which something bad may happen.',
    ],
    [
      ['grozi nam *niebezpieczeństwo*', 'нам грозит опасность', 'we are in danger'],
      ['nie ma *niebezpieczeństwa*', 'опасности нет', 'there is no danger'],
      ['ostrzec przed *niebezpieczeństwem*', 'предупредить об опасности', 'to warn of danger'],
      ['być w *niebezpieczeństwie*', 'быть в опасности', 'to be in danger'],
      [
        'mimo licznych *niebezpieczeństw*',
        'несмотря на многочисленные опасности',
        'despite many dangers',
      ],
    ],
    [
      [
        'Znak przy drodze ostrzega przed *niebezpieczeństwem* na zakręcie.',
        'Знак у дороги предупреждает об опасности на повороте.',
        'A road sign warns of danger on the bend.',
      ],
      [
        'Nie ma *niebezpieczeństwa*, że się spóźnimy, wyjechaliśmy dwie godziny wcześniej.',
        'Опасности опоздать нет: мы выехали на два часа раньше.',
        'There is no danger of being late, we left two hours early.',
      ],
      [
        'Kiedy pan Rudek drzemie, każdy, kto ma trąbkę, jest w *niebezpieczeństwie*.',
        'Когда Рудек дремлет, всякий с трубой в опасности.',
        'When Rudek is napping, anyone with a trumpet is in danger.',
      ],
    ],
    [
      ['w obliczu *niebezpieczeństwa*', 'перед лицом опасности', 'in the face of danger'],
      ['poza *niebezpieczeństwem*', 'вне опасности', 'out of danger'],
    ]
  ),
  skala: page(
    [
      'Jak duże coś jest, albo rząd liczb do mierzenia: od jednego do dziesięciu.',
      'Насколько что-то велико; или ряд отметок для измерения: от одного до десяти.',
      'How big something is, or a row of marks for measuring, say from one to ten.',
    ],
    [
      ['*skala* problemu', 'масштаб проблемы', 'the scale of the problem'],
      ['na dużą *skalę*', 'в больших масштабах', 'on a large scale'],
      ['w *skali* kraju', 'в масштабах страны', 'on a national scale'],
      ['różne *skale* temperatury', 'разные температурные шкалы', 'different temperature scales'],
      [
        'zdziwić się *skalą* zniszczeń',
        'поразиться масштабу разрушений',
        'to be struck by the scale of the damage',
      ],
    ],
    [
      [
        'W *skali* od jednego do dziesięciu mój głód to teraz dwanaście.',
        'По шкале от одного до десяти мой голод сейчас на двенадцать.',
        'On a scale of one to ten my hunger is now a twelve.',
      ],
      [
        'Dopiero po zdjęciu dywanu zobaczyliśmy *skalę* remontu.',
        'Только сняв ковёр, мы увидели масштаб ремонта.',
        'Only when we lifted the carpet did we see the scale of the job.',
      ],
      [
        'Teodor narysował plan mieszkania w *skali* i zmieścił nawet kosz na śmieci.',
        'Теодор начертил план квартиры в масштабе и уместил даже мусорное ведро.',
        'Teodor drew a scale plan of the flat and even fitted in the bin.',
      ],
    ],
    [
      ['na małą *skalę*', 'в небольших масштабах', 'on a small scale'],
      ['*skala* Celsjusza', 'шкала Цельсия', 'the Celsius scale'],
    ],
    [
      'Не путать со skała – это скала, камень. Skala – это масштаб или шкала.',
      'Skala is a scale; skała, with ł, is a rock.',
    ]
  ),
  szaleństwo: page(
    [
      'Coś bardzo nierozsądnego. Czasem też wielka, wesoła zabawa albo wielki zapał.',
      'Что-то совсем неразумное. Ещё – буйное веселье или страстное увлечение.',
      'Something very unwise. Also wild fun or a great craze.',
    ],
    [
      ['to czyste *szaleństwo*', 'это чистое безумие', 'that is sheer madness'],
      ['do *szaleństwa* zakochany', 'влюблён до безумия', 'madly in love'],
      ['odrobina *szaleństwa*', 'капелька безумия', 'a touch of madness'],
      [
        'okres świątecznych *szaleństw*',
        'пора праздничного безумия',
        'the season of holiday frenzy',
      ],
      [
        'ogarnięty *szaleństwem* zakupów',
        'охваченный шопинговым безумием',
        'caught up in a shopping frenzy',
      ],
    ],
    [
      [
        'Wyjazd nad morze bez rezerwacji w lipcu to *szaleństwo*.',
        'Ехать на море в июле без брони – безумие.',
        'Going to the seaside in July without a booking is madness.',
      ],
      [
        'Jak było na koncercie? Bez *szaleństw*, ale miło.',
        'Как концерт? Без восторгов, но приятно.',
        'How was the concert? Nothing wild, but nice.',
      ],
      [
        'W sklepach zaczęło się przedświąteczne *szaleństwo* i nawet karpie stoją w kolejce.',
        'В магазинах началось предпраздничное безумие, даже карпы стоят в очереди.',
        'The pre-holiday frenzy has begun in the shops and even the carp are queuing.',
      ],
    ],
    [
      ['czyste *szaleństwo*', 'чистое безумие', 'sheer madness'],
      ['bez *szaleństw*', 'без особых восторгов', 'nothing special'],
    ]
  ),
  sportowy: page(
    [
      'Związany ze sportem: buty, klub, samochód. Też o wygodnym, swobodnym stylu.',
      'Связанный со спортом: обувь, клуб, машина. Так говорят и об удобном стиле.',
      'To do with sport: shoes, a club, a car. Also of a comfortable casual style.',
    ],
    [
      ['*sportowe* buty', 'кроссовки', 'trainers'],
      ['klub *sportowy*', 'спортивный клуб', 'a sports club'],
      ['hala *sportowa*', 'спортивный зал', 'a sports hall'],
      [
        'wiadomości z życia *sportowego*',
        'новости спортивной жизни',
        'news from the world of sport',
      ],
      ['w *sportowym* stylu', 'в спортивном стиле', 'in a sporty style'],
    ],
    [
      [
        'Czerwony *sportowy* samochód stał godzinę w korku obok traktora.',
        'Красная спортивная машина час стояла в пробке рядом с трактором.',
        'A red sports car sat in a jam for an hour next to a tractor.',
      ],
      [
        'Dzisiaj w wiadomościach *sportowych* mówili o naszym klubie.',
        'Сегодня в спортивных новостях говорили о нашем клубе.',
        'Today the sports news talked about our club.',
      ],
      [
        'Dzejson ma torbę *sportową*, w której nosi głównie lakier do włosów.',
        'У Джейсона спортивная сумка, в которой он носит в основном лак для волос.',
        'Dzejson has a sports bag in which he mainly carries hairspray.',
      ],
    ],
    [
      ['obuwie *sportowe*', 'спортивная обувь', 'sports footwear'],
      ['*sportowa* rywalizacja', 'спортивное соперничество', 'sporting competition'],
    ]
  ),
  bezpośrednio: page(
    [
      'Prosto, bez nikogo i niczego po drodze.',
      'Прямо, без посредников и без остановок по пути.',
      'Straight, with nobody and nothing in between.',
    ],
    [
      ['lecieć *bezpośrednio*', 'лететь напрямую', 'to fly direct'],
      [
        'płacić *bezpośrednio* właścicielowi',
        'платить напрямую хозяину',
        'to pay the owner directly',
      ],
      ['*bezpośrednio* po pracy', 'сразу после работы', 'straight after work'],
      ['to mnie *bezpośrednio* dotyczy', 'это меня напрямую касается', 'it concerns me directly'],
      ['*bezpośrednio* przy plaży', 'прямо у пляжа', 'right on the beach'],
    ],
    [
      [
        'Ten autobus jedzie *bezpośrednio* na lotnisko, bez przesiadek.',
        'Этот автобус идёт прямо в аэропорт, без пересадок.',
        'This bus goes straight to the airport, with no changes.',
      ],
      [
        '*Bezpośrednio* przed egzaminem nie czytam już notatek, tylko jem banana.',
        'Прямо перед экзаменом я уже не читаю конспекты, а только ем банан.',
        'Right before an exam I no longer read notes, I just eat a banana.',
      ],
      [
        'Karolina powiedziała mu to *bezpośrednio*, bez owijania w bawełnę.',
        'Каролина сказала ему это прямо, без обиняков.',
        'Karolina told him so directly, without beating about the bush.',
      ],
    ],
    [
      ['*bezpośrednio* po', 'сразу после', 'immediately after'],
      ['kontaktować się *bezpośrednio*', 'связываться напрямую', 'to get in touch directly'],
    ]
  ),
  świadomość: page(
    [
      'To, że o czymś wiesz i to rozumiesz. Także przytomność.',
      'Когда ты что-то знаешь и понимаешь. А ещё – сознание, в котором человек.',
      'Knowing and understanding something. Also being conscious.',
    ],
    [
      ['mam *świadomość*, że', 'я сознаю, что', 'I am aware that'],
      ['brak *świadomości*', 'недостаток осознанности', 'a lack of awareness'],
      ['dzięki tej *świadomości*', 'благодаря этому осознанию', 'thanks to knowing this'],
      ['z pełną *świadomością*', 'вполне сознательно', 'fully aware of what one is doing'],
      [
        'rośnie *świadomość* ekologiczna',
        'растёт экологическая сознательность',
        'environmental awareness is growing',
      ],
    ],
    [
      [
        'Mam *świadomość*, że to trudne, ale innego terminu nie mamy.',
        'Я понимаю, что это непросто, но другого срока у нас нет.',
        'I am aware it is difficult, but we have no other date.',
      ],
      [
        'Kupiła trzecią konewkę z pełną *świadomością*, że nie ma balkonu.',
        'Она купила третью лейку, прекрасно сознавая, что у неё нет балкона.',
        'She bought a third watering can fully aware that she has no balcony.',
      ],
      [
        'Po kampanii wzrosła *świadomość*, jak ważne jest segregowanie śmieci.',
        'После кампании люди стали лучше понимать, как важно сортировать мусор.',
        'After the campaign people became more aware of how much sorting rubbish matters.',
      ],
    ],
    [
      ['mieć *świadomość*', 'сознавать', 'to be aware'],
      ['stracić *świadomość*', 'потерять сознание', 'to lose consciousness'],
    ]
  ),
  robot: page(
    [
      'Maszyna, która sama wykonuje pracę. Robot kuchenny kroi, miesza i zagniata.',
      'Машина, которая сама делает работу. Кухонный комбайн режет, мешает и месит.',
      'A machine that does work by itself. A food processor chops, mixes and kneads.',
    ],
    [
      ['*robot* sprzątający', 'робот-пылесос', 'a robot vacuum'],
      ['kupić *robota* kuchennego', 'купить кухонный комбайн', 'to buy a food processor'],
      ['rozmawiać z *robotem*', 'разговаривать с роботом', 'to talk to a robot'],
      ['instrukcja do *robota*', 'инструкция к роботу', 'the robot’s manual'],
      ['*roboty* w fabryce', 'роботы на заводе', 'robots in a factory'],
    ],
    [
      [
        'Nasz *robot* sprzątający codziennie utyka pod tym samym krzesłem.',
        'Наш робот-пылесос каждый день застревает под одним и тем же стулом.',
        'Our robot vacuum gets stuck under the same chair every day.',
      ],
      [
        'Na infolinii najpierw odzywa się *robot* i prosi, żeby mówić wyraźnie.',
        'На горячей линии сначала отвечает робот и просит говорить внятно.',
        'On the helpline a robot answers first and asks you to speak clearly.',
      ],
      [
        'Teodor buduje *robota*, który ma mu rano podawać herbatę.',
        'Теодор строит робота, который должен подавать ему по утрам чай.',
        'Teodor is building a robot to bring him his tea in the morning.',
      ],
    ],
    [
      ['*robot* kuchenny', 'кухонный комбайн', 'a food processor'],
      ['*robot* kuchenny', 'кухонный комбайн', 'a food processor'],
    ],
    [
      'Купить, видеть робота: robota, как у живого, а не „robot”. Roboty также значит «работы»: roboty drogowe.',
      'The accusative is robota, as if alive. Roboty drogowe means road works.',
    ]
  ),
  oryginalny: page(
    [
      'Prawdziwy, nie kopia. Albo niezwykły, inny niż wszystkie.',
      'Настоящий, не копия. Или необычный, не такой, как у всех.',
      'The real thing, not a copy. Or unusual, unlike the others.',
    ],
    [
      ['*oryginalny* podpis', 'подлинная подпись', 'an original signature'],
      [
        '*oryginalna* część do pralki',
        'оригинальная деталь для стиралки',
        'a genuine washing machine part',
      ],
      ['film w wersji *oryginalnej*', 'фильм в оригинале', 'a film in the original version'],
      ['mieć *oryginalne* pomysły', 'иметь оригинальные идеи', 'to have original ideas'],
      [
        'coś bardziej *oryginalnego* niż krawat',
        'что-то пооригинальнее галстука',
        'something more original than a tie',
      ],
    ],
    [
      [
        'Wolę oglądać filmy w wersji *oryginalnej* z napisami.',
        'Мне больше нравится смотреть фильмы в оригинале с субтитрами.',
        'I prefer watching films in the original with subtitles.',
      ],
      [
        'Czy to *oryginalna* ładowarka? Ta grzeje się jak piec.',
        'Это оригинальная зарядка? Эта греется, как печка.',
        'Is this a genuine charger? This one gets as hot as a stove.',
      ],
      [
        'Dzejson chciał *oryginalnej* fryzury i teraz nosi czapkę.',
        'Джейсон хотел оригинальную причёску и теперь ходит в шапке.',
        'Dzejson wanted an original haircut and now wears a hat.',
      ],
    ],
    [
      ['wersja *oryginalna*', 'оригинальная версия', 'the original version'],
      ['*oryginalny* prezent', 'оригинальный подарок', 'an unusual present'],
    ]
  ),
  grzech: page(
    [
      'W religii czyn zły wobec Boga. Potocznie: coś, czego szkoda nie zrobić albo wstyd zrobić.',
      'В религии – проступок перед Богом. В разговоре – то, что грех не сделать или стыдно делать.',
      'In religion, a wrong against God. In everyday speech, a shame to do or to miss.',
    ],
    [
      ['lista *grzechów*', 'список грехов', 'a list of sins'],
      ['popełnić *grzech*', 'совершить грех', 'to commit a sin'],
      ['przyznać się do *grzechu*', 'признаться в грехе', 'to confess a sin'],
      ['żyć w *grzechu*', 'жить во грехе', 'to live in sin'],
      [
        'moim głównym *grzechem* jest lenistwo',
        'мой главный грех – лень',
        'my main sin is laziness',
      ],
    ],
    [
      [
        'W taką pogodę *grzech* siedzieć w domu.',
        'В такую погоду грех сидеть дома.',
        'It would be a sin to stay indoors in weather like this.',
      ],
      [
        'Na lekcji czytaliśmy o siedmiu *grzechach* głównych.',
        'На уроке мы читали о семи смертных грехах.',
        'In class we read about the seven deadly sins.',
      ],
      [
        'Największy *grzech* tego hotelu to śniadanie tylko do ósmej.',
        'Главный грех этой гостиницы – завтрак только до восьми.',
        'This hotel’s greatest sin is that breakfast ends at eight.',
      ],
    ],
    [
      ['*grzech* nie skorzystać', 'грех не воспользоваться', 'it would be a shame not to use it'],
      ['*grzechy* młodości', 'грехи молодости', 'youthful follies'],
    ]
  ),
  ocalić: page(
    [
      'Sprawić, że coś lub ktoś nie zginie ani nie zostanie zniszczony. Słowo dość uroczyste.',
      'Сделать так, чтобы кто-то или что-то не погибло. Слово довольно торжественное.',
      'To keep someone or something from being lost or destroyed. A rather solemn word.',
    ],
    [
      ['*ocalić* życie', 'спасти жизнь', 'to save a life'],
      ['*ocalił* stare zdjęcia', 'он спас старые фотографии', 'he saved the old photos'],
      [
        'nic nie *ocali* tego sernika',
        'этот чизкейк уже ничто не спасёт',
        'nothing will save this cheesecake',
      ],
      ['*ocalmy* stare drzewa', 'спасём старые деревья', 'let’s save the old trees'],
      ['*ocalić* od zapomnienia', 'спасти от забвения', 'to save from being forgotten'],
    ],
    [
      [
        'Mieszkańcy chcieli *ocalić* stary park przed budową parkingu.',
        'Жители хотели спасти старый парк от стройки парковки.',
        'The residents wanted to save the old park from being turned into a car park.',
      ],
      [
        'Archiwum *ocaliło* od zapomnienia tysiące listów.',
        'Архив спас от забвения тысячи писем.',
        'The archive saved thousands of letters from oblivion.',
      ],
      [
        '*Ocalisz* mi wieczór, jeśli przyniesiesz drugą pizzę.',
        'Ты спасёшь мне вечер, если принесёшь вторую пиццу.',
        'You will save my evening if you bring a second pizza.',
      ],
    ],
    [
      ['*ocalić* skórę', 'спасти свою шкуру', 'to save one’s skin'],
      ['*ocalić* przed zniszczeniem', 'уберечь от разрушения', 'to save from destruction'],
    ]
  ),
  skrzydło: page(
    [
      'To, czym ptak lub samolot lata. Także boczna część budynku i ruchoma część drzwi.',
      'То, чем летают птица и самолёт. Ещё – боковая часть здания и створка двери или окна.',
      'What a bird or plane flies with. Also a side part of a building and a leaf of a door.',
    ],
    [
      ['rozłożyć *skrzydła*', 'расправить крылья', 'to spread one’s wings'],
      ['miejsce przy *skrzydle* samolotu', 'место у крыла самолёта', 'a seat by the wing'],
      ['lewe *skrzydło* szpitala', 'левое крыло больницы', 'the left wing of the hospital'],
      ['brakuje mu *skrzydeł*', 'ему не хватает крыльев', 'he lacks wings'],
      ['ze złamanym *skrzydłem*', 'со сломанным крылом', 'with a broken wing'],
    ],
    [
      [
        'Po awansie dostała *skrzydeł* i nawet raporty pisze z uśmiechem.',
        'После повышения у неё выросли крылья, и даже отчёты она пишет с улыбкой.',
        'The promotion gave her wings and she even writes reports with a smile.',
      ],
      [
        'Rejestracja jest teraz w prawym *skrzydle* budynku.',
        'Регистратура теперь в правом крыле здания.',
        'Reception is now in the right wing of the building.',
      ],
      [
        'Zamknij oba *skrzydła* okna, bo będzie przeciąg.',
        'Закрой обе створки окна, а то будет сквозняк.',
        'Close both halves of the window or there will be a draught.',
      ],
    ],
    [
      ['dodawać *skrzydeł*', 'окрылять', 'to give somebody wings'],
      ['podciąć komuś *skrzydła*', 'подрезать кому-то крылья', 'to clip somebody’s wings'],
    ]
  ),
  laboratorium: page(
    [
      'Miejsce z aparaturą, gdzie robi się badania i doświadczenia.',
      'Помещение с приборами, где делают анализы и опыты.',
      'A room with equipment where tests and experiments are done.',
    ],
    [
      ['szkolne *laboratorium*', 'школьная лаборатория', 'a school lab'],
      ['wyniki z *laboratorium*', 'результаты из лаборатории', 'results from the lab'],
      ['pracować w *laboratorium*', 'работать в лаборатории', 'to work in a lab'],
      ['nowoczesne *laboratoria*', 'современные лаборатории', 'modern laboratories'],
      ['wyposażenie *laboratoriów*', 'оснащение лабораторий', 'equipment for labs'],
    ],
    [
      [
        '*Laboratorium* pobiera krew tylko do dziesiątej rano, na czczo.',
        'Лаборатория берёт кровь только до десяти утра, натощак.',
        'The lab only takes blood until ten in the morning, on an empty stomach.',
      ],
      [
        'Wodę z naszej studni zbadano w *laboratorium* i nadaje się do picia.',
        'Воду из нашего колодца проверили в лаборатории, она годится для питья.',
        'The water from our well was tested in a lab and is fit to drink.',
      ],
      [
        'Profesor zamknął się w *laboratorium* i wyszedł dopiero, gdy zgłodniał.',
        'Профессор заперся в лаборатории и вышел, только когда проголодался.',
        'The professor shut himself in the lab and came out only when he got hungry.',
      ],
    ],
    [
      ['*laboratorium* analityczne', 'аналитическая лаборатория', 'a testing laboratory'],
      [
        '*laboratorium* kryminalistyczne',
        'криминалистическая лаборатория',
        'a forensic laboratory',
      ],
    ],
    [
      'В единственном числе не склоняется: w laboratorium, do laboratorium. Во множественном склоняется: w laboratoriach.',
      'In the singular it never changes: w laboratorium. The plural does: w laboratoriach.',
    ]
  ),
  strój: page(
    [
      'Ubranie na konkretną okazję: kąpielowy, ludowy, wieczorowy.',
      'Одежда для определённого случая: купальная, народная, вечерняя.',
      'Clothes for a particular occasion: swimming, folk or evening dress.',
    ],
    [
      ['*strój* kąpielowy', 'купальный костюм', 'a swimming costume'],
      ['tańczyć w *stroju* ludowym', 'танцевать в народном костюме', 'to dance in folk dress'],
      [
        'szukać czegoś do *stroju*',
        'искать что-то к наряду',
        'to look for something to go with an outfit',
      ],
      ['sklep ze *strojami* karnawałowymi', 'магазин карнавальных костюмов', 'a fancy dress shop'],
      ['piękne *stroje*', 'красивые наряды', 'beautiful outfits'],
    ],
    [
      [
        'Na zaproszeniu napisali, że obowiązuje *strój* wieczorowy.',
        'В приглашении написано, что нужен вечерний наряд.',
        'The invitation says evening dress is required.',
      ],
      [
        'W *stroju* królika było mu za ciepło, ale dzieci były zachwycone.',
        'В костюме кролика ему было жарко, зато дети были в восторге.',
        'He was too hot in the rabbit costume, but the children were delighted.',
      ],
      [
        'Bociana dobiera buty do *stroju* dłużej, niż trwa sama premiera.',
        'Бочана подбирает туфли к наряду дольше, чем идёт сама премьера.',
        'Bociana takes longer matching shoes to her outfit than the premiere lasts.',
      ],
    ],
    [
      ['*strój* sportowy', 'спортивная форма', 'sports kit'],
      ['*strój* ludowy', 'народный костюм', 'folk costume'],
    ],
    [
      'Strój kąpielowy – это купальник или плавки. А stroić – это ещё и «настраивать»: stroić skrzypce.',
      'Strój kąpielowy is a swimming costume; stroić also means to tune an instrument.',
    ]
  ),
  bezpiecznie: page(
    [
      'Tak, że nic złego się nie stanie.',
      'Так, что ничего плохого не случится.',
      'In a way that nothing bad will happen.',
    ],
    [
      ['wrócić *bezpiecznie*', 'благополучно вернуться', 'to get back safely'],
      ['tu jest *bezpiecznie*', 'здесь безопасно', 'it is safe here'],
      ['jechać *bezpiecznie*', 'ехать безопасно', 'to drive safely'],
      ['*bezpiecznie* płacić w sieci', 'безопасно платить в интернете', 'to pay safely online'],
    ],
    [
      [
        'Napisz, czy dojechałaś *bezpiecznie*, bo babcia nie pójdzie spać.',
        'Напиши, как доберёшься, а то бабушка не ляжет спать.',
        'Text to say you got there safely, or Grandma won’t go to bed.',
      ],
      [
        '*Bezpieczniej* będzie zostawić rower w piwnicy niż na klatce.',
        'Велосипед надёжнее оставить в подвале, чем в подъезде.',
        'It will be safer to leave the bike in the cellar than in the stairwell.',
      ],
      [
        'Pan Rudek czuje się *bezpiecznie* dopiero wtedy, gdy zamknie drzwi na trzy zamki i nikt nie śpiewa.',
        'Рудек чувствует себя в безопасности, только когда запрёт дверь на три замка и никто не поёт.',
        'Rudek only feels safe once he has locked the door with three locks and nobody is singing.',
      ],
    ],
    [
      ['*bezpiecznie* dotrzeć', 'благополучно добраться', 'to arrive safely'],
      ['czuć się *bezpiecznie*', 'чувствовать себя спокойно', 'to feel secure'],
    ]
  ),
  portal: page(
    [
      'Duża strona w internecie z wiadomościami, ogłoszeniami albo usługami.',
      'Большой сайт с новостями, объявлениями или услугами.',
      'A large website with news, adverts or services.',
    ],
    [
      ['*portal* informacyjny', 'новостной портал', 'a news portal'],
      ['zalogować się do *portalu*', 'войти на портал', 'to log in to a portal'],
      ['ogłoszenie na *portalu*', 'объявление на портале', 'an ad on a portal'],
      ['*portale* społecznościowe', 'социальные сети', 'social networking sites'],
      ['opinie z różnych *portali*', 'отзывы с разных сайтов', 'reviews from various sites'],
    ],
    [
      [
        'Wyniki badań można sprawdzić na *portalu* przychodni.',
        'Результаты анализов можно посмотреть на сайте поликлиники.',
        'You can check your test results on the clinic’s portal.',
      ],
      [
        '*Portale* od rana piszą o śniegu, jakby spadł pierwszy raz w historii.',
        'Порталы с утра пишут про снег, будто он выпал впервые в истории.',
        'The news sites have been writing about the snow all day as if it were the first ever.',
      ],
      [
        'Sprzedałem rower przez *portal* w godzinę, a teraz mi go brakuje.',
        'Я продал велосипед через сайт за час, а теперь по нему скучаю.',
        'I sold my bike online within an hour and now I miss it.',
      ],
    ],
    [
      ['*portal* społecznościowy', 'социальная сеть', 'a social network'],
      ['*portal* z ogłoszeniami', 'сайт объявлений', 'a classified ads site'],
    ]
  ),
  podróżować: page(
    [
      'Jeździć po świecie lub kraju, zwykle dalej i dłużej niż na zakupy.',
      'Ездить по стране или по миру, обычно дальше и дольше, чем за покупками.',
      'To go around a country or the world, further and longer than a trip to the shops.',
    ],
    [
      ['*podróżować* pociągiem', 'путешествовать поездом', 'to travel by train'],
      ['często *podróżuję* służbowo', 'я часто езжу в командировки', 'I often travel on business'],
      ['*podróżowali* po Azji', 'они путешествовали по Азии', 'they travelled round Asia'],
      ['*podróżuje* sama', 'она путешествует одна', 'she travels alone'],
      ['*podróżujemy* z dziećmi', 'мы путешествуем с детьми', 'we travel with the children'],
    ],
    [
      [
        'Małe dzieci często *podróżują* pociągiem za darmo, ale sprawdź zasady przewoźnika.',
        'Маленькие дети часто ездят на поезде бесплатно, но проверь правила перевозчика.',
        'Small children often travel free by train, but check the carrier’s rules.',
      ],
      [
        'Na emeryturze chcę *podróżować* po Polsce kamperem.',
        'На пенсии я хочу ездить по Польше в доме на колёсах.',
        'When I retire I want to tour Poland in a camper van.',
      ],
      [
        'Profesor *podróżował* po trzech krajach z kluczami od pracy w kieszeni.',
        'Профессор объехал три страны с ключами от работы в кармане.',
        'The professor travelled through three countries with the office keys in his pocket.',
      ],
    ],
    [
      ['*podróżować* po świecie', 'путешествовать по миру', 'to travel the world'],
      ['*podróżować* autostopem', 'путешествовать автостопом', 'to hitchhike'],
    ],
    [
      'По стране – po и местный падеж: po Polsce, po Włoszech.',
      'Around a country is po with the locative: po Polsce, po Włoszech.',
    ]
  ),
  zawieść: page(
    [
      'Nie zrobić tego, na co ktoś liczył. O sprzęcie: przestać działać w ważnej chwili.',
      'Не сделать того, на что человек рассчитывал. О технике – отказать в нужный момент.',
      'Not to do what someone was counting on. Of equipment: to fail at a key moment.',
    ],
    [
      ['nie *zawiodę* cię', 'я тебя не подведу', 'I won’t let you down'],
      ['*zawiodła* mnie pamięć', 'меня подвела память', 'my memory failed me'],
      ['hamulce *zawiodły*', 'тормоза отказали', 'the brakes failed'],
      [
        '*zawiedziesz* całą drużynę',
        'ты подведёшь всю команду',
        'you will let the whole team down',
      ],
      ['nigdy nas nie *zawiódł*', 'он нас никогда не подводил', 'he never let us down'],
    ],
    [
      [
        'Jeśli nie *zawiedzie* mnie budzik, będę na dworcu przed szóstą.',
        'Если меня не подведёт будильник, я буду на вокзале до шести.',
        'If my alarm doesn’t let me down, I will be at the station before six.',
      ],
      [
        'Nasz stary ekspres *zawiódł* akurat w poniedziałek rano.',
        'Наша старая кофеварка подвела именно в понедельник утром.',
        'Our old coffee machine let us down on a Monday morning of all times.',
      ],
      [
        'Kibice wierzyli w nas do końca i nie chcieliśmy ich *zawieść*.',
        'Болельщики верили в нас до конца, и мы не хотели их подводить.',
        'The fans believed in us to the end and we didn’t want to let them down.',
      ],
    ],
    [
      ['*zawieść* czyjeś zaufanie', 'обмануть чьё-то доверие', 'to betray somebody’s trust'],
      ['nie *zawieść* oczekiwań', 'оправдать ожидания', 'to live up to expectations'],
    ],
    [
      'Zawieźć через ź звучит точно так же, но значит «отвезти»: zawieź mnie na dworzec. Подвести человека – zawieść.',
      'Zawieźć sounds exactly the same but means to drive somebody somewhere: zawieź mnie na dworzec.',
    ]
  ),
  piąty: page(
    [
      'Numer pięć w kolejności. „Piąta” to też godzina: o piątej.',
      'Номер пять по порядку. Piąta – это ещё и час: o piątej, в пять.',
      'Number five in order. Piąta also means five o’clock.',
    ],
    [
      ['*piąta* klasa', 'пятый класс', 'the fifth year at school'],
      ['o *piątej* rano', 'в пять утра', 'at five in the morning'],
      ['*piąty* maja', 'пятое мая', 'the fifth of May'],
      ['w *piątym* rozdziale', 'в пятой главе', 'in chapter five'],
      ['co *piąty* Polak', 'каждый пятый поляк', 'one Pole in five'],
    ],
    [
      [
        'Wstaję o *piątej*, ale tylko wtedy, gdy mam samolot.',
        'Я встаю в пять, но только когда у меня самолёт.',
        'I get up at five, but only when I have a plane to catch.',
      ],
      [
        'Proszę otworzyć podręcznik na *piątym* rozdziale.',
        'Откройте, пожалуйста, учебник на пятой главе.',
        'Please open the textbook at chapter five.',
      ],
      [
        'Bociana śpiewa tę arię *piąty* raz, a sąsiedzi już znają słowa.',
        'Бочана поёт эту арию в пятый раз, и соседи уже знают слова.',
        'Bociana is singing that aria for the fifth time and the neighbours know the words.',
      ],
    ],
    [
      ['*piąte* koło u wozu', 'пятое колесо в телеге', 'a fifth wheel'],
      ['*piąte* przez dziesiąte', 'с пятого на десятое', 'in bits and pieces'],
    ],
    [
      'Piąte piętro – по-нашему шестой этаж: первый в Польше – parter. А дата – piąty maja, мужской род: подразумевается dzień.',
      'Floors are counted from parter, the ground floor. A date is piąty maja, masculine, because dzień is understood.',
    ]
  ),
  pierś: page(
    [
      'Przód ciała między szyją a brzuchem. W sklepie także mięso z kurczaka lub indyka.',
      'Передняя часть тела между шеей и животом. В магазине – ещё и грудка курицы или индейки.',
      'The front of the body between neck and stomach. In shops, also chicken or turkey breast.',
    ],
    [
      ['*pierś* z indyka', 'грудка индейки', 'turkey breast'],
      ['karmić *piersią*', 'кормить грудью', 'to breastfeed'],
      ['medal na *piersi*', 'медаль на груди', 'a medal on the chest'],
      ['kroić *piersi* z kurczaka', 'резать куриные грудки', 'to slice chicken breasts'],
      ['wypiąć *pierś* z dumą', 'гордо выпятить грудь', 'to puff out one’s chest with pride'],
    ],
    [
      [
        'Pokrój *pierś* z kurczaka w kostkę i podsmaż z czosnkiem.',
        'Нарежь куриную грудку кубиками и обжарь с чесноком.',
        'Dice the chicken breast and fry it with garlic.',
      ],
      [
        'Położna wyjaśniła mamie, jak karmić *piersią*.',
        'Акушерка объяснила маме, как кормить грудью.',
        'The midwife explained to the mother how to breastfeed.',
      ],
      [
        'Dzejson wypiął *pierś* i poprosił, żeby ktoś zrobił mu zdjęcie.',
        'Джейсон выпятил грудь и попросил, чтобы его кто-нибудь сфотографировал.',
        'Dzejson puffed out his chest and asked someone to take his photo.',
      ],
    ],
    [
      ['*pierś* z kurczaka', 'куриная грудка', 'chicken breast'],
      ['oddychać pełną *piersią*', 'дышать полной грудью', 'to breathe deeply'],
    ]
  ),
  kontrakt: page(
    [
      'Ważna umowa na piśmie, często w sporcie, wojsku lub dużym biznesie.',
      'Серьёзный письменный договор, чаще в спорте, армии или крупном бизнесе.',
      'An important written agreement, common in sport, the army or big business.',
    ],
    [
      ['podpisać *kontrakt*', 'подписать контракт', 'to sign a contract'],
      ['warunki *kontraktu*', 'условия контракта', 'the terms of the contract'],
      ['pracować na *kontrakcie*', 'работать по контракту', 'to work on contract'],
      ['zgodnie z *kontraktem*', 'согласно контракту', 'according to the contract'],
      ['dwa duże *kontrakty*', 'два крупных контракта', 'two big contracts'],
    ],
    [
      [
        'Firma wygrała *kontrakt* na budowę nowego mostu.',
        'Фирма выиграла контракт на строительство нового моста.',
        'The company won the contract to build the new bridge.',
      ],
      [
        'Zanim podpiszesz *kontrakt*, przeczytaj też to, co jest małym drukiem.',
        'Прежде чем подписывать контракт, прочитай и то, что мелким шрифтом.',
        'Before you sign a contract, read the small print too.',
      ],
      [
        'Lekarka pracuje w tym szpitalu na *kontrakcie*, nie na etacie.',
        'Врач работает в этой больнице по контракту, а не в штате.',
        'The doctor works at this hospital on contract, not as staff.',
      ],
    ],
    [
      ['zerwać *kontrakt*', 'расторгнуть контракт', 'to break a contract'],
      ['*kontrakt* na dwa lata', 'контракт на два года', 'a two-year contract'],
    ]
  ),
  zabójca: page(
    [
      'Ktoś, kto pozbawił życia drugiego człowieka.',
      'Тот, кто лишил жизни другого человека.',
      'Someone who has taken another person’s life.',
    ],
    [
      ['poszukiwany *zabójca*', 'разыскиваемый убийца', 'a wanted killer'],
      ['ślad *zabójcy*', 'след убийцы', 'the killer’s trace'],
      ['*zabójcę* skazano', 'убийцу осудили', 'the killer was convicted'],
      ['okazał się *zabójcą*', 'он оказался убийцей', 'he turned out to be the killer'],
      ['film o *zabójcach*', 'фильм об убийцах', 'a film about killers'],
    ],
    [
      [
        'Ten aktor gra w filmie *zabójcę*, a w życiu jest bardzo łagodnym człowiekiem.',
        'Этот актёр играет в фильме убийцу, а в жизни он очень мягкий человек.',
        'This actor plays the killer in the film, but in real life he is a very gentle man.',
      ],
      [
        'Detektyw szukał *zabójcy* w starym pensjonacie nad jeziorem.',
        'Детектив искал убийцу в старом пансионате у озера.',
        'The detective searched for the killer in an old guesthouse by the lake.',
      ],
      [
        'Sąd uznał, że oskarżony nie jest *zabójcą*, i wypuścił go na wolność.',
        'Суд признал, что обвиняемый не убийца, и освободил его.',
        'The court ruled that the accused was not the killer and released him.',
      ],
    ],
    [
      ['płatny *zabójca*', 'наёмный убийца', 'a hired killer'],
      ['seryjny *zabójca*', 'серийный убийца', 'a serial killer'],
    ],
    [
      'Мужской род, склоняется как женское: szukać zabójcy, widzieć zabójcę.',
      'Masculine but declined like a feminine noun: szukać zabójcy, widzieć zabójcę.',
    ]
  ),
  sekcja: page(
    [
      'Część większej całości: klubu, gazety, chóru, sklepu.',
      'Часть чего-то большего: клуба, газеты, хора, магазина.',
      'A part of something bigger: a club, a newspaper, a choir, a shop.',
    ],
    [
      ['*sekcja* pływacka', 'секция плавания', 'a swimming section'],
      ['kierownik *sekcji*', 'руководитель отдела', 'the head of the section'],
      ['zapisać się do *sekcji*', 'записаться в секцию', 'to join a section'],
      ['*sekcję* sportową zamknięto', 'спортивную секцию закрыли', 'the sports section was closed'],
      [
        'w różnych *sekcjach* sklepu',
        'в разных отделах магазина',
        'in different sections of the shop',
      ],
    ],
    [
      [
        'Karolina pracuje w *sekcji* kulturalnej i ma wejściówki na wszystko.',
        'Каролина работает в отделе культуры и ходит по пропускам на всё.',
        'Karolina works in the culture section and has passes to everything.',
      ],
      [
        '*Sekcja* sopranów prosi o cieplejszą salę i herbatę.',
        'Группа сопрано просит зал потеплее и чаю.',
        'The soprano section is asking for a warmer hall and some tea.',
      ],
      [
        'Mąkę znajdzie pan w *sekcji* z produktami do pieczenia.',
        'Муку вы найдёте в отделе товаров для выпечки.',
        'You will find the flour in the baking section.',
      ],
    ],
    [
      ['*sekcja* sportowa', 'спортивная секция', 'a sports section'],
      ['*sekcja* komentarzy', 'раздел комментариев', 'the comments section'],
    ],
    [
      'Sekcja zwłok – это вскрытие, не «секция».',
      'Sekcja zwłok is a post-mortem, not a club section.',
    ]
  ),
  jajko: page(
    [
      'To, co znosi kura. Jemy je na miękko, na twardo albo jako jajecznicę.',
      'То, что несёт курица. Едят всмятку, вкрутую или яичницей.',
      'What a hen lays. Eaten soft-boiled, hard-boiled or scrambled.',
    ],
    [
      ['*jajko* na miękko', 'яйцо всмятку', 'a soft-boiled egg'],
      ['skorupka od *jajka*', 'яичная скорлупа', 'eggshell'],
      ['opakowanie *jajek*', 'упаковка яиц', 'a box of eggs'],
      ['chleb z *jajkiem*', 'хлеб с яйцом', 'bread with egg'],
      ['rozbić dwa *jajka*', 'разбить два яйца', 'to break two eggs'],
    ],
    [
      [
        'Kup *jajka*, mąkę i mleko, dziś będą naleśniki.',
        'Купи яйца, муку и молоко, сегодня будут блины.',
        'Buy eggs, flour and milk, it is pancakes today.',
      ],
      [
        'Na Wielkanoc malujemy *jajka* i kłócimy się o najładniejsze.',
        'На Пасху мы красим яйца и спорим, чьё красивее.',
        'At Easter we paint eggs and argue about whose is the prettiest.',
      ],
      [
        'Teodor gotuje *jajko* z minutnikiem, i to z dwoma na wszelki wypadek.',
        'Теодор варит яйцо с таймером, причём с двумя на всякий случай.',
        'Teodor boils an egg with a timer, two of them just in case.',
      ],
    ],
    [
      ['*jajko* na twardo', 'яйцо вкрутую', 'a hard-boiled egg'],
      [
        'obchodzić się jak z *jajkiem*',
        'обращаться как с хрустальной вазой',
        'to treat with kid gloves',
      ],
    ],
    [
      'Яичница-болтунья – jajecznica, а глазунья – jajka sadzone.',
      'Scrambled eggs are jajecznica; fried eggs are jajka sadzone.',
    ]
  ),
  szczególny: page(
    [
      'Inny niż zwykle, ważniejszy od reszty.',
      'Не такой, как обычно, важнее остальных.',
      'Unlike the usual, more important than the rest.',
    ],
    [
      ['*szczególny* przypadek', 'особый случай', 'a special case'],
      ['ze *szczególną* uwagą', 'с особым вниманием', 'with particular attention'],
      ['bez *szczególnych* powodów', 'без особых причин', 'for no particular reason'],
      ['w *szczególnej* sytuacji', 'в особой ситуации', 'in a special situation'],
    ],
    [
      [
        'Co robiłaś w weekend? Nic *szczególnego*, spałam i prałam.',
        'Как прошли выходные? Ничего особенного: спала и стирала.',
        'What did you do at the weekend? Nothing special, I slept and did the washing.',
      ],
      [
        'Zimą trzeba zachować *szczególną* ostrożność na schodach przed blokiem.',
        'Зимой нужно быть особенно осторожными на лестнице перед домом.',
        'In winter take particular care on the steps outside the block.',
      ],
      [
        'Teodor ma *szczególny* talent do parkowania dokładnie na środku miejsca.',
        'У Теодора особый талант парковаться точно посередине места.',
        'Teodor has a special gift for parking exactly in the middle of a space.',
      ],
    ],
    [
      ['w *szczególny* sposób', 'особым образом', 'in a special way'],
      ['nic *szczególnego*', 'ничего особенного', 'nothing special'],
    ],
    [
      '«В особенности» по-польски w szczególności или zwłaszcza.',
      '“In particular” is w szczególności or zwłaszcza.',
    ]
  ),
  wesoły: page(
    [
      'W dobrym humorze, taki, który się śmieje i innych rozśmiesza.',
      'В хорошем настроении, смеётся сам и смешит других.',
      'In a good mood, laughing and making others laugh.',
    ],
    [
      ['*wesoły* człowiek', 'весёлый человек', 'a cheerful person'],
      ['*wesołe* miasteczko', 'парк аттракционов', 'a funfair'],
      ['jesteś dziś *weselszy*', 'ты сегодня повеселее', 'you are cheerier today'],
      ['z *wesołą* miną', 'с весёлым лицом', 'with a cheerful face'],
    ],
    [
      [
        '*Wesołych* Świąt i smacznego karpia życzą sąsiedzi spod trójki!',
        'Весёлых праздников и вкусного карпа желают соседи из третьей квартиры!',
        'Happy holidays and tasty carp from the neighbours at number three!',
      ],
      [
        'Ta *wesoła* piosenka leci w sklepie od października i nikt już się nie uśmiecha.',
        'Эта весёлая песенка играет в магазине с октября, и никто уже не улыбается.',
        'That cheerful song has played in the shop since October and nobody smiles any more.',
      ],
      [
        'Dzieci wróciły z wycieczki zmęczone, ale *wesołe*.',
        'Дети вернулись с экскурсии уставшие, но весёлые.',
        'The children came back from the trip tired but cheerful.',
      ],
    ],
    [
      ['*wesołych* świąt', 'весёлых праздников', 'merry Christmas, happy holidays'],
      ['*wesoła* rodzinka', 'весёлая семейка', 'a merry bunch'],
    ],
    [
      'Wesołe miasteczko – это парк аттракционов, а не «весёлый городок».',
      'Wesołe miasteczko is a funfair, not a merry little town.',
    ]
  ),
  zamach: page(
    [
      'Atak na kogoś ważnego lub na wielu ludzi. „Za jednym zamachem”: za jednym razem.',
      'Нападение на важного человека или на многих людей. А za jednym zamachem – одним махом.',
      'An attack on someone important or on many people. Za jednym zamachem means in one go.',
    ],
    [
      ['*zamach* na prezydenta', 'покушение на президента', 'an attempt on the president’s life'],
      ['ofiary *zamachu*', 'жертвы теракта', 'victims of the attack'],
      ['przeżył *zamach*', 'он пережил покушение', 'he survived the attempt on his life'],
      ['seria *zamachów*', 'серия терактов', 'a series of attacks'],
      ['za jednym *zamachem*', 'одним махом', 'in one go'],
    ],
    [
      [
        'W muzeum jest wystawa o *zamachu* sprzed wielu lat.',
        'В музее есть выставка о покушении многолетней давности.',
        'The museum has an exhibition about an attack from many years ago.',
      ],
      [
        'W wiadomościach powiedzieli, że służby udaremniły *zamach*.',
        'В новостях сообщили, что спецслужбы предотвратили теракт.',
        'The news said the security services had foiled an attack.',
      ],
      [
        'Za jednym *zamachem* umyłam okna, podlałam kwiaty i zgubiłam gąbkę.',
        'Одним махом я вымыла окна, полила цветы и потеряла губку.',
        'In one go I washed the windows, watered the plants and lost the sponge.',
      ],
    ],
    [
      ['*zamach* terrorystyczny', 'террористический акт', 'a terrorist attack'],
      ['*zamach* stanu', 'государственный переворот', 'a coup'],
    ]
  ),
  idealnie: page(
    [
      'Tak dobrze, że lepiej się nie da.',
      'Так хорошо, что лучше не бывает.',
      'So well that it could not be better.',
    ],
    [
      ['*idealnie* pasuje', 'идеально подходит', 'it fits perfectly'],
      ['*idealnie* na czas', 'точно вовремя', 'bang on time'],
      ['*idealnie* równo', 'идеально ровно', 'perfectly straight'],
      ['*idealnie* by było, gdyby', 'было бы идеально, если бы', 'it would be ideal if'],
    ],
    [
      [
        'Ta sukienka *idealnie* pasuje do twoich butów.',
        'Это платье идеально подходит к твоим туфлям.',
        'That dress goes perfectly with your shoes.',
      ],
      [
        'Teodor kroi sernik tak *idealnie*, że wszyscy boją się wziąć kawałek.',
        'Теодор режет чизкейк так идеально, что никто не решается взять кусок.',
        'Teodor cuts the cheesecake so perfectly that nobody dares take a slice.',
      ],
      [
        'Na spacer jest dziś *idealnie*: chłodno i sucho.',
        'Для прогулки сегодня идеально: прохладно и сухо.',
        'Today is perfect for a walk: cool and dry.',
      ],
    ],
    [
      ['*idealnie* się składa', 'всё складывается как нельзя лучше', 'that works out perfectly'],
      ['*idealnie* gładki', 'идеально гладкий', 'perfectly smooth'],
    ]
  ),
  dwójka: page(
    [
      'Cyfra 2, ocena w szkole, autobus numer dwa albo dwie osoby razem.',
      'Цифра 2, школьная оценка, автобус номер два или двое людей вместе.',
      'The digit 2, a school mark, bus number two, or two people together.',
    ],
    [
      ['nasza *dwójka*', 'мы вдвоём', 'the two of us'],
      ['mają *dwójkę* dzieci', 'у них двое детей', 'they have two children'],
      ['jechać *dwójką*', 'ехать на двойке', 'to take the number two'],
      ['pokój dla *dwójki*', 'комната на двоих', 'a room for two'],
      ['same *dwójki* w dzienniku', 'одни двойки в журнале', 'nothing but twos in the register'],
    ],
    [
      [
        'Do centrum najszybciej dojedziesz *dwójką*, przystanek jest za rogiem.',
        'До центра быстрее всего доедешь на двойке, остановка за углом.',
        'The number two is the quickest way into town, the stop is round the corner.',
      ],
      [
        'Szarlotka ma *dwójkę* sąsiadów, którzy zawsze wiedzą, kiedy piecze.',
        'У Шарлотки двое соседей, которые всегда знают, когда она печёт.',
        'Szarlotka has two neighbours who always know when she is baking.',
      ],
      [
        'Z naszej *dwójki* to ja gotuję, a on chwali.',
        'Из нас двоих готовлю я, а он хвалит.',
        'Of the two of us I do the cooking and he does the praising.',
      ],
    ],
    [
      ['*dwójka* dzieci', 'двое детей', 'two children'],
      ['pracować we *dwójkę*', 'работать вдвоём', 'to work in a pair'],
    ],
    [
      'В польской школе оценки от 1 до 6, и dwójka – низшая из проходных.',
      'Polish school marks run from 1 to 6, and a 2 is the lowest pass.',
    ]
  ),
  dziennik: page(
    [
      'Zeszyt z zapiskami z każdego dnia, gazeta codzienna, wiadomości w telewizji lub dziennik klasy.',
      'Тетрадь с записями по дням, ежедневная газета, выпуск новостей или школьный журнал.',
      'A book of daily notes, a daily paper, the TV news or a class register.',
    ],
    [
      ['wieczorny *dziennik*', 'вечерние новости', 'the evening news'],
      ['ocena w *dzienniku*', 'оценка в журнале', 'a mark in the register'],
      ['kartki z *dziennika*', 'страницы из дневника', 'pages from a diary'],
      ['ogólnopolskie *dzienniki*', 'общенациональные ежедневные газеты', 'national daily papers'],
    ],
    [
      [
        'Rodzice widzą oceny w *dzienniku* elektronicznym, zanim dziecko wróci do domu.',
        'Родители видят оценки в электронном журнале раньше, чем ребёнок вернётся домой.',
        'Parents see the marks in the online register before the child is home.',
      ],
      [
        'W podróży prowadzę *dziennik*, głównie o tym, co jadłem.',
        'В поездках я веду дневник, в основном о том, что удалось съесть.',
        'On trips I keep a diary, mostly about what I ate.',
      ],
      [
        'Pan Rudek zasypia w połowie wieczornego *dziennika* i budzi się na pogodę.',
        'Рудек засыпает на середине вечерних новостей и просыпается к погоде.',
        'Rudek dozes off halfway through the evening news and wakes for the weather.',
      ],
    ],
    [
      ['*dziennik* elektroniczny', 'электронный журнал', 'an online school register'],
      ['prowadzić *dziennik*', 'вести дневник', 'to keep a diary'],
    ],
    [
      'Школьный дневник ученика – dzienniczek, а dziennik в школе – это журнал учителя.',
      'A pupil’s own notebook is dzienniczek; dziennik in class is the teacher’s register.',
    ]
  ),
  'gdzie indziej': page(
    [
      'Nie tutaj, tylko w innym miejscu.',
      'Не здесь, а в каком-то другом месте.',
      'Not here but in another place.',
    ],
    [
      ['kup to *gdzie indziej*', 'купи это в другом месте', 'buy it somewhere else'],
      ['myślami był *gdzie indziej*', 'мыслями он был далеко', 'his thoughts were elsewhere'],
      ['*gdzie indziej* jest taniej', 'в других местах дешевле', 'it is cheaper elsewhere'],
      ['mieszkać *gdzie indziej*', 'жить в другом месте', 'to live somewhere else'],
      ['usiądźmy *gdzie indziej*', 'давайте сядем в другое место', 'let’s sit somewhere else'],
    ],
    [
      [
        'Ta kawiarnia jest pełna, poszukajmy stolika *gdzie indziej*.',
        'Это кафе переполнено, поищем столик в другом месте.',
        'This café is full, let’s look for a table elsewhere.',
      ],
      [
        'Takie same pierogi *gdzie indziej* kosztują dwa razy tyle.',
        'Такие же вареники в другом месте стоят вдвое дороже.',
        'The same pierogi cost twice as much elsewhere.',
      ],
      [
        'Profesor był na zebraniu, ale głową zupełnie *gdzie indziej*.',
        'Профессор был на собрании, но мыслями совсем в другом месте.',
        'The professor was at the meeting, but his mind was quite elsewhere.',
      ],
    ],
    [
      ['szukać *gdzie indziej*', 'искать в другом месте', 'to look elsewhere'],
      ['przenieść się *gdzie indziej*', 'перебраться в другое место', 'to move somewhere else'],
    ],
    [
      '«Нигде больше» – nigdzie indziej, уже без gdzie: nigdzie indziej tego nie kupisz.',
      '“Nowhere else” is nigdzie indziej, without gdzie: nigdzie indziej tego nie kupisz.',
    ]
  ),
  owoc: page(
    [
      'To, co rośnie na drzewie lub krzaku i ma nasiona. W przenośni: wynik pracy.',
      'То, что растёт на дереве или кусте и имеет семена. В переносном смысле – результат труда.',
      'What grows on a tree or bush and holds seeds. Figuratively, the result of work.',
    ],
    [
      ['świeży *owoc*', 'свежий фрукт', 'a fresh fruit'],
      ['kosz *owoców*', 'корзина фруктов', 'a basket of fruit'],
      ['ciasto z *owocami*', 'пирог с фруктами', 'a fruit cake'],
      ['suszone *owoce*', 'сухофрукты', 'dried fruit'],
      ['skórka *owocu*', 'кожура плода', 'the skin of the fruit'],
    ],
    [
      [
        'Jedz więcej *owoców*, mówi mama i pakuje mi czwarte jabłko.',
        'Ешь больше фруктов, говорит мама и кладёт мне четвёртое яблоко.',
        'Eat more fruit, says Mum, packing me a fourth apple.',
      ],
      [
        'Ten dyplom to *owoc* trzech lat ciężkiej pracy.',
        'Этот диплом – плод трёх лет упорного труда.',
        'This diploma is the fruit of three years of hard work.',
      ],
      [
        'Latem na targu są tanie *owoce* prosto z sadu.',
        'Летом на рынке дешёвые фрукты прямо из сада.',
        'In summer the market has cheap fruit straight from the orchard.',
      ],
    ],
    [
      ['*owoce* leśne', 'лесные ягоды', 'forest fruits'],
      ['*owoce* morza', 'морепродукты', 'seafood'],
    ],
    [
      'Owoce morza – это морепродукты: креветки, мидии. А jagody в Польше – обычно черника, а не любые ягоды.',
      'Owoce morza are seafood: prawns, mussels and so on. Jagody usually means bilberries, not berries in general.',
    ]
  ),
  państwowy: page(
    [
      'Należący do państwa, nie prywatny. Też: związany z całym krajem, jak święto.',
      'Принадлежащий государству, не частный. Или связанный со страной, как праздник.',
      'Belonging to the state, not private. Or to do with the whole country, like a holiday.',
    ],
    [
      ['*państwowa* uczelnia', 'государственный вуз', 'a state university'],
      [
        'pracować w firmie *państwowej*',
        'работать на госпредприятии',
        'to work in a state company',
      ],
      ['egzamin *państwowy*', 'государственный экзамен', 'a state examination'],
      ['z *państwowych* pieniędzy', 'на государственные деньги', 'with public money'],
    ],
    [
      [
        'Jedenasty listopada to święto *państwowe* i sklepy są zamknięte.',
        'Одиннадцатое ноября – государственный праздник, магазины закрыты.',
        'The eleventh of November is a national holiday and the shops are shut.',
      ],
      [
        'Dostała się na *państwową* uczelnię na studia dzienne, więc nie płaci czesnego.',
        'Она поступила в государственный вуз на дневное отделение и за учёбу не платит.',
        'She got into a state university as a full-time student, so she pays no tuition fees.',
      ],
      [
        'Egzamin *państwowy* na prawo jazdy zdałem za czwartym razem.',
        'Госэкзамен на права я сдал с четвёртого раза.',
        'I passed the state driving test at the fourth attempt.',
      ],
    ],
    [
      ['sektor *państwowy*', 'государственный сектор', 'the public sector'],
      ['święto *państwowe*', 'государственный праздник', 'a public holiday'],
    ]
  ),
  handel: page(
    [
      'Kupowanie i sprzedawanie towarów.',
      'Покупка и продажа товаров.',
      'Buying and selling goods.',
    ],
    [
      ['*handel* w niedziele', 'торговля по воскресеньям', 'Sunday trading'],
      ['pracować w *handlu*', 'работать в торговле', 'to work in retail'],
      ['rozwój *handlu*', 'развитие торговли', 'the growth of trade'],
      ['szkodzić *handlowi*', 'вредить торговле', 'to harm trade'],
      ['zajmować się *handlem*', 'заниматься торговлей', 'to be in trade'],
    ],
    [
      [
        'W Polsce w większość niedziel *handel* w dużych sklepach jest zakazany.',
        'В Польше по большинству воскресений крупным магазинам торговать запрещено.',
        'In Poland large shops may not trade on most Sundays.',
      ],
      [
        'Moja ciocia od lat pracuje w *handlu* i zna się na ludziach.',
        'Моя тётя много лет работает в торговле и разбирается в людях.',
        'My aunt has worked in retail for years and knows people.',
      ],
      [
        'Na przerwie kwitnie *handel* wymienny: kanapka za dwa ciastka.',
        'На перемене процветает обмен: бутерброд за два печенья.',
        'Break time sees a thriving barter: one sandwich for two biscuits.',
      ],
    ],
    [
      ['*handel* zagraniczny', 'внешняя торговля', 'foreign trade'],
      ['centrum *handlu*', 'центр торговли', 'a trading centre'],
    ]
  ),
  magiczny: page(
    [
      'Jak z czarów albo tak niezwykły, że zapiera dech.',
      'Как по волшебству или настолько необычный, что дух захватывает.',
      'As if by magic, or so unusual it takes your breath away.',
    ],
    [
      ['*magiczna* chwila', 'волшебный миг', 'a magical moment'],
      ['*magiczny* klimat świąt', 'волшебная атмосфера праздников', 'the magic of the holidays'],
      ['użyć *magicznego* zaklęcia', 'произнести волшебное заклинание', 'to use a magic spell'],
      ['w *magicznym* lesie', 'в волшебном лесу', 'in a magic forest'],
    ],
    [
      [
        'A jakie jest *magiczne* słowo? Proszę, poproszę i jeszcze raz proszę.',
        'А какое волшебное слово? Пожалуйста, пожалуйста и ещё раз пожалуйста.',
        'And what is the magic word? Please, please and please again.',
      ],
      [
        'Stare miasto zimą wygląda jak *magiczna* kraina, dopóki nie zmarzną ci uszy.',
        'Зимой старый город похож на волшебную страну, пока не замёрзнут уши.',
        'In winter the old town is like a magic land until your ears freeze.',
      ],
      [
        'Profesor pokazał wnukom *magiczną* sztuczkę i sam się zdziwił.',
        'Профессор показал внукам фокус и сам удивился.',
        'The professor showed his grandchildren a magic trick and was surprised himself.',
      ],
    ],
    [
      ['*magiczna* różdżka', 'волшебная палочка', 'a magic wand'],
      ['*magiczne* słowo', 'волшебное слово', 'the magic word'],
    ]
  ),
  odpuścić: page(
    [
      'Świadomie czegoś nie zrobić albo przestać na kogoś naciskać.',
      'Сознательно что-то не делать или перестать давить на кого-то.',
      'To choose not to do something, or to stop pressing somebody.',
    ],
    [
      ['*odpuść* sobie', 'забей', 'forget it'],
      ['nie *odpuszczę* mu', 'я от него не отстану', 'I won’t let him off'],
      ['*odpuściliśmy* sobie deser', 'мы решили обойтись без десерта', 'we skipped dessert'],
      ['szef nie *odpuszcza*', 'начальник не отступает', 'the boss won’t let up'],
      [
        'czasem warto *odpuścić*',
        'иногда стоит отпустить ситуацию',
        'sometimes it is worth letting go',
      ],
    ],
    [
      [
        'Teodor nie *odpuści*, dopóki ktoś nie znajdzie brakującej śrubki.',
        'Теодор не отстанет, пока кто-нибудь не найдёт недостающий винтик.',
        'Teodor will not let it go until somebody finds the missing screw.',
      ],
      [
        '*Odpuść* mu dzisiaj, miał ciężki dzień.',
        'Отстань от него сегодня, у него был тяжёлый день.',
        'Go easy on him today, he has had a hard day.',
      ],
      [
        'Po trzeciej próbie *odpuściłam* i zadzwoniłam po fachowca.',
        'После третьей попытки я сдалась и вызвала мастера.',
        'After the third try I gave up and called a tradesman.',
      ],
    ],
    [
      ['*odpuścić* sobie', 'забить на что-то', 'to give something a miss'],
      ['*odpuścić* komuś', 'дать кому-то поблажку', 'to cut somebody some slack'],
    ],
    [
      'Odpuścić – не «отпустить» человека или птицу: это wypuścić или puścić.',
      'To release someone or set a bird free is puścić or wypuścić, not odpuścić.',
    ]
  ),
  region: page(
    [
      'Duży obszar kraju, który ma coś wspólnego: krajobraz, kuchnię, mowę.',
      'Большая часть страны с чем-то общим: природой, кухней, говором.',
      'A large part of a country with something in common: landscape, food, speech.',
    ],
    [
      ['*region* turystyczny', 'туристический регион', 'a tourist region'],
      ['kuchnia *regionu*', 'кухня края', 'the food of the region'],
      ['w naszym *regionie*', 'в наших краях', 'in our region'],
      ['zwiedzać inne *regiony*', 'осматривать другие регионы', 'to visit other regions'],
      ['pochwalić się *regionem*', 'похвастаться своим краем', 'to show off one’s region'],
    ],
    [
      [
        'W prognozie mówili, że w naszym *regionie* będzie padać śnieg.',
        'В прогнозе сказали, что в нашем регионе пойдёт снег.',
        'The forecast said snow in our region.',
      ],
      [
        'Podlasie to *region*, w którym słychać ciszę.',
        'Подляшье – край, где слышно тишину.',
        'Podlasie is a region where you can hear the silence.',
      ],
      [
        'Karolina robi audycję o gwarach z różnych *regionów* Polski.',
        'Каролина делает передачу о говорах разных регионов Польши.',
        'Karolina is making a programme about dialects from different regions of Poland.',
      ],
    ],
    [
      ['w całym *regionie*', 'по всему региону', 'across the region'],
      ['produkt z *regionu*', 'местный продукт', 'a regional product'],
    ]
  ),
  ukarać: page(
    [
      'Dać komuś karę za złe zachowanie.',
      'Назначить кому-то наказание за проступок.',
      'To give somebody a penalty for doing wrong.',
    ],
    [
      ['*ukarać* mandatem', 'оштрафовать', 'to fine somebody'],
      ['sąd *ukarze* sprawcę', 'суд накажет виновного', 'the court will punish the offender'],
      ['nie *karz* dziecka', 'не наказывай ребёнка', 'don’t punish the child'],
      ['*ukarał* sam siebie', 'он наказал сам себя', 'he punished himself'],
      ['za to się *karze*', 'за это наказывают', 'that is punishable'],
    ],
    [
      [
        'Sędzia *ukarał* bramkarza żółtą kartką za dyskusje.',
        'Судья наказал вратаря жёлтой карточкой за споры.',
        'The referee gave the goalkeeper a yellow card for arguing.',
      ],
      [
        'Mama nie *karze* nas często, wystarcza jej jedno spojrzenie.',
        'Мама наказывает нас нечасто: ей хватает одного взгляда.',
        'Mum rarely punishes us, one look is enough.',
      ],
      [
        'Urząd może *ukarać* firmę za fałszywą reklamę.',
        'Ведомство может наказать фирму за ложную рекламу.',
        'The authority can penalise a firm for false advertising.',
      ],
    ],
    [
      ['*ukarać* grzywną', 'наказать штрафом', 'to fine'],
      ['surowo *karać*', 'строго наказывать', 'to punish severely'],
    ],
    [
      'Несовершенный вид – karać: karzę, karzesz (через rz). Не путать с każę – «велю», от kazać.',
      'Karzę with rz is “I punish”; każę with ż is “I order”, from kazać.',
    ]
  ),
  'uspokoić się': page(
    [
      'Przestać się denerwować albo robić hałas. O pogodzie: przestać szaleć.',
      'Перестать нервничать или шуметь. О погоде и море – утихнуть.',
      'To stop being upset or noisy. Of weather: to settle.',
    ],
    [
      ['*uspokój się*', 'успокойся', 'calm down'],
      ['dzieci *się uspokoiły*', 'дети угомонились', 'the children have settled down'],
      ['wiatr *się uspokaja*', 'ветер стихает', 'the wind is dropping'],
      ['muszę *się uspokoić*', 'мне надо успокоиться', 'I need to calm down'],
      ['nie mogę *się uspokoić*', 'никак не могу успокоиться', 'I can’t calm down'],
    ],
    [
      [
        '*Uspokój się*, klucze leżą na stole, sama je tam położyłam.',
        'Успокойся, ключи лежат на столе, я сама их туда положила.',
        'Calm down, the keys are on the table, I put them there myself.',
      ],
      [
        'Kiedy sytuacja *się uspokoi*, pojedziemy na kilka dni nad jezioro.',
        'Когда всё уляжется, поедем на несколько дней на озеро.',
        'When things calm down we will go to the lake for a few days.',
      ],
      [
        'Pies *uspokaja się* dopiero, kiedy pan Rudek zacznie chrapać.',
        'Пёс успокаивается, только когда Рудек начинает храпеть.',
        'The dog only settles when Rudek starts snoring.',
      ],
    ],
    [
      ['*uspokoić się* po kłótni', 'успокоиться после ссоры', 'to calm down after a row'],
      ['morze *się uspokoiło*', 'море утихло', 'the sea has calmed'],
    ]
  ),
  nieprawda: page(
    [
      'Coś, co się nie zgadza z faktami. Często jako okrzyk sprzeciwu.',
      'То, что не соответствует фактам. Часто говорят как возражение: неправда!',
      'Something that does not match the facts. Often a protest: not true!',
    ],
    [
      ['to *nieprawda*', 'это неправда', 'that is not true'],
      ['mówić *nieprawdę*', 'говорить неправду', 'to tell untruths'],
      ['*nieprawdą* jest, że', 'неправда, что', 'it is not true that'],
      ['jest w tym dużo *nieprawdy*', 'в этом много неправды', 'there is a lot of untruth in it'],
    ],
    [
      [
        'To *nieprawda*, że zimą w Polsce zawsze jest śnieg.',
        'Неправда, что зимой в Польше всегда лежит снег.',
        'It is not true that there is always snow in Poland in winter.',
      ],
      [
        'Świadek, który mówi *nieprawdę*, może mieć poważne kłopoty.',
        'Свидетель, говорящий неправду, может попасть в серьёзные неприятности.',
        'A witness who says what is not true may be in serious trouble.',
      ],
      [
        '*Nieprawda*! Ja wcale nie chrapię, ja śpiewam przez sen.',
        'Неправда! Я вовсе не храплю, я пою во сне.',
        'Not true! I don’t snore at all, I sing in my sleep.',
      ],
    ],
    [
      ['jawna *nieprawda*', 'явная неправда', 'a plain untruth'],
      ['szerzyć *nieprawdę*', 'распространять ложь', 'to spread untruths'],
    ],
    [
      '«Разве не так?» в конце фразы – prawda? или nieprawdaż (книжно).',
      'For a tag like “isn’t it?” say prawda?; nieprawdaż is bookish.',
    ]
  ),
  zniszczenie: page(
    [
      'To, co zostaje, kiedy coś się połamie, spali lub zawali.',
      'То, что остаётся, когда что-то сломано, сожжено или обрушено.',
      'What is left when things are broken, burnt or knocked down.',
    ],
    [
      ['ogromne *zniszczenia*', 'огромные разрушения', 'huge damage'],
      ['skala *zniszczeń*', 'масштаб разрушений', 'the scale of the damage'],
      ['uchronić przed *zniszczeniem*', 'уберечь от разрушения', 'to protect from destruction'],
      [
        'odszkodowanie za *zniszczenie* mienia',
        'компенсация за порчу имущества',
        'compensation for damage to property',
      ],
    ],
    [
      [
        'Ubezpieczyciel przyjechał obejrzeć *zniszczenia* po zalaniu łazienki.',
        'Страховщик приехал осмотреть повреждения после потопа в ванной.',
        'The insurer came to see the damage after the bathroom flood.',
      ],
      [
        'Po burzy w parku były takie *zniszczenia*, że zamknięto go na tydzień.',
        'После грозы в парке были такие разрушения, что его закрыли на неделю.',
        'The storm did such damage to the park that it was closed for a week.',
      ],
      [
        'Za *zniszczenie* znaku drogowego dostaje się słony rachunek.',
        'За порчу дорожного знака присылают солидный счёт.',
        'Damaging a road sign earns you a steep bill.',
      ],
    ],
    [
      ['ulec *zniszczeniu*', 'подвергнуться разрушению', 'to be destroyed'],
      ['*zniszczenie* mienia', 'порча имущества', 'damage to property'],
    ]
  ),
  przeznaczyć: page(
    [
      'Zdecydować, na co pójdą pieniądze, czas albo miejsce.',
      'Решить, на что пойдут деньги, время или место.',
      'To decide what money, time or space will be used for.',
    ],
    [
      ['*przeznaczyć* pieniądze na', 'выделить деньги на', 'to set money aside for'],
      [
        '*przeznaczymy* na to sobotę',
        'мы отведём на это субботу',
        'we will set Saturday aside for it',
      ],
      [
        '*przeznaczyli* pokój dla gości',
        'они отвели комнату для гостей',
        'they set aside a room for guests',
      ],
      ['*przeznacz* godzinę dziennie', 'выделяй по часу в день', 'set aside an hour a day'],
      [
        '*przeznaczyła* nagrodę na schronisko',
        'она отдала приз приюту',
        'she gave the prize money to the shelter',
      ],
    ],
    [
      [
        'W tym roku *przeznaczymy* urlop na remont, a nie na morze.',
        'В этом году мы потратим отпуск на ремонт, а не на море.',
        'This year we will use our leave for renovating, not for the seaside.',
      ],
      [
        'Szkoła *przeznaczyła* dochód z kiermaszu na nowe książki.',
        'Школа направила выручку с ярмарки на новые книги.',
        'The school put the takings from the fair towards new books.',
      ],
      [
        'Teodor *przeznaczył* jedną szufladę na baterie i opisał ją trzema etykietami.',
        'Теодор отвёл один ящик под батарейки и подписал его тремя этикетками.',
        'Teodor set one drawer aside for batteries and gave it three labels.',
      ],
    ],
    [
      [
        '*przeznaczyć* na cele dobroczynne',
        'направить на благотворительность',
        'to give to charity',
      ],
      ['*przeznaczyć* na remont', 'выделить на ремонт', 'to set aside for repairs'],
    ],
    [
      'На что – na и винительный: przeznaczyć na remont. Кому – dla: miejsce przeznaczone dla dzieci.',
      'For a purpose use na with the accusative; for a person, dla.',
    ]
  ),
  społeczność: page(
    [
      'Grupa ludzi, których coś łączy: miejsce, szkoła, zainteresowania.',
      'Группа людей, которых что-то объединяет: место, школа, интересы.',
      'A group of people with something in common: a place, a school, an interest.',
    ],
    [
      ['lokalna *społeczność*', 'местное сообщество', 'the local community'],
      ['członek *społeczności*', 'член сообщества', 'a member of the community'],
      ['działać dla *społeczności*', 'работать на благо сообщества', 'to work for the community'],
      [
        'należeć do *społeczności* graczy',
        'входить в сообщество игроков',
        'to belong to a gaming community',
      ],
      ['pomagać różnym *społecznościom*', 'помогать разным общинам', 'to help various communities'],
    ],
    [
      [
        'Mała *społeczność* na wsi od razu wie, kto kupił nowy rower.',
        'Маленькое деревенское сообщество сразу знает, кто купил новый велосипед.',
        'A small village community knows at once who has bought a new bike.',
      ],
      [
        'Biblioteka chce być miejscem spotkań całej *społeczności* osiedla.',
        'Библиотека хочет стать местом встреч для всех жителей микрорайона.',
        'The library wants to be a meeting place for the whole neighbourhood.',
      ],
      [
        'Dołączyłem w sieci do *społeczności* miłośników chleba na zakwasie.',
        'Я вступил в интернет-сообщество любителей хлеба на закваске.',
        'I joined an online community of sourdough lovers.',
      ],
    ],
    [
      ['*społeczność* lokalna', 'местное сообщество', 'the local community'],
      ['*społeczność* szkolna', 'школьный коллектив', 'the school community'],
    ],
    [
      'Не путать со społeczeństwo – это всё общество, а społeczność – группа внутри него.',
      'Społeczeństwo is society as a whole; społeczność is a group within it.',
    ]
  ),
  głupota: page(
    [
      'Brak rozsądku albo coś nierozsądnego. Też drobiazg, o który nie warto się kłócić.',
      'Отсутствие здравого смысла или неразумный поступок. А ещё – пустяк, из-за которого не стоит ссориться.',
      'A lack of sense or a silly act. Also a trifle not worth arguing about.',
    ],
    [
      ['to straszna *głupota*', 'это страшная глупость', 'that is really stupid'],
      ['robić *głupoty*', 'делать глупости', 'to do silly things'],
      ['przez własną *głupotę*', 'по собственной глупости', 'through my own stupidity'],
      ['kłócić się o *głupoty*', 'ссориться из-за пустяков', 'to quarrel over trifles'],
      ['śmiać się z *głupot*', 'смеяться над всякой ерундой', 'to laugh at silly things'],
    ],
    [
      [
        'Pokłóciliśmy się o taką *głupotę*, że już nie pamiętamy o jaką.',
        'Мы поругались из-за такой ерунды, что уже не помним какой.',
        'We quarrelled over something so silly that we can’t remember what.',
      ],
      [
        'Przez własną *głupotę* zapomniałam hasła, które ustawiłam rano.',
        'По собственной глупости я забыла пароль, который задала утром.',
        'Through my own stupidity I forgot the password I set this morning.',
      ],
      [
        'Przed snem oglądam w telefonie różne *głupoty* i nazywam to odpoczynkiem.',
        'Перед сном я смотрю в телефоне всякую ерунду и называю это отдыхом.',
        'Before bed I watch all sorts of nonsense on my phone and call it rest.',
      ],
    ],
    [
      ['pleść *głupoty*', 'нести чушь', 'to talk nonsense'],
      ['kompletna *głupota*', 'полная глупость', 'utter nonsense'],
    ]
  ),
  technika: page(
    [
      'Sposób, w jaki się coś robi, albo maszyny i wiedza o nich.',
      'Способ, которым что-то делают, или машины и знания о них.',
      'The way something is done, or machines and the knowledge about them.',
    ],
    [
      ['postęp *techniki*', 'технический прогресс', 'technical progress'],
      ['nowe *techniki* nauki', 'новые методики учёбы', 'new study techniques'],
      ['ćwiczyć *technikę*', 'отрабатывать технику', 'to practise technique'],
      ['dzięki nowej *technice*', 'благодаря новой технологии', 'thanks to new technology'],
      ['zajmować się *techniką*', 'заниматься техникой', 'to deal with technology'],
    ],
    [
      [
        'Na lekcji *techniki* dzieci zrobiły karmnik dla ptaków.',
        'На уроке труда дети сделали кормушку для птиц.',
        'In the technology lesson the children made a bird feeder.',
      ],
      [
        'Poznałam *technikę* nauki słówek z przerwami i naprawdę działa.',
        'Я узнала технику запоминания слов с перерывами, и она правда работает.',
        'I have discovered a technique for learning words at intervals, and it really works.',
      ],
      [
        'Pan Rudek nie ufa nowej *technice* i budzik nakręca codziennie ręcznie.',
        'Рудек не доверяет новой технике и каждый день заводит будильник вручную.',
        'Rudek distrusts new technology and winds his alarm clock by hand every day.',
      ],
    ],
    [
      ['nowoczesna *technika*', 'современная техника', 'modern technology'],
      ['*technika* relaksacyjna', 'техника расслабления', 'a relaxation technique'],
    ],
    [
      'Бытовую технику по-польски называют sprzęt AGD, а не „technika”.',
      'Household appliances are sprzęt AGD, not technika.',
    ]
  ),
  'zmęczyć się': page(
    [
      'Stracić siły po wysiłku. „Męczyć się” to też: robić coś z dużym trudem.',
      'Потерять силы после нагрузки. Męczyć się – ещё и мучиться над чем-то.',
      'To run out of energy after effort. Męczyć się also means to struggle with something.',
    ],
    [
      ['szybko *się męczę*', 'я быстро устаю', 'I tire quickly'],
      ['*zmęczyła się* spacerem', 'прогулка её утомила', 'the walk tired her out'],
      ['nie *męcz się*, pomogę', 'не мучайся, я помогу', 'don’t struggle, I will help'],
      [
        '*męczymy się* z tym od rana',
        'мы мучаемся с этим с утра',
        'we have been struggling with it all morning',
      ],
      [
        '*zmęczysz się* na tych schodach',
        'ты устанешь на этой лестнице',
        'these stairs will wear you out',
      ],
    ],
    [
      [
        'Oczy *męczą się* od ekranu, więc co godzinę patrzę przez okno.',
        'Глаза устают от экрана, поэтому раз в час я смотрю в окно.',
        'My eyes tire from the screen, so I look out of the window every hour.',
      ],
      [
        'Dzieci *zmęczyły się* na placu zabaw i zasnęły już w autobusie.',
        'Дети устали на площадке и уснули ещё в автобусе.',
        'The children wore themselves out at the playground and fell asleep on the bus.',
      ],
      [
        'Profesor *męczył się* z parasolem kwadrans, a to była składana laska.',
        'Профессор четверть часа мучился с зонтом, а это оказалась складная трость.',
        'The professor struggled with his umbrella for a quarter of an hour, but it was a folding stick.',
      ],
    ],
    [
      ['*zmęczyć się* pracą', 'устать от работы', 'to get tired from work'],
      ['*męczyć się* z zadaniem', 'мучиться над задачей', 'to struggle with a task'],
    ],
    [
      '«Я устал» чаще jestem zmęczony. А zmęczyłem się – когда силы отняло что-то конкретное: zmęczyłem się biegiem.',
      'For “I’m tired” say jestem zmęczony. Zmęczyłem się means that something has just worn you out.',
    ]
  ),
  etap: page(
    [
      'Jedna część dłuższej drogi lub pracy.',
      'Одна часть долгого пути или дела.',
      'One part of a longer journey or task.',
    ],
    [
      ['pierwszy *etap*', 'первый этап', 'the first stage'],
      ['na tym *etapie*', 'на этом этапе', 'at this stage'],
      ['przed kolejnym *etapem*', 'перед следующим этапом', 'before the next stage'],
      ['trzy *etapy* budowy', 'три этапа стройки', 'three stages of building'],
      ['zwycięzca pięciu *etapów*', 'победитель пяти этапов', 'winner of five stages'],
    ],
    [
      [
        'Kolarze jadą dziś najtrudniejszy *etap*, przez góry.',
        'Сегодня велогонщики идут самый трудный этап, через горы.',
        'The cyclists are riding the hardest stage today, through the mountains.',
      ],
      [
        'Na tym *etapie* nie możemy jeszcze podać ceny.',
        'На этом этапе мы пока не можем назвать цену.',
        'At this stage we can’t yet give a price.',
      ],
      [
        'Nasze dziecko jest na *etapie* pytania „dlaczego?” po każdym zdaniu.',
        'У нашего ребёнка сейчас этап, когда после каждой фразы звучит «почему?».',
        'Our child is at the stage of asking “why?” after every sentence.',
      ],
    ],
    [
      ['*etap* życia', 'этап жизни', 'a stage of life'],
      ['kolejny *etap*', 'следующий этап', 'the next stage'],
    ]
  ),
  hiszpański: page(
    [
      'Z Hiszpanii albo po hiszpańsku: język, kuchnia, miasto.',
      'Из Испании или на испанском: язык, кухня, город.',
      'From Spain or in Spanish: a language, food, a city.',
    ],
    [
      ['*hiszpańska* kuchnia', 'испанская кухня', 'Spanish food'],
      ['lekcje *hiszpańskiego*', 'уроки испанского', 'Spanish lessons'],
      ['dobrze znać *hiszpański*', 'хорошо знать испанский', 'to know Spanish well'],
      ['na *hiszpańskich* plażach', 'на испанских пляжах', 'on Spanish beaches'],
    ],
    [
      [
        'Bociana śpiewa *hiszpańską* piosenkę i sama dorabia słowa, których nie zna.',
        'Бочана поёт испанскую песню и сама придумывает слова, которых не знает.',
        'Bociana sings a Spanish song and invents the words she doesn’t know.',
      ],
      [
        'Na urlop lecimy na *hiszpańską* wyspę.',
        'В отпуск мы летим на испанский остров.',
        'We are flying to a Spanish island on holiday.',
      ],
      [
        'Aktorzy w tym serialu mówią po *hiszpańsku* tak szybko, że włączam napisy.',
        'Актёры в этом сериале говорят по-испански так быстро, что я включаю субтитры.',
        'The actors in this series speak Spanish so fast that I turn on the subtitles.',
      ],
    ],
    [
      ['język *hiszpański*', 'испанский язык', 'Spanish'],
      ['*hiszpański* temperament', 'испанский темперамент', 'a fiery Spanish temperament'],
    ],
    [
      '«По-испански» – po hiszpańsku, без -i на конце. Названия языков пишут с маленькой буквы.',
      'In Spanish is po hiszpańsku. Names of languages are written with a small letter.',
    ]
  ),
  pismo: page(
    [
      'Urzędowy list albo sposób, w jaki ktoś pisze ręką.',
      'Официальная бумага или то, как человек пишет от руки.',
      'A formal letter, or the way someone writes by hand.',
    ],
    [
      ['urzędowe *pismo*', 'официальное письмо', 'an official letter'],
      ['ładny charakter *pisma*', 'красивый почерк', 'neat handwriting'],
      ['podpisać się pod *pismem*', 'подписаться под письмом', 'to sign a letter'],
      ['odpowiedzieć na *pismo*', 'ответить на письмо', 'to reply to a letter'],
      ['w oficjalnym *piśmie*', 'в официальном письме', 'in a formal letter'],
    ],
    [
      [
        'Na *pismo* ze spółdzielni trzeba odpowiedzieć w ciągu czternastu dni.',
        'На письмо из кооператива нужно ответить в течение четырнадцати дней.',
        'A letter from the housing association must be answered within fourteen days.',
      ],
      [
        'Moje *pismo* rozumiem tylko ja, i to nie zawsze.',
        'Мой почерк понимаю только я, да и то не всегда.',
        'Only I can read my handwriting, and not always.',
      ],
      [
        'Do *pisma* proszę dołączyć kopię umowy.',
        'К письму приложите, пожалуйста, копию договора.',
        'Please attach a copy of the contract to the letter.',
      ],
    ],
    [
      ['*pismo* odręczne', 'рукописный текст', 'handwriting'],
      ['*pismo* urzędowe', 'официальная бумага', 'an official letter'],
    ],
    [
      'Обычное письмо другу – list. Pismo – это официальная бумага или почерк.',
      'An ordinary letter to a friend is list; pismo is a formal letter or handwriting.',
    ]
  ),
  umyć: page(
    [
      'Wyczyścić wodą, zwykle z mydłem lub płynem. Ubrania się pierze, nie myje.',
      'Очистить водой, обычно с мылом или моющим средством.',
      'To clean with water, usually with soap. Clothes are washed with prać, not myć.',
    ],
    [
      ['*umyć* ręce', 'вымыть руки', 'to wash your hands'],
      ['*myję* zęby', 'я чищу зубы', 'I am brushing my teeth'],
      ['*umyj* się przed snem', 'умойся перед сном', 'wash before bed'],
      ['*myłem* samochód', 'я мыл машину', 'I was washing the car'],
      ['kto *umyje* garnki?', 'кто помоет кастрюли?', 'who will wash the pots?'],
    ],
    [
      [
        'Proszę *umyć* owoce przed jedzeniem, nawet te z babcinego sadu.',
        'Помойте, пожалуйста, фрукты перед едой, даже из бабушкиного сада.',
        'Please wash fruit before eating, even from Grandma’s orchard.',
      ],
      [
        'Dzejson *myje* klientom włosy i przy okazji dowiaduje się wszystkiego o osiedlu.',
        'Джейсон моет клиентам голову и заодно узнаёт всё о районе.',
        'Dzejson washes his clients’ hair and learns everything about the estate along the way.',
      ],
      [
        '*Myjemy* naczynia na zmianę, ale jakoś zawsze wypada na mnie.',
        'Мы моем посуду по очереди, но очередь почему-то всегда моя.',
        'We take turns washing up, and somehow it is always my turn.',
      ],
    ],
    [
      ['*umyć* głowę', 'помыть голову', 'to wash your hair'],
      ['*myć* zęby', 'чистить зубы', 'to brush your teeth'],
    ],
    [
      '«Чистить зубы» – myć zęby, не czyścić. А стирать бельё – prać.',
      'Brushing teeth is myć zęby; washing clothes is prać.',
    ]
  ),
  zima: page(
    [
      'Najzimniejsza pora roku, od grudnia do marca.',
      'Самое холодное время года, с декабря по март.',
      'The coldest season, from December to March.',
    ],
    [
      ['sroga *zima*', 'суровая зима', 'a harsh winter'],
      ['koniec *zimy*', 'конец зимы', 'the end of winter'],
      ['*zimą* jest ciemno', 'зимой темно', 'it is dark in winter'],
      ['przygotować się na *zimę*', 'подготовиться к зиме', 'to get ready for winter'],
      ['w czasie łagodnych *zim*', 'в мягкие зимы', 'in mild winters'],
    ],
    [
      [
        'Na *zimę* robię dżemy, żeby w styczniu poczuć trochę lata.',
        'На зиму я варю варенье, чтобы и в январе почувствовать немного лета.',
        'I make jam for winter so as to taste a bit of summer in January.',
      ],
      [
        'Tej *zimy* spadło więcej śniegu niż w ostatnich latach.',
        'Этой зимой выпало больше снега, чем в последние годы.',
        'More snow fell this winter than in recent years.',
      ],
      [
        '*Zimą* pan Rudek drzemie z takim przekonaniem, jakby to był jego zawód.',
        'Зимой Рудек дремлет так увлечённо, будто это его профессия.',
        'In winter Rudek naps with the conviction of a professional.',
      ],
    ],
    [
      ['ostra *zima*', 'суровая зима', 'a hard winter'],
      ['przetrwać *zimę*', 'пережить зиму', 'to get through the winter'],
    ],
    [
      '«Зимой» – zimą без предлога; «на зиму» – na zimę.',
      'In winter is just zimą; for the winter is na zimę.',
    ]
  ),
  komunikacja: page(
    [
      'Autobusy, tramwaje i metro albo porozumiewanie się między ludźmi.',
      'Автобусы, трамваи, метро; а ещё общение между людьми.',
      'Buses, trams and metro; also the way people communicate.',
    ],
    [
      ['*komunikacja* miejska', 'городской транспорт', 'public transport'],
      ['bilet na *komunikację*', 'билет на транспорт', 'a transport ticket'],
      [
        'problemy z *komunikacją* w zespole',
        'проблемы с общением в команде',
        'communication problems in the team',
      ],
      ['brak *komunikacji*', 'отсутствие связи', 'a lack of communication'],
      ['w *komunikacji* z klientem', 'в общении с клиентом', 'in communication with a client'],
    ],
    [
      [
        'Dzięki *komunikacji* miejskiej nie muszę szukać parkingu w centrum.',
        'Благодаря общественному транспорту мне не надо искать парковку в центре.',
        'Thanks to public transport I don’t have to hunt for parking in town.',
      ],
      [
        'Z powodu śniegu *komunikacja* kursuje dzisiaj z opóźnieniami.',
        'Из-за снега транспорт сегодня ходит с опозданиями.',
        'Because of the snow public transport is running late today.',
      ],
      [
        'W naszym domu *komunikacja* polega na karteczkach na lodówce.',
        'В нашем доме общение идёт через записки на холодильнике.',
        'In our house communication means notes on the fridge.',
      ],
    ],
    [
      ['zakłócenia w *komunikacji*', 'перебои с транспортом', 'travel disruption'],
      ['nocna *komunikacja*', 'ночной транспорт', 'night transport'],
    ]
  ),
  'wycofać się': page(
    [
      'Zrezygnować z czegoś, w czym się już brało udział, albo cofnąć się.',
      'Выйти из того, в чём уже участвуешь, или отступить назад.',
      'To leave something you are already part of, or to move back.',
    ],
    [
      ['*wycofać się* z umowy', 'отказаться от договора', 'to pull out of a contract'],
      ['*wycofała się* z konkursu', 'она снялась с конкурса', 'she withdrew from the contest'],
      [
        'kierowca *wycofuje się* z uliczki',
        'водитель сдаёт назад из переулка',
        'the driver is backing out of the lane',
      ],
      ['teraz się nie *wycofam*', 'теперь я не отступлю', 'I won’t back out now'],
      ['*wycofujemy się* powoli', 'мы потихоньку отходим', 'we are backing off slowly'],
    ],
    [
      [
        'Sponsor *wycofał się* z projektu, więc koncert odbędzie się w garażu.',
        'Спонсор вышел из проекта, так что концерт будет в гараже.',
        'The sponsor pulled out, so the concert will be in a garage.',
      ],
      [
        'Jeśli *się wycofasz* w piątek, stracisz zadatek.',
        'Если передумаешь в пятницу, потеряешь задаток.',
        'If you pull out on Friday, you will lose your deposit.',
      ],
      [
        'Kot zobaczył odkurzacz i *wycofał się* pod łóżko.',
        'Кот увидел пылесос и отступил под кровать.',
        'The cat saw the hoover and retreated under the bed.',
      ],
    ],
    [
      ['*wycofać się* z gry', 'выйти из игры', 'to drop out of the game'],
      ['*wycofać się* z obietnicy', 'отказаться от обещания', 'to go back on a promise'],
    ],
    [
      'Из чего-то – z и родительный: z umowy, z konkursu.',
      'Withdraw from something takes z with the genitive: z umowy, z konkursu.',
    ]
  ),
  'nadawać się': page(
    [
      'Być dobrym do czegoś, pasować do celu.',
      'Быть пригодным для чего-то, подходить для цели.',
      'To be good for something, fit for a purpose.',
    ],
    [
      ['*nadaje się* do jedzenia', 'годится в пищу', 'fit to eat'],
      ['nie *nadaję się* na szefa', 'из меня не выйдет начальник', 'I am not cut out to be a boss'],
      [
        'te jabłka *nadają się* na szarlotkę',
        'эти яблоки годятся для шарлотки',
        'these apples are good for apple pie',
      ],
      ['*nadawał się* idealnie', 'он подходил идеально', 'he was ideal'],
      ['czy ja *się nadaję*?', 'а я подойду?', 'am I suitable?'],
    ],
    [
      [
        'Ten kubek *nadaje się* do mikrofalówki, ale nie do rzucania.',
        'Эту кружку можно ставить в микроволновку, но не бросать.',
        'This mug is fit for the microwave but not for throwing.',
      ],
      [
        'Moim zdaniem *nadajesz się* do tej pracy jak mało kto.',
        'По-моему, ты подходишь для этой работы как никто другой.',
        'I think you are unusually well suited to this job.',
      ],
      [
        'Po roku w szafie mąka już nie *nadaje się* do ciasta.',
        'После года в шкафу мука уже не годится для теста.',
        'After a year in the cupboard the flour is no good for baking.',
      ],
    ],
    [
      ['*nadawać się* do czegoś', 'годиться для чего-то', 'to be fit for something'],
      ['*nadawać się* na prezent', 'годиться в подарок', 'to make a good present'],
    ],
    [
      'Для чего – do и родительный: do pracy, do jedzenia. В роли кого или чего – na и винительный: na szefa, na prezent.',
      'For a use take do: do jedzenia. For a role or an end product take na: na szefa, na prezent.',
    ]
  ),
  korzyść: page(
    [
      'To, co dobrego się z czegoś ma.',
      'То хорошее, что от чего-то получаешь.',
      'The good you get out of something.',
    ],
    [
      ['*korzyść* z nauki', 'польза от учёбы', 'the benefit of studying'],
      ['przynosić *korzyści*', 'приносить пользу', 'to bring benefits'],
      ['na moją *korzyść*', 'в мою пользу', 'in my favour'],
      ['bez *korzyści* dla nas', 'без выгоды для нас', 'with no benefit to us'],
      ['z *korzyścią* dla wszystkich', 'с пользой для всех', 'to everyone’s benefit'],
    ],
    [
      [
        'Zmiana przyniesie same *korzyści*, jeśli wszyscy się do niej przyzwyczają.',
        'Перемена даст одну пользу, если все к ней привыкнут.',
        'The change will bring nothing but benefits if everyone gets used to it.',
      ],
      [
        'Sędzia rozstrzygnął spór na *korzyść* lokatora.',
        'Судья решил спор в пользу квартиранта.',
        'The judge settled the dispute in the tenant’s favour.',
      ],
      [
        'Na *korzyść* tej kanapy przemawia to, że da się na niej spać.',
        'В пользу этого дивана говорит то, что на нём можно спать.',
        'What speaks in favour of this sofa is that you can sleep on it.',
      ],
    ],
    [
      ['odnieść *korzyść*', 'получить выгоду', 'to benefit'],
      ['na *korzyść*', 'в пользу', 'in favour of'],
    ],
    [
      '«Польза от чего-то» – korzyść z i родительный: korzyść z ćwiczeń.',
      'The benefit of something is korzyść z with the genitive.',
    ]
  ),
};
