import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  rozrywka: page(
    [
      'To, co robisz dla przyjemności, żeby się nie nudzić.',
      'То, чем занимаются ради удовольствия, чтобы не скучать.',
      'Something you do for fun so that you don’t get bored.',
    ],
    [
      ['tania *rozrywka*', 'дешёвое развлечение', 'cheap entertainment'],
      ['szukać *rozrywki*', 'искать развлечений', 'to look for entertainment'],
      ['traktować coś jako *rozrywkę*', 'видеть в чём-то забаву', 'to treat something as fun'],
      [
        'połączyć naukę z *rozrywką*',
        'совместить учёбу с развлечением',
        'to combine learning with fun',
      ],
      ['wydatki na *rozrywkę*', 'расходы на развлечения', 'spending on entertainment'],
    ],
    [
      [
        'Quizy to moja ulubiona *rozrywka*, zwłaszcza kiedy wygrywam.',
        'Квизы – моё любимое развлечение, особенно когда я выигрываю.',
        'Pub quizzes are my favourite pastime, especially when I win.',
      ],
      [
        'W hotelu obiecywali *rozrywki* dla dzieci, a jest tylko stół do ping-ponga.',
        'В отеле обещали развлечения для детей, а там только стол для пинг-понга.',
        'The hotel promised entertainment for children, and there is only a table tennis table.',
      ],
      [
        'Po pracy wolę spokojne *rozrywki*, na przykład książkę i herbatę.',
        'После работы я предпочитаю спокойные развлечения, например книгу и чай.',
        'After work I prefer quiet pastimes, such as a book and some tea.',
      ],
    ],
    [
      ['ulubiona *rozrywka*', 'любимое развлечение', 'a favourite pastime'],
      ['*rozrywka* dla całej rodziny', 'развлечение для всей семьи', 'fun for all the family'],
      ['park *rozrywki*', 'парк развлечений', 'a theme park'],
    ],
    [
      'В польском park rozrywki и centrum rozrywki – в родительном единственного числа, а не «развлечений».',
      'Polish uses the singular genitive here: park rozrywki, centrum rozrywki.',
    ]
  ),
  spacer: page(
    [
      'Chodzenie dla przyjemności, bez celu i bez pośpiechu.',
      'Ходить ради удовольствия, без особой цели и спешки.',
      'Walking for pleasure, with nowhere to be and no hurry.',
    ],
    [
      ['długi *spacer*', 'долгая прогулка', 'a long walk'],
      ['wrócić ze *spaceru*', 'вернуться с прогулки', 'to get back from a walk'],
      ['przed *spacerem*', 'перед прогулкой', 'before a walk'],
      ['pogoda na *spacery*', 'погода для прогулок', 'weather for walks'],
      [
        'spotkać kogoś na *spacerze*',
        'встретить кого-то на прогулке',
        'to meet somebody on a walk',
      ],
    ],
    [
      [
        'Wyszliśmy na krótki *spacer*, a wróciliśmy po trzech godzinach i z lodami.',
        'Мы вышли ненадолго пройтись, а вернулись через три часа и с мороженым.',
        'We went out for a short walk and came back three hours later with ice cream.',
      ],
      [
        'Na *spacerze* Karolina nagrała dźwięk kroków po liściach do swojej audycji.',
        'На прогулке Каролина записала шорох листьев под ногами для своей передачи.',
        'On her walk Karolina recorded footsteps in the leaves for her radio show.',
      ],
      [
        'Jutro ma padać, więc ze *spaceru* raczej nic nie będzie.',
        'Завтра обещают дождь, так что с прогулкой вряд ли что-то выйдет.',
        'It’s meant to rain tomorrow, so the walk is probably off.',
      ],
    ],
    [
      ['iść na *spacer*', 'идти гулять', 'to go for a walk'],
      ['*spacer* z psem', 'прогулка с собакой', 'walking the dog'],
    ],
    [
      '«Гулять» – spacerować или iść na spacer. Глагол «гулять» в смысле «веселиться» – balować.',
      'To go for a walk is iść na spacer or spacerować.',
    ]
  ),
  'gra planszowa': page(
    [
      'Gra, w którą gra się przy stole, zwykle z planszą, kostką i pionkami.',
      'Игра за столом: обычно с полем, кубиком и фишками.',
      'A game played at the table, usually with a board, dice and pieces.',
    ],
    [
      ['nowa *gra planszowa*', 'новая настольная игра', 'a new board game'],
      ['zasady tej *gry planszowej*', 'правила этой настолки', 'the rules of this board game'],
      ['wieczór z *grami planszowymi*', 'вечер настольных игр', 'a board game night'],
      ['kawiarnia pełna *gier planszowych*', 'кафе, полное настолок', 'a café full of board games'],
      ['kupić *grę planszową*', 'купить настольную игру', 'to buy a board game'],
    ],
    [
      [
        'W piątki gramy w *gry planszowe*, a Teodor pilnuje, żeby nikt nie oszukiwał.',
        'По пятницам мы играем в настолки, а Теодор следит, чтобы никто не жульничал.',
        'On Fridays we play board games, and Teodor makes sure nobody cheats.',
      ],
      [
        'Chciałbym kupić *grę planszową* dla dzieci od sześciu lat.',
        'Я бы хотел купить настольную игру для детей от шести лет.',
        'I’d like to buy a board game for children aged six and up.',
      ],
      [
        'Po trzech godzinach tej *gry planszowej* nikt już nie chce być bankierem.',
        'После трёх часов этой настолки банкиром уже никто быть не хочет.',
        'After three hours of this board game nobody wants to be the banker any more.',
      ],
    ],
    [
      ['zagrać w *grę planszową*', 'сыграть в настольную игру', 'to play a board game'],
      ['pudełko z *grą planszową*', 'коробка с настольной игрой', 'a box with a board game'],
    ],
    [
      'Играть во что-то – grać w с винительным: gramy w grę planszową, в шахматы – w szachy.',
      'To play a game is grać w plus the accusative: gramy w grę planszową.',
    ]
  ),
  krzyżówka: page(
    [
      'Zabawa, w której wpisuje się słowa w kratki, w poziomie i w pionie.',
      'Головоломка: вписываешь слова в клетки по горизонтали и вертикали.',
      'A puzzle where you write words into squares, across and down.',
    ],
    [
      ['trudna *krzyżówka*', 'трудный кроссворд', 'a hard crossword'],
      ['hasło w *krzyżówce*', 'слово в кроссворде', 'a word in a crossword'],
      ['rozwiązać *krzyżówkę*', 'разгадать кроссворд', 'to solve a crossword'],
      ['gazeta z *krzyżówkami*', 'газета с кроссвордами', 'a paper with crosswords'],
      ['ołówek do *krzyżówek*', 'карандаш для кроссвордов', 'a pencil for crosswords'],
    ],
    [
      [
        'W pociągu tak nas wciągnęła *krzyżówka*, że o mało nie przegapiliśmy swojej stacji.',
        'В поезде мы так увлеклись кроссвордом, что чуть не проехали свою станцию.',
        'On the train we got so caught up in a crossword that we nearly missed our station.',
      ],
      [
        'Brakuje mi jednego hasła w *krzyżówce* i nie zasnę, dopóki go nie znajdę.',
        'Мне не хватает одного слова в кроссворде, и пока не найду, не усну.',
        'I’m one word short in the crossword and won’t sleep until I get it.',
      ],
      [
        '*Krzyżówki* to dobry sposób na naukę nowych słów.',
        'Кроссворды – хороший способ учить новые слова.',
        'Crosswords are a good way to learn new words.',
      ],
    ],
    [
      ['rozwiązywać *krzyżówkę*', 'разгадывать кроссворд', 'to do a crossword'],
      ['*krzyżówka* panoramiczna', 'сканворд', 'an arrowword puzzle'],
    ],
    [
      'Кроссворд по-польски «решают»: rozwiązywać krzyżówkę. А ещё krzyżówka – это гибрид растений или животных.',
      'Polish says rozwiązywać krzyżówkę. A krzyżówka can also be a cross-breed.',
    ]
  ),
  wędka: page(
    [
      'Długi kij z żyłką i haczykiem, którym łowi się ryby.',
      'Длинная палка с леской и крючком, ею ловят рыбу.',
      'A long pole with a line and a hook for catching fish.',
    ],
    [
      ['nowa *wędka*', 'новая удочка', 'a new rod'],
      ['komplet *wędek*', 'набор удочек', 'a set of rods'],
      ['siedzieć z *wędką*', 'сидеть с удочкой', 'to sit with a rod'],
      ['zapomnieć o *wędce*', 'забыть про удочку', 'to forget about the rod'],
      ['zarzucić *wędkę*', 'забросить удочку', 'to cast a line'],
    ],
    [
      [
        'Dziadek siedzi z *wędką* od świtu i mówi, że wcale nie chodzi mu o ryby.',
        'Дед с рассвета сидит с удочкой и говорит, что дело вовсе не в рыбе.',
        'Grandad has been sitting with his rod since dawn and says it isn’t about the fish at all.',
      ],
      [
        '*Wędkę* można wypożyczyć w sklepie obok przystani.',
        'Удочку можно взять напрокат в магазине у пристани.',
        'You can hire a rod at the shop by the landing stage.',
      ],
      [
        'Wnuk zahaczył *wędką* o krzaki i złowił własną czapkę.',
        'Внук зацепил удочкой кусты и поймал собственную шапку.',
        'My grandson caught the rod in the bushes and landed his own cap.',
      ],
    ],
    [
      ['łowić na *wędkę*', 'ловить на удочку', 'to fish with a rod'],
      ['*wędka* i przynęta', 'удочка и наживка', 'rod and bait'],
    ]
  ),
  złowić: page(
    [
      'Wyciągnąć rybę z wody. Łowić to próbować to zrobić.',
      'Вытащить рыбу из воды. Łowić – это пытаться её поймать.',
      'To get a fish out of the water. Łowić means to be trying.',
    ],
    [
      ['*łowić* ryby', 'ловить рыбу', 'to fish'],
      ['co *złowiłeś*?', 'как улов?', 'what did you catch?'],
      ['tata *łowi* w jeziorze', 'папа рыбачит на озере', 'dad is fishing in the lake'],
      ['nic nie *złowiliśmy*', 'мы ничего не поймали', 'we caught nothing'],
      [
        'może *złowię* coś na kolację',
        'может, поймаю что-нибудь на ужин',
        'maybe I’ll catch something for supper',
      ],
    ],
    [
      [
        'Żeby *łowić* w tym jeziorze, trzeba mieć kartę wędkarską i zezwolenie.',
        'Чтобы ловить рыбу в этом озере, нужны рыболовный билет и разрешение.',
        'To fish in this lake you need an angling card and a permit.',
      ],
      [
        'Dzejson *złowił* rybkę wielkości palca i pokazuje zdjęcie z bardzo bliska.',
        'Джейсон поймал рыбку размером с палец и показывает фото, снятое в упор.',
        'Dzejson caught a fish the size of a finger and shows a photo taken very close up.',
      ],
      [
        'W niedzielę *złowimy* kilka okoni i usmażymy je na maśle.',
        'В воскресенье мы наловим окуней и поджарим их на масле.',
        'On Sunday we’ll catch a few perch and fry them in butter.',
      ],
    ],
    [
      ['*łowić* na wędkę', 'ловить на удочку', 'to fish with a rod'],
      ['*złowić* szczupaka', 'поймать щуку', 'to catch a pike'],
    ],
    [
      'Собаку, мяч или такси так не ловят: złapać psa, piłkę, taksówkę. Łowić – про рыбу и охоту.',
      'For a ball or a taxi use złapać. Łowić is for fish and game.',
    ]
  ),
  zbierać: page(
    [
      'Brać po kolei wiele rzeczy i mieć je razem. Zebrać to skończyć.',
      'Брать одно за другим много вещей. Zebrać – это собрать до конца.',
      'To pick up many things one by one. Zebrać means to get them all in.',
    ],
    [
      ['*zbierać* znaczki', 'собирать марки', 'to collect stamps'],
      ['ona *zbiera* kamyki', 'она собирает камешки', 'she collects pebbles'],
      ['*zebraliśmy* śliwki', 'мы собрали сливы', 'we’ve picked the plums'],
      ['*zbierz* zabawki', 'собери игрушки', 'pick up your toys'],
      ['muszę *zebrać* pieniądze', 'мне надо собрать деньги', 'I need to raise the money'],
    ],
    [
      [
        'Dzieci z naszej szkoły *zbierają* karmę dla schroniska.',
        'Дети из нашей школы собирают корм для приюта.',
        'The children at our school are collecting pet food for the shelter.',
      ],
      [
        'Karolina *zebrała* tyle jabłek, że cała redakcja je teraz szarlotkę.',
        'Каролина набрала столько яблок, что вся редакция теперь ест шарлотку.',
        'Karolina picked so many apples that the whole newsroom is now eating apple pie.',
      ],
      [
        '*Zbieram* na rower i na razie mam już na dzwonek.',
        'Коплю на велосипед, и пока уже хватает на звонок.',
        'I’m saving for a bike, and so far I can afford the bell.',
      ],
    ],
    [
      ['*zbierać* grzyby', 'собирать грибы', 'to pick mushrooms'],
      ['*zbierać* na coś', 'копить на что-то', 'to save up for something'],
    ],
    [
      'Не всё, что «собирают», – zbierać. Собирать чемодан – pakować walizkę, собирать шкаф – skręcać или składać szafę.',
      'Packing a suitcase is pakować walizkę, not zbierać.',
    ]
  ),
  kolekcja: page(
    [
      'Wiele rzeczy jednego rodzaju, które ktoś specjalnie zbiera.',
      'Много вещей одного рода, которые человек нарочно собирает.',
      'Lots of things of one kind that somebody gathers on purpose.',
    ],
    [
      ['duża *kolekcja*', 'большая коллекция', 'a big collection'],
      ['nowy okaz do *kolekcji*', 'новый экземпляр в коллекцию', 'a new item for the collection'],
      ['pokazać *kolekcję*', 'показать коллекцию', 'to show a collection'],
      ['pochwalić się *kolekcją*', 'похвастаться коллекцией', 'to show off one’s collection'],
      [
        'muzeum z prywatnymi *kolekcjami*',
        'музей с частными коллекциями',
        'a museum with private collections',
      ],
    ],
    [
      [
        'Zaprosił nas na herbatę, żeby pokazać *kolekcję* starych budzików.',
        'Он позвал нас на чай, чтобы показать коллекцию старых будильников.',
        'He asked us round for tea to show us his collection of old alarm clocks.',
      ],
      [
        'Wiosenna *kolekcja* już w sklepach, a za oknem pada śnieg.',
        'Весенняя коллекция уже в магазинах, а за окном идёт снег.',
        'The spring collection is already in the shops, and it’s snowing outside.',
      ],
      [
        'Tego znaczka brakuje w mojej *kolekcji*.',
        'Этой марки в моей коллекции не хватает.',
        'This stamp is missing from my collection.',
      ],
    ],
    [
      ['*kolekcja* znaczków', 'коллекция марок', 'a stamp collection'],
      ['nowa *kolekcja*', 'новая коллекция', 'a new collection'],
    ]
  ),
  rysować: page(
    [
      'Robić obrazek kreskami, na przykład ołówkiem. Narysować to skończyć go.',
      'Делать картинку линиями, например карандашом. Narysować – это нарисовать до конца.',
      'To make a picture with lines, for example in pencil. Narysować means to finish it.',
    ],
    [
      ['*rysować* ołówkiem', 'рисовать карандашом', 'to draw in pencil'],
      ['córka *rysuje* konie', 'дочка рисует лошадей', 'my daughter draws horses'],
      ['*narysowałam* mapkę', 'я нарисовала схему', 'I’ve drawn a little map'],
      ['*narysuj* dom', 'нарисуй дом', 'draw a house'],
      ['kto to *narysował*?', 'кто это нарисовал?', 'who drew this?'],
    ],
    [
      [
        'Na zebraniu profesor *rysuje* w notesie same statki.',
        'На собрании профессор рисует в блокноте одни корабли.',
        'In meetings the professor draws nothing but ships in his notebook.',
      ],
      [
        'Dziecko *narysowało* mnie z trzema włosami i jestem wdzięczny za każdy.',
        'Ребёнок нарисовал меня с тремя волосами, и я благодарен за каждый.',
        'The child drew me with three hairs, and I’m grateful for every one.',
      ],
      [
        'Kiedy się nudzę w kolejce, *rysuję* na bilecie małe domki.',
        'Когда мне скучно в очереди, я рисую на билетике домики.',
        'When I’m bored in a queue I draw little houses on my ticket.',
      ],
    ],
    [
      ['*rysować* kredkami', 'рисовать цветными карандашами', 'to draw with crayons'],
      ['*narysować* plan', 'начертить план', 'to draw a plan'],
    ],
    [
      'Красками по-польски не rysować, а malować: rysuję ołówkiem, maluję farbami. А porysować – это поцарапать.',
      'With paints it is malować, not rysować. Porysować means to scratch something.',
    ]
  ),
  'robić na drutach': page(
    [
      'Robić z włóczki szalik albo sweter za pomocą dwóch długich drutów.',
      'Делать из пряжи шарф или свитер двумя длинными спицами.',
      'To make a scarf or a jumper out of yarn with two long needles.',
    ],
    [
      ['uczę się *robić na drutach*', 'учусь вязать', 'I’m learning to knit'],
      ['*robię na drutach* wieczorami', 'вяжу по вечерам', 'I knit in the evenings'],
      ['ona *robi na drutach* sweter', 'она вяжет свитер', 'she is knitting a jumper'],
      ['*robiłam na drutach* czapki', 'я вязала шапки', 'I used to knit hats'],
      [
        '*robią na drutach* czapeczki dla noworodków',
        'они вяжут шапочки для новорождённых',
        'they knit little hats for newborns',
      ],
    ],
    [
      [
        'Dzejson *robi na drutach* w przerwach między klientami i nikt nie śmie się śmiać.',
        'Джейсон вяжет в перерывах между клиентами, и никто не смеет смеяться.',
        'Dzejson knits between clients, and nobody dares laugh.',
      ],
      [
        'Czy ktoś z was umie *robić na drutach* skarpety?',
        'Кто-нибудь из вас умеет вязать носки?',
        'Can any of you knit socks?',
      ],
      [
        'Sąsiadka *robiła na drutach* tak długo, że szalik sięgał już do drugiego pokoju.',
        'Соседка вязала так долго, что шарф дотянулся до соседней комнаты.',
        'The woman next door knitted so long that the scarf reached the next room.',
      ],
    ],
    [
      ['*robić na drutach* sweter', 'вязать свитер', 'to knit a jumper'],
      ['*robić na drutach* z grubej wełny', 'вязать из толстой шерсти', 'to knit with thick wool'],
    ],
    [
      'Польское wiązać – это «завязывать», а не «вязать спицами». Крючком вяжут – szydełkować.',
      'Wiązać means to tie, not to knit. To crochet is szydełkować.',
    ]
  ),
  działka: page(
    [
      'Kawałek ziemi z ogródkiem i małym domkiem, często za miastem.',
      'Клочок земли с огородом и домиком, часто за городом.',
      'A patch of land with a garden and a small cabin, often out of town.',
    ],
    [
      ['nasza *działka*', 'наш участок', 'our allotment'],
      ['klucz od *działki*', 'ключ от дачи', 'the key to the allotment'],
      ['spędzić lato na *działce*', 'провести лето на даче', 'to spend the summer at the plot'],
      ['kupić *działkę*', 'купить участок', 'to buy a plot'],
      ['za *działką* płynie rzeka', 'за участком течёт река', 'a river runs behind the plot'],
    ],
    [
      [
        'Na *działce* nie ma zasięgu i wszyscy udają, że im to przeszkadza.',
        'На даче нет связи, и все делают вид, что им это мешает.',
        'There’s no signal at the allotment, and everybody pretends to mind.',
      ],
      [
        'Teodor ma na *działce* grządki równe jak w tabeli.',
        'У Теодора на даче грядки ровные, как в таблице.',
        'At his allotment Teodor has beds as straight as a table.',
      ],
      [
        'Przywieźliśmy z *działki* kabaczki i teraz rozdajemy je, komu się da.',
        'Мы привезли с дачи кабачки и теперь раздаём кому только можно.',
        'We’ve brought marrows back from the allotment and are giving them to anyone who’ll take them.',
      ],
    ],
    [
      ['*działka* budowlana', 'участок под застройку', 'a building plot'],
      ['jechać na *działkę*', 'ехать на дачу', 'to go to the allotment'],
    ],
    [
      'Dacza в Польше бывает, но обычно говорят działka. На участок едут na działkę, а сидят там na działce.',
      'Poles usually say działka rather than dacza: jechać na działkę, być na działce.',
    ]
  ),
  ognisko: page(
    [
      'Ogień rozpalony na dworze, przy którym się siedzi i piecze jedzenie.',
      'Огонь под открытым небом, у которого сидят и жарят еду.',
      'A fire out of doors that you sit round and cook on.',
    ],
    [
      ['duże *ognisko*', 'большой костёр', 'a big bonfire'],
      ['ciepło od *ogniska*', 'тепло от костра', 'warmth from the fire'],
      ['siedzieć przy *ognisku*', 'сидеть у костра', 'to sit by the fire'],
      ['rozpalić *ognisko*', 'развести костёр', 'to light a fire'],
      ['kiełbaski nad *ogniskiem*', 'колбаски над костром', 'sausages over the campfire'],
    ],
    [
      [
        'W lesie można rozpalić *ognisko* tylko w wyznaczonym miejscu.',
        'В лесу костёр можно разводить только в специально отведённом месте.',
        'In the forest you may light a fire only in a marked spot.',
      ],
      [
        'Zanim pójdziemy spać, zalejemy *ognisko* wodą.',
        'Прежде чем идти спать, зальём костёр водой.',
        'Before we go to bed we’ll douse the fire with water.',
      ],
      [
        'Po *ognisku* kurtka Bociany pachnie dymem i kiełbasą, nawet w operze.',
        'После костра куртка Бочаны пахнет дымом и колбасой, даже в опере.',
        'After the bonfire Bociana’s jacket smells of smoke and sausage, even at the opera.',
      ],
    ],
    [
      ['zaprosić na *ognisko*', 'позвать на костёр', 'to invite somebody to a bonfire'],
      ['*ognisko* domowe', 'домашний очаг', 'hearth and home'],
    ],
    [
      'Колбаски на костре по-польски «пекут»: pieczemy kiełbaski na ognisku. А smażyć – это жарить на сковороде.',
      'Sausages over a fire are pieczone: pieczemy kiełbasę. Smażyć is for a frying pan.',
    ]
  ),
  impreza: page(
    [
      'Spotkanie, na którym ludzie się bawią, albo duże wydarzenie w mieście.',
      'Встреча, где веселятся, или большое городское мероприятие.',
      'A get-together for fun, or a big public event.',
    ],
    [
      ['udana *impreza*', 'удачная вечеринка', 'a great party'],
      ['wrócić z *imprezy*', 'вернуться с вечеринки', 'to get back from a party'],
      ['poznać się na *imprezie*', 'познакомиться на вечеринке', 'to meet at a party'],
      ['zrobić *imprezę*', 'устроить вечеринку', 'to throw a party'],
      ['kalendarz *imprez*', 'афиша мероприятий', 'an events calendar'],
    ],
    [
      [
        'Po *imprezie* zostały trzy sałatki, cudzy szalik i ktoś na balkonie.',
        'После вечеринки остались три салата, чей-то шарф и кто-то на балконе.',
        'After the party there were three salads, a stranger’s scarf and someone on the balcony.',
      ],
      [
        'Nie mogę w piątek, mam w pracy *imprezę* integracyjną.',
        'В пятницу не могу, у меня корпоратив.',
        'I can’t on Friday, I’ve got a work do.',
      ],
      [
        'W lipcu na rynku jest dużo darmowych *imprez*.',
        'В июле на площади много бесплатных мероприятий.',
        'In July there are lots of free events on the market square.',
      ],
    ],
    [
      ['iść na *imprezę*', 'идти на вечеринку', 'to go to a party'],
      ['*impreza* firmowa', 'корпоратив', 'a company party'],
    ],
    [
      'Impreza – не только вечеринка: фестиваль или матч – тоже impreza, то есть мероприятие.',
      'Impreza also covers public events: a festival or a match is an impreza too.',
    ]
  ),
  taniec: page(
    [
      'Poruszanie się w rytm muzyki.',
      'Движения под музыку, по одному или в паре.',
      'Moving in time to music, alone or with a partner.',
    ],
    [
      ['*taniec* ludowy', 'народный танец', 'a folk dance'],
      ['szkoła *tańca*', 'школа танцев', 'a dance school'],
      ['zmęczony *tańcem*', 'уставший от танцев', 'tired from dancing'],
      ['kurs *tańców* latynoskich', 'курс латиноамериканских танцев', 'a Latin dance course'],
      ['poznać się w *tańcu*', 'познакомиться во время танца', 'to meet while dancing'],
    ],
    [
      [
        'Zapisaliśmy się na kurs *tańca*, bo wesele już w maju.',
        'Мы записались на танцы, потому что свадьба уже в мае.',
        'We’ve signed up for a dance course because the wedding is in May.',
      ],
      [
        'Ten *taniec* ma tylko trzy kroki, a i tak się mylę.',
        'В этом танце всего три шага, а я всё равно сбиваюсь.',
        'This dance has only three steps and I still get them wrong.',
      ],
      [
        'Po każdym *tańcu* Szarlotka biegnie sprawdzić, czy starczy ciasta.',
        'После каждого танца Шарлотка бежит проверять, хватит ли пирога.',
        'After every dance Szarlotka runs to check there’s enough cake.',
      ],
    ],
    [
      ['prosić do *tańca*', 'приглашать на танец', 'to ask to dance'],
      ['*taniec* towarzyski', 'бальные танцы', 'ballroom dancing'],
    ],
    [
      'Польский taniec склоняется с «ń»: tańca, tańcem. Приглашают не «на танец», а do tańca.',
      'You ask somebody do tańca, and the e drops out: tańca, tańcem.',
    ]
  ),
  'bawić się': page(
    [
      'Spędzać czas na zabawie albo miło spędzać wieczór.',
      'Проводить время в игре или просто весело отдыхать.',
      'To spend time playing, or to have a good time.',
    ],
    [
      ['*bawić się* w chowanego', 'играть в прятки', 'to play hide and seek'],
      ['dobrze *się bawię*', 'мне весело', 'I’m having a good time'],
      [
        'dzieci *bawiły się* na podwórku',
        'дети играли во дворе',
        'the children were playing in the yard',
      ],
      ['*baw się* dobrze!', 'хорошо повеселиться!', 'have fun!'],
      ['idź, *pobaw się* z psem', 'иди поиграй с собакой', 'go and play with the dog'],
    ],
    [
      [
        'Świetnie *się bawiliśmy* na weselu, chociaż nikogo tam nie znaliśmy.',
        'Мы отлично повеселились на свадьбе, хотя никого там не знали.',
        'We had a great time at the wedding although we didn’t know anybody.',
      ],
      [
        'Kot *bawi się* kłębkiem włóczki, który jeszcze przed chwilą był czapką.',
        'Кот играет клубком пряжи, который только что был шапкой.',
        'The cat is playing with a ball of yarn that was a hat a moment ago.',
      ],
      [
        'Po obiedzie *pobawię się* z wami, teraz muszę odpocząć.',
        'После обеда я с вами поиграю, а сейчас мне надо отдохнуть.',
        'I’ll play with you after lunch, I need a rest now.',
      ],
    ],
    [
      ['*bawić się* klockami', 'играть в кубики', 'to play with building blocks'],
      ['dobrze *się bawić*', 'хорошо проводить время', 'to have a good time'],
    ],
    [
      'Дети bawią się, а в футбол или на гитаре – grać: grają w piłkę. «Чем играют» – творительный без «z»: bawi się lalką.',
      'Toys take the instrumental: bawi się lalką. Games and instruments take grać.',
    ]
  ),
  leżak: page(
    [
      'Składane krzesło z płótnem, na którym można prawie leżeć.',
      'Складное кресло с полотном, в котором почти лежишь.',
      'A folding canvas chair you can almost lie in.',
    ],
    [
      ['wygodny *leżak*', 'удобный шезлонг', 'a comfy deckchair'],
      ['wstać z *leżaka*', 'встать с шезлонга', 'to get up from a deckchair'],
      ['zasnąć na *leżaku*', 'уснуть в шезлонге', 'to fall asleep in a deckchair'],
      ['wypożyczyć dwa *leżaki*', 'взять напрокат два шезлонга', 'to hire two deckchairs'],
      ['taras z *leżakami*', 'терраса с шезлонгами', 'a terrace with deckchairs'],
    ],
    [
      [
        'Profesor zasnął na *leżaku* z książką na twarzy i opalił się w prostokąt.',
        'Профессор уснул в шезлонге с книгой на лице и загорел прямоугольником.',
        'The professor dozed off in a deckchair with a book on his face and got a rectangular tan.',
      ],
      [
        'Ile kosztuje wypożyczenie *leżaka* na cały dzień?',
        'Сколько стоит взять шезлонг на весь день?',
        'How much is it to hire a deckchair for the day?',
      ],
      [
        'Wynieśmy *leżaki* na balkon, dopóki świeci słońce.',
        'Давай вынесем шезлонги на балкон, пока светит солнце.',
        'Let’s take the deckchairs out on the balcony while the sun’s out.',
      ],
    ],
    [
      ['rozłożyć *leżak*', 'разложить шезлонг', 'to unfold a deckchair'],
      ['leżeć na *leżaku*', 'лежать в шезлонге', 'to lie in a deckchair'],
    ],
    [
      'В шезлонге по-польски – na leżaku: предлог na, а не w.',
      'Poles lie na leżaku, “on” the deckchair.',
    ]
  ),
  huśtawka: page(
    [
      'Deska na linach albo łańcuchach, na której można się bujać.',
      'Сиденье на верёвках или цепях, на котором качаются.',
      'A seat on ropes or chains that you swing on.',
    ],
    [
      ['czerwona *huśtawka*', 'красные качели', 'a red swing'],
      ['spaść z *huśtawki*', 'упасть с качелей', 'to fall off a swing'],
      ['zawiesić *huśtawkę*', 'повесить качели', 'to put up a swing'],
      ['plac z *huśtawkami*', 'площадка с качелями', 'a playground with swings'],
      ['kolejka do *huśtawek*', 'очередь на качели', 'a queue for the swings'],
    ],
    [
      [
        'Teodor zawiesił *huśtawkę* i sprawdził liny trzy razy, zanim wpuścił dzieci.',
        'Теодор повесил качели и трижды проверил верёвки, прежде чем пустить детей.',
        'Teodor hung up the swing and checked the ropes three times before letting the children on.',
      ],
      [
        'Od rana mam *huśtawkę* nastrojów: raz chcę tańczyć, raz spać.',
        'С утра настроение скачет: то танцевать хочется, то спать.',
        'My mood has been up and down all day: one minute I want to dance, the next to sleep.',
      ],
      [
        'Na placu zabaw są dwie *huśtawki*, a chętnych dwanaścioro.',
        'На площадке двое качелей, а желающих двенадцать.',
        'The playground has two swings and twelve takers.',
      ],
    ],
    [
      ['bujać się na *huśtawce*', 'качаться на качелях', 'to swing on a swing'],
      ['*huśtawka* nastrojów', 'перепады настроения', 'mood swings'],
    ],
    [
      'Русское «качели» только во множественном, а польская huśtawka одна: ta huśtawka, dwie huśtawki.',
      'Huśtawka is a singular feminine noun: one swing, ta huśtawka.',
    ]
  ),
  'wesołe miasteczko': page(
    [
      'Miejsce z karuzelami i innymi atrakcjami, gdzie idzie się dla zabawy.',
      'Место с каруселями и другими аттракционами, куда идут повеселиться.',
      'A place with roundabouts and other rides where you go for fun.',
    ],
    [
      ['objazdowe *wesołe miasteczko*', 'передвижной луна-парк', 'a travelling funfair'],
      ['bilet do *wesołego miasteczka*', 'билет в луна-парк', 'a ticket for the funfair'],
      ['być w *wesołym miasteczku*', 'быть в луна-парке', 'to be at the funfair'],
      ['iść do *wesołego miasteczka*', 'идти на аттракционы', 'to go to the funfair'],
      [
        'plac przed *wesołym miasteczkiem*',
        'площадь перед луна-парком',
        'the square in front of the funfair',
      ],
    ],
    [
      [
        'W *wesołym miasteczku* zgubiłam but na diabelskim młynie.',
        'В луна-парке я потеряла туфлю на колесе обозрения.',
        'At the funfair I lost a shoe on the big wheel.',
      ],
      [
        'Obiecałam dzieciom *wesołe miasteczko*, jeśli posprzątają pokój.',
        'Я пообещала детям луна-парк, если они уберут комнату.',
        'I promised the children the funfair if they tidied their room.',
      ],
      [
        'Dzejson wyszedł z *wesołego miasteczka* z ogromnym pluszowym słoniem.',
        'Джейсон вышел из луна-парка с огромным плюшевым слоном.',
        'Dzejson came out of the funfair with a huge cuddly elephant.',
      ],
    ],
    [
      ['wypad do *wesołego miasteczka*', 'вылазка в луна-парк', 'an outing to the funfair'],
      [
        'karuzela w *wesołym miasteczku*',
        'карусель в луна-парке',
        'a merry-go-round at the funfair',
      ],
    ],
    [
      'Ходят в него с do: do wesołego miasteczka. А miasteczko само по себе – «городок».',
      'You go do wesołego miasteczka. Miasteczko alone means a small town.',
    ]
  ),
  majsterkować: page(
    [
      'Robić i naprawiać różne rzeczy własnymi rękami, dla przyjemności.',
      'Мастерить и чинить что-нибудь своими руками, для удовольствия.',
      'To make and mend things with your own hands, for pleasure.',
    ],
    [
      ['lubię *majsterkować*', 'люблю мастерить', 'I like DIY'],
      ['tata *majsterkuje* w piwnicy', 'папа мастерит в подвале', 'dad is tinkering in the cellar'],
      ['*majsterkowałem* cały weekend', 'я все выходные что-то мастерил', 'I tinkered all weekend'],
      ['razem *majsterkujemy*', 'мы мастерим вместе', 'we make things together'],
      ['nie *majsterkuj* przy prądzie', 'не лезь в проводку', 'don’t mess with the wiring'],
    ],
    [
      [
        'W sobotę *majsterkowałem* i teraz półka trzyma się na słowo honoru.',
        'В субботу я мастерил, и теперь полка держится на честном слове.',
        'I did some DIY on Saturday, and now the shelf is holding on by sheer good will.',
      ],
      [
        'Odkąd mąż *majsterkuje*, po każdej naprawie zostają nam dwie śrubki.',
        'С тех пор как муж мастерит, после каждого ремонта у нас остаются два винтика.',
        'Ever since my husband took up DIY, every repair leaves us with two spare screws.',
      ],
      [
        'W naszym domu kultury są zajęcia, na których dzieci *majsterkują* z rodzicami.',
        'В нашем доме культуры есть занятия, где дети мастерят вместе с родителями.',
        'Our community centre runs classes where children make things with their parents.',
      ],
    ],
    [
      ['*majsterkować* w garażu', 'мастерить в гараже', 'to tinker in the garage'],
      ['*majsterkować* przy rowerze', 'возиться с велосипедом', 'to tinker with a bike'],
    ],
    [
      'Возиться с чем-то – majsterkować przy и местный падеж: majsterkuję przy radiu.',
      'To tinker with something is majsterkować przy plus the locative.',
    ]
  ),
  nuda: page(
    [
      'Stan, kiedy nic się nie dzieje i czas wlecze się bez końca.',
      'Когда ничего не происходит и время тянется бесконечно.',
      'The state where nothing happens and time drags on.',
    ],
    [
      ['straszna *nuda*', 'страшная скука', 'terribly boring'],
      ['nie znosić *nudy*', 'не выносить скуки', 'to hate being bored'],
      ['lekarstwo na *nudę*', 'лекарство от скуки', 'a cure for boredom'],
      ['walczyć z *nudą*', 'бороться со скукой', 'to fight boredom'],
      ['co za *nudy*!', 'какая скукота!', 'how boring!'],
    ],
    [
      [
        'Dzieci twierdzą, że *nuda* zaczyna się tam, gdzie kończy się internet.',
        'Дети утверждают, что скука начинается там, где кончается интернет.',
        'The children claim that boredom begins where the internet ends.',
      ],
      [
        'Weź książkę, bo w tym pociągu czeka cię straszna *nuda*.',
        'Возьми книгу, а то в этом поезде будет страшная скука.',
        'Take a book, or that train will bore you stiff.',
      ],
      [
        'Ten film to *nudy*, wyjdźmy po pierwszej połowie.',
        'Этот фильм – скукотища, пойдём после первой половины.',
        'This film is a bore, let’s leave halfway through.',
      ],
    ],
    [
      ['zabić *nudę*', 'развеять скуку', 'to kill the boredom'],
      ['*nudy* na pudy', 'скука смертная', 'deadly dull'],
    ],
    [
      '«Мне скучно» – обычно nudzę się. А «со скуки» – z nudów, во множественном числе.',
      '“I’m bored” is usually nudzę się. Out of boredom is z nudów, plural.',
    ]
  ),
  sanki: page(
    [
      'Siadasz na nich i zjeżdżasz z górki po śniegu.',
      'На них садятся и съезжают с горки по снегу.',
      'You sit on it and slide down a snowy hill.',
    ],
    [
      ['iść na *sanki*', 'пойти кататься на санках', 'to go sledging'],
      ['zjeżdżać na *sankach*', 'съезжать на санках', 'to sledge down a hill'],
      ['dwie pary *sanek*', 'двое санок', 'two sledges'],
      [
        'za *sankami* biegnie pies',
        'за санками бежит собака',
        'a dog is running behind the sledge',
      ],
      ['drewniane *sanki*', 'деревянные санки', 'a wooden sledge'],
    ],
    [
      [
        'W sobotę idziemy z dziećmi na *sanki*, chcecie iść z nami?',
        'В субботу мы идём с детьми кататься на санках, хотите с нами?',
        'We’re taking the kids sledging on Saturday, do you want to come?',
      ],
      [
        'Profesor zjeżdżał na *sankach* i tłumaczył, czym jest prędkość, aż wjechał w krzak.',
        'Профессор ехал с горки на санках и объяснял, что такое скорость, пока не въехал в куст.',
        'The professor sledged down the hill explaining what speed is, until he ran into a bush.',
      ],
      [
        '*Sanki* stoją w piwnicy, a śnieg widzieliśmy ostatnio na pocztówce.',
        'Санки стоят в подвале, а снег мы в последний раз видели на открытке.',
        'The sledge is in the cellar, and the last time we saw snow was on a postcard.',
      ],
    ],
    [
      ['jazda na *sankach*', 'катание на санках', 'sledging'],
      [
        'zabrać dzieci na *sanki*',
        'взять детей кататься на санках',
        'to take the children sledging',
      ],
    ],
    [
      'Большие сани с лошадью – sanie. Идут кататься – na sanki, а катаются – na sankach.',
      'Always plural, even when there’s one: te sanki są nowe. A big horse-drawn sleigh is sanie.',
    ]
  ),
  grill: page(
    [
      'Urządzenie, na którym piecze się mięso i warzywa nad gorącym węglem. Także spotkanie przy nim.',
      'Приспособление, на котором жарят мясо и овощи над горячими углями. И сама встреча возле него.',
      'The thing you cook meat and vegetables on over hot charcoal, and the party around it.',
    ],
    [
      ['zaprosić na *grilla*', 'позвать на гриль', 'to invite people to a barbecue'],
      ['*grill* stoi na tarasie', 'гриль стоит на террасе', 'the barbecue is on the terrace'],
      ['warzywa na *grillu*', 'овощи на гриле', 'vegetables on the barbecue'],
      ['tata stoi nad *grillem*', 'папа стоит над грилем', 'Dad is standing over the barbecue'],
      ['sezon na *grilla*', 'сезон гриля', 'the barbecue season'],
    ],
    [
      [
        'Może zrobimy w weekend *grilla* nad jeziorem?',
        'Может, в выходные устроим гриль у озера?',
        'How about a barbecue by the lake at the weekend?',
      ],
      [
        'W tym parku można korzystać z *grilla* tylko w wyznaczonych miejscach.',
        'В этом парке пользоваться грилем можно только в отведённых местах.',
        'In this park you may use a barbecue only in the designated areas.',
      ],
      [
        'Pan Rudek nie lubi *grillów*, dopóki nie dostanie talerza.',
        'Рудек не любит посиделки у гриля, пока ему не дадут тарелку.',
        'Rudek doesn’t like barbecues until somebody hands him a plate.',
      ],
    ],
    [
      ['rozpalić *grilla*', 'разжечь гриль', 'to light the barbecue'],
      ['kurczak z *grilla*', 'курица на гриле', 'grilled chicken'],
      ['robić *grilla*', 'устраивать гриль', 'to have a barbecue'],
    ],
    [
      'Винительный – как у одушевлённых: robimy grilla, idę na grilla. В меню «на гриле» – z grilla.',
      'The accusative is grilla: robimy grilla, idę na grilla. On a menu “grilled” is z grilla.',
    ]
  ),
  nurkować: page(
    [
      'Pływać pod wodą, czasem z maską i butlą z powietrzem.',
      'Плавать под водой, иногда с маской и баллоном.',
      'To swim under the water, sometimes with a mask and an air tank.',
    ],
    [
      ['uczę się *nurkować*', 'учусь нырять', 'I’m learning to dive'],
      ['*nurkujemy* z instruktorem', 'мы ныряем с инструктором', 'we dive with an instructor'],
      ['*nurkował* w Egipcie', 'он нырял в Египте', 'he went diving in Egypt'],
      ['kaczka *zanurkowała*', 'утка нырнула', 'the duck dived'],
      ['*zanurkuj* i otwórz oczy', 'нырни и открой глаза', 'dive down and open your eyes'],
    ],
    [
      [
        'Latem chcę się nauczyć *nurkować*, szukam kursu dla początkujących.',
        'Летом я хочу научиться нырять с аквалангом, ищу курс для начинающих.',
        'I want to learn to scuba-dive this summer, so I’m looking for a beginners’ course.',
      ],
      [
        '*Zanurkowałam* po okulary i wypłynęłam z cudzymi.',
        'Я нырнула за своими очками, а вынырнула с чужими.',
        'I dived for my glasses and came up with somebody else’s.',
      ],
      [
        'W tym jeziorze nie wolno *nurkować* bez zezwolenia.',
        'В этом озере нельзя нырять без разрешения.',
        'You’re not allowed to dive in this lake without a permit.',
      ],
    ],
    [
      ['*nurkować* z butlą', 'нырять с аквалангом', 'to scuba-dive'],
      ['*nurkować* w morzu', 'нырять в море', 'to dive in the sea'],
    ],
    [
      'Прыгнуть в воду с вышки – skoczyć do wody. Nurkować – плавать или уходить под воду.',
      'To dive off a board is skoczyć do wody. Nurkować is about being under the water.',
    ]
  ),
};
