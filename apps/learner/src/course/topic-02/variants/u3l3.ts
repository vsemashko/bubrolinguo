import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, type Draft } from '../../author.ts';

/** The parts of an answer have their natural orders, and any of them go together. */
const mixed = (...parts: string[][]) =>
  parts.reduce((all, part) => all.flatMap((a) => part.map((b) => a + ' ' + b)));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Ściszyć: turning it down, and asking somebody to
  [
    easier(
      tiles(
        [
          'Я сделала матч потише, и дедушка проснулся.',
          'I turned the match down, and Grandad woke up.',
        ],
        mixed(
          ['Ściszyłam mecz i', 'Mecz ściszyłam i'],
          [
            'dziadek się obudził.',
            'dziadek obudził się.',
            'obudził się dziadek.',
            'się dziadek obudził.',
            'się obudził dziadek.',
          ]
        ),
        'ściszyć meczu obudziła',
        [
          'Целый час он «смотрел» с закрытыми глазами. А «-ся» в польском стоит отдельно.',
          'He’d been “watching” it with his eyes shut. And in Polish, you wake yourself up.',
        ],
        [
          'Ściszyć – «сделать потише», один глагол. Obudził się – «проснулся», а без się было бы «разбудил». Дедушка, разумеется, не спал: он просто прикрыл глаза.',
          'Ściszyć is “to turn down”, all in one verb. Obudził się is “he woke up”; without się, he’d have woken somebody else. He was only resting his eyes, of course.',
        ]
      )
    ),
    tiles(
      [
        'Не могли бы вы сделать эту расслабляющую музыку потише? Она действует мне на нервы.',
        'Could you turn this relaxing music down, please? It’s getting on my nerves.',
      ],
      mixed(
        ['Czy mogłaby pani', 'Czy pani mogłaby', 'Mogłaby pani', 'Pani mogłaby'],
        [
          'ściszyć tę muzykę relaksacyjną?',
          'ściszyć tę relaksacyjną muzykę?',
          'tę muzykę relaksacyjną ściszyć?',
          'tę relaksacyjną muzykę ściszyć?',
          'ściszyć muzykę relaksacyjną?',
        ],
        ['Denerwuje mnie.', 'Mnie denerwuje.']
      ),
      'mógłby muzyki denerwuję',
      [
        'Тебе делают массаж. «Действует на нервы» – один глагол.',
        'You’re having a massage. “It’s getting on my nerves” takes only two words.',
      ],
      [
        'Denerwować кого? – mnie, хотя по-русски «мне на нервы». Массажистка – pani, отсюда mogłaby. Теперь расслабиться мешает только цена.',
        'Denerwować takes the accusative: denerwuje mnie, “it annoys me”. Your massage therapist is a pani, hence mogłaby. Now only the price can stop you relaxing.',
      ]
    ),
    harder(
      tiles(
        [
          'Не мог бы ты сделать этот ужастик потише? Соседка уже спрашивала, всё ли у нас в порядке.',
          'Could you turn that horror film down? The neighbour’s already asked if everything’s all right in here.',
        ],
        [
          ...mixed(
            ['Mógłbyś ściszyć ten horror?', 'Mógłbyś ten horror ściszyć?'],
            ['Sąsiadka już pytała, czy', 'Sąsiadka pytała już, czy', 'Już sąsiadka pytała, czy'],
            [
              'wszystko u nas w porządku.',
              'u nas wszystko w porządku.',
              'wszystko w porządku u nas.',
            ]
          ),
          ...mixed(
            ['Sąsiadka już pytała, czy', 'Sąsiadka pytała już, czy'],
            [
              'wszystko u nas w porządku.',
              'u nas wszystko w porządku.',
              'wszystko w porządku u nas.',
            ],
            ['Mógłbyś ściszyć ten horror?', 'Mógłbyś ten horror ściszyć?']
          ),
          'Mógłbyś ściszyć ten horror? Sąsiadka już u nas pytała, czy wszystko w porządku.',
          'Mógłbyś ten horror ściszyć? Sąsiadka już u nas pytała, czy wszystko w porządku.',
        ],
        'mógłby horroru jeśli',
        [
          'Крики слышны уже час. А «ли» по-польски стоит впереди.',
          'You can hear screaming on the stairs. And this isn’t the “if” of “if it rains”.',
        ],
        [
          'Косвенный вопрос начинается с czy: pytała, czy wszystko w porządku. А jeśli – это «если». Соседка зашла проверить и осталась до титров.',
          'An indirect question starts with czy: pytała, czy wszystko w porządku. Jeśli is for conditions. She came round to check and stayed till the credits.',
        ]
      )
    ),
  ],
  // 2. Słychać and the case after it: what you hear, whom you hear, and what you don't
  [
    easier(
      gap(
        'Dzieci pojechały do babci. Nareszcie słychać ___!',
        ['ciszy', 'cisza', 'ciszę'],
        2,
        [
          'Что слышно? Падеж тот же, что после «вижу».',
          'What can you hear? It’s the same case as after widzę.',
        ],
        [
          'Słychać co? – ciszę: винительный падеж. В первый вечер тишине радуются, на второй звонят бабушке и просят детей обратно.',
          'Słychać takes the accusative: cisza becomes ciszę. The first evening is bliss. On the second, you ring Gran and ask for the children back.',
        ]
      )
    ),
    gap(
      'Nasz dom jest bardzo stary. W nocy słychać ___, ale zawsze puka, zanim wejdzie.',
      ['duch', 'ducha', 'duchem'],
      1,
      [
        'Он давно умер, но винительный падеж этого не заметил.',
        'He died ages ago, but the accusative hasn’t noticed.',
      ],
      [
        'Słychać kogo? – ducha: у живых существ мужского рода винительный такой же, как родительный, а привидения для грамматики живые. И очень воспитанные.',
        'With masculine living things, the accusative looks like the genitive, and Polish grammar counts ghosts among the living: ducha. This one even has manners.',
      ]
    ),
    harder(
      gap(
        'Nowi sąsiedzi to skarb: przez cały miesiąc nie było słychać ___. Wprowadzają się dopiero jutro.',
        ['żadnej imprezy', 'żadną imprezę', 'żadna impreza'],
        0,
        [
          'Рядом стоит nie, и винительному приходится уступить.',
          'There’s a nie in there, so the accusative has to give way.',
        ],
        [
          'Słychać imprezę, но nie słychać żadnej imprezy: после отрицания – родительный. А тише пустой квартиры соседей не бывает.',
          'Słychać imprezę, but nie słychać żadnej imprezy: negation takes the genitive. For peace and quiet, it’s hard to beat an empty flat.',
        ]
      )
    ),
  ],
  // 3. Mógłby and an infinitive: how somebody does something
  [
    easier(
      tiles(
        ['Не могли бы вы не кусаться?', 'Could you not bite, please?'],
        [
          'Czy mógłby pan nie gryźć?',
          'Czy pan mógłby nie gryźć?',
          'Mógłby pan nie gryźć?',
          'Pan mógłby nie gryźć?',
        ],
        'mogliby gryzie panem',
        [
          'Так говорит зубной врач. Pan для глагола – это «он», а не «вы».',
          'That’s the dentist talking to the man in the chair. One man, so one pan.',
        ],
        [
          'По-русски «не могли бы вы», а с pan – форма «он»: mógłby pan. Кусаться – gryźć, без się. А ведь счёт пациент ещё даже не видел.',
          'Pan takes the “he” form: mógłby pan. Mogliby is for several people. And he hasn’t even seen the bill yet.',
        ]
      )
    ),
    tiles(
      [
        'Не могла бы ты печатать чуть понежнее? Клавиатура тебе ничего не сделала.',
        'Could you type a bit more gently? That keyboard’s never done anything to you.',
      ],
      [
        ...mixed(
          ['Mogłabyś pisać trochę delikatniej?', 'Mogłabyś trochę delikatniej pisać?'],
          [
            'Klawiatura nic ci nie zrobiła.',
            'Klawiatura ci nic nie zrobiła.',
            'Klawiatura nie zrobiła ci nic.',
            'Nic ci klawiatura nie zrobiła.',
            'Nic ci nie zrobiła klawiatura.',
          ]
        ),
        ...mixed(
          [
            'Klawiatura nic ci nie zrobiła.',
            'Klawiatura ci nic nie zrobiła.',
            'Klawiatura nie zrobiła ci nic.',
          ],
          ['Mogłabyś pisać trochę delikatniej?', 'Mogłabyś trochę delikatniej pisać?']
        ),
      ],
      'mogłaby delikatny cię',
      [
        'Коллега печатает так, что подпрыгивают кружки. «Тебе» здесь – самое короткое слово.',
        'Your colleague types so hard that the mugs jump. “To you” is the shortest word here.',
      ],
      [
        'Nic ci nie zrobiła – «ничего тебе не сделала»: кому? – ci. Delikatnie – delikatniej, как cicho – ciszej. Клавиша Enter передаёт спасибо.',
        'Nic ci nie zrobiła: “it’s done nothing to you”, so the dative ci. Delikatnie – delikatniej is like cicho – ciszej. The Enter key says thank you.',
      ]
    ),
    harder(
      tiles(
        [
          'Не могли бы вы держать книгу чуть повыше? Я до сих пор не знаю, кто убил.',
          'Could you hold your book a bit higher, please? I still don’t know who did it.',
        ],
        [
          ...mixed(
            ['Czy mogłaby pani', 'Czy pani mogłaby', 'Mogłaby pani', 'Pani mogłaby'],
            [
              'trzymać książkę trochę wyżej?',
              'trochę wyżej trzymać książkę?',
              'trzymać trochę wyżej książkę?',
              'książkę trzymać trochę wyżej?',
            ],
            [
              'Dalej nie wiem, kto zabił.',
              'Nie wiem dalej, kto zabił.',
              'Kto zabił, dalej nie wiem.',
            ]
          ),
          ...mixed(
            ['Dalej nie wiem, kto zabił.'],
            ['Czy mogłaby pani', 'Czy pani mogłaby', 'Mogłaby pani', 'Pani mogłaby'],
            [
              'trzymać książkę trochę wyżej?',
              'trochę wyżej trzymać książkę?',
              'książkę trzymać trochę wyżej?',
            ]
          ),
        ],
        'mógłby książka wysoki',
        [
          'Трамвай, чужой детектив и очень удобное плечо. «До сих пор» – одно слово.',
          'A tram, somebody else’s crime novel and a very handy shoulder. For “still”, think of “further”.',
        ],
        [
          'Wysoko – wyżej, как cicho – ciszej. Dalej обычно «дальше», а здесь «до сих пор». Убийца, кстати, садовник.',
          'Wysoko – wyżej works like cicho – ciszej. Dalej is usually “further”, but here it’s “still”. It was the gardener, by the way.',
        ]
      )
    ),
  ],
  // 4. Zwrócić uwagę: komu, and na kogo
  [
    easier(
      scene(
        'Co się nie podobało nauczycielce?',
        {
          lines: [
            ['dzejson', 'Dostał pan uwagę? Za błędy?'],
            [
              'professor',
              'Nauczycielka zwróciła mi uwagę, że za dużo mówię. To była lekcja konwersacji.',
            ],
          ],
        },
        ['Że uczeń dużo mówi.', 'Że uczeń robi błędy.', 'Że uczeń milczy.'],
        0,
        ['Само замечание стоит сразу после że.', 'What she complained about comes right after że.'],
        [
          'Zwrócić komuś uwagę, że… – сделать кому-то замечание. На уроке разговорной речи это почти комплимент.',
          'Zwrócić komuś uwagę, że… is to pull somebody up on something. In a conversation class, it’s almost a compliment.',
        ]
      )
    ),
    scene(
      'Co zrobiła Bociana?',
      {
        lines: [
          ['karolina', 'Bociano, zwróciłaś uwagę na nowego dyrygenta? Przystojny!'],
          ['bociana', 'Zwróciłam mu uwagę, kochana! Dwa razy! Macha za wolno!'],
        ],
      },
      ['Zakochała się w dyrygencie.', 'Skrytykowała dyrygenta.', 'Nie zauważyła dyrygenta.'],
      1,
      [
        'Сравни: в вопросе na dyrygenta, а в ответе mu.',
        'Compare: na dyrygenta in the question, but mu in the answer.',
      ],
      [
        'Zwrócić uwagę na kogoś – обратить внимание, zwrócić komuś uwagę – сделать замечание. Каролина спрашивала о первом, а услышала о втором.',
        'Zwrócić uwagę na kogoś is to notice somebody, zwrócić komuś uwagę is to tell them off. Karolina asked about the first and heard about the second.',
      ]
    ),
    harder(
      scene(
        'Co się zmieniło na próbach?',
        {
          lines: [
            ['dzejson', 'Panie profesorze, podobno przenoszą próby na ulicę. To prawda?'],
            [
              'professor',
              'Szanowni Sąsiedzi! Zwrócono nam uwagę, że nasze próby słychać na całej ulicy. Od dziś ćwiczymy tylko pantomimę. Teatr z drugiego piętra',
            ],
          ],
        },
        [
          'Aktorzy ćwiczą teraz na ulicy.',
          'Aktorzy mówią teraz szeptem.',
          'Aktorzy już nic nie mówią.',
        ],
        2,
        [
          'Что меняется od dziś? Слово «улица» звучит ещё до этой фразы.',
          'What changes od dziś? The street comes up before that phrase.',
        ],
        [
          'Zwrócono nam uwagę значит «нам сделали замечание». Теперь актёры репетируют только пантомиму и обходятся без слов.',
          'Zwrócono nam uwagę means “someone complained to us”. The actors now rehearse only mime, which needs no spoken lines.',
        ]
      )
    ),
  ],
  // 5. Słychać, jak… and słychać, że…: what the noise tells you
  [
    easier(
      tiles(
        ['Слышно, как папа собирает шкаф.', 'You can hear Dad putting the wardrobe together.'],
        [
          'Słychać, jak tata składa szafę.',
          'Słychać, jak szafę składa tata.',
          'Słychać, jak tata szafę składa.',
          'Słychać, jak składa szafę tata.',
          'Słychać, jak szafę tata składa.',
        ],
        'słuchać szafa składać',
        [
          'Удар, тишина, слово не из учебника, снова удар.',
          'A bang, a silence, a word that isn’t in your textbook, another bang.',
        ],
        [
          'Słychać, jak… – слышно, как… Składać szafę – собирать шкаф. Если надолго стало тихо, папа открыл инструкцию.',
          'Słychać, jak… is “you can hear somebody …ing”. Składać szafę is to put a wardrobe together. If it goes quiet, Dad’s opened the instructions.',
        ]
      )
    ),
    tiles(
      [
        'По смеху слышно, что шеф опять рассказывает свой единственный анекдот.',
        'You can tell by the laughter that the boss is telling his one and only joke again.',
      ],
      [
        'Po śmiechu słychać, że szef znowu opowiada swój jedyny dowcip.',
        'Po śmiechu słychać, że szef opowiada znowu swój jedyny dowcip.',
        'Po śmiechu słychać, że znowu szef opowiada swój jedyny dowcip.',
        'Po śmiechu słychać, że szef znowu swój jedyny dowcip opowiada.',
        'Po śmiechu słychać, że szef swój jedyny dowcip znowu opowiada.',
        'Po śmiechu słychać, że szef opowiada swój jedyny dowcip znowu.',
        'Słychać po śmiechu, że szef znowu opowiada swój jedyny dowcip.',
        'Słychać po śmiechu, że szef opowiada znowu swój jedyny dowcip.',
        'Słychać po śmiechu, że znowu szef opowiada swój jedyny dowcip.',
        'Słychać po śmiechu, że szef znowu swój jedyny dowcip opowiada.',
        'Że szef znowu opowiada swój jedyny dowcip, słychać po śmiechu.',
      ],
      'śmiech opowiadać swoją',
      [
        'Смеются вежливо, все разом и ровно три секунды.',
        'Polite laughter, everybody at once, for exactly three seconds.',
      ],
      [
        'Po śmiechu słychać – «по смеху слышно»: po + местный падеж. Новеньких узнают сразу: они смеются по-настоящему.',
        'Po śmiechu słychać is “you can tell by the laughter”, with po and the locative. New staff are easy to spot: they’re really laughing.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда жених сказал «нет», в церкви было слышно, как летит муха.',
          'When the groom said “no”, you could have heard a pin drop in the church.',
        ],
        [
          ...mixed(
            ['Kiedy pan młody powiedział: nie,'],
            [
              'w kościele było słychać,',
              'w kościele słychać było,',
              'było słychać w kościele,',
              'słychać było w kościele,',
              'było w kościele słychać,',
            ],
            ['jak mucha leci.', 'jak leci mucha.']
          ),
          ...mixed(
            ['Kiedy pan młody powiedział: nie,'],
            ['było słychać,', 'słychać było,'],
            [
              'jak w kościele leci mucha.',
              'jak w kościele mucha leci.',
              'jak mucha leci w kościele.',
            ]
          ),
          ...mixed(
            [
              'Kiedy pan młody w kościele powiedział: nie,',
              'Kiedy pan młody powiedział w kościele: nie,',
              'Kiedy w kościele pan młody powiedział: nie,',
              'W kościele, kiedy pan młody powiedział: nie,',
            ],
            ['było słychać,', 'słychać było,'],
            ['jak mucha leci.', 'jak leci mucha.']
          ),
          ...mixed(
            ['W kościele było słychać,', 'W kościele słychać było,', 'Było słychać w kościele,'],
            ['jak mucha leci,', 'jak leci mucha,'],
            ['kiedy pan młody powiedział: nie.']
          ),
        ],
        'muchą lecieć słuchać',
        [
          'Тишина полная. Польская муха летает так же, как русская.',
          'Nobody drops a pin in Poland. They listen for a fly.',
        ],
        [
          'Słychać, jak mucha leci – так говорят о полной тишине. Pan młody – «жених», даже если ему семьдесят. Первым пришёл в себя органист.',
          'Słychać, jak mucha leci, “you can hear a fly flying”, is the Polish pin drop. Pan młody is the groom, at any age. The organist was the first to recover.',
        ]
      )
    ),
  ],
  // 6. Mógłbyś, mogłabyś, mogliby, mogłybyście: who is being asked
  [
    easier(
      gap(
        'Mamo, ___ przestać mnie czesać? Jestem ministrem!',
        ['mógłbyś', 'mogłabyś', 'mogłaby'],
        1,
        [
          'С мамой мы на ты, и она женщина. Глагол помнит и то и другое.',
          'Mum is ty, and she’s a woman. The verb keeps track of both.',
        ],
        [
          'Женщине на ты – mogłabyś, мужчине – mógłbyś, а если на вы – mogłaby pani. Мама считает, что министру причёска тем более нужна.',
          'To a woman you call ty it’s mogłabyś, to a man mógłbyś. The formal version is mogłaby pani. Mum says ministers of all people should look tidy.',
        ]
      )
    ),
    gap(
      'Czy ___ państwo śpiewać to samo? To jest chór, a nie karaoke.',
      ['mogliby', 'mógłby', 'mogłaby'],
      0,
      ['Сколько человек поёт в хоре?', 'How many people sing in a choir?'],
      [
        'Państwo – «вы» к нескольким людям, поэтому mogliby. To samo – «одно и то же». Зато каждый поёт от всей души.',
        'Państwo means several people, so it’s mogliby. To samo is “the same thing”. In their defence, everyone’s singing from the heart.',
      ]
    ),
    harder(
      gap(
        'Dziewczyny, ___ cieszyć się trochę ciszej? Trenerka jeszcze nie wie, że przegrałyśmy pięć do zera.',
        ['moglibyście', 'mogłabyś', 'mogłybyście'],
        2,
        ['Сколько в этой команде мужчин?', 'How many men are there in this team?'],
        [
          'К женщинам на ты – mogłybyście, а если среди них есть хоть один мужчина – moglibyście. Радуются они потому, что в прошлый раз было десять – ноль.',
          'To women you call ty it’s mogłybyście. One man among them, and it’s moglibyście. They’re happy because last time it was ten–nil.',
        ]
      )
    ),
  ],
  // 7. Przepraszam za: a noun instead of a verb
  [
    easier(
      tiles(
        [
          'Извините за пса, он не любит понедельники.',
          'Sorry about the dog, he doesn’t like Mondays.',
        ],
        [
          'Przepraszam za psa, nie lubi poniedziałków.',
          'Przepraszam za psa, poniedziałków nie lubi.',
          'Za psa przepraszam, nie lubi poniedziałków.',
          'Nie lubi poniedziałków, przepraszam za psa.',
        ],
        'psem poniedziałki lubić',
        [
          'Он воет с семи утра. А после nie lubi винительный не годится.',
          'He’s been howling since seven. And after nie lubi, the accusative won’t do.',
        ],
        [
          'Przepraszam за кого? – za psa: винительный. Nie lubi чего? – poniedziałków: родительный. Он не одинок: есть даже старая польская комедия «Nie lubię poniedziałku».',
          'Przepraszam za takes the accusative: za psa. Nie lubi takes the genitive: poniedziałków. He’s not alone: there’s a classic Polish comedy called Nie lubię poniedziałku.',
        ]
      )
    ),
    tiles(
      [
        'Извините за неудобства, мы тоже не знаем, когда закончим.',
        'We’re sorry for the inconvenience. We don’t know when we’ll finish either.',
      ],
      [
        'Przepraszamy za utrudnienia, my też nie wiemy, kiedy skończymy.',
        'Przepraszamy za utrudnienia, też nie wiemy, kiedy skończymy.',
        'Przepraszamy za utrudnienia, nie wiemy też, kiedy skończymy.',
        'Przepraszamy za utrudnienia, kiedy skończymy, my też nie wiemy.',
        'Przepraszamy za utrudnienia, kiedy skończymy, też nie wiemy.',
        'My też nie wiemy, kiedy skończymy, przepraszamy za utrudnienia.',
        'Też nie wiemy, kiedy skończymy, przepraszamy za utrudnienia.',
        'Kiedy skończymy, my też nie wiemy, przepraszamy za utrudnienia.',
        'Za utrudnienia przepraszamy, my też nie wiemy, kiedy skończymy.',
        'Za utrudnienia przepraszamy, też nie wiemy, kiedy skończymy.',
      ],
      'utrudnieniach wiedzieć nam',
      [
        'Такая табличка стоит у каждой ямы. Вторую половину обычно не пишут.',
        'It’s on a sign by the roadworks. “Not… either” is simply też nie.',
      ],
      [
        'Przepraszamy za utrudnienia, буквально «за затруднения», – самая частая табличка на польских дорогах. Честность на ней встречается реже.',
        'Przepraszamy za utrudnienia is on every set of roadworks in Poland. After kiedy comes the future: kiedy skończymy. Such honesty is much rarer.',
      ]
    ),
    harder(
      tiles(
        [
          'Извините за сына, он получил барабан от дедушки, который живёт очень далеко.',
          'Sorry about our son, he got a drum from his grandad, who lives a very long way away.',
        ],
        [
          ...mixed(
            ['Przepraszam za syna,', 'Za syna przepraszam,'],
            ['dostał bęben od dziadka,', 'bęben dostał od dziadka,'],
            ['który mieszka bardzo daleko.', 'który bardzo daleko mieszka.']
          ),
          'Przepraszam za syna, od dziadka, który mieszka bardzo daleko, dostał bęben.',
          'Przepraszam za syna, dostał od dziadka, który mieszka bardzo daleko, bęben.',
          'Dostał bęben od dziadka, który mieszka bardzo daleko, przepraszam za syna.',
          'Dostał bęben od dziadka, który bardzo daleko mieszka, przepraszam za syna.',
        ],
        'synem dziadek które',
        [
          'Кто живёт далеко, сын или дедушка? Który ставят сразу после него.',
          'Who lives far away, the son or his grandad? Put który right after him.',
        ],
        [
          'Od dziadka, który mieszka… – który стоит сразу за тем, о ком речь. Дедушка спит прекрасно. На следующий год он обещал трубу.',
          'Od dziadka, który mieszka…: który follows the person it’s about. Grandad sleeps beautifully. He’s promised a trumpet for next year.',
        ]
      )
    ),
  ],
  // 8. Ciszej: how it is done, and with what words
  [
    easier(
      gap(
        'Śmiej się ___, to poważny film!',
        ['cisza', 'cichy', 'ciszej'],
        2,
        ['Смеяться как? Нужно наречие.', 'Laugh how? You’re after an adverb.'],
        [
          'Śmiej się jak? – ciszej, «потише». Cichy – это какой, а cisza – тишина. Режиссёр сидит двумя рядами выше и всё записывает.',
          'Śmiej się jak? – ciszej, “more quietly”. Cichy describes a thing, and cisza is silence itself. The director’s two rows behind you, taking notes.',
        ]
      )
    ),
    gap(
      'Nowa zmywarka pracuje ___ niż mój mąż. W ogóle nie wzdycha.',
      ['cichsza', 'ciszej', 'najciszej'],
      1,
      ['Работает как? И не пропусти слово niż.', 'Works how? And don’t overlook that niż.'],
      [
        'Pracuje jak? – ciszej: наречие, а niż требует сравнительной степени. Najciszej – «тише всех», cichsza – это какая: cichsza zmywarka. Мужа пока оставят.',
        'Pracuje jak? – ciszej: an adverb, and a comparative because of niż. Najciszej is “most quietly of all”, and cichsza describes a thing: cichsza zmywarka. They’re keeping the husband for now.',
      ]
    ),
    harder(
      gap(
        'Dyrektor mówił o podwyżkach ___ ciszej, a kiedy doszedł do kwoty, tylko poruszał ustami.',
        ['coraz', 'bardziej', 'zbyt'],
        0,
        [
          'Ciszej – уже сравнительная степень. Какое слово с ней уживётся?',
          'Ciszej is a comparative already. Which of the three gets on with that?',
        ],
        [
          'Coraz + сравнительная степень – «всё тише и тише»: coraz ciszej. Bardziej и zbyt рядом с ciszej не ставят. Весь отдел учится читать по губам.',
          'Coraz + comparative is “more and more”: coraz ciszej. Bardziej and zbyt don’t go with ciszej. The whole office is now learning to lip-read.',
        ]
      )
    ),
  ],
  // 9. By ear: who is quiet and who is not
  [
    easier(
      scene(
        'Gdzie jest teraz ten pan?',
        {
          listen:
            'Proszę państwa, trochę ciszej! Niedźwiedź właśnie zasnął, a ja jeszcze jestem w jego klatce.',
          actor: 'professor',
        },
        ['W klatce z niedźwiedziem.', 'Na klatce schodowej.', 'W lesie, w namiocie.'],
        0,
        ['Klatka бывает не только лестничная.', 'A klatka isn’t always a stairwell.'],
        [
          'Klatka – клетка, а klatka schodowa – лестничная клетка. Właśnie zasnął – только что заснул. А дверца клетки, между прочим, скрипит.',
          'A klatka is a cage, and a klatka schodowa is a stairwell. Właśnie zasnął is “has just fallen asleep”. The cage door squeaks, by the way.',
        ]
      )
    ),
    scene(
      'Dlaczego Szarlotka przegrała?',
      {
        listen:
          'Halo? Nie mogę rozmawiać, bawimy się w chowanego! Siedzę w szafie i jestem cicho jak mysz! Ojej… Skąd wiedzieliście, że tu jestem?!',
        actor: 'szarlotka',
      },
      ['Bała się myszy w szafie.', 'Sama wyszła z szafy.', 'Rozmawiała przez telefon.'],
      2,
      ['Чего нельзя делать, когда прячешься?', 'What should you never do when you’re hiding?'],
      [
        'Bawić się w chowanego – играть в прятки, cicho jak mysz – «тихо как мышь». Только мыши по телефону не болтают.',
        'Bawić się w chowanego is to play hide-and-seek, and cicho jak mysz is “as quiet as a mouse”. Mice, though, stay off the phone.',
      ]
    ),
    harder(
      scene(
        'Na co ma nadzieję pan Rudek?',
        {
          listen:
            'Dzień dobry, tu Rudek. Od tygodnia nie słychać pani pianina. Śpię jak dziecko. Dzwonię zapytać, czy wszystko w porządku. I czy tak już zostanie.',
          actor: 'rudek',
        },
        [
          'Że sąsiadka znowu zacznie grać.',
          'Że sąsiadka nie będzie grać.',
          'Że sąsiadka kupi nowe pianino.',
        ],
        1,
        ['Как Рудек спал всю эту неделю?', 'How has Rudek been sleeping all week?'],
        [
          'Śpię jak dziecko – «сплю как младенец». Поэтому czy tak już zostanie, «останется ли так и дальше», – не тревога, а мечта.',
          'Śpię jak dziecko: he’s sleeping like a baby. So czy tak już zostanie, “will it stay like this”, isn’t worry at all. It’s hope.',
        ]
      )
    ),
  ],
  // 10. Przepraszam, że: sorry for doing something
  [
    easier(
      tiles(
        ['Извините, что перебиваю, но у нас пожар.', 'Sorry to interrupt, but there’s a fire.'],
        [
          'Przepraszam, że przerywam, ale się pali.',
          'Przepraszam, że przerywam, ale pali się.',
          'Przepraszam, że przerywam, pali się.',
          'Pali się, przepraszam, że przerywam.',
        ],
        'przerywać palić za',
        [
          'Профессор дождался паузы в докладе и поднял руку. «Пожар» здесь – глагол.',
          'The professor waited for a pause in the talk and put his hand up. “A fire” is a verb here.',
        ],
        [
          'После że – личная форма: że przerywam. Pali się! – «Горит!» и «Пожар!» сразу. Вежливость вежливостью, а выходить лучше прямо сейчас.',
          'After że, the verb shows who’s doing it: że przerywam. Pali się! is “Fire!”. Full marks for manners, but do leave the building.',
        ]
      )
    ),
    tiles(
      [
        'Извините, что лезу без очереди, но у меня всего три тележки.',
        'Sorry for pushing in, but I’ve only got three trolleys.',
      ],
      [
        'Przepraszam, że się wpycham, ale mam tylko trzy wózki.',
        'Przepraszam, że wpycham się, ale mam tylko trzy wózki.',
        'Przepraszam, że się wpycham, ale tylko trzy wózki mam.',
        'Przepraszam, że się wpycham, mam tylko trzy wózki.',
        'Przepraszam, że wpycham się, mam tylko trzy wózki.',
        'Mam tylko trzy wózki, przepraszam, że się wpycham.',
      ],
      'wpychać trzech wózek',
      [
        'На тебя смотрит вся очередь. У каждого в руках один пакет молока.',
        'The whole queue’s staring. Everybody in it is holding one carton of milk.',
      ],
      [
        'Wpychać się – лезть без очереди, а после że нужна личная форма: że się wpycham. Обычно это говорят с одним йогуртом в руке.',
        'Wpychać się is to push in, and after że the verb shows who: że się wpycham. People usually say this with a single yoghurt in their hand.',
      ]
    ),
    harder(
      tiles(
        [
          'Извините, что ночью было слышно море. Мы попросим его о тишине.',
          'We’re sorry you could hear the sea at night. We’ll ask it to be quiet.',
        ],
        mixed(
          [
            'Przepraszamy, że w nocy było słychać morze.',
            'Przepraszamy, że w nocy słychać było morze.',
            'Przepraszamy, że w nocy morze było słychać.',
            'Przepraszamy, że było słychać morze w nocy.',
            'Przepraszamy, że było słychać w nocy morze.',
            'Przepraszamy, że było w nocy słychać morze.',
            'Przepraszamy, że słychać było morze w nocy.',
            'Przepraszamy, że słychać było w nocy morze.',
            'Przepraszamy, że morze było słychać w nocy.',
            'Przepraszamy, że morze słychać było w nocy.',
            'Przepraszamy, że morze było w nocy słychać.',
            'Przepraszamy, że morze w nocy było słychać.',
          ],
          ['Poprosimy je o ciszę.']
        ),
        'ciszy go morzem',
        [
          'Гостиница отвечает на отзыв. Море и по-польски «оно».',
          'A hotel’s replying to a review. Morze is neuter, so mind the pronoun.',
        ],
        [
          'Morze среднего рода: poprosimy je, а не go. Słychać в прошедшем времени – było słychać. Море уже ответило: ш-ш-ш.',
          'Morze is neuter: poprosimy je, not go. The past of słychać is było słychać. The sea has already answered: shhh.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'bardzo stary': ['очень старый', 'very old'],
  'bawimy się w chowanego': ['мы играем в прятки', 'we’re playing hide-and-seek'],
  błędy: ['ошибки', 'mistakes'],
  'cicho jak mysz': ['тихо как мышь', 'as quiet as a mouse'],
  chór: ['хор', 'a choir'],
  'cieszyć się': ['радоваться', 'to be happy'],
  'co się nie podobało nauczycielce': [
    'что не понравилось учительнице',
    'what didn’t the teacher like',
  ],
  'do babci': ['к бабушке', 'to Grandma’s'],
  'dostał pan uwagę': ['вам сделали замечание', 'did you get told off'],
  'doszedł do kwoty': ['дошёл до суммы', 'got to the amount'],
  'dwa razy': ['два раза', 'twice'],
  dyrektor: ['директор', 'the director'],
  karaoke: ['караоке', 'karaoke'],
  'lekcja konwersacji': ['урок разговорной речи', 'a conversation class'],
  macha: ['машет', 'is waving'],
  ministrem: ['министр', 'a government minister'],
  mówił: ['говорил', 'spoke'],
  'mój mąż': ['мой муж', 'my husband'],
  'na całej ulicy': ['на всей улице', 'all along the street'],
  'na co ma nadzieję': ['на что надеется', 'what is … hoping for'],
  'na próbach': ['на репетициях', 'at the rehearsals'],
  'nasze próby': ['наши репетиции', 'our rehearsals'],
  nauczycielka: ['учительница', 'the teacher'],
  niedźwiedź: ['медведь', 'the bear'],
  'nowa zmywarka': ['новая посудомойка', 'the new dishwasher'],
  nowego: ['нового', 'new'],
  nowi: ['новые', 'new'],
  'od dziś': ['с сегодняшнего дня', 'from today'],
  'pani pianina': ['вашего пианино', 'your piano'],
  pantomimę: ['пантомиму', 'mime'],
  'pięć do zera': ['пять – ноль', 'five–nil'],
  pojechały: ['уехали', 'have gone'],
  'poruszał ustami': ['шевелил губами', 'moved his lips'],
  poważny: ['серьёзный', 'serious'],
  przegrała: ['проиграла', 'lost'],
  przegrałyśmy: ['мы проиграли', 'we lost'],
  przenoszą: ['переносят', 'they’re moving'],
  'przestać mnie czesać': ['перестать меня причёсывать', 'stop combing my hair'],
  przystojny: ['красивый', 'handsome'],
  'siedzę w szafie': ['сижу в шкафу', 'I’m sitting in the wardrobe'],
  skarb: ['сокровище', 'a treasure'],
  'skąd wiedzieliście': ['откуда вы знали', 'how did you know'],
  'szanowni sąsiedzi': ['уважаемые соседи', 'dear neighbours'],
  'śmiej się': ['смейся', 'laugh'],
  'śpię jak dziecko': ['сплю как младенец', 'I’m sleeping like a baby'],
  'tak już zostanie': ['так и останется', 'it’ll stay like this'],
  teatr: ['театр', 'the theatre'],
  'ten pan': ['этот мужчина', 'this man'],
  trenerka: ['тренер (женщина)', 'the coach'],
  'tu jestem': ['я здесь', 'I’m here'],
  'w jego klatce': ['в его клетке', 'in his cage'],
  'właśnie zasnął': ['только что заснул', 'has just fallen asleep'],
  'wprowadzają się': ['въезжают', 'they’re moving in'],
  wzdycha: ['вздыхает', 'sighs'],
  'wszystko w porządku': ['всё в порядке', 'everything’s all right'],
  'z drugiego piętra': ['с третьего этажа', 'on the second floor'],
  'za dużo mówię': ['слишком много говорю', 'I talk too much'],
  'za wolno': ['слишком медленно', 'too slowly'],
  'zanim wejdzie': ['прежде чем войти', 'before he comes in'],
  'zwrócono nam uwagę': ['нам сделали замечание', 'it’s been pointed out to us'],
  'zwróciła mi uwagę': ['сделала мне замечание', 'told me off'],
  'zwróciłam mu uwagę': ['я сделала ему замечание', 'I told him off'],
  'zwróciłaś uwagę na': ['ты обратила внимание на', 'did you notice'],
};
