import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, scene, sort, tiles, type Draft } from '../../author.ts';

/** Both parts of an answer have their natural orders, and any two of them go together. */
const pairs = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => a + ' ' + b));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Słychać: what the ears find out
  [
    easier(
      meaning(
        'Gdzie naprawdę jest Zosia?',
        { context: 'Zosia mówi, że dzwoni z biura. Dziwne, słychać krowy.' },
        'słychać',
        ['W biurze.', 'Na wsi.', 'W tramwaju.'],
        1,
        ['Прислушайся: что это там мычит?', 'Listen to the background. Not many offices moo.'],
        [
          'Słychać krowy – слышно коров. И привычное co słychać? дословно спрашивает «что слышно?». У Зоси слышно отпуск.',
          'Słychać krowy: you can hear cows. The familiar co słychać? literally asks “what can you hear?”. At Zosia’s end, it’s a holiday.',
        ]
      )
    ),
    meaning(
      'Kto powiedział „na zdrowie”?',
      {
        context:
          'W naszym bloku słychać wszystko. Wczoraj kichnąłem i trzy osoby powiedziały „na zdrowie”. Mieszkam sam.',
      },
      'słychać',
      ['Sąsiedzi ze swoich mieszkań.', 'Goście przy szampanie.', 'Rodzina przy obiedzie.'],
      0,
      ['Сколько человек живёт в его квартире?', 'How many people live in his flat?'],
      [
        'Słychać wszystko – слышно всё: стены тонкие, зато соседи заботливые. Na zdrowie говорят и за столом, и тому, кто чихнул.',
        'Słychać wszystko: you can hear everything. The walls are thin, but the neighbours are sweet. And na zdrowie is both “cheers” and “bless you”.',
      ]
    ),
    harder(
      meaning(
        'Dlaczego sąsiedzi z dołu nie śpią?',
        {
          context:
            'Nad nami mieszka starszy pan. Co wieczór słychać, jak zdejmuje but i rzuca go na podłogę. Zawsze tylko jeden. A my do rana czekamy na drugi.',
        },
        'słychać',
        [
          'Starszy pan chodzi całą noc.',
          'Nie mogą znaleźć swojego buta.',
          'Czekają na jeszcze jeden hałas.',
        ],
        2,
        [
          'Сколько ботинок снимает человек перед сном?',
          'How many shoes does a man take off at bedtime?',
        ],
        [
          'Słychać, jak… – слышно, как… Первый ботинок уже упал, и никто не уснёт, пока не упадёт второй. А он давно стоит под кроватью.',
          'Słychać, jak… is “you can hear somebody …ing”. English has a phrase for the rest of the night: waiting for the other shoe to drop.',
        ]
      )
    ),
  ],
  // 2. Słychać in sentences: something, somebody doing something, and nobody at all
  [
    easier(
      tiles(
        [
          'Ночью слышно только холодильник. Он меня зовёт.',
          'At night all you can hear is the fridge. It’s calling me.',
        ],
        pairs(
          [
            'W nocy słychać tylko lodówkę.',
            'W nocy tylko słychać lodówkę.',
            'W nocy tylko lodówkę słychać.',
            'Słychać w nocy tylko lodówkę.',
            'Słychać tylko lodówkę w nocy.',
            'Tylko lodówkę słychać w nocy.',
            'Tylko lodówkę w nocy słychać.',
            'Tylko słychać w nocy lodówkę.',
            'Tylko słychać lodówkę w nocy.',
          ],
          ['Woła mnie.', 'Mnie woła.']
        ),
        'lodówka noc słuchać',
        [
          'Диета началась сегодня утром. А слышно – кого? что?',
          'The diet started this morning. And lodówka needs another ending here.',
        ],
        [
          'После słychać – винительный падеж: lodówkę. До завтрака ещё семь часов, держись.',
          'What you can hear goes into the accusative: lodówkę. Only seven hours till breakfast. Stay strong.',
        ]
      )
    ),
    tiles(
      [
        'Пёс притворяется, что спит, но слышно, как он виляет хвостом.',
        'The dog’s pretending to be asleep, but you can hear him wagging his tail.',
      ],
      [
        'Pies udaje, że śpi, ale słychać, jak macha ogonem.',
        'Pies udaje, że śpi, ale słychać, jak ogonem macha.',
        'Udaje, że śpi, ale słychać, jak pies macha ogonem.',
        'Pies udaje, że śpi, ale, jak słychać, macha ogonem.',
        'Słychać, jak pies macha ogonem, ale udaje, że śpi.',
      ],
      'ogon spać słuchać',
      [
        'Виляет чем? Падеж тот же, что и в русском.',
        'In Polish he wags “with” his tail, so mind the case.',
      ],
      [
        'Udaje, że śpi – «притворяется, что спит», без инфинитива. Дальше słychać, jak… – «слышно, как…»: хвост врать не умеет.',
        'Udaje, że śpi is “he pretends that he’s asleep”, with no infinitive. And Poles wag “with” the tail: machać ogonem. Tails never lie.',
      ]
    ),
    harder(
      tiles(
        [
          'Шефа уже четверть часа не слышно, но никто ему об этом не говорит.',
          'We haven’t been able to hear the boss for a quarter of an hour, but nobody’s telling him.',
        ],
        pairs(
          [
            'Od kwadransa nie słychać szefa,',
            'Od kwadransa szefa nie słychać,',
            'Nie słychać szefa od kwadransa,',
            'Nie słychać od kwadransa szefa,',
            'Szefa nie słychać od kwadransa,',
            'Szefa od kwadransa nie słychać,',
          ],
          [
            'ale nikt mu tego nie mówi.',
            'ale nikt tego mu nie mówi.',
            'ale nikt mu nie mówi tego.',
            'ale nikt nie mówi mu tego.',
            'ale tego nikt mu nie mówi.',
            'ale tego mu nikt nie mówi.',
            'ale mu nikt tego nie mówi.',
            'ale mu tego nikt nie mówi.',
            'ale nie mówi mu tego nikt.',
            'ale tego mu nie mówi nikt.',
            'ale mu tego nie mówi nikt.',
            'ale nikt mu nie mówi.',
          ]
        ),
        'szef kwadrans to',
        [
          'Он забыл включить микрофон и говорит с большим чувством. А после nie следи за падежами.',
          'He’s on mute and in full flow. And watch the cases after nie.',
        ],
        [
          'При отрицании нужен родительный падеж: nikt mu tego nie mówi, а не to. Лучшее совещание года, по общему мнению.',
          'After nie comes the genitive: nikt mu tego nie mówi, not to. Everybody agrees it was the best meeting of the year.',
        ]
      )
    ),
  ],
  // 3. Przepraszam, że: a way in, an offended answer, a show for others
  [
    easier(
      meaning(
        'Po co Kuba dzwoni do mamy?',
        { context: 'Kuba: „Mamo, przepraszam, że dzwonię. Jak się gotuje wodę?”' },
        'przepraszam, że dzwonię',
        ['Żeby przeprosić za kłótnię.', 'Żeby zapytać o radę.', 'Żeby zaprosić ją na obiad.'],
        1,
        [
          'Извинение – только разминка. О чём он спрашивает дальше?',
          'The apology’s just the warm-up. What does he ask next?',
        ],
        [
          'Przepraszam, że dzwonię – «извини, что звоню»: это вежливое начало, а не причина. Причина стоит на плите и не кипит.',
          'Przepraszam, że dzwonię, “sorry for ringing”, is a polite way in, not the reason for the call. The reason’s on the cooker, and it isn’t boiling.',
        ]
      )
    ),
    meaning(
      'Jak się czuje Karolina?',
      {
        lines: [
          ['teodor', 'Nie siadaj tu! Nie stój tam! I niczego nie dotykaj!'],
          ['karolina', 'Przepraszam, że żyję!'],
        ],
      },
      'przepraszam, że żyję',
      ['Czuje się winna.', 'Cieszy się życiem.', 'Jest obrażona.'],
      2,
      ['Представь, каким тоном она это говорит.', 'Imagine her tone of voice.'],
      [
        'Przepraszam, że żyję! – «извините, что живу!». Так отвечают, когда замечаний стало слишком много, и раскаяния тут ровно ноль.',
        'Przepraszam, że żyję! is “Excuse me for living!”. You say it when you’ve been told off once too often, and you aren’t sorry at all.',
      ]
    ),
    harder(
      meaning(
        'Po co kierowca napisał tę kartkę?',
        {
          context:
            'Kartka za wycieraczką: „Przepraszam, że wjechałem w Pana auto. Ludzie patrzą i myślą, że piszę tu swój numer telefonu. Miłego dnia!”',
        },
        'przepraszam, że',
        [
          'Żeby ludzie myśleli, że jest uczciwy.',
          'Żeby zapłacić za naprawę auta.',
          'Żeby właściciel do niego zadzwonił.',
        ],
        0,
        ['Поищи в записке номер телефона.', 'Look for the phone number in the note.'],
        [
          'Przepraszam, że wjechałem… – «извините, что въехал…»: звучит честно. Но номера в записке нет, это спектакль для прохожих.',
          'Przepraszam, że wjechałem… sounds like a decent man. But he’s left no number: the note’s just a show for the passers-by.',
        ]
      )
    ),
  ],
  // 4. Przepraszam, że with a verb: who has done it shows in the ending
  [
    easier(
      tiles(
        ['Извините, что спрашиваю, но вы кто?', 'Sorry to ask, but who are you?'],
        [
          'Przepraszam, że pytam, ale kim pan jest?',
          'Przepraszam, że pytam, ale kim jest pan?',
          'Przepraszam, że pytam, ale pan kim jest?',
          'Przepraszam, że pytam, ale pan jest kim?',
          'Przepraszam, że pytam, kim pan jest?',
          'Przepraszam, że pytam, kim jest pan?',
          'Kim pan jest, przepraszam, że pytam?',
          'Kim jest pan, przepraszam, że pytam?',
        ],
        'pytać kto panem',
        [
          'Незнакомый мужчина сидит у тебя на кухне и доедает твой завтрак. Быть – кем? чем?',
          'There’s a strange man in your kitchen, finishing your breakfast. Which case goes with być?',
        ],
        [
          'Być – кем? – поэтому kim pan jest, а не kto. После że стоит личная форма: pytam. Кофе ему можно не предлагать.',
          'With być, “who” is kim: kim pan jest? And “sorry to ask” is “sorry that I’m asking”: że pytam. Coffee is optional.',
        ]
      )
    ),
    tiles(
      [
        'Извините, что я накричала на вашего пса. Он первый начал!',
        'I’m sorry I shouted at your dog. He started it!',
      ],
      pairs(
        [
          'Przepraszam, że nakrzyczałam na pana psa.',
          'Przepraszam, że na pana psa nakrzyczałam.',
          'Przepraszam, że nakrzyczałam na psa pana.',
          'Przepraszam pana, że nakrzyczałam na psa.',
          'Przepraszam pana, że na psa nakrzyczałam.',
        ],
        ['To on zaczął!', 'On to zaczął!', 'On zaczął!']
      ),
      'psu panu nakrzyczeć',
      [
        'Хозяин пса – сосед. Досталось, впрочем, не ему.',
        'The owner’s a man. It wasn’t him you shouted at, though.',
      ],
      [
        'Nakrzyczeć na kogo? – na psa, винительный падеж, а pana psa – «вашего пса». To on zaczął! – так оправдываются с детского сада.',
        'Nakrzyczeć na, “to shout at”, takes the accusative: pies becomes psa. And To on zaczął! has been the classic defence since nursery school.',
      ]
    ),
    harder(
      tiles(
        [
          'Извините, что так долго не открывал, но я думал, вы перестанете стучать.',
          'I’m sorry it took me so long to open the door, but I thought you’d stop knocking.',
        ],
        pairs(
          [
            'Przepraszam, że tak długo nie otwierałem,',
            'Przepraszam, że nie otwierałem tak długo,',
            'Przepraszam, że tak długo otwierałem,',
            'Przepraszam, że otwierałem tak długo,',
          ],
          [
            'ale myślałem, że pani przestanie pukać.',
            'ale myślałem, że przestanie pani pukać.',
            'ale myślałem, że pani pukać przestanie.',
            'ale myślałem, że przestaniecie pukać.',
            'myślałem, że pani przestanie pukać.',
            'myślałem, że przestanie pani pukać.',
            'myślałem, że przestaniecie pukać.',
          ]
        ),
        'otwierać przestała przestaniecie',
        [
          'На пороге соседка. С какой формой дружит pani?',
          'The visitor’s a woman, so it’s pani. Which form does pani take?',
        ],
        [
          'По-русски «вы перестанете», а с pani – форма «она»: pani przestanie, и дальше инфинитив, pukać. Сначала вежливость, потом честность: порядок правильный.',
          'Pani takes the “she” form, and “you’d stop” is a plain future in Polish: myślałem, że pani przestanie pukać. Manners first, honesty second. Well played.',
        ]
      )
    ),
  ],
  // 5. Ściszyć: neither to switch off nor to stop
  [
    easier(
      meaning(
        'Czego chce żona?',
        {
          lines: [
            ['rudek', 'Żona do męża: „Ścisz telewizor! Kot już śpi”.'],
            ['dzejson', 'A kto ściszy kota, jak zacznie chrapać?'],
          ],
        },
        'ścisz',
        [
          'Żeby telewizor grał ciszej.',
          'Żeby mąż też poszedł spać.',
          'Żeby kot obejrzał z nimi film.',
        ],
        0,
        [
          'Телевизор не только показывает, но и говорит.',
          'A telly doesn’t only show things. It talks as well.',
        ],
        [
          'Ścisz – «сделай потише», родственник слова cisza. Кот спит двадцать часов в сутки, и каждый из них важен.',
          'Ścisz is “turn it down”, a cousin of cisza, “silence”. The cat sleeps twenty hours a day, and every one of them matters.',
        ]
      )
    ),
    meaning(
      'Dlaczego usłyszeli to wszyscy goście?',
      {
        lines: [
          ['szarlotka', 'A skąd młodzi wiedzą, co o nich myślisz?'],
          [
            'karolina',
            'Na weselu DJ ściszył muzykę akurat wtedy, kiedy krzyczałam do siostry: „Daję im rok!”',
          ],
        ],
      },
      'ściszył',
      ['DJ podał jej mikrofon.', 'Nagle zrobiło się ciszej.', 'Siostra im to powtórzyła.'],
      1,
      [
        'Пока музыка гремела, кричать было безопасно.',
        'It was safe to shout as long as the music was loud.',
      ],
      [
        'Ściszył muzykę – сделал музыку потише, и крик услышал весь зал. Молодые женаты уже двадцать лет. Из принципа.',
        'Ściszył muzykę: he turned the music down, and her shout filled the hall. The couple have been married for twenty years now, out of spite.',
      ]
    ),
    harder(
      meaning(
        'Po co na telefonie leżą książki?',
        {
          lines: [
            ['karolina', 'Panie profesorze, czy to alarm?'],
            [
              'professor',
              'Przepraszam państwa, to tylko mój telefon. Nie umiem go ściszyć, więc położyłem na nim trzy encyklopedie.',
            ],
          ],
        },
        'ściszyć',
        ['Żeby nikt go nie zabrał.', 'Żeby nie spadł ze stołu.', 'Żeby nie dzwonił tak głośno.'],
        2,
        ['Телефон звонит прямо посреди лекции.', 'It’s ringing in the middle of his lecture.'],
        [
          'Nie umiem go ściszyć – «не умею сделать его потише». Кнопку профессор не нашёл, зато энциклопедии всегда под рукой.',
          'Nie umiem go ściszyć: “I don’t know how to turn it down”. He never found the button, but there’s always an encyclopaedia to hand.',
        ]
      )
    ),
  ],
  // 6. A polite request and what stands behind it
  [
    easier(
      tiles(
        [
          'Не мог бы ты погасить солнце? Ещё только шесть.',
          'Could you turn the sun off? It’s only six o’clock.',
        ],
        [
          ...pairs(
            ['Mógłbyś zgasić słońce?', 'Mógłbyś słońce zgasić?', 'Słońce mógłbyś zgasić?'],
            [
              'Jest dopiero szósta.',
              'Dopiero jest szósta.',
              'Dopiero szósta jest.',
              'Dopiero szósta.',
            ]
          ),
          ...pairs(
            [
              'Jest dopiero szósta.',
              'Dopiero jest szósta.',
              'Dopiero szósta jest.',
              'Dopiero szósta.',
            ],
            ['Mógłbyś zgasić słońce?', 'Mógłbyś słońce zgasić?']
          ),
        ],
        'mógłby słońca szóstej',
        [
          'Сосед по комнате – жаворонок, и он раздвинул шторы.',
          'Your flatmate’s opened the curtains. He’s a morning person.',
        ],
        [
          'Mógłbyś – «не мог бы ты», подруге – mogłabyś, и никакого nie. Солнце на просьбу пока не ответило.',
          'Mógłbyś is “could you” to a man, mogłabyś to a woman. It’s polite even without proszę. The sun hasn’t replied yet.',
        ]
      )
    ),
    tiles(
      [
        'Не могли бы вы сделать сериал потише? У меня главный герой ещё жив.',
        'Could you turn your series down, please? At my place the main character’s still alive.',
      ],
      pairs(
        [
          'Czy mogłaby pani ściszyć serial?',
          'Czy pani mogłaby ściszyć serial?',
          'Mogłaby pani ściszyć serial?',
          'Pani mogłaby ściszyć serial?',
          'Czy mogłaby pani serial ściszyć?',
          'Czy pani mogłaby serial ściszyć?',
          'Mogłaby pani serial ściszyć?',
          'Pani mogłaby serial ściszyć?',
        ],
        [
          'U mnie główny bohater jeszcze żyje.',
          'U mnie jeszcze żyje główny bohater.',
          'U mnie jeszcze główny bohater żyje.',
          'U mnie główny bohater żyje jeszcze.',
          'U mnie żyje jeszcze główny bohater.',
          'U mnie bohater główny jeszcze żyje.',
          'Główny bohater u mnie jeszcze żyje.',
          'Główny bohater jeszcze u mnie żyje.',
          'Główny bohater jeszcze żyje u mnie.',
          'Jeszcze żyje u mnie główny bohater.',
        ]
      ),
      'mógłby bohatera żyć',
      [
        'Соседка смотрит тот же сериал, но обогнала тебя на три серии.',
        'The woman next door’s watching the same thing, three episodes ahead of you.',
      ],
      [
        'С pani – форма «она»: mogłaby pani. А u mnie – это факт о своей квартире, а не упрёк: спойлеры сквозь стену – тоже шум.',
        'Pani takes the “she” form: mogłaby pani. And u mnie, “at my place”, states a fact and blames nobody. Spoilers are noise, too.',
      ]
    ),
    harder(
      tiles(
        [
          'Не мог бы ты сделать навигатор потише? Мама всё равно скажет тебе, куда ехать.',
          'Could you turn the satnav down? Mum’s going to tell you which way to go anyway.',
        ],
        [
          ...pairs(
            ['Mógłbyś ściszyć nawigację?', 'Mógłbyś nawigację ściszyć?'],
            [
              'Mama i tak ci powie, którędy jechać.',
              'Mama i tak powie ci, którędy jechać.',
              'Mama ci i tak powie, którędy jechać.',
              'Mama powie ci i tak, którędy jechać.',
              'Mama ci powie i tak, którędy jechać.',
              'I tak mama ci powie, którędy jechać.',
              'I tak ci mama powie, którędy jechać.',
              'I tak ci powie mama, którędy jechać.',
              'I tak mama powie ci, którędy jechać.',
              'I tak powie ci mama, którędy jechać.',
              'Mama i tak powie, którędy jechać.',
              'I tak mama powie, którędy jechać.',
              'Którędy jechać, mama i tak ci powie.',
              'Którędy jechać, i tak ci powie mama.',
              'Którędy jechać, i tak ci mama powie.',
            ]
          ),
          'Mama i tak ci powie, którędy jechać. Mógłbyś ściszyć nawigację?',
          'I tak mama ci powie, którędy jechać. Mógłbyś ściszyć nawigację?',
        ],
        'mógłby nawigacja cię',
        [
          'Мама сидит сзади и уже набирает воздух. «Всё равно» – два коротких слова.',
          'Mum’s in the back, taking a deep breath. And “anyway” is two short words here.',
        ],
        [
          'I tak – «всё равно», którędy – «какой дорогой». Навигатор хотя бы не спрашивает, почему ты так редко звонишь.',
          'I tak is “anyway”, and którędy is “which way”. At least the satnav never asks why you don’t ring more often.',
        ]
      )
    ),
  ],
  // 7. Mógłby goes with pan, an infinitive goes with mogliby, and mi stands close to the verb
  [
    easier(
      gap(
        'Czy ___ pan zejść z mojej nogi? Druga jest wolna.',
        ['mogliby', 'mogłaby', 'mógłby'],
        2,
        [
          'В трамвае тесно, и перед тобой один мужчина.',
          'It’s a packed tram, and you’re talking to one man.',
        ],
        [
          'Pan – это форма «он»: mógłby pan, а mogliby – для нескольких людей. Вторую ногу предлагать необязательно.',
          'Pan takes the “he” form: mógłby, not mogłaby or mogliby. There’s no need to offer him the other foot, though.',
        ]
      )
    ),
    gap(
      'Czy mogliby państwo ___ karmić tę małpkę? To mój syn.',
      ['przestać', 'przestali', 'przestaną'],
      0,
      [
        'У клетки собралась толпа с бананами. «Не могли бы вы…» – что сделать?',
        'There’s a whole crowd by the cage, with bananas. “Could you…” what?',
      ],
      [
        'Число и вежливость уже сидят в mogliby państwo, поэтому дальше инфинитив: przestać. Сын, кстати, не против бананов.',
        'Mogliby państwo has done all the grammar already, so an infinitive follows: przestać. The boy, for the record, likes bananas.',
      ]
    ),
    harder(
      sort(
        [
          'Panie doktorze, czy mógłby mi pan przypomnieć, po co przyszedłem?',
          'Panie doktorze, czy mógłby pan mi przypomnieć, po co przyszedłem?',
          'Panie doktorze, czy pan mógłby mi przypomnieć, po co przyszedłem?',
          'Panie doktorze, czy mógłby pan przypomnieć mi, po co przyszedłem?',
          'Panie doktorze, czy pan mógłby przypomnieć mi, po co przyszedłem?',
          'Panie doktorze, czy mógłby mi przypomnieć pan, po co przyszedłem?',
          'Panie doktorze, czy mi pan mógłby przypomnieć, po co przyszedłem?',
          'Panie doktorze, czy mi mógłby pan przypomnieć, po co przyszedłem?',
          'Panie doktorze, czy pan mi mógłby przypomnieć, po co przyszedłem?',
          'Panie doktorze, po co przyszedłem, czy mógłby mi pan przypomnieć?',
          'Panie doktorze, po co przyszedłem, czy mógłby pan mi przypomnieć?',
          'Panie doktorze, po co przyszedłem, czy pan mógłby mi przypomnieć?',
          'Czy mógłby mi pan przypomnieć, panie doktorze, po co przyszedłem?',
          'Czy mógłby pan mi przypomnieć, panie doktorze, po co przyszedłem?',
          'Czy pan mógłby mi przypomnieć, panie doktorze, po co przyszedłem?',
          'Czy mógłby mi pan przypomnieć, po co przyszedłem, panie doktorze?',
          'Czy mógłby pan mi przypomnieć, po co przyszedłem, panie doktorze?',
          'Czy pan mógłby mi przypomnieć, po co przyszedłem, panie doktorze?',
          'Czy mógłby mi pan, panie doktorze, przypomnieć, po co przyszedłem?',
          'Czy mógłby pan, panie doktorze, przypomnieć mi, po co przyszedłem?',
          'Czy pan mógłby, panie doktorze, przypomnieć mi, po co przyszedłem?',
          'Po co przyszedłem, panie doktorze, czy mógłby mi pan przypomnieć?',
          'Po co przyszedłem, panie doktorze, czy mógłby pan mi przypomnieć?',
          'Po co przyszedłem, panie doktorze, czy pan mógłby mi przypomnieć?',
        ],
        [
          'Пациент жалуется на память. А короткое mi не любит стоять в конце.',
          'The patient’s come about his memory. And the short mi doesn’t like coming last.',
        ],
        [
          'Mi обычно встаёт между глаголом и pan: czy mógłby mi pan. Врач, увы, тоже не помнит.',
          'Mi likes to squeeze in between the verb and pan: czy mógłby mi pan. Sadly, the doctor can’t remember either.',
        ]
      )
    ),
  ],
  // 8. Ciszej: not so loud
  [
    easier(
      meaning(
        'Co przeszkadza rybom?',
        { context: 'Dziadek nad jeziorem: „Ciszej, bo ryby uciekną!”' },
        'ciszej',
        ['Zimna woda.', 'Głośna rozmowa.', 'Stara łódka.'],
        1,
        ['О чём всегда просят на рыбалке?', 'What do people always ask for when they’re fishing?'],
        [
          'Ciszej! – «потише!», от cicho. Рыбы слышат прекрасно, просто никогда не комментируют.',
          'Ciszej! is “keep it down!”, from cicho. Fish hear perfectly well. They just never comment.',
        ]
      )
    ),
    meaning(
      'Co robią mama i ciocia, kiedy mówią o mnie?',
      {
        context:
          'Kiedy mama i ciocia nagle zaczynają mówić ciszej, to znaczy, że mówią o mnie. Słyszę wtedy każde słowo.',
      },
      'ciszej',
      ['Rozmawiają w innym języku.', 'Zamykają drzwi na klucz.', 'Nie mówią już tak głośno.'],
      2,
      ['Внутри слова ciszej спряталась cisza.', 'There’s a cisza hiding in ciszej.'],
      [
        'Mówić ciszej – говорить тише. Закон природы: чем тише разговор, тем длиннее уши.',
        'Mówić ciszej is to speak more quietly. It’s a law of nature: the quieter the talk, the longer the ears.',
      ]
    ),
    harder(
      meaning(
        'O co prosi reżyser?',
        {
          listen:
            'Kochani, reżyser chce, żebym w ostatnim akcie umierała ciszej! Ale wtedy publiczność pomyśli, że zasnęłam!',
          actor: 'bociana',
        },
        'ciszej',
        [
          'Żeby Bociana nie śpiewała tak głośno.',
          'Żeby Bociana umarła trochę później.',
          'Żeby Bociana nie spała w teatrze.',
        ],
        0,
        [
          'В опере умирают долго и во весь голос.',
          'In opera, people take ages to die, and they do it at full volume.',
        ],
        [
          'Umierać ciszej – «умирать потише»: сцену никто не отменяет, убавить нужно только громкость. Бочана прощается с жизнью уже девять минут.',
          'Umierać ciszej is “to die more quietly”: the scene stays, only the volume has to go. Bociana’s been saying goodbye for nine minutes.',
        ]
      )
    ),
  ],
  // 9. Ciszej in requests, polite and less so
  [
    easier(
      tiles(
        [
          'Не могла бы ты чуть потише грызть эту морковку?',
          'Could you crunch that carrot a bit more quietly?',
        ],
        [
          'Mogłabyś trochę ciszej gryźć tę marchewkę?',
          'Mogłabyś gryźć tę marchewkę trochę ciszej?',
          'Mogłabyś gryźć trochę ciszej tę marchewkę?',
          'Mogłabyś tę marchewkę gryźć trochę ciszej?',
          'Mogłabyś tę marchewkę trochę ciszej gryźć?',
          'Mogłabyś trochę ciszej tę marchewkę gryźć?',
        ],
        'ta marchewka cisza',
        [
          'Самая грустная сцена фильма, а подруга принесла полезный перекус.',
          'It’s the saddest scene in the film, and your friend’s brought a healthy snack.',
        ],
        [
          'Trochę ciszej – «чуть потише», а грызут кого? что? – tę marchewkę. Попкорн, между прочим, тише.',
          'Trochę ciszej is “a bit more quietly”, and what you crunch goes into the accusative: tę marchewkę. Popcorn, by the way, is quieter.',
        ]
      )
    ),
    tiles(
      [
        'Говори тише, в этом доме даже у батарей есть уши.',
        'Keep your voice down. In this house, even the radiators have ears.',
      ],
      [
        'Mów ciszej, w tym domu nawet kaloryfery mają uszy.',
        'Mów ciszej, w tym domu mają uszy nawet kaloryfery.',
        'Mów ciszej, w tym domu uszy mają nawet kaloryfery.',
        'Mów ciszej, nawet kaloryfery mają w tym domu uszy.',
        'Mów ciszej, nawet kaloryfery w tym domu mają uszy.',
        'Mów ciszej, nawet kaloryfery mają uszy w tym domu.',
        'Mów w tym domu ciszej, nawet kaloryfery mają uszy.',
        'Ciszej mów, w tym domu nawet kaloryfery mają uszy.',
        'W tym domu mów ciszej, nawet kaloryfery mają uszy.',
        'W tym domu nawet kaloryfery mają uszy, mów ciszej.',
        'Nawet kaloryfery mają w tym domu uszy, mów ciszej.',
        'Nawet kaloryfery w tym domu mają uszy, mów ciszej.',
      ],
      'mówisz dom kaloryferów',
      [
        'По-русски уши есть «у кого», а по-польски «кто имеет».',
        'Polish puts it plainly: “speak more quietly”.',
      ],
      [
        'Kaloryfery mają uszy – дословно «батареи имеют уши». Обычно уши есть у стен, ściany mają uszy, но в старом доме трубы разносят разговоры ещё лучше.',
        'Usually it’s the walls that have ears: ściany mają uszy. But in an old house the pipes carry every word, so keep your secrets away from the radiator.',
      ]
    ),
    harder(
      tiles(
        [
          'Не могли бы вы чуть потише перелистывать страницы? Некоторые пытаются здесь спать.',
          'Could you turn the pages a bit more quietly, please? Some of us are trying to sleep here.',
        ],
        pairs(
          pairs(
            ['Czy mógłby pan', 'Czy pan mógłby', 'Mógłby pan', 'Pan mógłby'],
            [
              'trochę ciszej przewracać strony?',
              'trochę ciszej strony przewracać?',
              'przewracać strony trochę ciszej?',
              'przewracać trochę ciszej strony?',
              'strony przewracać trochę ciszej?',
              'strony trochę ciszej przewracać?',
            ]
          ),
          [
            'Niektórzy próbują tu spać.',
            'Niektórzy tu próbują spać.',
            'Niektórzy próbują spać tu.',
            'Tu niektórzy próbują spać.',
          ]
        ),
        'mogłaby stron niektórych',
        [
          'Тихий час в читальном зале. Страницы листает мужчина.',
          'It’s nap time in the reading room, and the reader’s a man.',
        ],
        [
          'Przewracać strony – «перелистывать страницы», а niektórzy – «некоторые». Обычно так говорят о себе.',
          'Przewracać strony is to turn pages. Niektórzy is “some people”, which is what you say when you mean yourself.',
        ]
      )
    ),
  ],
  // 10. Sorry, fact, request: a request that works, only a sorry, only a fact
  [
    easier(
      scene(
        'Co mu powiesz?',
        { context: 'Jest północ, a sąsiad gra na akordeonie. Chcesz spać, ale lubisz sąsiada.' },
        [
          'Proszę natychmiast przestać grać!',
          'Czy mógłby pan grać raczej w dzień?',
          'Pięknie pan gra, proszę grać dalej!',
        ],
        1,
        [
          'Нужны сразу и тишина, и хороший сосед.',
          'You want both: some sleep and a friendly neighbour.',
        ],
        [
          'Czy mógłby pan…? – это просьба. Proszę natychmiast przestać! – уже приказ, хоть и с proszę. А за похвалу сосед сыграет на бис.',
          'Czy mógłby pan…? is a request. Proszę natychmiast przestać! has a “please” in it, but it’s an order. And praise only gets you an encore.',
        ]
      )
    ),
    scene(
      'Czego Dzejson dalej nie wie?',
      {
        lines: [
          ['professor', 'Dobry wieczór. Najmocniej przepraszam, że przeszkadzam!'],
          ['dzejson', 'Spokojna głowa, panie profesorze! Co się stało?'],
          ['professor', 'Nie, nie, już jest późno. Nie będę przeszkadzać. Spokojnej nocy!'],
          ['dzejson', 'Nawzajem! Ale… o co chodziło?'],
        ],
      },
      ['Po co przyszedł profesor.', 'Kto stoi za drzwiami.', 'Czy jest już późno.'],
      0,
      [
        'Что профессор успел сказать, кроме «извините»?',
        'What did he manage to say apart from “sorry”?',
      ],
      [
        'Вежливая жалоба – это извинение, факт и просьба. Профессор справился с первым шагом и ушёл к себе, слушать дальше.',
        'A polite complaint is sorry, fact, request. The professor got as far as sorry, and went back upstairs to listen some more.',
      ]
    ),
    harder(
      scene(
        'Jak długo pan Rudek słyszał imprezę?',
        {
          listen:
            'Dzień dobry, panie Dzejsonie. Słyszałem, że ma pan urodziny. Cały dom słyszał. Od północy do szóstej. Sto lat.',
          actor: 'rudek',
        },
        ['Cztery godziny.', 'Osiem godzin.', 'Sześć godzin.'],
        2,
        [
          'Рудек называет начало и конец праздника. От какого часа он считает?',
          'Rudek gives the start and end of the party. What time does he count from?',
        ],
        [
          'Od północy do szóstej значит «с полуночи до шести». Во всём доме было слышно, как Джейсон празднует день рождения, целых шесть часов.',
          'Od północy do szóstej means “from midnight to six”. The whole building could hear the party for six hours.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'akurat wtedy, kiedy': ['как раз когда', 'just when'],
  alarm: ['сигнализация', 'the alarm'],
  'bo ryby uciekną': ['а то рыбы уплывут', 'or the fish will get away'],
  but: ['ботинок', 'a shoe'],
  'chcesz spać': ['хочешь спать', 'you want to sleep'],
  chrapać: ['храпеть', 'to snore'],
  'co wieczór': ['каждый вечер', 'every evening'],
  'czekamy na drugi': ['ждём второй', 'we wait for the other one'],
  'daję im rok': ['даю им год', 'I give them a year'],
  dj: ['диджей', 'the DJ'],
  'do mamy': ['маме', 'his mum'],
  'do męża': ['мужу', 'to her husband'],
  'do rana': ['до утра', 'till morning'],
  'do siostry': ['сестре', 'to my sister'],
  dom: ['дом', 'house'],
  dotykaj: ['трогай', 'touch'],
  'druga jest wolna': ['вторая свободна', 'the other one’s free'],
  'dzwoni z biura': ['звонит из офиса', 'is calling from the office'],
  encyklopedie: ['энциклопедии', 'encyclopaedias'],
  'gra na akordeonie': ['играет на аккордеоне', 'is playing the accordion'],
  imprezę: ['вечеринку', 'the party'],
  'jak się czuje': ['как себя чувствует', 'how does … feel'],
  'jak się gotuje wodę': ['как кипятят воду', 'how do you boil water'],
  'jest północ': ['полночь', 'it’s midnight'],
  'jest późno': ['поздно', 'it’s late'],
  'już śpi': ['уже спит', 'is already asleep'],
  karmić: ['кормить', 'feed'],
  'każde słowo': ['каждое слово', 'every word'],
  kichnąłem: ['я чихнул', 'I sneezed'],
  krowy: ['коров', 'cows'],
  krzyczałam: ['я кричала', 'I was shouting'],
  'leżą książki': ['лежат книги', 'are the books lying'],
  'lubisz sąsiada': ['сосед тебе нравится', 'you like the neighbour'],
  'ma pan urodziny': ['у вас день рождения', 'it’s your birthday'],
  'młodzi wiedzą': ['молодожёны знают', 'the newlyweds know'],
  'na nim': ['на нём', 'on it'],
  'na telefonie': ['на телефоне', 'on top of the phone'],
  'na weselu': ['на свадьбе', 'at a wedding'],
  'na zdrowie': ['будь здоров; за здоровье', 'bless you; cheers'],
  'nad jeziorem': ['у озера', 'by the lake'],
  'nad nami mieszka': ['над нами живёт', 'above us lives'],
  'najmocniej przepraszam': ['приношу глубочайшие извинения', 'I do apologise'],
  nawzajem: ['взаимно', 'you too'],
  'nie będę przeszkadzać': ['не буду мешать', 'I won’t disturb'],
  'nie stój tam': ['не стой там', 'don’t stand there'],
  niczego: ['ничего', 'anything'],
  'o co chodziło': ['в чём было дело', 'what was it about'],
  'o mnie': ['обо мне', 'about me'],
  'od północy': ['с полуночи', 'from midnight'],
  położyłem: ['я положил', 'I’ve put'],
  pomyśli: ['подумает', 'will think'],
  powiedziały: ['сказали', 'said'],
  'przepraszam państwa': ['прошу прощения', 'I’m sorry, everyone'],
  rybom: ['рыбам', 'the fish'],
  rzuca: ['бросает', 'throws'],
  słyszał: ['слышал', 'heard'],
  'spokojnej nocy': ['спокойной ночи', 'have a peaceful night'],
  'starszy pan': ['пожилой мужчина', 'an elderly man'],
  'swój numer telefonu': ['свой номер телефона', 'my phone number'],
  ścisz: ['сделай потише', 'turn down'],
  ściszy: ['сделает потише', 'will turn down'],
  'tę kartkę': ['эту записку', 'this note'],
  'tę małpkę': ['эту обезьянку', 'this monkey'],
  'to znaczy': ['это значит', 'it means'],
  'trzy osoby': ['три человека', 'three people'],
  umiem: ['умею', 'I know how to'],
  umierała: ['умирала', 'die'],
  'w naszym bloku': ['в нашем доме', 'in our block of flats'],
  'w ostatnim akcie': ['в последнем акте', 'in the last act'],
  'w pana auto': ['в вашу машину', 'into your car'],
  wjechałem: ['въехал', 'I drove'],
  'wszyscy goście': ['все гости', 'all the guests'],
  'z dołu': ['снизу', 'downstairs'],
  'za wycieraczką': ['под дворником машины', 'under a windscreen wiper'],
  zaczynają: ['начинают', 'start'],
  zasnęłam: ['я заснула', 'I’ve fallen asleep'],
  zdejmuje: ['снимает', 'takes off'],
  'zejść z mojej nogi': ['сойти с моей ноги', 'get off my foot'],
  żyję: ['живу', 'I’m alive'],
};
