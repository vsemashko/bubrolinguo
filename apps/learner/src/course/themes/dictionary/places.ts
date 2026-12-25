import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  'na zewnątrz': page(
    [
      'Nie w domu i nie w pudełku, tylko po drugiej stronie ściany.',
      'Не в доме и не в коробке, а по ту сторону стены. Так говорят и о погоде, и о вещах.',
      'Not in the house or in the box, but on the other side of the wall. For weather and for things.',
    ],
    [
      ['czekać *na zewnątrz*', 'ждать на улице', 'to wait outside'],
      ['*na zewnątrz* jest zimno', 'на улице холодно', 'it’s cold outside'],
      ['wyjść *na zewnątrz*', 'выйти наружу', 'to go outside'],
      [
        '*na zewnątrz* czerwone, w środku białe',
        'снаружи красное, внутри белое',
        'red on the outside, white on the inside',
      ],
    ],
    [
      [
        'W restauracji było duszno, więc poprosiliśmy o stolik *na zewnątrz*.',
        'В ресторане было душно, и мы попросили столик на улице.',
        'It was stuffy in the restaurant, so we asked for a table outside.',
      ],
      [
        'Psy czekają *na zewnątrz*, a ich właściciele w kolejce po chleb. Psy są cierpliwsze.',
        'Собаки ждут на улице, а хозяева – в очереди за хлебом. Собаки терпеливее.',
        'The dogs wait outside and their owners wait in the queue for bread. The dogs are more patient.',
      ],
      [
        'Na klatce pachnie farbą, ale *na zewnątrz* już nic nie czuć.',
        'В подъезде пахнет краской, а на улице уже ничего не чувствуется.',
        'The stairwell smells of paint, but outside you can’t smell a thing.',
      ],
    ],
    [
      ['temperatura *na zewnątrz*', 'температура на улице', 'the temperature outside'],
      ['*na zewnątrz* budynku', 'снаружи здания', 'outside the building'],
    ],
    [
      '«На улице холодно» – это na zewnątrz или na dworze, а na ulicy – только про саму улицу. В Кракове скажут ещё и na polu.',
      'Where Warsaw says na dworze, Kraków says na polu. Na zewnątrz works in both, for things as well as for the weather.',
    ]
  ),
  'w środku': page(
    [
      'W czymś: w pudełku, w domu, w bułce. Albo w połowie czegoś: nocy, tygodnia.',
      'Внутри чего-то: коробки, дома, булки. Или посередине: посреди ночи, в середине недели.',
      'Inside something: a box, a house, a bun. Or halfway through it: in the middle of the night or the week.',
    ],
    [
      ['co jest *w środku*?', 'что внутри?', 'what’s inside?'],
      ['poczekaj *w środku*', 'подожди внутри', 'wait inside'],
      ['*w środku* nocy', 'посреди ночи', 'in the middle of the night'],
      ['siedzieć *w środku*', 'сидеть посередине', 'to sit in the middle'],
    ],
    [
      [
        'Na tarasie wieje, więc zjemy *w środku*.',
        'На террасе ветер, так что поедим внутри.',
        'It’s windy on the terrace, so we’ll eat inside.',
      ],
      [
        'Telefon zadzwonił *w środku* arii. Bociana odebrała i zaśpiewała resztę do słuchawki.',
        'Телефон зазвонил посреди арии. Бочана ответила и допела её в трубку.',
        'The phone rang in the middle of the aria. Bociana answered it and sang the rest down the line.',
      ],
      [
        'Uważaj, bułka wygląda zwyczajnie, ale *w środku* jest cała śliwka. Z pestką.',
        'Осторожно, булка на вид обычная, но внутри целая слива. С косточкой.',
        'Careful, the bun looks ordinary, but there’s a whole plum inside. Stone included.',
      ],
    ],
    [
      ['*w środku* tygodnia', 'в середине недели', 'in the middle of the week'],
      ['*w środku* miasta', 'в центре города', 'in the middle of town'],
    ],
    [
      'Środek – и середина, и средство: środek nocy – середина ночи, а środek przeciwbólowy – обезболивающее.',
      'On its own, środek is the middle but also a product that does a job: środek przeciwbólowy is a painkiller.',
    ]
  ),
  'na górze': page(
    [
      'Wyżej: na następnym piętrze, na najwyższej półce, na początku strony.',
      'Выше: на следующем этаже, на верхней полке, в начале страницы.',
      'Higher up: on the next floor, on the top shelf, at the head of the page.',
    ],
    [
      ['mieszkać *na górze*', 'жить наверху', 'to live upstairs'],
      [
        'numer jest *na górze* strony',
        'номер вверху страницы',
        'the number’s at the top of the page',
      ],
      ['*na samej górze* szafy', 'на самом верху шкафа', 'at the very top of the wardrobe'],
      ['śnieg leży tylko *na górze*', 'снег лежит только наверху', 'there’s snow only at the top'],
    ],
    [
      [
        'Kubki stoją *na górze*, po lewej, za talerzami.',
        'Кружки стоят наверху, слева, за тарелками.',
        'The mugs are at the top, on the left, behind the plates.',
      ],
      [
        'Ktoś *na górze* uczy się stepować, a nasza lampa tańczy razem z nim.',
        'Кто-то наверху учится бить чечётку, и наша люстра танцует вместе с ним.',
        'Somebody upstairs is learning to tap-dance, and our lamp dances along.',
      ],
      [
        'Pan Rudek wszedł na wieżę, a *na górze* sprawdził tylko, czy jest ławka.',
        'Рудек поднялся на башню, а наверху проверил только, есть ли там скамейка.',
        'Rudek climbed the tower, and at the top all he checked was whether there was a bench.',
      ],
    ],
    [
      ['pokój *na górze*', 'комната наверху', 'an upstairs room'],
      ['*na górze* listy', 'вверху списка', 'at the top of the list'],
    ],
    [
      'Где? – na górze, куда? – na górę: idę na górę. А z góry – и «сверху», и «заранее»: dziękuję z góry.',
      'You are na górze, but you go na górę. And z góry is both “from above” and “in advance”: dziękuję z góry.',
    ]
  ),
  'na dole': page(
    [
      'Tam, gdzie spada wszystko, co wypadnie z okna. Także na końcu strony.',
      'Там, куда падает всё, что вывалится из окна. А ещё в конце страницы или списка.',
      'Where everything that falls out of a window ends up. Also at the end of a page or a list.',
    ],
    [
      ['czekam *na dole*', 'жду внизу', 'I’m waiting downstairs'],
      ['sklep jest *na dole*', 'магазин внизу', 'the shop’s downstairs'],
      ['*na dole* strony', 'внизу страницы', 'at the bottom of the page'],
      ['*na samym dole* szafy', 'в самом низу шкафа', 'at the very bottom of the wardrobe'],
    ],
    [
      [
        'Rower zostaw *na dole*, przy skrzynkach na listy.',
        'Велосипед оставь внизу, у почтовых ящиков.',
        'Leave your bike downstairs, by the letter boxes.',
      ],
      [
        'W walizce sweter zawsze leży *na dole*, a mróz zaczyna się już na peronie.',
        'Свитер в чемодане всегда лежит в самом низу, а мороз начинается уже на перроне.',
        'In a suitcase the jumper is always at the bottom, and the frost starts right on the platform.',
      ],
      [
        'Profesor zszedł tylko po gazetę i już godzinę rozmawia *na dole* z listonoszem.',
        'Профессор спустился только за газетой и уже час болтает внизу с почтальоном.',
        'The professor only went down for the newspaper and has been chatting to the postman downstairs for an hour.',
      ],
    ],
    [
      ['łazienka *na dole*', 'ванная внизу', 'the downstairs bathroom'],
      ['*na dole* tabeli', 'внизу таблицы', 'at the bottom of the table'],
    ],
    [
      'Где? – na dole, куда? – na dół: schodzę na dół. А просто dół – это ещё и яма.',
      'You are na dole, but you go na dół. On its own, dół is also a hole in the ground.',
    ]
  ),
  naprzeciwko: page(
    [
      'Po drugiej stronie ulicy, stołu albo korytarza, twarzą do ciebie.',
      'По ту сторону улицы, стола или коридора, лицом к тебе.',
      'On the other side of the street, the table or the corridor, facing you.',
    ],
    [
      ['usiądź *naprzeciwko* mnie', 'сядь напротив меня', 'sit opposite me'],
      ['dom *naprzeciwko*', 'дом напротив', 'the house opposite'],
      ['*naprzeciwko* dworca', 'напротив вокзала', 'opposite the station'],
      ['siedzieć *naprzeciwko* siebie', 'сидеть друг напротив друга', 'to sit facing each other'],
    ],
    [
      [
        'Przystanek w stronę centrum jest *naprzeciwko*, po drugiej stronie ulicy.',
        'Остановка в сторону центра напротив, через дорогу.',
        'The stop for the centre is opposite, across the street.',
      ],
      [
        'W pociągu *naprzeciwko* mnie siedział pan z gęsią. Gęś miała miejsce przy oknie.',
        'В поезде напротив меня сидел мужчина с гусем. Место у окна досталось гусю.',
        'On the train there was a man with a goose opposite me. The goose had the window seat.',
      ],
      [
        'Postaw fotel *naprzeciwko* okna, będziesz mieć lepsze światło do czytania.',
        'Поставь кресло напротив окна, так будет светлее читать.',
        'Put the armchair opposite the window, and you’ll have better light for reading.',
      ],
    ],
    [
      ['dokładnie *naprzeciwko*', 'прямо напротив', 'directly opposite'],
      ['auto z *naprzeciwka*', 'встречная машина', 'an oncoming car'],
    ],
    [
      'После z окончание меняется: z naprzeciwka. Pani z naprzeciwka – соседка напротив, auto z naprzeciwka – встречная машина.',
      'After z the ending changes: pani z naprzeciwka is the woman from across the way, auto z naprzeciwka is an oncoming car.',
    ]
  ),
  wokół: page(
    [
      'Z każdej strony. Można usiąść wokół stołu i tańczyć wokół choinki.',
      'Со всех сторон. Вокруг стола сидят, вокруг ёлки танцуют.',
      'On all sides. People sit around a table and dance around a Christmas tree.',
    ],
    [
      ['płot *wokół* domu', 'забор вокруг дома', 'a fence around the house'],
      ['siedzieć *wokół* stołu', 'сидеть вокруг стола', 'to sit around the table'],
      ['*wokół* było cicho', 'вокруг было тихо', 'it was quiet all around'],
      ['szalik *wokół* szyi', 'шарф вокруг шеи', 'a scarf around your neck'],
    ],
    [
      [
        '*Wokół* rynku jest mnóstwo kawiarni, ale wszystkie otwierają się dopiero o dziesiątej.',
        'Вокруг рыночной площади полно кафе, но все открываются только в десять.',
        'There are lots of cafés around the market square, but none of them opens before ten.',
      ],
      [
        '*Wokół* ławki rośnie lawenda, więc latem odpoczywają tam głównie pszczoły.',
        'Вокруг скамейки растёт лаванда, так что летом там отдыхают в основном пчёлы.',
        'There’s lavender growing around the bench, so in summer it’s mostly bees that rest there.',
      ],
      [
        'Owiń sznurek dwa razy *wokół* paczki i dopiero wtedy zawiąż.',
        'Обмотай верёвку вокруг посылки два раза и только потом завяжи.',
        'Wrap the string around the parcel twice, and only then tie it.',
      ],
    ],
    [
      ['kręcić się *wokół* własnej osi', 'вращаться вокруг своей оси', 'to spin on its own axis'],
      ['zamieszanie *wokół* projektu', 'шум вокруг проекта', 'a fuss about a project'],
    ]
  ),
  pomiędzy: page(
    [
      'To samo co „między”, tylko o sylabę dłuższe. Jedno jest z lewej, drugie z prawej.',
      'То же, что między, только на слог длиннее. Одно слева, другое справа, а ты посередине.',
      'The same as między, just a syllable longer. One thing is on the left, another on the right.',
    ],
    [
      ['przejść *pomiędzy* domami', 'пройти между домами', 'to walk between the houses'],
      ['włóż to *pomiędzy* książki', 'положи это между книгами', 'put it between the books'],
      ['*pomiędzy* pierwszą a drugą', 'между часом и двумя', 'between one and two'],
      [
        'wybierać *pomiędzy* dwiema ofertami',
        'выбирать между двумя предложениями',
        'to choose between two offers',
      ],
    ],
    [
      [
        '*Pomiędzy* pociągami mamy tylko sześć minut, więc będziemy biec.',
        'Между поездами у нас всего шесть минут, так что побежим.',
        'We have only six minutes between trains, so we’re going to run.',
      ],
      [
        'Różnica *pomiędzy* tymi dwiema farbami to trzydzieści złotych i jedno słowo na etykiecie.',
        'Разница между этими двумя красками – тридцать злотых и одно слово на этикетке.',
        'The difference between these two paints is thirty zlotys and one word on the label.',
      ],
      [
        'Karolina ma chwilę *pomiędzy* wiadomościami a prognozą pogody. Zdąży zjeść pół jabłka.',
        'У Каролины есть минутка между новостями и прогнозом погоды. Успеет съесть пол-яблока.',
        'Karolina has a moment between the news and the weather forecast. Just enough for half an apple.',
      ],
    ],
    [
      ['przerwa *pomiędzy* zajęciami', 'перерыв между занятиями', 'a break between classes'],
      ['*pomiędzy* posiłkami', 'между едой', 'between meals'],
    ],
    [
      'Где? – pomiędzy książkami, куда? – pomiędzy książki. Русское «между» этой разницы не делает. И чаще всего a, а не i: pomiędzy domem a szkołą.',
      'Place takes the instrumental, pomiędzy książkami, and movement the accusative, pomiędzy książki. “And” is usually a here: pomiędzy domem a szkołą.',
    ]
  ),
  wzdłuż: page(
    [
      'Tak idziesz, kiedy rzeka albo ulica jest cały czas obok ciebie.',
      'Так идёшь, когда река или улица всё время рядом. Поперёк – это w poprzek.',
      'That’s how you walk when a river or a street keeps you company all the way. Across is w poprzek.',
    ],
    [
      ['spacer *wzdłuż* rzeki', 'прогулка вдоль реки', 'a walk along the river'],
      ['drzewa *wzdłuż* drogi', 'деревья вдоль дороги', 'trees along the road'],
      ['idź *wzdłuż* muru', 'иди вдоль стены', 'walk along the wall'],
      ['przeciąć *wzdłuż*', 'разрезать вдоль', 'to cut lengthways'],
    ],
    [
      [
        'Regały ustawimy *wzdłuż* ściany, wtedy zostanie miejsce na biurko.',
        'Стеллажи поставим вдоль стены, тогда останется место для письменного стола.',
        'We’ll put the shelves along the wall, and then there’ll be room for a desk.',
      ],
      [
        'Przekrój bagietkę *wzdłuż*, a nie w poprzek, bo szynka nie będzie miała gdzie leżeć.',
        'Разрежь багет вдоль, а не поперёк, иначе ветчине негде будет лежать.',
        'Cut the baguette lengthways, not across, or the ham will have nowhere to lie.',
      ],
      [
        '*Wzdłuż* trasy biegu stali kibice, a najgłośniej krzyczał ten, który przyszedł z leżakiem.',
        'Вдоль трассы забега стояли болельщики, и громче всех кричал тот, кто пришёл с шезлонгом.',
        'There were fans all along the race route, and the loudest was the one who had brought a deckchair.',
      ],
    ],
    [
      [
        'przejechać kraj *wzdłuż* i wszerz',
        'изъездить страну вдоль и поперёк',
        'to travel the length and breadth of the country',
      ],
      ['*wzdłuż* brzegu', 'вдоль берега', 'along the shore'],
    ]
  ),
  'z tyłu': page(
    [
      'Tam, gdzie nie masz oczu: za plecami, w ostatnim rzędzie, na tylnym siedzeniu.',
      'Там, где у тебя нет глаз: за спиной, в последнем ряду, на заднем сиденье.',
      'Where you have no eyes: behind your back, in the last row, on the back seat.',
    ],
    [
      ['siedzieć *z tyłu*', 'сидеть сзади', 'to sit in the back'],
      ['wejście jest *z tyłu*', 'вход сзади', 'the entrance is at the back'],
      ['*z tyłu* domu', 'с задней стороны дома', 'at the back of the house'],
      ['guziki *z tyłu*', 'пуговицы сзади', 'buttons at the back'],
    ],
    [
      [
        'Parking dla klientów jest *z tyłu* sklepu, wjeżdża się z bocznej ulicy.',
        'Парковка для клиентов за магазином, въезд с боковой улицы.',
        'The customer car park is behind the shop; you drive in from the side street.',
      ],
      [
        'Po wizycie u Dzejsona profesor wygląda *z tyłu* jak gwiazda rocka. Z przodu nadal jak profesor.',
        'После визита к Джейсону профессор сзади – вылитая рок-звезда. Спереди – по-прежнему профессор.',
        'After a visit to Dzejson the professor looks like a rock star from the back. From the front he’s still a professor.',
      ],
      [
        'Na koncercie stałam *z tyłu* i widziałam głównie cudze telefony.',
        'На концерте я стояла сзади и видела в основном чужие телефоны.',
        'At the concert I stood at the back and mostly saw other people’s phones.',
      ],
    ],
    [
      ['kieszeń *z tyłu*', 'задний карман', 'a back pocket'],
      [
        'mieć coś *z tyłu* głowy',
        'держать что-то в уме',
        'to have something at the back of your mind',
      ],
    ],
    [
      '«Сзади меня» – za mną, а не z tyłu mnie. Z tyłu говорят о задней части или стороне: z tyłu autobusu, z tyłu domu.',
      '“Behind me” is za mną. Z tyłu is about the back part or the back side of a thing: z tyłu autobusu, z tyłu domu.',
    ]
  ),
  róg: page(
    [
      'Tu spotykają się dwie ulice albo dwa boki stołu. Krowa ma dwa na głowie.',
      'Здесь сходятся две улицы или две стороны стола. А у коровы их два на голове.',
      'Where two streets or two sides of a table meet. A cow has two of them on its head.',
    ],
    [
      ['sklep na *rogu*', 'магазин на углу', 'the shop on the corner'],
      ['zaraz za *rogiem*', 'сразу за углом', 'just around the corner'],
      [
        'uderzyć się o *róg* stołu',
        'удариться об угол стола',
        'to bang yourself on the corner of the table',
      ],
      ['stół ma cztery *rogi*', 'у стола четыре угла', 'a table has four corners'],
      ['koza bez *rogów*', 'коза без рогов', 'a goat without horns'],
    ],
    [
      [
        'Spotkajmy się na *rogu* Długiej i Szkolnej, przy kiosku.',
        'Давай встретимся на углу улиц Длуга и Школьна, у киоска.',
        'Let’s meet at the corner of Długa and Szkolna, by the kiosk.',
      ],
      [
        'Wiosna jest już za *rogiem*. Stoi tam i widocznie na kogoś czeka.',
        'Весна уже за углом. Стоит там и, видимо, кого-то ждёт.',
        'Spring is just around the corner. It’s standing there, apparently waiting for somebody.',
      ],
      [
        'Zagięłam *róg* strony, żeby pamiętać, gdzie skończyłam. Teraz zagięte są wszystkie.',
        'Я загнула уголок страницы, чтобы запомнить, где остановилась. Теперь загнуты все.',
        'I folded down the corner of the page to remember where I’d stopped. Now they’re all folded.',
      ],
    ],
    [
      ['w *rogu* pokoju', 'в углу комнаты', 'in the corner of the room'],
      ['na każdym *rogu*', 'на каждом углу', 'on every corner'],
      ['w prawym górnym *rogu*', 'в правом верхнем углу', 'in the top right corner'],
    ],
    [
      'В комнате угол – и róg, и kąt, на улице – только róg, в геометрии – только kąt. И ó не держится: róg, но na rogu, za rogiem.',
      'A street corner is always róg, and an angle is always kąt. And ó gives way to o: róg, but na rogu, za rogiem.',
    ]
  ),
  kierunek: page(
    [
      'Strona, w którą idziesz. Kierunek ma też student, na przykład historię albo prawo.',
      'Сторона, в которую идёшь. А у студента это специальность: например, история или право.',
      'The way you’re heading. For a student it’s the subject: history, for example, or law.',
    ],
    [
      ['iść w *kierunku* morza', 'идти в сторону моря', 'to walk towards the sea'],
      ['zmienić *kierunek*', 'сменить направление', 'to change direction'],
      [
        'studiować na dwóch *kierunkach*',
        'учиться сразу на двух специальностях',
        'to study for two degrees at once',
      ],
      ['cztery *kierunki* świata', 'четыре стороны света', 'the four points of the compass'],
      [
        'ćwiczyć pod *kierunkiem* trenera',
        'заниматься под руководством тренера',
        'to train under a coach',
      ],
    ],
    [
      [
        'Pociąg w *kierunku* Gdańska odjedzie z toru trzeciego przy peronie drugim.',
        'Поезд в направлении Гданьска отправится с третьего пути у второй платформы.',
        'The train towards Gdańsk will leave from track three at platform two.',
      ],
      [
        'Siostra zmieniła *kierunek* z prawa na weterynarię i mówi, że klienci są milsi.',
        'Сестра перевелась с юридического на ветеринарный и говорит, что клиенты там приятнее.',
        'My sister switched from law to veterinary medicine and says the clients are nicer.',
      ],
      [
        'Nie patrz w tamtym *kierunku*, bo zaraz ktoś nas poprosi do tańca.',
        'Не смотри в ту сторону, а то нас сейчас пригласят танцевать.',
        'Don’t look in that direction, or somebody will ask us to dance.',
      ],
    ],
    [
      ['w przeciwnym *kierunku*', 'в противоположном направлении', 'in the opposite direction'],
      ['*kierunek* studiów', 'специальность в вузе', 'a degree subject'],
    ],
    [
      '«На кого учишься?» – na jakim kierunku studiujesz? А specjalność – это уже более узкий профиль внутри kierunku.',
      'A degree subject goes with na: na jakim kierunku studiujesz? A direction goes with w: w kierunku morza.',
    ]
  ),
  odległość: page(
    [
      'Mówi, jak daleko jest jedno od drugiego. W metrach, kilometrach albo krokach.',
      'Показывает, далеко ли одно от другого. В метрах, километрах или шагах.',
      'Tells you how far one thing is from another. In metres, kilometres or steps.',
    ],
    [
      ['duża *odległość*', 'большое расстояние', 'a long distance'],
      ['w *odległości* stu metrów', 'на расстоянии ста метров', 'a hundred metres away'],
      ['nauka na *odległość*', 'дистанционное обучение', 'distance learning'],
      [
        'nie przejmować się *odległością*',
        'не переживать из-за расстояния',
        'not to worry about the distance',
      ],
      ['na krótkich *odległościach*', 'на коротких расстояниях', 'over short distances'],
    ],
    [
      [
        'Zachowaj bezpieczną *odległość* od ekranu, co najmniej pół metra.',
        'Держись на безопасном расстоянии от экрана, хотя бы в полуметре.',
        'Keep a safe distance from the screen, at least half a metre.',
      ],
      [
        'Na małe *odległości* wystarcza mi rower, a na duże mam mamę z samochodem.',
        'На небольшие расстояния мне хватает велосипеда, а на большие есть мама с машиной.',
        'For short distances a bike is enough, and for long ones I have Mum with her car.',
      ],
      [
        'Z tej *odległości* nie przeczytam numeru autobusu. Widzę tylko, że nam ucieka.',
        'С такого расстояния мне не прочитать номер автобуса. Вижу только, что он уезжает без нас.',
        'From this distance I can’t read the bus number. All I can see is that it’s leaving without us.',
      ],
    ],
    [
      [
        'w niewielkiej *odległości* od centrum',
        'недалеко от центра',
        'a short distance from the centre',
      ],
      ['zachować *odległość*', 'держать дистанцию', 'to keep your distance'],
    ],
    [
      '«На расстоянии ста метров» – w odległości stu metrów. А na odległość – «дистанционно»: praca na odległość.',
      '“A hundred metres away” is w odległości stu metrów, with w. Na odległość means “remotely”: praca na odległość.',
    ]
  ),
  gdzieś: page(
    [
      'W jakimś miejscu, ale nie wiadomo w którym. Przy godzinie znaczy „mniej więcej”.',
      'В каком-то месте, а в каком – неизвестно. А рядом со временем – «примерно»: gdzieś o piątej.',
      'In some place, but nobody knows which. Next to a time it means “around”: gdzieś o piątej.',
    ],
    [
      ['to jest *gdzieś* tutaj', 'это где-то здесь', 'it’s somewhere here'],
      ['chodźmy *gdzieś*', 'пойдём куда-нибудь', 'let’s go somewhere'],
      ['*gdzieś* o piątej', 'где-то в пять', 'at around five'],
      ['zgubić *gdzieś* czapkę', 'где-то потерять шапку', 'to lose your hat somewhere'],
    ],
    [
      [
        'Czy *gdzieś* w pobliżu jest bankomat?',
        'Есть ли где-нибудь поблизости банкомат?',
        'Is there a cash machine anywhere nearby?',
      ],
      [
        'W sobotę chętnie bym *gdzieś* pojechała, byle bez walizki i bez planu.',
        'В субботу я бы с удовольствием куда-нибудь съездила, лишь бы без чемодана и без плана.',
        'I’d love to go somewhere on Saturday, as long as there’s no suitcase and no plan.',
      ],
      [
        'Teodor *gdzieś* zapisał, gdzie co leży, i teraz szuka tej kartki.',
        'Теодор где-то записал, где что лежит, и теперь ищет этот листок.',
        'Teodor wrote down somewhere where everything is, and now he’s looking for that piece of paper.',
      ],
    ],
    [
      ['*gdzieś* daleko', 'где-то далеко', 'somewhere far away'],
      ['*gdzieś* w głębi duszy', 'где-то в глубине души', 'somewhere deep down'],
    ],
    [
      'Осторожно с mam to gdzieś: обычно это не «у меня это где-то есть», а грубоватое «мне плевать».',
      'Careful with mam to gdzieś: it usually isn’t “I have it somewhere” but a rather rude “I couldn’t care less”.',
    ]
  ),
  nigdzie: page(
    [
      'W żadnym miejscu i do żadnego miejsca. Przy czasowniku zawsze stoi „nie”.',
      'Ни в одном месте и ни в одно место: сразу и «нигде», и «никуда».',
      'In no place and to no place. The verb keeps its own nie, and nobody minds two negatives.',
    ],
    [
      ['*nigdzie* nie idę', 'я никуда не иду', 'I’m not going anywhere'],
      ['*nigdzie* go nie ma', 'его нигде нет', 'he’s nowhere to be found'],
      ['*nigdzie* się nie spieszę', 'я никуда не спешу', 'I’m in no hurry'],
      ['*nigdzie* tego nie widzę', 'я этого нигде не вижу', 'I can’t see it anywhere'],
    ],
    [
      [
        '*Nigdzie* nie mogę znaleźć ładowarki, a telefon ma trzy procent.',
        'Нигде не могу найти зарядку, а в телефоне три процента.',
        'I can’t find my charger anywhere, and my phone’s on three per cent.',
      ],
      [
        'Takiego sernika jak u Szarlotki *nigdzie* nie dostaniesz. Szarlotka też tak uważa.',
        'Такого чизкейка, как у Шарлотки, нигде не найдёшь. Шарлотка тоже так считает.',
        'You won’t get a cheesecake like Szarlotka’s anywhere. Szarlotka thinks so too.',
      ],
      [
        'Bez ciebie *nigdzie* nie jedziemy, bo to ty masz bilety.',
        'Без тебя мы никуда не едем: билеты-то у тебя.',
        'We’re not going anywhere without you, because you’ve got the tickets.',
      ],
    ],
    [
      ['*nigdzie* indziej', 'больше нигде', 'nowhere else'],
      ['prawie *nigdzie*', 'почти нигде', 'hardly anywhere'],
    ],
    [
      '«Мне некуда идти» – не nigdzie, а nie mam dokąd iść. «Негде сесть» – nie ma gdzie usiąść.',
      'The verb still needs nie: nigdzie nie idę. But “I have nowhere to go” is nie mam dokąd iść.',
    ]
  ),
  wszędzie: page(
    [
      'W każdym miejscu: i tu, i tam, i jeszcze pod łóżkiem.',
      'В любом месте: и тут, и там, и ещё под кроватью.',
      'In every place: here, there, and under the bed as well.',
    ],
    [
      ['szukałam *wszędzie*', 'я искала везде', 'I’ve looked everywhere'],
      ['*wszędzie* pełno ludzi', 'везде полно народу', 'there are people everywhere'],
      ['*wszędzie* jest tak samo', 'везде одно и то же', 'it’s the same everywhere'],
      ['chodzi za mną *wszędzie*', 'ходит за мной повсюду', 'follows me everywhere'],
    ],
    [
      [
        'Dzisiaj *wszędzie* są korki, więc jadę rowerem.',
        'Сегодня везде пробки, так что еду на велосипеде.',
        'There are traffic jams everywhere today, so I’m cycling.',
      ],
      [
        'Kartą zapłacisz prawie *wszędzie*, ale na targu lepiej mieć gotówkę.',
        'Картой можно заплатить почти везде, но на рынке лучше иметь наличные.',
        'You can pay by card almost everywhere, but at the market it’s better to have cash.',
      ],
      [
        'Teodor przykleił karteczki *wszędzie*, nawet na drzwiach jest napis „drzwi”.',
        'Теодор расклеил бумажки везде, даже на двери надпись «дверь».',
        'Teodor has stuck labels everywhere; even the door says “door”.',
      ],
    ],
    [
      [
        '*wszędzie* dobrze, ale w domu najlepiej',
        'в гостях хорошо, а дома лучше',
        'there’s no place like home',
      ],
      ['nie *wszędzie*', 'не везде', 'not everywhere'],
    ]
  ),
  stąd: page(
    [
      'Z tego miejsca, w którym teraz jesteś. Czasem znaczy też „dlatego”.',
      'С этого места, где находишься сейчас. Иногда значит «поэтому», как в русском «отсюда вывод».',
      'From the place where you are now. Sometimes it also means “that’s why”.',
    ],
    [
      ['daleko *stąd*', 'далеко отсюда', 'far from here'],
      ['nie jestem *stąd*', 'я не отсюда', 'I’m not from here'],
      ['*stąd* widać góry', 'отсюда видно горы', 'you can see the mountains from here'],
      ['*stąd* moje pytanie', 'отсюда и мой вопрос', 'hence my question'],
    ],
    [
      [
        'Przepraszam, jak *stąd* dojść na dworzec?',
        'Извините, как отсюда пройти на вокзал?',
        'Excuse me, how do I get to the station from here?',
      ],
      [
        'Zabierz *stąd* tę skrzynkę, zanim Bociana weźmie ją za scenę.',
        'Убери отсюда этот ящик, пока Бочана не приняла его за сцену.',
        'Take this crate away from here before Bociana mistakes it for a stage.',
      ],
      [
        'Autobus odjeżdża *stąd* co dwadzieścia minut, tylko w niedzielę rzadziej.',
        'Автобус ходит отсюда каждые двадцать минут, только в воскресенье реже.',
        'The bus leaves from here every twenty minutes, just less often on Sundays.',
      ],
    ],
    [
      ['niedaleko *stąd*', 'недалеко отсюда', 'not far from here'],
      ['ni *stąd*, ni zowąd', 'ни с того ни с сего', 'out of the blue'],
    ]
  ),
  dokąd: page(
    [
      'Pytanie o cel drogi: nie gdzie jesteś, tylko gdzie chcesz być.',
      'Вопрос о цели пути: не где ты, а куда направляешься.',
      'It asks about the end of the journey: not where you are, but where you’re heading.',
    ],
    [
      ['*dokąd* idziesz?', 'куда идёшь?', 'where are you going?'],
      ['nie wiem, *dokąd* iść', 'не знаю, куда идти', 'I don’t know where to go'],
      ['nie mam *dokąd* pójść', 'мне некуда пойти', 'I’ve got nowhere to go'],
      ['*dokąd* tak pędzisz?', 'куда ты так несёшься?', 'where are you rushing off to?'],
    ],
    [
      [
        '*Dokąd* wysłać tę paczkę, do domu czy do biura?',
        'Куда отправить посылку: домой или в офис?',
        'Where shall I send the parcel, to your home or to the office?',
      ],
      [
        'Pan Rudek wyszedł i nie powiedział *dokąd*. Wrócił z wędką i bez ryby.',
        'Рудек ушёл и не сказал куда. Вернулся с удочкой и без рыбы.',
        'Rudek went out and didn’t say where. He came back with a fishing rod and no fish.',
      ],
      [
        'Najpierw zdecyduj, *dokąd* chcesz jechać, a potem kupuj przewodnik.',
        'Сначала реши, куда хочешь поехать, а потом покупай путеводитель.',
        'First decide where you want to go, and then buy the guidebook.',
      ],
    ],
    [
      ['*dokąd* to prowadzi?', 'к чему это ведёт?', 'where is this leading?'],
      ['wiedzieć, *dokąd* się zmierza', 'знать, к чему идёшь', 'to know where you’re heading'],
    ],
    [
      'В разговоре вместо dokąd часто слышно gdzie: gdzie idziesz? Наоборот нельзя: «где ты?» – только gdzie jesteś?',
      'In conversation you’ll often hear gdzie idziesz? as well. It doesn’t work the other way round: “where are you?” is only gdzie jesteś?',
    ]
  ),
  tędy: page(
    [
      'Nie „tutaj”, tylko „przez to miejsce”: tą drogą, tymi drzwiami.',
      'Не просто «здесь», а «через это место»: этой дорогой, в эту дверь.',
      'Not just “here” but “through here”: along this road, through this door.',
    ],
    [
      ['proszę *tędy*', 'сюда, пожалуйста', 'this way, please'],
      ['chodźmy *tędy*', 'пойдём здесь', 'let’s go this way'],
      ['*tędy* będzie bliżej', 'здесь ближе', 'it’s shorter this way'],
      ['*tędy* nie przejdziesz', 'здесь не пройти', 'you can’t get through here'],
    ],
    [
      [
        'Jechałam *tędy* wczoraj i nie było tu żadnej dziury.',
        'Я вчера здесь проезжала, и никакой ямы тут не было.',
        'I drove this way yesterday, and there was no hole here.',
      ],
      [
        'Nie idźcie *tędy*, podłoga jest mokra. Profesor już to sprawdził.',
        'Не ходите здесь, пол мокрый. Профессор уже проверил.',
        'Don’t walk this way, the floor’s wet. The professor has already tested it.',
      ],
      [
        'Którędy na basen: *tędy* czy przez szatnię?',
        'Как пройти в бассейн: здесь или через раздевалку?',
        'Which way to the pool: through here or through the changing room?',
      ],
    ],
    [
      ['często *tędy* chodzę', 'я часто здесь хожу', 'I often walk this way'],
      ['nie *tędy* droga', 'так дело не пойдёт', 'that’s not the way to go about it'],
    ],
    [
      'По-русски «здесь» и стоят, и проходят. По-польски стоят tutaj, а проходят tędy: tędy nie przejdziesz. Вопрос – którędy?',
      'You stand tutaj, but you walk tędy. The question to go with it is którędy?, “which way?”.',
    ]
  ),
  wschód: page(
    [
      'Strona świata, gdzie słońce zaczyna dzień. „Wschód słońca” to sam początek.',
      'Сторона света, где солнце начинает день. А wschód słońca – это восход.',
      'The side where the sun starts its day. Wschód słońca is the start itself, the sunrise.',
    ],
    [
      ['na *wschód* od miasta', 'к востоку от города', 'east of the city'],
      ['wiatr ze *wschodu*', 'ветер с востока', 'a wind from the east'],
      ['przed *wschodem* słońca', 'до восхода солнца', 'before sunrise'],
      ['na *wschodzie* Polski', 'на востоке Польши', 'in the east of Poland'],
      ['*wschody* słońca nad jeziorem', 'восходы над озером', 'sunrises over the lake'],
    ],
    [
      [
        'Białystok leży na północnym *wschodzie* Polski, blisko dużych lasów.',
        'Белосток находится на северо-востоке Польши, рядом с большими лесами.',
        'Białystok is in the north-east of Poland, close to large forests.',
      ],
      [
        'Pan Rudek wstaje przed *wschodem* słońca, żeby mieć więcej czasu na drzemkę.',
        'Рудек встаёт до восхода солнца, чтобы осталось побольше времени подремать.',
        'Rudek gets up before sunrise to have more time for a nap.',
      ],
      [
        'Jedźcie na *wschód* aż do rzeki, a za mostem skręćcie w prawo.',
        'Езжайте на восток до самой реки, а за мостом поверните направо.',
        'Drive east as far as the river and turn right after the bridge.',
      ],
    ],
    [
      ['*wschód* słońca', 'восход солнца', 'sunrise'],
      ['Daleki *Wschód*', 'Дальний Восток', 'the Far East'],
    ],
    [
      'Одно слово и для востока, и для восхода. Куда? – na wschód, где? – na wschodzie, откуда? – ze wschodu.',
      'One word for both the east and the sunrise. To the east is na wschód, in the east is na wschodzie, from the east is ze wschodu.',
    ]
  ),
  zachód: page(
    [
      'Tam słońce idzie spać. Szczecin leży na zachodzie Polski, a Lublin na wschodzie.',
      'Туда солнце уходит спать. А zachód słońca – это закат.',
      'Where the sun goes to bed. Zachód słońca is the sunset.',
    ],
    [
      ['jechać na *zachód*', 'ехать на запад', 'to go west'],
      ['na *zachodzie* kraju', 'на западе страны', 'in the west of the country'],
      ['przed *zachodem* słońca', 'до заката', 'before sunset'],
      ['chmury z *zachodu*', 'тучи с запада', 'clouds from the west'],
      ['lubić *zachody* słońca', 'любить закаты', 'to like sunsets'],
    ],
    [
      [
        'Latem park jest otwarty do *zachodu* słońca.',
        'Летом парк открыт до заката.',
        'In summer the park is open until sunset.',
      ],
      [
        'Z *zachodu* idzie burza, więc zwijaj piknik i ratuj sałatkę.',
        'С запада идёт гроза, так что сворачивай пикник и спасай салат.',
        'There’s a storm coming from the west, so pack up the picnic and save the salad.',
      ],
      [
        'Randka była idealna: ławka, jezioro, *zachód* słońca i wędkarz, który prosił o ciszę.',
        'Свидание было идеальным: скамейка, озеро, закат и рыбак, который просил потише.',
        'It was a perfect date: a bench, a lake, a sunset and an angler asking us to be quiet.',
      ],
    ],
    [
      ['na *zachód* od Warszawy', 'к западу от Варшавы', 'west of Warsaw'],
      ['to niewarte *zachodu*', 'это не стоит трудов', 'it’s not worth the trouble'],
    ]
  ),
  głęboki: page(
    [
      'Do dna jest daleko. Tak mówimy o studni, jeziorze albo kieszeni, w której giną klucze.',
      'До дна далеко. Таким бывает колодец, озеро или карман, где пропадают ключи.',
      'It’s a long way to the bottom. Like a well, a lake, or a pocket where keys disappear.',
    ],
    [
      ['*głęboka* woda', 'глубокая вода', 'deep water'],
      ['*głęboki* talerz', 'глубокая тарелка', 'a soup plate'],
      ['w *głębokim* śniegu', 'в глубоком снегу', 'in deep snow'],
      ['coraz *głębszy* dół', 'яма всё глубже и глубже', 'a hole that keeps getting deeper'],
    ],
    [
      [
        'Weź *głęboki* oddech i zadzwoń do nich jeszcze raz.',
        'Сделай глубокий вдох и позвони им ещё раз.',
        'Take a deep breath and ring them again.',
      ],
      [
        'W *głębokiej* szufladzie znalazłam trzy pary nożyczek i pilota do starego telewizora.',
        'В глубоком ящике нашлись три пары ножниц и пульт от старого телевизора.',
        'In the deep drawer I found three pairs of scissors and the remote for our old TV.',
      ],
      [
        'Zanim skoczysz, zapytaj, z której strony basen jest *głęboki*.',
        'Прежде чем прыгать, спроси, с какой стороны бассейн глубокий.',
        'Before you jump in, ask which end of the pool is deep.',
      ],
    ],
    [
      ['*głęboki* sen', 'глубокий сон', 'a deep sleep'],
      [
        'skok na *głęboką* wodę',
        'прыжок в неизвестность, без подготовки',
        'jumping in at the deep end',
      ],
    ],
    [
      'С числом нужен предлог na: głęboki na dwa metry – глубиной два метра. Так же szeroki na metr, wysoki na trzy metry.',
      'With a number it takes na: głęboki na dwa metry, two metres deep. The same goes for szeroki na metr and wysoki na trzy metry.',
    ]
  ),
  płytki: page(
    [
      'Do dna jest blisko. Płytkie bywają też talerze i filmy bez pomysłu.',
      'До дна рукой подать. Мелкой бывает и тарелка – та, что для второго.',
      'The bottom is close. A plate can be like that too: płytki talerz is the flat one.',
    ],
    [
      ['*płytka* woda', 'мелкая вода', 'shallow water'],
      ['*płytkie* jezioro', 'мелкое озеро', 'a shallow lake'],
      ['na *płytkim* talerzu', 'на мелкой тарелке', 'on a flat plate'],
      ['ten basen jest *płytszy*', 'этот бассейн мельче', 'this pool is shallower'],
    ],
    [
      [
        'Dzieci bawią się w *płytkim* basenie, a rodzice pilnują ręczników.',
        'Дети играют в неглубоком бассейне, а родители сторожат полотенца.',
        'The children play in the shallow pool while the parents guard the towels.',
      ],
      [
        'Posadź cebulki w *płytkiej* doniczce i podlewaj raz w tygodniu.',
        'Посади луковицы в неглубокий горшок и поливай раз в неделю.',
        'Plant the bulbs in a shallow pot and water them once a week.',
      ],
      [
        'Film miał *płytką* fabułę, ale za to bardzo głośną.',
        'Сюжет у фильма был неглубокий, зато очень громкий.',
        'The film had a shallow plot, but at least it was a loud one.',
      ],
    ],
    [
      ['*płytki* talerz', 'мелкая тарелка', 'a dinner plate'],
      ['*płytki* sen', 'неглубокий, чуткий сон', 'a light sleep'],
    ],
    [
      'Мелкий дождь и мелкий шрифт – drobny, мелочь – drobne. Płytki – там, где близко дно.',
      'Płytki is also the plural of płytka, a tile: płytki w łazience are bathroom tiles.',
    ]
  ),
  wysokość: page(
    [
      'Ile metrów jest od dołu do góry. Mówi się też o wysokości kary albo czynszu.',
      'Сколько метров от низа до верха. Так говорят и о деньгах: wysokość kary – размер штрафа.',
      'How far it is from bottom to top. Money has it too: wysokość kary is the amount of a fine.',
    ],
    [
      ['*wysokość* stołu', 'высота стола', 'the height of the table'],
      ['na *wysokości* oczu', 'на уровне глаз', 'at eye level'],
      ['różnić się *wysokością*', 'отличаться по высоте', 'to differ in height'],
      ['na dużych *wysokościach*', 'на больших высотах', 'at high altitudes'],
      [
        'czynsz w *wysokości* tysiąca złotych',
        'аренда в размере тысячи злотых',
        'a rent of a thousand zlotys',
      ],
    ],
    [
      [
        'Krzesło ma regulowaną *wysokość*, dźwignia jest po prawej stronie.',
        'Высота стула регулируется, рычаг справа.',
        'The height of the chair is adjustable: the lever is on the right.',
      ],
      [
        'Boję się *wysokości*, więc na drabinę wchodzi Dzejson, a ja podaję żarówki.',
        'Я боюсь высоты, поэтому на лестницу лезет Джейсон, а я подаю лампочки.',
        'I’m afraid of heights, so Dzejson climbs the ladder and I hand him the bulbs.',
      ],
      [
        'Lecimy na *wysokości* dziesięciu kilometrów, a cena kawy jeszcze wyżej.',
        'Мы летим на высоте десяти километров, а цена кофе – ещё выше.',
        'We’re flying at ten kilometres, and the price of the coffee is even higher.',
      ],
    ],
    [
      ['lęk *wysokości*', 'боязнь высоты', 'a fear of heights'],
      ['stanąć na *wysokości* zadania', 'оказаться на высоте', 'to rise to the occasion'],
    ],
    [
      'Рост человека – не wysokość, а wzrost: mam 170 cm wzrostu.',
      'A person’s height is wzrost, not wysokość: mam 170 cm wzrostu.',
    ]
  ),
  szeroki: page(
    [
      'Od jednego boku do drugiego jest dużo miejsca, jak na autostradzie.',
      'От края до края много места, как на автостраде.',
      'There’s a lot of room from one side to the other, as on a motorway.',
    ],
    [
      ['*szeroka* ulica', 'широкая улица', 'a wide street'],
      ['*szerokie* spodnie', 'широкие брюки', 'wide-leg trousers'],
      ['*szeroki* na metr', 'шириной в метр', 'a metre wide'],
      ['z *szerokim* uśmiechem', 'с широкой улыбкой', 'with a broad smile'],
      ['ten chodnik jest *szerszy*', 'этот тротуар шире', 'this pavement is wider'],
    ],
    [
      [
        'Szukam butów na *szeroką* stopę, te uciskają mnie z boku.',
        'Мне нужны туфли на широкую стопу, эти жмут сбоку.',
        'I’m looking for shoes for a wide foot; these pinch at the side.',
      ],
      [
        'Rzeka jest tu *szeroka*, ale za zakrętem jest most.',
        'Река здесь широкая, но за поворотом есть мост.',
        'The river is wide here, but there’s a bridge round the bend.',
      ],
      [
        'Karolina ma *szerokie* zainteresowania: od jazzu po hodowlę ślimaków.',
        'У Каролины широкие интересы: от джаза до разведения улиток.',
        'Karolina has broad interests, from jazz to snail farming.',
      ],
    ],
    [
      ['*szeroki* wybór', 'широкий выбор', 'a wide choice'],
      ['na *szeroką* skalę', 'в широком масштабе', 'on a large scale'],
      ['*szerokiej* drogi!', 'счастливого пути! (водителю)', 'have a safe drive!'],
    ],
    [
      'В сравнении k исчезает: szeroki – szerszy, wąski – węższy, głęboki – głębszy.',
      'The k disappears when you compare: szeroki – szerszy, wąski – węższy, głęboki – głębszy.',
    ]
  ),
  wąski: page(
    [
      'Od jednego boku do drugiego jest mało miejsca. Rower przejedzie, autobus nie.',
      'От края до края мало места. Велосипед проедет, автобус – нет.',
      'There isn’t much room from side to side. A bike gets through, a bus doesn’t.',
    ],
    [
      ['*wąska* ścieżka', 'узкая тропинка', 'a narrow path'],
      ['*wąskie* schody', 'узкая лестница', 'narrow stairs'],
      ['*wąski* balkon', 'узкий балкон', 'a narrow balcony'],
      ['w *wąskim* przejściu', 'в узком проходе', 'in a narrow passage'],
      ['ten stolik jest *węższy*', 'этот столик поуже', 'this table is narrower'],
    ],
    [
      [
        'Te spodnie są na mnie za *wąskie*, poproszę większy rozmiar.',
        'Эти брюки мне узки, дайте, пожалуйста, размер побольше.',
        'These trousers are too narrow for me; could I have a bigger size, please?',
      ],
      [
        'Most jest *wąski* i auta jadą na zmianę. Dzisiaj z uprzejmości czekały obie strony.',
        'Мост узкий, и машины едут по очереди. Сегодня из вежливости ждали обе стороны.',
        'The bridge is narrow, so cars take turns. Today both sides were waiting out of politeness.',
      ],
      [
        'Na *wąskim* parapecie Szarlotka zmieściła osiem babeczek i jeden kaktus.',
        'На узком подоконнике у Шарлотки уместились восемь кексов и один кактус.',
        'Szarlotka fitted eight cupcakes and one cactus on a narrow windowsill.',
      ],
    ],
    [
      ['*wąskie* gardło', 'узкое место (в работе)', 'a bottleneck'],
      ['w *wąskim* gronie', 'в узком кругу', 'with just a few close people'],
    ]
  ),
  'znajdować się': page(
    [
      'Być w jakimś miejscu. Tak piszą na mapach, tablicach i w przewodnikach.',
      'Быть в каком-то месте. Так пишут на картах, табличках и в путеводителях.',
      'To be in a place. It’s what maps, signs and guidebooks say.',
    ],
    [
      ['gdzie *znajduje się* winda?', 'где находится лифт?', 'where is the lift?'],
      ['*znajdujemy się* tutaj', 'мы находимся здесь', 'we are here'],
      [
        'oferty *znajdują się* na stronie',
        'предложения есть на сайте',
        'the offers are on the website',
      ],
      ['wejście *znajdowało się* z boku', 'вход находился сбоку', 'the entrance was at the side'],
      ['może *znajdować się* obok', 'может находиться рядом', 'it may be next door'],
    ],
    [
      [
        'Najbliższa apteka *znajduje się* dwieście metrów od przychodni.',
        'Ближайшая аптека находится в двухстах метрах от поликлиники.',
        'The nearest chemist’s is two hundred metres from the clinic.',
      ],
      [
        'Biuro rzeczy znalezionych *znajduje się* na pierwszym piętrze. Jeśli ktoś je znajdzie.',
        'Бюро находок находится на втором этаже. Если его кто-нибудь найдёт.',
        'The lost property office is on the first floor. If anybody can find it.',
      ],
      [
        'Dawniej w tym budynku *znajdowała się* szkoła, dlatego krany są tak nisko.',
        'Раньше в этом здании находилась школа, поэтому краны тут так низко.',
        'This building used to be a school, which is why the taps are so low.',
      ],
    ],
    [
      ['*znajdować się* w centrum', 'находиться в центре', 'to be in the centre'],
      [
        '*znajdować się* pod opieką lekarza',
        'находиться под наблюдением врача',
        'to be under a doctor’s care',
      ],
    ],
    [
      'В разговоре хватает jest: gdzie jest winda? Znajduje się – язык табличек. А «я нахожусь дома» – просто jestem w domu.',
      'In conversation jest is enough: gdzie jest winda? Znajduje się belongs on signs. Without się, znajdować means “to find”.',
    ]
  ),
  wieś: page(
    [
      'Mało domów, dużo pól i wszyscy wiedzą, kto do kogo przyjechał.',
      'Домов мало, полей много, и все знают, кто к кому приехал.',
      'Few houses, lots of fields, and everybody knows who has come to see whom.',
    ],
    [
      ['mieszkać na *wsi*', 'жить в деревне', 'to live in the country'],
      ['jechać na *wieś*', 'ехать в деревню', 'to go to the country'],
      ['za *wsią* jest las', 'за деревней лес', 'there’s a forest beyond the village'],
      ['stare *wsie*', 'старые деревни', 'old villages'],
      ['w okolicznych *wsiach*', 'в окрестных деревнях', 'in the villages around here'],
    ],
    [
      [
        'Do naszej *wsi* autobus przyjeżdża dwa razy dziennie, a w sobotę wcale.',
        'В нашу деревню автобус приходит два раза в день, а в субботу его нет совсем.',
        'The bus comes to our village twice a day, and on Saturdays not at all.',
      ],
      [
        'Pan Rudek pojechał na *wieś* po ciszę i trafił na żniwa.',
        'Рудек поехал в деревню за тишиной и попал на уборку урожая.',
        'Rudek went to the country for some quiet and arrived in the middle of the harvest.',
      ],
      [
        'Jajka mam ze *wsi*, od cioci, i każde jest innej wielkości.',
        'Яйца у меня деревенские, от тёти, и все разного размера.',
        'My eggs come from my aunt in the country, and every one is a different size.',
      ],
    ],
    [
      ['dom na *wsi*', 'дом в деревне', 'a house in the country'],
      ['*wieś* nad jeziorem', 'деревня у озера', 'a village by a lake'],
    ],
    [
      'В деревне – na wsi, в деревню – na wieś. С названием иначе: we wsi Zalipie. И слово женского рода: ta wieś.',
      'In the country is na wsi, to the country is na wieś. And the word is feminine: ta wieś.',
    ]
  ),
};
