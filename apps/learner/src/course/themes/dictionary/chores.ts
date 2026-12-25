import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  żelazko: page(
    [
      'Gorące i ciężkie, z płaskim spodem. Jeździ po koszuli i usuwa zagniecenia.',
      'Горячая тяжёлая штука с плоской подошвой: ездит по рубашке и убирает складки.',
      'A hot, flat-bottomed thing that travels over a shirt and takes the creases out.',
    ],
    [
      ['nowe *żelazko* z parą', 'новый утюг с паром', 'a new steam iron'],
      ['nie dotykaj *żelazka*', 'не трогай утюг', 'don’t touch the iron'],
      [
        'przejechać *żelazkiem* po kołnierzyku',
        'пройтись утюгом по воротничку',
        'to run the iron over the collar',
      ],
      [
        'w tym sklepie mają dobre *żelazka*',
        'в этом магазине хорошие утюги',
        'this shop has good irons',
      ],
      ['woda w *żelazku*', 'вода в утюге', 'the water in the iron'],
    ],
    [
      [
        'Czy w hotelu można wypożyczyć *żelazko*?',
        'Можно ли взять в отеле утюг?',
        'Can I borrow an iron at the hotel?',
      ],
      [
        'Po *żelazku* na koszuli został ślad, więc Dzejson do wieczora nie zdejmował marynarki.',
        'Утюг оставил на рубашке след, так что Джейсон до вечера не снимал пиджак.',
        'The iron left a mark on the shirt, so Dzejson kept his jacket on until evening.',
      ],
      [
        'Poczekaj, aż *żelazko* wystygnie, i dopiero wtedy schowaj je do szafy.',
        'Подожди, пока утюг остынет, и только потом убирай его в шкаф.',
        'Wait until the iron has cooled down before you put it away in the cupboard.',
      ],
    ],
    [
      ['włączyć *żelazko*', 'включить утюг', 'to switch the iron on'],
      ['*żelazko* z parą', 'паровой утюг', 'a steam iron'],
    ],
    [
      'Утюг – żelazko. А żelazo без k – это металл железо.',
      'An iron for clothes is żelazko. Without the k, żelazo is the metal.',
    ]
  ),
  prasować: page(
    [
      'Jeździć gorącym żelazkiem po ubraniu, aż zrobi się gładkie.',
      'Водить горячим утюгом по одежде, пока не станет гладкой.',
      'To move a hot iron over clothes until they are smooth.',
    ],
    [
      ['*prasuję* tylko to, co widać', 'я глажу только то, что видно', 'I only iron what shows'],
      ['*wyprasujesz* mi koszulę?', 'погладишь мне рубашку?', 'will you iron my shirt?'],
      [
        '*wyprasujmy* obrus przed kolacją',
        'давай погладим скатерть перед ужином',
        'let’s iron the tablecloth before supper',
      ],
      [
        '*wyprasowała* wszystko przed południem',
        'она всё перегладила до полудня',
        'she had it all ironed before noon',
      ],
      ['nie cierpię *prasować*', 'терпеть не могу гладить', 'I can’t stand ironing'],
    ],
    [
      [
        'Nie *prasuj* tego swetra, bo zrobi się płaski jak naleśnik.',
        'Не гладь этот свитер, а то станет плоским, как блин.',
        'Don’t iron that sweater or it’ll end up as flat as a pancake.',
      ],
      [
        'Kiedy Bociana *prasuje*, śpiewa tak głośno, że sąsiedzi pukają w ścianę do rytmu.',
        'Когда Бочана гладит, она поёт так громко, что соседи стучат в стену ей в такт.',
        'When Bociana irons, she sings so loudly that the neighbours bang on the wall in time.',
      ],
      [
        'Muszę jeszcze *wyprasować* koszulę na jutrzejszą rozmowę o pracę.',
        'Мне ещё нужно погладить рубашку на завтрашнее собеседование.',
        'I still have to iron a shirt for tomorrow’s job interview.',
      ],
    ],
    [
      ['*prasować* koszule', 'гладить рубашки', 'to iron shirts'],
      ['*prasować* na desce', 'гладить на гладильной доске', 'to iron on an ironing board'],
    ],
    [
      'Утюгом – prasować, а кота или руку гладят иначе: głaskać.',
      'Ironing is prasować; stroking a cat or a hand is głaskać.',
    ]
  ),
  zamiatać: page(
    [
      'Zbierać śmieci z podłogi miotłą. Gotowe? To znaczy, że udało się zamieść.',
      'Убирать мусор с пола метлой или веником. Законченное действие – zamieść.',
      'To clear the floor with a broom. When the job is done, the verb is zamieść.',
    ],
    [
      ['ja *zamiatam*, ty myjesz', 'я подметаю, ты моешь', 'I sweep, you mop'],
      ['*zamieć* te okruchy', 'замети эти крошки', 'sweep up those crumbs'],
      ['już *zamiotłam* kuchnię', 'я уже подмела кухню', 'I’ve already swept the kitchen'],
      [
        'dozorca *zamiótł* chodnik',
        'дворник подмёл тротуар',
        'the caretaker has swept the pavement',
      ],
      ['trzeba *zamieść* balkon', 'надо подмести балкон', 'the balcony needs sweeping'],
    ],
    [
      [
        'Jeśli rozsypiesz cukier, od razu go *zamieć*.',
        'Если рассыплешь сахар, сразу замети.',
        'If you spill sugar, sweep it up straight away.',
      ],
      [
        'Jesienią dozorca *zamiata* liście rano, a wiatr oddaje mu je po południu.',
        'Осенью дворник утром подметает листья, а днём ветер возвращает их обратно.',
        'In autumn the caretaker sweeps up the leaves in the morning, and the wind returns them in the afternoon.',
      ],
      [
        'Pan Rudek tak długo *zamiatał* jedną płytkę, że w końcu zasnął oparty o miotłę.',
        'Рудек так долго подметал одну плитку, что уснул, опершись на метлу.',
        'Rudek spent so long sweeping a single tile that he dozed off leaning on the broom.',
      ],
    ],
    [
      ['*zamiatać* pod dywan', 'заметать под ковёр', 'to sweep under the carpet'],
      ['*zamiatać* liście', 'подметать листья', 'to sweep up leaves'],
    ],
    [
      'Основа скачет: zamiotę, но zamieciesz; он zamiótł, но они zamietli.',
      'The stem jumps about: zamiotę but zamieciesz; zamiótł but zamietli.',
    ]
  ),
  ścierka: page(
    [
      'Kawałek materiału do wycierania naczyń, stołu albo podłogi.',
      'Кусок ткани, которым вытирают посуду, стол или пол.',
      'A piece of fabric for drying dishes or wiping a table or floor.',
    ],
    [
      ['czysta *ścierka*', 'чистая тряпка', 'a clean cloth'],
      ['wytrzyj to *ścierką*', 'вытри это тряпкой', 'wipe it with a cloth'],
      ['nie mam pod ręką *ścierki*', 'у меня под рукой нет тряпки', 'I haven’t got a cloth handy'],
      ['szuflada pełna *ścierek*', 'ящик, полный тряпок и полотенец', 'a drawer full of cloths'],
      ['daj mi tę *ścierkę*', 'дай мне эту тряпку', 'give me that cloth'],
    ],
    [
      [
        'Ta *ścierka* jest tylko do naczyń, do podłogi mamy inną.',
        'Это полотенце только для посуды, для пола у нас другая тряпка.',
        'This cloth is only for dishes; we have another one for the floor.',
      ],
      [
        'Teodor ma *ścierki* w czterech kolorach i każda wie, gdzie jej miejsce.',
        'У Теодора тряпки четырёх цветов, и каждая знает своё место.',
        'Teodor has cloths in four colours, and each one knows its place.',
      ],
      [
        'Przykryj ciasto *ścierką* i zostaw w ciepłym miejscu na godzinę.',
        'Накрой тесто полотенцем и оставь на час в тёплом месте.',
        'Cover the dough with a cloth and leave it somewhere warm for an hour.',
      ],
    ],
    [
      ['*ścierka* do naczyń', 'кухонное полотенце', 'a tea towel'],
      ['*ścierka* do podłogi', 'тряпка для пола', 'a floor cloth'],
    ]
  ),
  gąbka: page(
    [
      'Miękka kostka z dziurkami, która pije wodę i robi pianę.',
      'Мягкий брусок в дырочках: впитывает воду и взбивает пену.',
      'A soft block full of little holes that soaks up water and makes foam.',
    ],
    [
      ['nowa *gąbka* do naczyń', 'новая губка для посуды', 'a new washing-up sponge'],
      ['umyj to miękką *gąbką*', 'помой это мягкой губкой', 'wash it with a soft sponge'],
      ['wyciśnij wodę z *gąbki*', 'выжми воду из губки', 'squeeze the water out of the sponge'],
      ['paczka pięciu *gąbek*', 'пачка из пяти губок', 'a pack of five sponges'],
      [
        'nie rysuj patelni tą *gąbką*',
        'не царапай сковородку этой губкой',
        'don’t scratch the pan with that sponge',
      ],
    ],
    [
      [
        'Po zmywaniu wyciśnij *gąbkę*, żeby nie pachniała wczorajszą zupą.',
        'После мытья посуды отожми губку, чтобы она не пахла вчерашним супом.',
        'Squeeze the sponge out after washing up, so it doesn’t smell of yesterday’s soup.',
      ],
      [
        'Twarda strona *gąbki* dobrze czyści, ale potrafi porysować płytę kuchenki.',
        'Жёсткая сторона губки хорошо чистит, но может поцарапать панель плиты.',
        'The rough side of a sponge cleans well but can scratch the top of the cooker.',
      ],
      [
        'Szarlotka mówi, że jej biszkopt jest lekki jak *gąbka*, i uważa to za komplement.',
        'Шарлотка говорит, что её бисквит лёгкий, как губка, и считает это комплиментом.',
        'Szarlotka says her sponge cake is as light as a sponge, and means it as a compliment.',
      ],
    ],
    [
      ['*gąbka* do naczyń', 'губка для посуды', 'a washing-up sponge'],
      ['chłonąć jak *gąbka*', 'впитывать как губка', 'to soak things up like a sponge'],
    ]
  ),
  proszek: page(
    [
      'Coś bardzo drobnego i suchego. W domu najczęściej to, w czym się pierze.',
      'Что-то мелкое и сухое. Дома это чаще всего то, с чем стирают бельё.',
      'Something fine and dry. At home it is usually what you wash clothes with.',
    ],
    [
      ['skończył się *proszek*', 'порошок кончился', 'we’ve run out of powder'],
      ['miarka *proszku*', 'мерка порошка', 'a scoop of powder'],
      [
        'prać w *proszku* dla dzieci',
        'стирать детским порошком',
        'to use a children’s washing powder',
      ],
      [
        'pojemnik z *proszkiem* stoi na pralce',
        'банка с порошком стоит на стиральной машине',
        'the powder tub is on top of the washing machine',
      ],
      [
        'półka z *proszkami* do prania',
        'полка со стиральными порошками',
        'the shelf of washing powders',
      ],
    ],
    [
      [
        'Kup mały *proszek* do kolorów, bo duży nie zmieści się do plecaka.',
        'Купи маленькую пачку порошка для цветного: большая не влезет в рюкзак.',
        'Get a small box of powder for colours; the big one won’t fit in the rucksack.',
      ],
      [
        'Do ciasta daj łyżeczkę *proszku* do pieczenia.',
        'Добавь в тесто чайную ложку разрыхлителя.',
        'Add a teaspoon of baking powder to the mixture.',
      ],
      [
        'Pan Rudek czytał instrukcję na *proszku* tak długo, że koszule zdążyły wyjść z mody.',
        'Рудек так долго читал инструкцию на порошке, что рубашки успели выйти из моды.',
        'Rudek spent so long reading the instructions on the powder that his shirts went out of fashion.',
      ],
    ],
    [
      ['*proszek* do prania', 'стиральный порошок', 'washing powder'],
      ['*proszek* do pieczenia', 'разрыхлитель', 'baking powder'],
      ['mleko w *proszku*', 'сухое молоко', 'powdered milk'],
    ],
    [
      'В разговоре proszek od bólu głowy – это таблетка от головной боли.',
      'In everyday speech, proszek od bólu głowy is a headache tablet.',
    ]
  ),
  płyn: page(
    [
      'To, co się leje: woda, sok, a w sklepie także środek do mycia w butelce.',
      'Всё, что льётся, а в магазине ещё и средство для мытья в бутылке.',
      'Anything you can pour; in a shop, also a cleaning product in a bottle.',
    ],
    [
      ['*płyn* do szyb', 'средство для стёкол', 'window cleaner'],
      ['kup butelkę *płynu*', 'купи бутылку средства', 'buy a bottle of the liquid'],
      ['umyj podłogę *płynem*', 'помой пол с чистящим средством', 'wash the floor with cleaner'],
      [
        'limit *płynów* w bagażu podręcznym',
        'лимит на жидкости в ручной клади',
        'the limit on liquids in hand luggage',
      ],
      [
        'przy gorączce pij dużo *płynów*',
        'при температуре пей больше жидкости',
        'drink plenty of fluids when you have a temperature',
      ],
    ],
    [
      [
        'Dolej *płynu* do spryskiwaczy, zanim ruszymy w trasę.',
        'Долей омывайку, пока мы не выехали.',
        'Top up the screen wash before we set off.',
      ],
      [
        'Ten *płyn* myje okna bez smug, przynajmniej na obrazku na butelce.',
        'Это средство моет окна без разводов, по крайней мере на картинке на бутылке.',
        'This liquid cleans windows without streaks, at least in the picture on the bottle.',
      ],
      [
        'Dzejson pomylił *płyn* do płukania z płynem do naczyń i teraz talerze pachną lawendą.',
        'Джейсон перепутал кондиционер для белья со средством для посуды, и теперь тарелки пахнут лавандой.',
        'Dzejson mixed up fabric softener and washing-up liquid, and now the plates smell of lavender.',
      ],
    ],
    [
      ['*płyn* do naczyń', 'средство для мытья посуды', 'washing-up liquid'],
      ['*płyn* do płukania', 'кондиционер для белья', 'fabric softener'],
    ]
  ),
  kurz: page(
    [
      'Drobne szare paprochy, które same siadają na meblach.',
      'Мелкий серый сор, который сам оседает на мебели.',
      'The fine grey stuff that settles on furniture all by itself.',
    ],
    [
      ['*kurz* na półkach', 'пыль на полках', 'dust on the shelves'],
      ['warstwa *kurzu*', 'слой пыли', 'a layer of dust'],
      ['książki pokryte *kurzem*', 'покрытые пылью книги', 'books covered in dust'],
      ['mam uczulenie na *kurz*', 'у меня аллергия на пыль', 'I’m allergic to dust'],
      [
        'w soboty ścieramy *kurze*',
        'по субботам мы вытираем пыль',
        'on Saturdays we do the dusting',
      ],
    ],
    [
      [
        'Zetrzyj *kurz* z lampy, bo świeci coraz słabiej.',
        'Сотри пыль с лампы, а то она светит всё тусклее.',
        'Wipe the dust off the lamp; it is getting dimmer and dimmer.',
      ],
      [
        'Profesor nie pozwala ruszać *kurzu* na biurku, bo według niego trzyma papiery w porządku.',
        'Профессор не разрешает трогать пыль на столе: по его словам, она держит бумаги в порядке.',
        'The professor won’t let anyone touch the dust on the desk, saying it keeps the papers in order.',
      ],
      [
        'Pod łóżkiem zebrało się tyle *kurzu*, że odkurzacz poprosił o przerwę.',
        'Под кроватью скопилось столько пыли, что пылесос попросил перерыв.',
        'So much dust had piled up under the bed that the vacuum cleaner asked for a break.',
      ],
    ],
    [
      ['ścierać *kurze*', 'вытирать пыль', 'to do the dusting'],
      ['tumany *kurzu*', 'клубы пыли', 'clouds of dust'],
    ],
    [
      'Домашняя пыль – kurz; pył – это скорее мелкие частицы в воздухе: pył zawieszony. Звучит kurz как «куш».',
      'Household dust is kurz; pył is more the fine particles in the air. Kurz sounds like “koosh”.',
    ]
  ),
  brud: page(
    [
      'To, co chcemy zmyć z rąk, ubrania albo podłogi.',
      'То, что хочется смыть с рук, одежды или пола.',
      'What you want to wash off your hands, your clothes or the floor.',
    ],
    [
      ['*brud* pod paznokciami', 'грязь под ногтями', 'dirt under your nails'],
      ['nie znoszę *brudu*', 'не выношу грязи', 'I can’t stand dirt'],
      [
        'ten płyn radzi sobie z *brudem*',
        'это средство справляется с грязью',
        'this liquid copes with the dirt',
      ],
      ['prać *brudy* publicznie', 'выносить сор из избы', 'to wash your dirty linen in public'],
      [
        'w takim *brudzie* nie da się pracować',
        'в такой грязи невозможно работать',
        'you can’t work in dirt like this',
      ],
    ],
    [
      [
        'Namocz te spodnie, bo sam proszek nie usunie takiego *brudu*.',
        'Замочи эти брюки: один порошок такую грязь не отстирает.',
        'Soak those trousers, powder alone won’t shift dirt like that.',
      ],
      [
        'Dzejson mył podłogę w salonie, aż pod *brudem* znalazł drugi wzór na płytkach.',
        'Джейсон мыл пол в салоне, пока не обнаружил под грязью второй узор на плитке.',
        'Dzejson scrubbed the salon floor until a second tile pattern turned up under the dirt.',
      ],
      [
        'Ciemna kurtka jest praktyczna, bo *brud* widać na niej dopiero z bliska.',
        'Тёмная куртка практична: грязь на ней видно только вблизи.',
        'A dark jacket is practical, because you only see the dirt on it close up.',
      ],
    ],
    [
      ['usunąć *brud*', 'удалить грязь', 'to remove dirt'],
      ['czarny od *brudu*', 'чёрный от грязи', 'black with dirt'],
    ],
    [
      'Грязь на дороге после дождя – błoto. Brud – это нечистота вообще.',
      'Mud on a road after rain is błoto. Brud is dirt in general.',
    ]
  ),
  kosz: page(
    [
      'Pojemnik na śmieci albo na bieliznę, a w koszykówce obręcz z siatką.',
      'Ёмкость для мусора или белья, а ещё кольцо в баскетболе.',
      'A container for rubbish or laundry, and also the basket in basketball.',
    ],
    [
      ['wyrzuć to do *kosza*', 'выбрось это в ведро', 'throw it in the bin'],
      [
        'skarpetka leży za *koszem* na pranie',
        'носок лежит за корзиной для белья',
        'the sock is behind the laundry basket',
      ],
      ['*kosze* na szkło i papier', 'контейнеры для стекла и бумаги', 'bins for glass and paper'],
      [
        'w *koszu* są tylko skórki od bananów',
        'в ведре одни банановые шкурки',
        'there are only banana skins in the bin',
      ],
      [
        'przed blokiem brakuje *koszy*',
        'перед домом не хватает урн',
        'there aren’t enough bins outside the block',
      ],
    ],
    [
      [
        'Gdzie tu jest *kosz* na plastik?',
        'Где здесь контейнер для пластика?',
        'Where’s the plastic bin here?',
      ],
      [
        'Teodor podpisał wszystkie *kosze*, a goście i tak stoją nad nimi i długo myślą.',
        'Теодор подписал все контейнеры, а гости всё равно подолгу стоят над ними и думают.',
        'Teodor has labelled all the bins, and guests still stand over them, thinking hard.',
      ],
      [
        'Profesor wrzucił do *kosza* list, a kopertę starannie schował do segregatora.',
        'Профессор выбросил письмо в корзину, а конверт аккуратно подшил в папку.',
        'The professor threw the letter in the bin and carefully filed the envelope.',
      ],
    ],
    [
      ['*kosz* na śmieci', 'мусорное ведро', 'a rubbish bin'],
      ['*kosz* na pranie', 'корзина для белья', 'a laundry basket'],
      [
        'dostać *kosza*',
        'получить отказ (от девушки или парня)',
        'to be turned down by someone you fancy',
      ],
    ]
  ),
  poukładać: page(
    [
      'Położyć każdą rzecz na swoim miejscu, równo i z pomysłem.',
      'Положить каждую вещь на своё место, ровно и по порядку.',
      'To put each thing in its place, neatly and in some order.',
    ],
    [
      ['*poukładaj* ubrania w szafie', 'разложи одежду в шкафу', 'put your clothes away neatly'],
      [
        '*poukładałam* dokumenty w segregatorze',
        'я разложила документы по папке',
        'I’ve sorted the documents into the binder',
      ],
      ['*układam* puzzle wieczorami', 'по вечерам я собираю пазлы', 'I do jigsaws in the evenings'],
      [
        'zaraz to razem *poukładamy*',
        'сейчас мы вместе всё разложим',
        'we’ll sort this out together in a minute',
      ],
      [
        'dzieci *układają* klocki',
        'дети строят из кубиков',
        'the children are playing with blocks',
      ],
    ],
    [
      [
        'Zanim *poukładasz* talerze w szafce, wytrzyj je do sucha.',
        'Прежде чем расставить тарелки в шкафу, вытри их насухо.',
        'Dry the plates before you put them away in the cupboard.',
      ],
      [
        'Pan Rudek *układa* skarpetki w pary i zawsze jedna zostaje bez towarzystwa.',
        'Рудек раскладывает носки по парам, и один всегда остаётся без компании.',
        'Rudek sorts the socks into pairs, and one is always left without company.',
      ],
      [
        'Karolina *układała* płyty, aż zaczęła ich słuchać, i na tym porządki się skończyły.',
        'Каролина расставляла пластинки, пока не начала их слушать, и на этом уборка закончилась.',
        'Karolina was arranging the records until she started listening to them, and that was the end of the tidying.',
      ],
    ],
    [
      ['*poukładać* rzeczy na półkach', 'разложить вещи по полкам', 'to put things on the shelves'],
      ['*układać* plan', 'составлять план', 'to draw up a plan'],
    ],
    [
      'Пазлы по-польски не собирают, а складывают: układać puzzle. Zbierać puzzle – это их коллекционировать.',
      'You układać a jigsaw: układać puzzle. With zbierać it would mean that you collect them.',
    ]
  ),
  pościelić: page(
    [
      'Położyć na łóżku prześcieradło, poduszkę i kołdrę, rano albo przed snem.',
      'Постелить простыню, положить подушку и одеяло – утром или перед сном.',
      'To put the sheet, pillow and duvet on a bed, in the morning or at bedtime.',
    ],
    [
      [
        '*pościel* łóżko przed śniadaniem',
        'застели кровать до завтрака',
        'make your bed before breakfast',
      ],
      [
        'już ci *pościeliłam* na kanapie',
        'я тебе уже постелила на диване',
        'I’ve made up the sofa for you',
      ],
      ['rzadko *ścielę* łóżko', 'я редко застилаю кровать', 'I rarely make my bed'],
      ['kto dzisiaj *ścieli*?', 'кто сегодня стелет?', 'who’s making the beds today?'],
    ],
    [
      [
        'Jeśli chcesz, *pościelę* ci w małym pokoju, tam jest ciszej.',
        'Если хочешь, постелю тебе в маленькой комнате, там тише.',
        'If you like, I’ll make up a bed for you in the little room, it’s quieter there.',
      ],
      [
        'Profesor *ścieli* łóżko tylko przed wizytą mamy, czyli raz na kwartał.',
        'Профессор застилает кровать только перед приездом мамы, то есть раз в квартал.',
        'The professor only makes the bed before a visit from Mum, that is, once a quarter.',
      ],
      [
        'Teodor *pościelił* łóżko, zanim zdążyłem z niego wstać.',
        'Теодор заправил кровать раньше, чем я успел с неё встать.',
        'Teodor had made the bed before I managed to get out of it.',
      ],
    ],
    [
      ['*pościelić* łóżko', 'застелить кровать', 'to make the bed'],
      ['*pościelić* gościom', 'постелить гостям', 'to make up a bed for guests'],
    ],
    [
      'Pościel – это постельное бельё, а также «постели!»: pościel łóżko.',
      'Pościel is bed linen, and also the order “make it”: pościel łóżko.',
    ]
  ),
  wietrzyć: page(
    [
      'Wpuszczać do środka świeże powietrze, najczęściej przez otwarte okno.',
      'Впускать свежий воздух, обычно открыв окно.',
      'To let fresh air in, usually by opening a window.',
    ],
    [
      [
        '*wietrzę* mieszkanie codziennie',
        'я проветриваю квартиру каждый день',
        'I air the flat every day',
      ],
      ['*wywietrz* pokój przed snem', 'проветри комнату перед сном', 'air the room before bed'],
      [
        '*wywietrzyliśmy* klasę po lekcji',
        'мы проветрили класс после урока',
        'we aired the classroom after the lesson',
      ],
      [
        'kołdra *wietrzy* się na balkonie',
        'одеяло проветривается на балконе',
        'the duvet is airing on the balcony',
      ],
      ['trzeba tu *wywietrzyć*', 'здесь надо проветрить', 'this place needs airing'],
    ],
    [
      [
        'Nawet zimą *wietrz* mieszkanie, krótko, ale przy szeroko otwartych oknach.',
        'Даже зимой проветривай квартиру: недолго, но с настежь открытыми окнами.',
        'Air the flat even in winter, briefly but with the windows wide open.',
      ],
      [
        'Pan Rudek *wietrzy* dokładnie minutę, a potem przez godzinę narzeka, że zmarzł.',
        'Рудек проветривает ровно минуту, а потом час жалуется, что замёрз.',
        'Rudek airs the room for exactly one minute, then complains for an hour that he’s frozen.',
      ],
      [
        'Po smażeniu ryby *wywietrzyłam* kuchnię dwa razy i zapaliłam świeczkę.',
        'Пожарив рыбу, я дважды проветрила кухню и зажгла свечку.',
        'After frying fish I aired the kitchen twice and lit a candle.',
      ],
    ],
    [
      ['*wietrzyć* mieszkanie', 'проветривать квартиру', 'to air the flat'],
      ['*wietrzyć* pościel', 'проветривать постель', 'to air the bedding'],
    ]
  ),
  szczotka: page(
    [
      'Przedmiot z mnóstwem włosków, którym się czyści albo czesze.',
      'Штука со множеством щетинок, которой чистят или причёсывают.',
      'An object with lots of bristles, for cleaning or brushing.',
    ],
    [
      ['*szczotka* do butów', 'щётка для обуви', 'a shoe brush'],
      ['rozczesz włosy *szczotką*', 'расчеши волосы щёткой', 'brush your hair'],
      ['trzonek od *szczotki*', 'ручка от щётки', 'a broom handle'],
      ['włosy na *szczotce*', 'волосы на щётке', 'hairs on the brush'],
      ['dwie *szczotki* do zamiatania', 'две щётки для пола', 'two brooms'],
    ],
    [
      [
        'Wyczyść buty *szczotką*, zanim wejdziesz na parkiet.',
        'Почисти ботинки щёткой, прежде чем выходить на паркет.',
        'Brush your shoes before you step onto the wooden floor.',
      ],
      [
        'Bociana przed lustrem śpiewa do *szczotki* jak do mikrofonu.',
        'Бочана поёт перед зеркалом в щётку, как в микрофон.',
        'In front of the mirror Bociana sings into her hairbrush as if it were a microphone.',
      ],
      [
        'Gdzie jest *szczotka* do zamiatania? Znowu ktoś ją schował za lodówką.',
        'Где щётка для пола? Опять кто-то спрятал её за холодильником.',
        'Where’s the broom? Somebody’s hidden it behind the fridge again.',
      ],
    ],
    [
      ['*szczotka* do włosów', 'щётка для волос', 'a hairbrush'],
      ['*szczotka* do zamiatania', 'щётка для подметания', 'a broom'],
    ],
    [
      'Зубная щётка – с уменьшительным: szczoteczka do zębów.',
      'A toothbrush takes the small form: szczoteczka do zębów.',
    ]
  ),
  rozwiesić: page(
    [
      'Powiesić wiele rzeczy obok siebie, na przykład mokre ubrania na sznurku.',
      'Повесить много вещей рядом, например мокрую одежду на верёвке.',
      'To hang lots of things side by side, such as wet clothes on a line.',
    ],
    [
      [
        '*rozwieś* skarpetki na suszarce',
        'развесь носки на сушилке',
        'hang the socks on the drying rack',
      ],
      [
        '*rozwieszę* firanki po obiedzie',
        'развешу занавески после обеда',
        'I’ll put the net curtains up after lunch',
      ],
      [
        '*rozwiesiliśmy* lampki w oknie',
        'мы развесили гирлянду на окне',
        'we strung lights up in the window',
      ],
      [
        'ktoś *rozwiesza* ogłoszenia na klatce',
        'кто-то развешивает объявления в подъезде',
        'someone is putting notices up in the stairwell',
      ],
    ],
    [
      [
        'Nie *rozwieszaj* ręczników na krzesłach, bo potem nie ma gdzie usiąść.',
        'Не развешивай полотенца на стульях, а то потом сесть некуда.',
        'Don’t drape towels over the chairs, or there’s nowhere to sit.',
      ],
      [
        'Karolina *rozwiesiła* pranie na balkonie pięć minut przed ulewą.',
        'Каролина развесила бельё на балконе за пять минут до ливня.',
        'Karolina hung the washing out on the balcony five minutes before a downpour.',
      ],
      [
        'W sobotę wieczorem *rozwiesimy* lampki i od razu zrobi się przytulniej.',
        'В субботу вечером развесим гирлянду, и сразу станет уютнее.',
        'On Saturday evening we’ll string up the lights, and it will feel cosier at once.',
      ],
    ],
    [
      ['*rozwiesić* pranie', 'развесить бельё', 'to hang out the washing'],
      ['*rozwiesić* ogłoszenia', 'расклеить или развесить объявления', 'to put up notices'],
    ],
    [
      'Одну вещь вешают – powiesić, а много вещей развешивают – rozwiesić.',
      'One thing is powiesić; lots of things spread about are rozwiesić.',
    ]
  ),
  namoczyć: page(
    [
      'Zostawić coś w wodzie, żeby zmiękło albo żeby brud łatwiej puścił.',
      'Оставить в воде, чтобы размякло или чтобы грязь легче отошла.',
      'To leave something in water so it softens or the dirt comes off more easily.',
    ],
    [
      [
        '*namocz* ten garnek w ciepłej wodzie',
        'замочи эту кастрюлю в тёплой воде',
        'leave this pot to soak in warm water',
      ],
      [
        '*namoczyłem* koszulę w misce',
        'я замочил рубашку в тазу',
        'I put the shirt to soak in a bowl',
      ],
      [
        '*namoczę* grzyby przed gotowaniem',
        'замочу грибы перед готовкой',
        'I’ll soak the mushrooms before cooking',
      ],
      ['*moczę* nogi w jeziorze', 'я мочу ноги в озере', 'I’m dangling my feet in the lake'],
      ['nie *mocz* rękawów', 'не намочи рукава', 'don’t get your sleeves wet'],
    ],
    [
      [
        'Przypalona patelnia sama się nie umyje, trzeba ją najpierw *namoczyć*.',
        'Пригоревшая сковородка сама не отмоется, сначала её надо замочить.',
        'A burnt pan won’t wash itself; it needs soaking first.',
      ],
      [
        'Teodor *moczy* białe koszule w sobotę, a w niedzielę je prasuje.',
        'Теодор замачивает белые рубашки в субботу, а в воскресенье гладит.',
        'Teodor soaks the white shirts on Saturday and irons them on Sunday.',
      ],
      [
        'Dzejson *namoczył* garnek „na chwilę” w poniedziałek, a dziś jest czwartek.',
        'Джейсон замочил кастрюлю «на минутку» в понедельник, а сегодня уже четверг.',
        'Dzejson put the pot to soak “for a minute” on Monday, and it is now Thursday.',
      ],
    ],
    [
      ['*namoczyć* na noc', 'замочить на ночь', 'to soak overnight'],
      ['*moczyć* nogi', 'мочить ноги', 'to get your feet wet, to dangle them in water'],
    ],
    [
      'Замочить бельё – namoczyć, а самому промокнуть под дождём – zmoknąć.',
      'You soak laundry with namoczyć; getting soaked in the rain is zmoknąć.',
    ]
  ),
  porządek: page(
    [
      'Każda rzecz ma swoje miejsce i na nim leży. Porządki to sprzątanie.',
      'Всё лежит на своих местах. А во множественном числе, porządki, это уборка.',
      'Everything is where it belongs. In the plural, porządki means cleaning and tidying up.',
    ],
    [
      ['lubię *porządek*', 'я люблю порядок', 'I like things tidy'],
      ['zrób *porządek* w szufladzie', 'наведи порядок в ящике', 'tidy the drawer'],
      ['pilnować *porządku*', 'следить за порядком', 'to keep order'],
      ['wszystko jest w *porządku*', 'всё в порядке', 'everything’s fine'],
      [
        'nie przejmuj się *porządkiem*',
        'не беспокойся о порядке',
        'don’t worry about keeping things tidy',
      ],
      ['wiosenne *porządki*', 'весенняя уборка', 'spring cleaning'],
    ],
    [
      [
        'Przed świętami robimy wielkie *porządki* i kłócimy się o to, kto myje okna.',
        'Перед праздниками мы устраиваем генеральную уборку и спорим, кто моет окна.',
        'Before the holidays we have a big clean and argue about who does the windows.',
      ],
      [
        'Nazwiska na liście są w *porządku* alfabetycznym.',
        'Фамилии в списке идут в алфавитном порядке.',
        'The names on the list are in alphabetical order.',
      ],
      [
        'Profesor zrobił *porządek* w gabinecie i od tej pory niczego nie może znaleźć.',
        'Профессор навёл порядок в кабинете и с тех пор ничего не может найти.',
        'The professor tidied the study and hasn’t been able to find anything since.',
      ],
    ],
    [
      ['robić *porządki*', 'делать уборку', 'to clean and tidy up'],
      ['doprowadzić do *porządku*', 'привести в порядок', 'to put in order'],
      ['w *porządku*', 'хорошо, договорились', 'all right'],
    ],
    [
      'Привычное «всё в порядке» – wszystko w porządku. А «по порядку» – po kolei.',
      'All in order is wszystko w porządku; “one after another” is po kolei.',
    ]
  ),
  zabrudzić: page(
    [
      'Zrobić tak, że coś czystego przestaje być czyste.',
      'Сделать так, что чистое перестаёт быть чистым.',
      'To make something clean stop being clean.',
    ],
    [
      [
        'uważaj, żeby nie *zabrudzić* rękawów',
        'смотри не испачкай рукава',
        'mind you don’t get your sleeves dirty',
      ],
      ['*zabrudziłam* obrus sosem', 'я испачкала скатерть соусом', 'I got sauce on the tablecloth'],
      ['farba *brudzi* ręce', 'краска пачкает руки', 'the paint makes your hands dirty'],
      ['biały kolor łatwo się *brudzi*', 'белое легко пачкается', 'white gets dirty easily'],
      ['nie *brudź* czystej podłogi', 'не пачкай чистый пол', 'don’t mess up the clean floor'],
    ],
    [
      [
        'Dzieci *zabrudziły* się błotem od stóp do głów i były zachwycone.',
        'Дети перемазались в грязи с ног до головы и были в восторге.',
        'The children got mud all over themselves and were delighted.',
      ],
      [
        'Włóż fartuch, bo *zabrudzisz* sukienkę.',
        'Надень фартук, а то испачкаешь платье.',
        'Put an apron on or you’ll get your dress dirty.',
      ],
      [
        'Szarlotka przy pieczeniu *brudzi* wszystko oprócz fartucha.',
        'Когда Шарлотка печёт, она пачкает всё, кроме фартука.',
        'When Szarlotka bakes, she gets everything dirty except her apron.',
      ],
    ],
    [
      ['*zabrudzić* ubranie', 'испачкать одежду', 'to get your clothes dirty'],
      ['*brudzić* sobie ręce', 'марать руки', 'to get your hands dirty'],
    ]
  ),
  spłukać: page(
    [
      'Zmyć coś strumieniem wody, na przykład pianę z talerza.',
      'Смыть что-то струёй воды, например пену с тарелки.',
      'To wash something away with running water, such as foam off a plate.',
    ],
    [
      [
        '*spłucz* talerze gorącą wodą',
        'ополосни тарелки горячей водой',
        'rinse the plates with hot water',
      ],
      ['*spłukałam* piasek z nóg', 'я смыла песок с ног', 'I rinsed the sand off my legs'],
      [
        'deszcz *spłukał* kurz z liści',
        'дождь смыл пыль с листьев',
        'the rain washed the dust off the leaves',
      ],
      [
        'włosy trzeba dobrze *spłukiwać*',
        'волосы надо хорошо прополаскивать',
        'hair needs rinsing well',
      ],
      ['*spłuczę* to pod kranem', 'сполосну это под краном', 'I’ll rinse it under the tap'],
    ],
    [
      [
        'Po kąpieli w morzu dobrze jest *spłukać* z siebie sól.',
        'После купания в море лучше смыть с себя соль.',
        'After a swim in the sea it’s good to rinse the salt off.',
      ],
      [
        'Bociana *spłukuje* wannę i śpiewa, bo w łazience ma najlepszą akustykę.',
        'Бочана ополаскивает ванну и поёт: в ванной у неё лучшая акустика.',
        'Bociana rinses the bath and sings, because the bathroom has the best acoustics.',
      ],
      [
        'Nałóż odżywkę na włosy i *spłucz* ją po trzech minutach.',
        'Нанеси на волосы кондиционер и смой его через три минуты.',
        'Put the conditioner on your hair and rinse it off after three minutes.',
      ],
    ],
    [
      ['*spłukać* pianę', 'смыть пену', 'to rinse off the foam'],
      ['*spłukać* naczynia', 'ополоснуть посуду', 'to rinse the dishes'],
    ],
    [
      'Разговорное jestem spłukany – не про воду, а «я на мели, без денег».',
      'Colloquial jestem spłukany has nothing to do with water: it means “I’m broke”.',
    ]
  ),
};
