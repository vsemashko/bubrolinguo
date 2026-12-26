import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Every way to join one piece of each list, in this order. */
const joined = (...lists: string[][]) =>
  lists.reduce((all, list) => all.flatMap((a) => list.map((b) => a + ' ' + b)));
/** Two sentences that may stand in either order. */
const either = (first: string[], second: string[]) => [
  ...joined(first, second),
  ...joined(second, first),
];
/** The same three animals, whichever comes first. */
const animals = [
  'koniem, lwem i dinozaurem',
  'koniem, dinozaurem i lwem',
  'lwem, koniem i dinozaurem',
  'lwem, dinozaurem i koniem',
  'dinozaurem, koniem i lwem',
  'dinozaurem, lwem i koniem',
];
/** “But I thought…”, said by a woman and by a man. */
const thought = [
  'A ja myślałam, że',
  'A ja myślałem, że',
  'Ale ja myślałam, że',
  'Ale ja myślałem, że',
  'Ale myślałam, że',
  'Ale myślałem, że',
  'Myślałam, że',
  'Myślałem, że',
];

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Whose turn it is, and what comes with it.
  [
    easier(
      tiles(
        [
          'Наконец-то наша очередь! Кошелёк ведь у тебя?',
          'Our turn at last! You’ve got the wallet, right?',
        ],
        either(
          ['Nareszcie nasza kolej!', 'Nasza kolej nareszcie!'],
          ['Masz portfel, prawda?', 'Portfel masz, prawda?']
        ),
        'nasze portfelem mieć',
        [
          'Kolej – женского рода. А «у тебя есть» по-польски – «ты имеешь».',
          'Kolej is feminine, and that decides which “our” you need.',
        ],
        [
          'Nasza kolej – наша очередь. Prawda? в конце – то же, что «да?» или «ведь». После сорока минут у кассы отвечать «нет» не советуем.',
          'Nasza kolej: our turn. At the end, prawda? is “right?”. After forty minutes in a queue, “no” isn’t a good answer.',
        ]
      )
    ),
    tiles(
      [
        'Я уже была лошадью, львом и динозавром. Теперь твоя очередь!',
        'I’ve already been a horse, a lion and a dinosaur. Now it’s your turn!',
      ],
      either(
        [
          ...joined(
            ['Ja już byłam', 'Ja byłam już', 'Już byłam', 'Byłam już'],
            animals.map((three) => three + '.')
          ),
          ...joined(['Ja'], animals, ['już byłam.']),
          ...joined(['Ja już'], animals, ['byłam.']),
        ],
        ['Teraz twoja kolej!', 'Twoja kolej teraz!', 'Twoja teraz kolej!', 'Twoja kolej!']
      ),
      'koń lew twój',
      [
        'После byłam все три зверя стоят в одном и том же падеже.',
        'After byłam all three animals need the same case.',
      ],
      [
        'Być kim? – koniem, lwem, dinozaurem: творительный падеж, как и по-русски. Ребёнок полон сил и ждёт второго актёра.',
        'Być takes the instrumental: koniem, lwem, dinozaurem. The child’s wide awake and waiting for the next actor.',
      ]
    ),
    harder(
      tiles(
        [
          'Ни у кого не хватает смелости сказать шефу, что сегодня его очередь варить кофе.',
          'Nobody has the courage to tell the boss that it’s his turn to make the coffee today.',
        ],
        joined(
          [
            'Nikt nie ma odwagi powiedzieć szefowi,',
            'Nikt nie ma odwagi szefowi powiedzieć,',
            'Nikt szefowi nie ma odwagi powiedzieć,',
            'Szefowi nikt nie ma odwagi powiedzieć,',
          ],
          [
            'że dziś jego kolej robić kawę.',
            'że dziś jego kolej kawę robić.',
            'że jego dziś kolej robić kawę.',
            'że jego dziś kolej kawę robić.',
            'że jego kolej dziś robić kawę.',
            'że jego kolej dziś kawę robić.',
            'że jego kolej robić dziś kawę.',
            'że jego kolej robić kawę dziś.',
            'że jego kolej kawę dziś robić.',
          ]
        ),
        'szefem odwaga kolei',
        [
          'После nikt глагол тоже с отрицанием, а то, чего нет, – в родительном падеже.',
          'After nikt the verb needs its own nie, and what’s missing goes into the genitive.',
        ],
        [
          'Mieć odwagę, но nikt nie ma odwagi: отрицание меняет падеж. Кофе в итоге сварит тот, кто решится сказать.',
          'Mieć odwagę, but nikt nie ma odwagi: the negative changes the case. Whoever does tell him will end up making the coffee.',
        ]
      )
    ),
  ],
  // 2. By turns.
  [
    easier(
      gap(
        'Sąsiad i jego pies śpiewają na ___. Od rana.',
        ['zmiana', 'zmianę', 'zmianą'],
        1,
        [
          'Дуэт на весь подъезд. Какой падеж после na?',
          'A duet for the whole building. Which case comes after na?',
        ],
        [
          'Na zmianę – по очереди: то сосед, то пёс. Это выражение никогда не меняется. Кто из двоих лучше попадает в ноты, дом ещё решает.',
          'Na zmianę, “by turns”: first the neighbour, then the dog. The phrase never changes. The house is still deciding which of them can hold a tune.',
        ]
      )
    ),
    gap(
      'Na wywiadówki chodzimy z żoną na ___: raz wstydzę się ja, raz ona.',
      ['zapas', 'pamięć', 'zmianę'],
      2,
      [
        'Три выражения с na. Ответ – после двоеточия.',
        'Three phrases with na. The answer is after the colon.',
      ],
      [
        'Raz ja, raz ona – то я, то она: na zmianę, по очереди. Na zapas – впрок, na pamięć – наизусть: так они уже знают речь классной руководительницы.',
        'Raz ja, raz ona, now me, now her: that’s na zmianę. Na zapas is “in advance”. Na pamięć is “by heart”, which is how they know the teacher’s speech by now.',
      ]
    ),
    harder(
      gap(
        'Kolejarze i kierowcy autobusów strajkują ___, więc do pracy zawsze można jakoś dojechać. Niestety.',
        ['na zmianę', 'naraz', 'na zapas'],
        0,
        [
          'До работы можно добраться всегда. Сколько же забастовок идёт одновременно?',
          'You can always get to work. So how many strikes are on at any one time?',
        ],
        [
          'Na zmianę – по очереди: поезда стоят – автобусы ходят, и наоборот. Naraz – все сразу, тогда получился бы выходной. А na zapas – впрок.',
          'Na zmianę: when the trains are on strike, the buses run, and the other way round. Naraz is “all at once”, and that would mean a day off. Na zapas is “in advance”.',
        ]
      )
    ),
  ],
  // 3. Reminding somebody of a deal.
  [
    easier(
      tiles(
        [
          'Мы же договаривались, что ты будишь меня поцелуем!',
          'We agreed you’d wake me with a kiss!',
        ],
        [
          'Umawialiśmy się, że budzisz mnie pocałunkiem!',
          'Umawialiśmy się, że mnie budzisz pocałunkiem!',
          'Umawialiśmy się, że mnie pocałunkiem budzisz!',
          'Umawialiśmy się, że pocałunkiem mnie budzisz!',
          'Umawialiśmy się, że pocałunkiem budzisz mnie!',
          'Umawialiśmy się, że budzisz pocałunkiem mnie!',
        ],
        'pocałunek mną budzić',
        [
          'Поцелуй здесь – инструмент, совсем как молоток.',
          'Here a kiss is a tool, just like a hammer. No preposition, only an ending.',
        ],
        [
          'Чем? – pocałunkiem, творительный падеж. После że – настоящее время: уговор действует каждое утро. Сегодня был пылесос.',
          'Pocałunkiem is instrumental, with no word for “with”. The present after że means that the deal is for every morning. Today it was the vacuum cleaner.',
        ]
      )
    ),
    tiles(
      [
        'Мы договаривались, что сериал смотрим вместе, а ты уже знаешь концовку!',
        'We agreed we’d watch the series together, and you already know the ending!',
      ],
      joined(
        ['Umawialiśmy się, że'],
        [
          'serial oglądamy razem,',
          'oglądamy serial razem,',
          'oglądamy razem serial,',
          'razem oglądamy serial,',
          'serial razem oglądamy,',
          'razem serial oglądamy,',
        ],
        [
          'a ty już znasz zakończenie!',
          'a ty znasz już zakończenie!',
          'a ty już zakończenie znasz!',
          'a ty zakończenie już znasz!',
          'a zakończenie ty już znasz!',
          'a już znasz zakończenie!',
          'a znasz już zakończenie!',
          'a zakończenie już znasz!',
        ]
      ),
      'serialem znać zakończeniem',
      [
        'Смотрим что? Знаешь что? Падеж один и тот же, и он совпадает со словарной формой.',
        'What you watch and what you know: same case, and here it looks just like the dictionary form.',
      ],
      [
        'Umawialiśmy się, że oglądamy razem: настоящее время, ведь уговор был на каждый вечер. Главная улика – тёплый ноутбук под одеялом.',
        'Umawialiśmy się, że oglądamy razem: the present after że, because the deal was for every evening. The main evidence is a warm laptop under the duvet.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы договаривались, что мама не узнает о татуировке, так почему она звонит?',
          'We agreed Mum wouldn’t find out about the tattoo, so why is she calling?',
        ],
        joined(
          ['Umawiałyśmy się,'],
          [
            'że mama się nie dowie o tatuażu,',
            'że mama nie dowie się o tatuażu,',
            'że mama się o tatuażu nie dowie,',
            'że mama o tatuażu się nie dowie,',
            'że mama o tatuażu nie dowie się,',
            'że się mama nie dowie o tatuażu,',
            'że się mama o tatuażu nie dowie,',
            'że nie dowie się mama o tatuażu,',
            'że nie dowie się o tatuażu mama,',
            'że o tatuażu mama się nie dowie,',
            'że o tatuażu mama nie dowie się,',
            'że o tatuażu się mama nie dowie,',
            'że o tatuażu się nie dowie mama,',
            'że o tatuażu nie dowie się mama,',
          ],
          ['więc dlaczego dzwoni?', 'dlaczego więc dzwoni?']
        ),
        'mamą tatuaż dowiedzieć',
        [
          'Узнать о чём-то – глагол с się. А какой падеж после o?',
          'Finding out takes się in Polish. And which case comes after o?',
        ],
        [
          'Dowiedzieć się o czym? – o tatuażu, местный падеж. Umawiałyśmy się говорят одни женщины, здесь – две сестры. Мамы узнают всё, вопрос только в том, когда.',
          'Dowiedzieć się o takes the locative: o tatuażu. Umawiałyśmy się is for women only, here two sisters. Mums always find out. It’s only a matter of when.',
        ]
      )
    ),
  ],
  // 4. A message: who did it, and in whose place?
  [
    easier(
      scene(
        'Kto ma teraz dyżur w sklepie?',
        {
          lines: [
            [
              'karolina',
              'Kartka na drzwiach sklepu: „Zaraz wracam. Sklepu pilnuje za mnie żółw. Proszę się nie spieszyć”.',
            ],
            ['teodor', 'Czekamy już kwadrans, a on dopiero idzie do drzwi!'],
          ],
        },
        ['Sprzedawca z żółwiem.', 'Sam sprzedawca.', 'Żółw bez sprzedawcy.'],
        2,
        ['Кто оставил записку, а кто его заменяет?', 'Who wrote the note and who is standing in?'],
        [
          'Sklepu pilnuje za mnie żółw значит «вместо меня за магазином присматривает черепаха». Продавец обещает скоро вернуться.',
          'Sklepu pilnuje za mnie żółw means “the tortoise is minding the shop for me”. The shopkeeper says he’ll be back soon.',
        ]
      )
    ),
    scene(
      'Dlaczego Ania się przestraszyła?',
      {
        lines: [
          ['karolina', 'Ania już szukała adwokata! Co jej odpisał Tomek?'],
          [
            'teodor',
            'Aniu, spokojnie! Telefon znowu pisał za mnie. Nie siedzę w więzieniu, tylko w Wiedniu. Wracam w czwartek. Tomek',
          ],
        ],
      },
      [
        'Telefon zmienił jedno słowo.',
        'Tomek nie odbierał telefonu.',
        'Tomek trafił do więzienia.',
      ],
      0,
      ['Прочитай вслух: w więzieniu, w Wiedniu.', 'Say it aloud: w więzieniu, w Wiedniu.'],
      [
        'Telefon pisał za mnie – телефон сам подставлял слова за меня. Хотел помочь и отправил Томека не в Вену, а за решётку.',
        'Telefon pisał za mnie: the phone was finishing the words for me. It meant well, and sent Tomek not to Vienna but behind bars.',
      ]
    ),
    harder(
      scene(
        'Czego autor chyba nie zrobił przed urlopem?',
        {
          lines: [
            [
              'szarlotka',
              'Automatyczna odpowiedź: „Do piątku jestem na urlopie. Na pilne maile odpisuje za mnie Marek Nowak. Jeśli pan Marek jeszcze o tym nie wie, proszę mu powiedzieć”.',
            ],
            ['dzejson', 'A pan Marek przed chwilą pytał, czemu wszyscy do niego piszą!'],
          ],
        },
        ['Nie napisał, do kiedy go nie ma.', 'Nie uprzedził Marka.', 'Nie podał nazwiska Marka.'],
        1,
        ['Что выдаёт последняя фраза?', 'What does the last sentence give away?'],
        [
          'Odpisuje za mnie – отвечает вместо меня. Вот только сам Марек, похоже, не в курсе: uprzedzić – предупредить. Приятного отпуска!',
          'Odpisuje za mnie: he’s answering in my place. Except that Marek doesn’t seem to know yet. Uprzedzić is to tell somebody in advance. Enjoy the beach!',
        ]
      )
    ),
  ],
  // 5. The word for a turn, in one’s own sentence.
  [
    easier(
      translate(
        ['Почему всегда моя очередь?', 'Why is it always my turn?'],
        joined(
          ['Dlaczego', 'Czemu'],
          [
            'zawsze moja kolej',
            'zawsze jest moja kolej',
            'jest zawsze moja kolej',
            'to zawsze moja kolej',
            'to zawsze jest moja kolej',
            'to jest zawsze moja kolej',
            'zawsze to moja kolej',
            'ciągle moja kolej',
            'ciągle jest moja kolej',
            'zawsze kolej na mnie',
            'zawsze jest kolej na mnie',
            'to zawsze kolej na mnie',
            'zawsze wypada moja kolej',
            'zawsze wypada na mnie',
            'zawsze ja',
            'to zawsze ja',
          ]
        ),
        [
          'Слово короче, чем kolejka, и женского рода, даже когда жалуется мужчина.',
          'You need a shorter word than kolejka. It’s feminine, even if the one complaining is a man.',
        ],
        [
          'Dlaczego zawsze moja kolej? Глагол не обязателен, как и в teraz moja kolej. Этот вопрос чаще всего слышит раковина с посудой.',
          'Dlaczego zawsze moja kolej? needs no verb, just like teraz moja kolej. It’s a question mostly put to a sink full of dishes.',
        ]
      )
    ),
    translate(
      ['Тихо, теперь моя очередь жаловаться!', 'Quiet, now it’s my turn to complain!'],
      joined(
        ['Cicho,', 'Cisza,', 'Bądź cicho,', 'Bądźcie cicho,'],
        [
          ...joined(
            [
              'teraz moja kolej',
              'teraz jest moja kolej',
              'teraz to moja kolej',
              'to teraz moja kolej',
              'moja kolej',
              'moja kolej teraz',
              'teraz moja kolej, żeby',
              'teraz jest moja kolej, żeby',
              'moja kolej, żeby',
              'teraz kolej na mnie, żeby',
            ],
            [
              'narzekać',
              'ponarzekać',
              'marudzić',
              'pomarudzić',
              'się skarżyć',
              'skarżyć się',
              'się poskarżyć',
              'poskarżyć się',
              'się żalić',
              'żalić się',
              'się pożalić',
              'pożalić się',
            ]
          ),
          ...joined(
            ['teraz moja kolej na', 'teraz jest moja kolej na', 'moja kolej na'],
            ['narzekanie', 'marudzenie', 'skargi']
          ),
          'teraz ja narzekam',
          'teraz to ja narzekam',
          'teraz ja ponarzekam',
          'teraz ja sobie ponarzekam',
          'teraz ja będę narzekać',
          'teraz to ja będę narzekać',
          'teraz ja marudzę',
        ]
      ),
      [
        'Жаловаться на жизнь – глагол на na- и без się.',
        'The verb for a good moan starts with na- and has no się.',
      ],
      [
        'Moja kolej narzekać: после kolej инфинитив. Можно и moja kolej na narzekanie. Настоящие друзья жалуются na zmianę.',
        'After moja kolej comes an infinitive: moja kolej narzekać. Moja kolej na narzekanie works too. Good friends do it na zmianę.',
      ]
    ),
    harder(
      translate(
        [
          'А я думала, что сегодня твоя очередь забирать ребёнка из садика!',
          'But I thought it was your turn to pick up our kid from nursery today!',
        ],
        [
          ...joined(
            thought,
            [
              'dziś twoja kolej',
              'dzisiaj twoja kolej',
              'dziś jest twoja kolej',
              'dzisiaj jest twoja kolej',
              'to dziś twoja kolej',
              'to dzisiaj twoja kolej',
              'twoja kolej dziś',
              'twoja kolej dzisiaj',
            ],
            [
              'odebrać dziecko z przedszkola',
              'odbierać dziecko z przedszkola',
              'zabrać dziecko z przedszkola',
              'zabierać dziecko z przedszkola',
              'odebrać nasze dziecko z przedszkola',
              'odebrać małego z przedszkola',
              'odebrać małą z przedszkola',
              'odebrać dziecko ze żłobka',
              'żeby odebrać dziecko z przedszkola',
              'żeby zabrać dziecko z przedszkola',
              'na odebranie dziecka z przedszkola',
              'na odbieranie dziecka z przedszkola',
              'iść po dziecko do przedszkola',
              'jechać po dziecko do przedszkola',
            ]
          ),
          ...joined(
            thought,
            ['twoja kolej', 'to twoja kolej', 'jest twoja kolej'],
            ['odebrać dziecko z przedszkola', 'odbierać dziecko z przedszkola'],
            ['dziś', 'dzisiaj']
          ),
          ...joined(
            thought,
            [
              'dziś ty',
              'dzisiaj ty',
              'dziś to ty',
              'dzisiaj to ty',
              'to ty dziś',
              'to ty dzisiaj',
              'ty dziś',
              'ty dzisiaj',
            ],
            [
              'odbierasz dziecko',
              'odbierasz małego',
              'odbierasz małą',
              'odbierzesz dziecko',
              'zabierasz dziecko',
            ],
            ['z przedszkola']
          ),
        ],
        [
          'Садик – это то, что «перед школой», а забирают ребёнка тем же глаголом, что и посылку.',
          'A nursery is “before-school” in one word, and you collect a child with the same verb as a parcel.',
        ],
        [
          'Odebrać kogo? skąd? – dziecko z przedszkola. Ребёнок тем временем учит воспитательницу играть в покер.',
          'Myślałam, że dziś twoja kolej: Polish needs no “was” here. Meanwhile the child is teaching the staff to play poker.',
        ]
      )
    ),
  ],
  // 6. Swapping.
  [
    easier(
      tiles(
        [
          'Кажется, мы поменялись куртками. Эта лает!',
          'I think we’ve swapped jackets. This one’s barking!',
        ],
        either(
          [
            'Chyba zamieniliśmy się kurtkami.',
            'Chyba się zamieniliśmy kurtkami.',
            'Chyba się kurtkami zamieniliśmy.',
            'Chyba kurtkami się zamieniliśmy.',
            'Chyba kurtkami zamieniliśmy się.',
            'Zamieniliśmy się chyba kurtkami.',
            'Zamieniliśmy się kurtkami chyba.',
            'Kurtkami się chyba zamieniliśmy.',
            'Kurtkami chyba się zamieniliśmy.',
          ],
          ['Ta szczeka!']
        ),
        'zmieniliśmy kurtkach szczekać',
        [
          'Поменяться чем? Всего одна буква отделяет этот глагол от «измениться».',
          'Swapped what? And one little letter keeps this verb apart from “we’ve changed”.',
        ],
        [
          'Zamienić się czym? – kurtkami. Zmienić się – стать другим, а здесь другой стала только куртка. В кармане, судя по звуку, чихуахуа.',
          'Zamienić się takes the instrumental: kurtkami. Zmienić się is to become different. By the sound of it, there’s a chihuahua in the pocket.',
        ]
      )
    ),
    tiles(
      [
        'Я поменялся с братом велосипедами и теперь знаю, почему он так похудел.',
        'I’ve swapped bikes with my brother, and now I know why he’s lost so much weight.',
      ],
      joined(
        [
          'Zamieniłem się z bratem rowerami',
          'Zamieniłem się rowerami z bratem',
          'Z bratem zamieniłem się rowerami',
          'Z bratem się zamieniłem rowerami',
          'Rowerami zamieniłem się z bratem',
          'Rowerami się zamieniłem z bratem',
        ],
        ['i już wiem, dlaczego tak schudł.', 'i wiem już, dlaczego tak schudł.']
      ),
      'zmieniłem rowerach bratu',
      [
        'Меняются с кем-то и чем-то: падеж один и тот же, а предлог нужен только раз.',
        'You swap with somebody, and what you swap takes the same case, but no preposition.',
      ],
      [
        'Zamienić się z bratem, но просто rowerami, без z. Już wiem – «теперь знаю». Этот велосипед весит как холодильник и тормозит, когда сам захочет.',
        'Zamienić się z bratem, but simply rowerami. Już wiem is “now I know”. That bike weighs as much as a fridge and brakes whenever it feels like it.',
      ]
    ),
    harder(
      tiles(
        [
          'Коллега хочет поменяться со мной дежурствами, но как-то странно улыбается.',
          'A colleague wants to swap shifts with me, but he’s smiling in an odd sort of way.',
        ],
        joined(
          [
            'Kolega chce się ze mną zamienić dyżurami,',
            'Kolega chce się zamienić ze mną dyżurami,',
            'Kolega chce się zamienić dyżurami ze mną,',
            'Kolega chce się dyżurami zamienić ze mną,',
            'Kolega chce się ze mną dyżurami zamienić,',
            'Kolega chce się dyżurami ze mną zamienić,',
            'Kolega chce zamienić się ze mną dyżurami,',
            'Kolega chce zamienić się dyżurami ze mną,',
            'Kolega chce ze mną zamienić się dyżurami,',
            'Kolega chce ze mną się zamienić dyżurami,',
            'Kolega się chce ze mną zamienić dyżurami,',
            'Kolega się chce zamienić ze mną dyżurami,',
            'Kolega się ze mną chce zamienić dyżurami,',
            'Kolega ze mną chce się zamienić dyżurami,',
          ],
          [
            'ale jakoś dziwnie się uśmiecha.',
            'ale jakoś się dziwnie uśmiecha.',
            'ale się jakoś dziwnie uśmiecha.',
            'ale się dziwnie jakoś uśmiecha.',
            'ale dziwnie się jakoś uśmiecha.',
            'ale dziwnie jakoś się uśmiecha.',
            'ale jakoś dziwnie uśmiecha się.',
            'ale uśmiecha się jakoś dziwnie.',
            'ale uśmiecha się dziwnie jakoś.',
            'ale się uśmiecha jakoś dziwnie.',
            'ale jakoś uśmiecha się dziwnie.',
            'ale jakoś się uśmiecha dziwnie.',
          ]
        ),
        'mnie dyżurach dziwny',
        [
          'Рядом с двумя глаголами się любит встать поближе к первому.',
          'With two verbs, się likes to come early.',
        ],
        [
          'Zamienić się z kim? ze mną, czym? dyżurami: оба раза творительный. Прежде чем соглашаться, загляни в календарь.',
          'Zamienić się takes the instrumental twice: ze mną, dyżurami. Jakoś dziwnie: in an odd sort of way. Check the calendar before you say yes.',
        ]
      )
    ),
  ],
  // 7. By ear: a stand-in, a deal and an evening off.
  [
    easier(
      scene(
        'Kiedy był dziś program?',
        {
          listen:
            'Halo, studio? Tu Karolina. Zaspałam! Program poprowadzi za mnie Szarlotka. Co? Już poprowadziła? O czwartej rano?',
          actor: 'karolina',
        },
        ['Jak zawsze w południe.', 'Bardzo wcześnie rano.', 'Jeszcze go nie było.'],
        1,
        [
          'Дослушай до последнего вопроса Каролины.',
          'Listen right up to Karolina’s last question.',
        ],
        [
          'Poprowadzi za mnie – проведёт вместо меня. Но Шарлотка уже провела: poprowadziła. В четыре утра её слушали два пекаря и один таксист.',
          'Poprowadzi za mnie: she’ll present it in my place. But Szarlotka already has: poprowadziła. Her audience at 4 a.m. was two bakers and a taxi driver.',
        ]
      )
    ),
    scene(
      'Kto dziś wygrał?',
      {
        listen:
          'Dzień dobry, tu Żubrowski. Umówiliśmy się z panem Rudkiem, że w szachy wygrywamy na zmianę. Dziś moja kolej, ale pan Rudek chyba zapomniał. Właśnie powiedział „szach i mat”.',
        actor: 'professor',
      },
      ['Pan Rudek.', 'Profesor.', 'Nikt, był remis.'],
      0,
      [
        'Чья была очередь выигрывать и кто сказал последнее слово?',
        'Whose turn was it to win, and who had the last word?',
      ],
      [
        'Wygrywamy na zmianę – выигрываем по очереди. Сегодня очередь профессора, moja kolej, но мат объявил Рудек. Уговор уговором, а шахматы шахматами.',
        'Wygrywamy na zmianę: we win by turns. Today was the professor’s turn, moja kolej, but Rudek said “checkmate”. A deal is a deal, and chess is chess.',
      ]
    ),
    harder(
      scene(
        'Co się stanie w piątek?',
        {
          listen:
            'Kochani, Violetta i ja śpiewamy na zmianę: ona w piątek, a ja w sobotę. Spokojnie, w piątek też przyjdę! Usiądę w pierwszym rzędzie i będę śpiewać trochę ciszej.',
          actor: 'bociana',
        },
        [
          'Violetta zaśpiewa zupełnie sama.',
          'Bociana zaśpiewa za Violettę.',
          'Publiczność usłyszy dwa głosy.',
        ],
        2,
        [
          'Где Бочана будет в пятницу и чем она там займётся?',
          'Where will Bociana be on Friday, and what will she be doing there?',
        ],
        [
          'На сцене в пятницу одна Виолетта, но в первом ряду поёт Бочана. Ciszej – это «тише», а не «молча».',
          'On Friday Violetta’s alone on stage, but Bociana will be singing in the front row. Ciszej is “more quietly”, not “in silence”.',
        ]
      )
    ),
  ],
  // 8. In the queue: kolej, and once kolejka as well.
  [
    easier(
      tiles(
        [
          'Очередь хомяка, уберите, пожалуйста, кота!',
          'It’s the hamster’s turn, please take your cat away!',
        ],
        [
          ...joined(
            ['Kolej na chomika,', 'Kolej chomika,', 'Na chomika kolej,'],
            ['proszę zabrać kota!', 'proszę kota zabrać!', 'kota proszę zabrać!']
          ),
          ...joined(
            ['Proszę zabrać kota,', 'Proszę kota zabrać,', 'Kota proszę zabrać,'],
            ['kolej na chomika!', 'kolej chomika!']
          ),
        ],
        'chomikiem kot zabrał',
        [
          'Приёмная ветеринара. Kolej на кого-то – с винительным падежом.',
          'A vet’s waiting room. It’s kolej na somebody, in the accusative.',
        ],
        [
          'Kolej na kogo? – na chomika. Proszę zabrać – вежливая просьба: proszę и инфинитив. У ветеринара важна не только очередь, но и пищевая цепочка.',
          'Kolej na takes the accusative: na chomika. Proszę with an infinitive makes a polite request. At the vet’s there’s a queue, and there’s a food chain.',
        ]
      )
    ),
    tiles(
      [
        'На совещании каждый ждёт своей очереди, чтобы сказать то же самое.',
        'In the meeting everyone’s waiting for their turn to say the same thing.',
      ],
      [
        ...joined(
          [
            'Na zebraniu każdy czeka na swoją kolej,',
            'Na zebraniu czeka każdy na swoją kolej,',
            'Na zebraniu każdy na swoją kolej czeka,',
            'Na zebraniu czeka na swoją kolej każdy,',
            'Na zebraniu na swoją kolej czeka każdy,',
            'Na zebraniu na swoją kolej każdy czeka,',
            'Na swoją kolej na zebraniu czeka każdy,',
            'Na swoją kolej czeka na zebraniu każdy,',
            'Każdy na zebraniu czeka na swoją kolej,',
            'Każdy czeka na zebraniu na swoją kolej,',
            'Każdy czeka na swoją kolej na zebraniu,',
          ],
          ['żeby powiedzieć to samo.', 'żeby to samo powiedzieć.']
        ),
        ...joined(
          ['Żeby powiedzieć to samo,', 'Żeby to samo powiedzieć,'],
          ['każdy na zebraniu czeka na swoją kolej.', 'na zebraniu każdy czeka na swoją kolej.']
        ),
      ],
      'swojej zebranie tym',
      [
        'Поляки ждут «на» что-то. Какой тогда падеж у «своей очереди»?',
        'In Polish you wait “on” your turn. Which form of “own” goes with it?',
      ],
      [
        'Czekać na co? – na swoją kolej. «Чтобы сказать» – żeby powiedzieć. Итог совещания: нужно ещё одно.',
        'Czekać na takes the accusative: na swoją kolej. Żeby with an infinitive is “in order to”. The outcome of the meeting: we need another meeting.',
      ]
    ),
    harder(
      tiles(
        [
          'Этой женщине только спросить, но вся очередь прекрасно знает, чья сейчас очередь.',
          'That lady only wants to ask something, but the whole queue knows perfectly well whose turn it is now.',
        ],
        joined(
          [
            'Ta pani chce tylko zapytać,',
            'Ta pani tylko chce zapytać,',
            'Ta pani chce zapytać tylko,',
            'Ta pani tylko zapytać chce,',
            'Ta pani zapytać chce tylko,',
            'Ta pani zapytać tylko chce,',
          ],
          [
            'ale cała kolejka doskonale wie,',
            'ale cała kolejka wie doskonale,',
            'ale doskonale wie cała kolejka,',
            'ale wie doskonale cała kolejka,',
            'ale kolejka cała doskonale wie,',
          ],
          ['czyja teraz kolej.', 'czyja kolej teraz.', 'czyja kolej.']
        ),
        'czyj kolejką doskonały',
        [
          'По-русски «очередь» здесь дважды, а по-польски это два разных слова.',
          'A line of people and somebody’s turn: two words that look alike in Polish.',
        ],
        [
          'Kolejka – люди друг за другом, kolej – чей-то черёд. А cała kolej – это уже вся железная дорога.',
          'A kolejka is a line of people, a kolej is a turn. Mix them up, and cała kolej is the entire railway.',
        ]
      )
    ),
  ],
  // 9. Settling who does what.
  [
    easier(
      write(
        [
          'Каролина едет в поезде спиной вперёд и грустит. Предложи ей поменяться местами.',
          'Karolina’s on a train, facing backwards and feeling sad. Offer to swap seats with her.',
        ],
        'Zamieńmy się miejscami! Ja lubię jechać tyłem.',
        'Offer to swap seats with Karolina, who is sitting on a train with her back to the direction of travel. One short sentence is enough.',
        [
          'Хватит одной фразы. «Места» – в творительном падеже, а в глаголе не потеряй букву a.',
          'One sentence will do. Seats go in the instrumental, and mind the a in the verb.',
        ],
        [
          'Zamieńmy się miejscami – давай поменяемся местами. Теперь у Каролины всё впереди, а у тебя всё позади.',
          'Zamieńmy się miejscami: let’s swap seats. Now Karolina has it all ahead of her, and you’ve put it all behind you.',
        ],
        [['karolina', 'Siedzę tyłem do kierunku jazdy. Widzę tylko to, co już było!']]
      )
    ),
    write(
      [
        'Завтра ты уезжаешь на две недели. Попроси Теодора полить кактус за тебя и предложи что-нибудь взамен.',
        'Tomorrow you’re off for two weeks. Ask Teodor to water the cactus for you, and offer him something in return.',
      ],
      'Teodorze, jutro wyjeżdżam na dwa tygodnie. Podlejesz za mnie kaktusa? Przywiozę ci nową linijkę!',
      'Tell Teodor that the learner is going away for two weeks, ask him to water the cactus in the learner’s place, and offer him something in return. Two or three short sentences are enough.',
      [
        '«За меня» требует винительного падежа. А потом скажи, что привезёшь или сделаешь взамен.',
        '“In my place” takes the accusative. Then say what you’ll bring him or do for him.',
      ],
      [
        'Podlejesz za mnie kaktusa? – польёшь за меня кактус? Кактусу хватит и ложки воды, но Теодор всё равно её измерит.',
        'Podlejesz za mnie kaktusa? Will you water the cactus for me? A spoonful will do, but Teodor’s going to measure it anyway.',
      ],
      [['teodor', 'Według grafiku od jutra twoja kolej podlewać kaktusa!']]
    ),
    harder(
      write(
        [
          'Вы с братом звоните бабушке по очереди, но уже месяц звонишь только ты. Напиши ему: напомни об уговоре, не упрекай и предложи выход.',
          'You and your brother take turns ringing Grandma, but for a month now it’s only been you. Write to him: remind him of the deal, don’t blame him, and suggest a way out.',
        ],
        'Cześć! Umawialiśmy się, że dzwonimy do babci na zmianę, a od miesiąca dzwonię tylko ja. Może ustalimy stałe dni: ja w niedziele, a ty w środy? Dziś środa, czyli twoja kolej. Zarezerwuj sobie dwie godziny!',
        'Write a friendly message to the learner’s brother. Remind him of the agreement to ring Grandma in turns, say that for a month only the learner has been ringing, do not blame him, and suggest a solution, such as fixed days, whose turn is next, or a swap. Two to five sentences are enough.',
        [
          'Сначала уговор, потом факт, потом предложение с może. И ни одного ty nigdy.',
          'First the deal, then the fact, then an offer with może. And not a single ty nigdy.',
        ],
        [
          'Od miesiąca dzwonię tylko ja – факт, а не упрёк. Może ustalimy stałe dni? – предложение, а не приказ. Бабушка передаёт привет и спрашивает, тепло ли ты одеваешься.',
          'Od miesiąca dzwonię tylko ja is a fact, not a reproach. Może ustalimy stałe dni? is an offer, not an order. Grandma sends her love and asks if you’re eating properly.',
        ]
      )
    ),
  ],
  // 10. In somebody’s place.
  [
    easier(
      tiles(
        ['Дедушка спит, задуй за него свечки!', 'Grandpa’s asleep, blow out the candles for him!'],
        [
          'Dziadek śpi, zdmuchnij za niego świeczki!',
          'Dziadek śpi, zdmuchnij świeczki za niego!',
          'Dziadek śpi, za niego zdmuchnij świeczki!',
          'Dziadek śpi, za niego świeczki zdmuchnij!',
          'Dziadek śpi, świeczki zdmuchnij za niego!',
          'Dziadek śpi, świeczki za niego zdmuchnij!',
          'Zdmuchnij za niego świeczki, dziadek śpi!',
          'Zdmuchnij świeczki za niego, dziadek śpi!',
        ],
        'niemu świeczka spać',
        [
          'Niego или niemu? Za в значении «вместо» требует винительного падежа.',
          'Niego or niemu? When za means “in place of”, it takes the accusative.',
        ],
        [
          'Za niego – вместо него: после предлога jego превращается в niego. Желание, говорят, всё равно достаётся имениннику.',
          'Za niego: in his place. After a preposition, jego turns into niego. They say the wish still goes to the birthday boy.',
        ]
      )
    ),
    tiles(
      [
        'Позвони за меня на работу, у тебя кашель лучше!',
        'Ring work for me, you’ve got a better cough!',
      ],
      [
        ...joined(
          [
            'Zadzwoń za mnie do pracy,',
            'Zadzwoń do pracy za mnie,',
            'Za mnie zadzwoń do pracy,',
            'Za mnie do pracy zadzwoń,',
            'Do pracy zadzwoń za mnie,',
            'Do pracy za mnie zadzwoń,',
          ],
          [
            'masz lepszy kaszel!',
            'masz kaszel lepszy!',
            'lepszy masz kaszel!',
            'lepszy kaszel masz!',
            'kaszel masz lepszy!',
          ]
        ),
        'Masz lepszy kaszel, zadzwoń za mnie do pracy!',
        'Masz lepszy kaszel, zadzwoń do pracy za mnie!',
      ],
      'mną praca lepszego',
      [
        'Просишь друга заменить тебя у телефона. И какой падеж после do?',
        'You’re asking a friend to step in for you on the phone. And which case comes after do?',
      ],
      [
        'Za mnie – вместо меня, zadzwonić do pracy – позвонить на работу. С таким кашлем меньше двух дней больничного не дают.',
        'Za mnie: in my place. Zadzwonić do pracy is to ring work. A cough like that is worth at least two days off.',
      ]
    ),
    harder(
      tiles(
        [
          'На фото из Египта улыбается только верблюд, зато за всех нас.',
          'In the photo from Egypt only the camel’s smiling, but he’s doing it for all of us.',
        ],
        joined(
          [
            'Na zdjęciu z Egiptu uśmiecha się tylko wielbłąd,',
            'Na zdjęciu z Egiptu się uśmiecha tylko wielbłąd,',
            'Na zdjęciu z Egiptu tylko wielbłąd się uśmiecha,',
            'Na zdjęciu z Egiptu tylko wielbłąd uśmiecha się,',
            'Tylko wielbłąd uśmiecha się na zdjęciu z Egiptu,',
            'Tylko wielbłąd się uśmiecha na zdjęciu z Egiptu,',
            'Tylko wielbłąd na zdjęciu z Egiptu się uśmiecha,',
            'Tylko wielbłąd na zdjęciu z Egiptu uśmiecha się,',
            'Uśmiecha się tylko wielbłąd na zdjęciu z Egiptu,',
            'Uśmiecha się na zdjęciu z Egiptu tylko wielbłąd,',
          ],
          ['za to za nas wszystkich.', 'za to za wszystkich nas.']
        ),
        'zdjęcie Egipcie wszyscy',
        [
          '«Зато» по-польски пишется в два слова, а сразу за ним нужно ещё одно za.',
          'The contrast is two little words in Polish, and the first of them comes back straight after.',
        ],
        [
          'Za to – зато, за nas wszystkich – за всех нас: два разных za почти рядом. Мы в этот момент смотрели, как далеко до земли.',
          'Za to is “but on the plus side”, za nas wszystkich is “for all of us”: two different za in a row. We were busy looking at how far down the ground was.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  adwokata: ['адвоката', 'a lawyer'],
  aniu: ['Аня (обращение)', 'Ania (addressing her)'],
  'automatyczna odpowiedź': ['автоответ', 'automatic reply'],
  'będę śpiewać': ['буду петь', 'I’ll be singing'],
  chodzimy: ['ходим', 'we go'],
  czemu: ['чему, почему', 'which, why'],
  dojechać: ['добраться', 'get there'],
  'dziś program': ['сегодня программа', 'the programme today'],
  'idzie do drzwi': ['идёт к двери', 'walks to the door'],
  kaktusa: ['кактус', 'the cactus'],
  kolejarze: ['железнодорожники', 'railway workers'],
  'na pilne maile': ['на срочные письма', 'to urgent emails'],
  'na urlopie': ['в отпуске', 'on holiday'],
  nowak: ['Новак', 'Nowak'],
  'od jutra': ['с завтрашнего дня', 'from tomorrow'],
  odpisał: ['ответил', 'wrote back'],
  odpisuje: ['отвечает', 'is replying'],
  podlewać: ['поливать', 'to water'],
  poprowadzi: ['проведёт', 'will present'],
  poprowadziła: ['провела', 'has presented'],
  'przed urlopem': ['перед отпуском', 'before going on holiday'],
  pytał: ['спрашивал', 'asked'],
  'się przestraszyła': ['испугалась', 'got a fright'],
  'siedzę w więzieniu': ['сижу в тюрьме', 'I’m in prison'],
  sklepie: ['магазине', 'the shop'],
  'sklepu pilnuje': ['за магазином присматривает', 'is minding the shop'],
  strajkują: ['бастуют', 'go on strike'],
  szukała: ['искала', 'was looking for'],
  śpiewają: ['поют', 'sing'],
  śpiewamy: ['поём', 'we sing'],
  'szach i mat': ['шах и мат', 'checkmate'],
  'to, co już było': ['то, что уже было', 'what’s already been'],
  'tylko w wiedniu': ['а в Вене', 'but in Vienna'],
  'tyłem do kierunku jazdy': ['спиной по ходу поезда', 'facing backwards'],
  usiądę: ['сяду', 'I’ll sit'],
  violetta: ['Виолетта', 'Violetta'],
  'właśnie powiedział': ['только что сказал', 'has just said'],
  'wstydzę się': ['мне стыдно', 'I’m embarrassed'],
  wygrał: ['выиграл', 'won'],
  wygrywamy: ['выигрываем', 'we win'],
  wywiadówki: ['родительские собрания', 'parents’ evenings'],
  zapomniał: ['забыл', 'forgot'],
  zaspałam: ['я проспала', 'I’ve overslept'],
  żoną: ['женой', 'my wife'],
  żółw: ['черепаха', 'the tortoise'],
};
