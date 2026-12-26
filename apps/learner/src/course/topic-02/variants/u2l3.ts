import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** The parts of an answer have their natural orders, and any of them go together. */
const mixed = (...parts: string[][]) =>
  parts.reduce((all, part) => all.flatMap((a) => part.map((b) => a + ' ' + b)));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Zacząć with a reflexive verb: where się goes
  [
    easier(
      tiles(
        ['Этот сыр начал шевелиться!', 'This cheese has started moving!'],
        [
          'Ten ser zaczął się ruszać!',
          'Ten ser się zaczął ruszać!',
          'Ten ser zaczął ruszać się!',
          'Zaczął się ruszać ten ser!',
          'Zaczął ruszać się ten ser!',
          'Zaczął się ten ser ruszać!',
          'Ten ser ruszać się zaczął!',
          'Ruszać się zaczął ten ser!',
        ],
        'zaczęła sera ruszają',
        [
          'Холодильник подаёт признаки жизни. Куда поставить się?',
          'The fridge is showing signs of life. Where does się go?',
        ],
        [
          'Ruszać się – шевелиться. Się охотно убегает от своего глагола вперёд, к zaczął. А сыр пора отпустить на волю.',
          'Ruszać się is “to move”. Its się likes to run ahead and stand next to zaczął. As for the cheese, it may be time to set it free.',
        ]
      )
    ),
    tiles(
      [
        'Я начала бояться, когда хирург сказал «упс».',
        'I started to get scared when the surgeon said “oops”.',
      ],
      [
        'Zaczęłam się bać, kiedy chirurg powiedział: ups.',
        'Zaczęłam bać się, kiedy chirurg powiedział: ups.',
        'Bać się zaczęłam, kiedy chirurg powiedział: ups.',
        'Zaczęłam się bać, kiedy ups powiedział chirurg.',
        'Kiedy chirurg powiedział: ups, zaczęłam się bać.',
        'Kiedy chirurg powiedział: ups, zaczęłam bać się.',
        'Kiedy ups powiedział chirurg, zaczęłam się bać.',
      ],
      'boję chirurgiem zacząć',
      [
        'Лампа, маска и одно короткое слово. Бояться и по-польски с «-ся».',
        'A lamp, a mask and one little word. “To be afraid” needs się.',
      ],
      [
        'Она говорит zaczęłam, он – zacząłem: ę меняется на ą. А ups понятно на всех языках, особенно под местным наркозом.',
        'She says zaczęłam, he says zacząłem: ę turns into ą. And ups means the same in every language, especially under a local anaesthetic.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы начали ссориться только тогда, когда нужно было ставить палатку.',
          'We didn’t start arguing until we had to put the tent up.',
        ],
        [
          ...mixed(
            [
              'Zaczęliśmy się kłócić dopiero wtedy,',
              'Zaczęliśmy kłócić się dopiero wtedy,',
              'Kłócić się zaczęliśmy dopiero wtedy,',
              'Zaczęliśmy się dopiero wtedy kłócić,',
              'Dopiero wtedy zaczęliśmy się kłócić,',
              'Dopiero wtedy się zaczęliśmy kłócić,',
              'Dopiero wtedy zaczęliśmy kłócić się,',
              'Zaczęliśmy się kłócić, dopiero',
              'Zaczęliśmy kłócić się, dopiero',
              'Kłócić się zaczęliśmy, dopiero',
            ],
            [
              'kiedy trzeba było rozłożyć namiot.',
              'kiedy trzeba było namiot rozłożyć.',
              'kiedy namiot trzeba było rozłożyć.',
              'kiedy było trzeba rozłożyć namiot.',
            ]
          ),
          ...mixed(
            ['Dopiero wtedy, kiedy', 'Dopiero kiedy'],
            [
              'trzeba było rozłożyć namiot,',
              'trzeba było namiot rozłożyć,',
              'namiot trzeba było rozłożyć,',
              'było trzeba rozłożyć namiot,',
            ],
            ['zaczęliśmy się kłócić.', 'zaczęliśmy kłócić się.']
          ),
          'Kiedy trzeba było rozłożyć namiot, dopiero wtedy zaczęliśmy się kłócić.',
          'Kiedy trzeba było namiot rozłożyć, dopiero wtedy zaczęliśmy się kłócić.',
          'Dopiero kiedy trzeba było rozłożyć namiot, wtedy zaczęliśmy się kłócić.',
        ],
        'zacząć namiotu kłótni',
        [
          'До палатки отпуск был сказкой. Начни со ссоры, а палатку оставь на конец.',
          'The holiday was a dream until the tent came out. Arguing first, tent last.',
        ],
        [
          'Dopiero wtedy, kiedy – только тогда, когда. Trzeba в прошедшем времени – trzeba było. Спали в машине, каждый у своей двери.',
          'Dopiero wtedy, kiedy is “not until”, and the past of trzeba is trzeba było. In the end they slept in the car, each by their own door.',
        ]
      )
    ),
  ],
  // 2. Zadzwonić po: the case after po, the verb that needs it, and a pronoun
  [
    easier(
      gap(
        'W wannie siedzi pająk. Zadzwoń po ___!',
        ['sąsiadka', 'sąsiadce', 'sąsiadkę'],
        2,
        [
          'Тут нужен смелый человек. Какой падеж после po, если просишь кого-то прийти?',
          'This calls for somebody brave. Which case follows po when you want a person to come?',
        ],
        [
          'Zadzwoń po sąsiadkę – вызови соседку: винительный падеж. А zadzwonić do sąsiadki – просто поболтать. У неё стальные нервы и пустая банка.',
          'Zadzwoń po sąsiadkę, in the accusative, gets her to come. Zadzwonić do sąsiadki would just be for a chat. She has nerves of steel and an empty jar.',
        ]
      )
    ),
    gap(
      'W hotelu ktoś chrapał pod naszym łóżkiem. Od razu ___ po kierownika.',
      ['zadzwoniliśmy', 'wezwaliśmy', 'poprosiliśmy'],
      0,
      [
        'После пропуска стоит po. Какой из трёх глаголов с ним дружит?',
        'There’s a po after the gap. Which of the three verbs gets on with it?',
      ],
      [
        'Zadzwonić po kierownika, но wezwać и poprosić kierownika, без po. Управляющий напомнил, что номер двухместный.',
        'It’s zadzwonić po kierownika, but wezwać or poprosić kierownika, without po. The manager pointed out that it was a double room.',
      ]
    ),
    harder(
      gap(
        'Mechanik chce tysiąc złotych, a szwagier tylko obiad, więc dzwonię po ___ i nastawiam rosół.',
        ['nim', 'niego', 'jego'],
        1,
        [
          'Вызывают кого? – винительный падеж. А что стоит прямо перед пропуском?',
          'You send for him, so it’s the accusative. And what stands right before the gap?',
        ],
        [
          'После предлога «его» – это niego: dzwonię po niego. А po nim – «после него». Szwagier, муж сестры или брат жены, в Польше по традиции чинит всё.',
          'After a preposition, “him” is niego. Po nim would be “after him”. A szwagier is a brother-in-law, and in Poland he can traditionally fix anything.',
        ]
      )
    ),
  ],
  // 3. Przestać in three forms: an order, a crowd, one person
  [
    easier(
      tiles(
        [
          'Перестань проверять телефон, это твоя свадьба!',
          'Stop checking your phone, it’s your wedding!',
        ],
        [
          'Przestań sprawdzać telefon, to twój ślub!',
          'Przestań telefon sprawdzać, to twój ślub!',
          'To twój ślub, przestań sprawdzać telefon!',
          'To twój ślub, przestań telefon sprawdzać!',
          'Telefon przestań sprawdzać, to twój ślub!',
          'To twój ślub, telefon przestań sprawdzać!',
        ],
        'telefonu twoja przestańcie',
        [
          'Священник уже дважды кашлянул. Какого рода ślub?',
          'The priest has already coughed twice. Is ślub masculine or feminine?',
        ],
        [
          'Przestań + инфинитив: przestań sprawdzać. Ślub – сама церемония, а wesele – застолье после неё. Вот там телефон и пригодится.',
          'Przestań + infinitive: przestań sprawdzać. The ślub is the ceremony, and the wesele is the party afterwards. That’s when you’ll want your phone.',
        ]
      )
    ),
    tiles(
      [
        'Болельщики перестали свистеть, когда судья показал чёрный пояс.',
        'The fans stopped whistling when the referee showed his black belt.',
      ],
      [
        ...mixed(
          ['Kibice przestali gwizdać,', 'Kibice gwizdać przestali,', 'Przestali gwizdać kibice,'],
          [
            'kiedy sędzia pokazał czarny pas.',
            'kiedy sędzia czarny pas pokazał.',
            'kiedy czarny pas pokazał sędzia.',
          ]
        ),
        ...mixed(
          [
            'Kiedy sędzia pokazał czarny pas,',
            'Kiedy sędzia czarny pas pokazał,',
            'Kiedy czarny pas pokazał sędzia,',
          ],
          ['kibice przestali gwizdać.', 'kibice gwizdać przestali.', 'przestali gwizdać kibice.']
        ),
        'Kibice, kiedy sędzia pokazał czarny pas, przestali gwizdać.',
      ],
      'przestały czarna pasa',
      [
        'Карточки у него кончились. А kibice – это люди, и глагол это знает.',
        'He’d run out of cards. And kibice are people, as the verb well knows.',
      ],
      [
        'Kibice przestali, а telefony przestały: -li бывает только у людей. Жёлтая карточка, красная карточка, чёрный пояс – всё по правилам.',
        'Kibice przestali, but telefony przestały: only people get -li. Yellow card, red card, black belt: all by the book.',
      ]
    ),
    harder(
      tiles(
        [
          'Очки нашлись, как только профессор перестал их искать. Они были у него на носу.',
          'The glasses turned up as soon as the professor stopped looking for them. They were on his nose.',
        ],
        [
          ...mixed(
            ['Okulary się znalazły,', 'Okulary znalazły się,', 'Znalazły się okulary,'],
            [
              'jak tylko profesor przestał ich szukać.',
              'jak tylko profesor ich przestał szukać.',
              'jak tylko przestał ich szukać profesor.',
            ],
            ['Miał je na nosie.', 'Na nosie je miał.']
          ),
          ...mixed(
            ['Jak tylko profesor przestał ich szukać,', 'Jak tylko profesor ich przestał szukać,'],
            ['okulary się znalazły.', 'okulary znalazły się.', 'znalazły się okulary.'],
            ['Miał je na nosie.', 'Na nosie je miał.']
          ),
        ],
        'znaleźć szuka nosem',
        [
          '«Искать их» и «иметь их»: по-польски это два разных «их».',
          '“Them” comes up twice, after szukać and after mieć. The cases are different.',
        ],
        [
          'Szukać требует родительного падежа: szukać ich. Mieć – винительного: miał je. Искать очки, между прочим, удобнее всего в очках.',
          'Szukać takes the genitive: szukać ich. Mieć takes the accusative: miał je. The best way to look for your glasses, by the way, is with your glasses on.',
        ]
      )
    ),
  ],
  // 4. Reports by ear: what is broken, and what only seems to be
  [
    easier(
      scene(
        'Co Szarlotka zauważa pod koniec rozmowy?',
        {
          lines: [
            [
              'szarlotka',
              'Halo? Chcę zgłosić awarię! Lodówka w ogóle nie chłodzi! Tak, jest włączona! Drzwi? Ojej, są otwarte!',
            ],
            ['teodor', 'To może je zamkniemy, zanim wezwiemy serwis?'],
          ],
        },
        ['Lodówka jest wyłączona.', 'Nie ma prądu.', 'Drzwi są otwarte.'],
        2,
        [
          'Сначала Шарлотка проверяет, включён ли холодильник. Что она проверяет потом?',
          'First Szarlotka checks whether the fridge is on. What does she check next?',
        ],
        [
          'Jest włączona относится к холодильнику, он включён. А są otwarte относится к дверце, которая по-польски всегда во множественном числе — drzwi.',
          'Jest włączona refers to the fridge, which is on. Są otwarte means the door is open. The Polish word for a door, drzwi, always takes the plural.',
        ]
      )
    ),
    scene(
      'Co pomyślała publiczność, kiedy zgasło światło?',
      {
        lines: [
          ['dzejson', 'Kto wpadł na pomysł, żeby śpiewać po ciemku?'],
          [
            'bociana',
            'Kochani, co za awaria! W połowie arii zgasło światło, a ja śpiewałam dalej! Publiczność myślała, że to nowoczesna reżyseria!',
          ],
        ],
      },
      ['To był koniec całej opery.', 'Tak miała wyglądać scena.', 'To był sygnał do przerwy.'],
      1,
      [
        'Сама Бочана называет это аварией. Какую версию она приписывает зрителям?',
        'Bociana calls it a fault. What explanation does she attribute to the audience?',
      ],
      [
        'Publiczność myślała, że to nowoczesna reżyseria — публика решила, что так задумал режиссёр. Певица ведь продолжала петь в темноте.',
        'Publiczność myślała, że to nowoczesna reżyseria means the audience took it for modern staging. The singer did carry on singing in the dark.',
      ]
    ),
    harder(
      scene(
        'Co jest nie tak z odkurzaczem?',
        {
          lines: [
            [
              'rudek',
              'Dzień dobry. Kupiłem u państwa odkurzacz i chciałbym zgłosić usterkę. Apetyt ma doskonały. Na razie zjadł dwie skarpetki, pilota i trochę mojego ogona.',
            ],
            ['karolina', 'Ma pan jeszcze paragon czy jego też zjadł?'],
          ],
        },
        ['Wciąga nie tylko kurz.', 'W ogóle nie sprząta.', 'Jest o wiele za głośny.'],
        0,
        [
          'Что общего у носков, пульта и хвоста?',
          'What do the socks, the remote and the tail have in common?',
        ],
        [
          'Wciąga nie tylko kurz – втягивает не только пыль. Apetyt doskonały – отличный аппетит. Пульт до сих пор переключает внутри каналы.',
          'Wciąga nie tylko kurz: it sucks up more than dust. Apetyt doskonały is an excellent appetite. The remote is still changing channels in there.',
        ]
      )
    ),
  ],
  // 5. Zgłosić: what, to whom, and zgłosić się
  [
    easier(
      tiles(
        [
          'Робот сломался. Сообщи об этом Деду Морозу!',
          'The robot’s broken. Report it to Father Christmas!',
        ],
        [
          ...mixed(
            ['Robot się zepsuł.', 'Zepsuł się robot.', 'Robot zepsuł się.'],
            ['Zgłoś to Mikołajowi!', 'Mikołajowi to zgłoś!', 'To zgłoś Mikołajowi!']
          ),
          ...mixed(
            ['Zgłoś to Mikołajowi!', 'Mikołajowi to zgłoś!'],
            ['Robot się zepsuł.', 'Zepsuł się robot.', 'Robot zepsuł się.']
          ),
        ],
        'zepsuła Mikołaja zgłaszać',
        [
          'Случай гарантийный. Сообщить кому? Это дательный падеж.',
          'It must still be under guarantee. Report it to whom? That’s the dative.',
        ],
        [
          'Zgłosić co? komu? – usterkę Mikołajowi. Подарки в Польше приносит Święty Mikołaj, так что и претензии к нему.',
          'You report it to somebody in the dative: zgłosić usterkę Mikołajowi. In Poland, Święty Mikołaj brings the presents, so he gets the complaints too.',
        ]
      )
    ),
    tiles(
      [
        'Если сантехник завтра не придёт, я заявлю о его пропаже.',
        'If the plumber doesn’t come tomorrow, I’ll report him missing.',
      ],
      [
        // It is clear who is missing, so jego may be left out.
        ...mixed(
          [
            'Jeśli hydraulik jutro nie przyjdzie,',
            'Jeśli jutro hydraulik nie przyjdzie,',
            'Jeśli hydraulik nie przyjdzie jutro,',
            'Jeśli jutro nie przyjdzie hydraulik,',
            'Jeśli nie przyjdzie jutro hydraulik,',
          ],
          ['zgłoszę jego zaginięcie.', 'zgłoszę zaginięcie.']
        ),
        ...mixed(
          ['Zgłoszę jego zaginięcie,', 'Zgłoszę zaginięcie,'],
          [
            'jeśli hydraulik jutro nie przyjdzie.',
            'jeśli jutro hydraulik nie przyjdzie.',
            'jeśli hydraulik nie przyjdzie jutro.',
            'jeśli jutro nie przyjdzie hydraulik.',
            'jeśli nie przyjdzie jutro hydraulik.',
          ]
        ),
      ],
      'go zaginięcia zgłosić',
      [
        'Он обещал прийти в понедельник. «Его» перед существительным – это go или jego?',
        'He was due on Monday. What you report in Polish is “his disappearance”.',
      ],
      [
        'Zgłosić zaginięcie – заявить о пропаже человека. Jego стоит при существительном, go – при глаголе. Особая примета: говорит «буду через час».',
        'Zgłosić zaginięcie is to report someone missing. Jego goes with a noun, go with a verb. Distinguishing feature: says “I’ll be there in an hour”.',
      ]
    ),
    harder(
      tiles(
        [
          'Я сообщил, что нашёл кошелёк, и сразу объявились пять владельцев.',
          'I reported that I’d found a wallet, and five owners came forward straight away.',
        ],
        mixed(
          ['Zgłosiłem, że znalazłem portfel, i'],
          [
            'od razu zgłosiło się pięciu właścicieli.',
            'od razu się zgłosiło pięciu właścicieli.',
            'zgłosiło się od razu pięciu właścicieli.',
            'zgłosiło się pięciu właścicieli od razu.',
            'pięciu właścicieli zgłosiło się od razu.',
            'pięciu właścicieli się zgłosiło od razu.',
            'pięciu właścicieli od razu się zgłosiło.',
            'pięciu właścicieli od razu zgłosiło się.',
            'od razu pięciu właścicieli się zgłosiło.',
            'od razu pięciu właścicieli zgłosiło się.',
            'od razu właścicieli zgłosiło się pięciu.',
            'właścicieli od razu zgłosiło się pięciu.',
            'właścicieli zgłosiło się od razu pięciu.',
          ]
        ),
        'zgłosili pięć właściciel',
        [
          'Кошелёк один, а хозяев многовато. Начиная с пяти глагол ведёт себя по-особому.',
          'One wallet, rather a lot of owners. From five up, the verb has a form of its own.',
        ],
        [
          'Zgłosić – сообщить, zgłosić się – откликнуться. При pięciu средний род: zgłosiło się. Осталось спросить каждого, сколько внутри денег.',
          'Zgłosić is to report, zgłosić się is to come forward. With pięciu the verb is neuter: zgłosiło się. Now ask each of them how much money was in it.',
        ]
      )
    ),
  ],
  // 6. Przestać again: an order, trousers in the plural, and an unreal condition
  [
    easier(
      gap(
        'Dzieci, ___ czesać psa moją szczotką!',
        ['przestańcie', 'przestań', 'przestaniesz'],
        0,
        [
          'Мама обращается к одному ребёнку или к нескольким?',
          'Is Mum talking to one child or to several?',
        ],
        [
          'Одному говорят przestań, нескольким – przestańcie. Собака, кстати, не жаловалась.',
          'One child hears przestań, several hear przestańcie. The dog, by the way, had no complaints.',
        ]
      )
    ),
    gap(
      'Spodnie ___ się dopinać zaraz po świętach. Chyba się zepsuły.',
      ['przestał', 'przestali', 'przestały'],
      2,
      [
        'Брюки и по-польски «они». А кто их носит, глаголу неважно.',
        'Trousers are “they” in Polish too. The verb doesn’t care who’s wearing them.',
      ],
      [
        'Przestali – о людях, przestały – о брюках, дверях и ножницах. Виновата, разумеется, ткань, а не двенадцать блюд на сочельник.',
        'Przestali is for people, przestały for trousers, doors and scissors. It’s the fabric’s fault, of course, and not the twelve dishes on Christmas Eve.',
      ]
    ),
    harder(
      gap(
        'Gdybym ___ palić, znowu czułbym zapachy. A mieszkam nad sklepem rybnym.',
        ['przestałem', 'przestał', 'przestanę'],
        1,
        [
          'В этой половине фразы окончание для «я» уже есть. Где оно спряталось?',
          'This half of the sentence already has its ending for “I”. Where is it hiding?',
        ],
        [
          'Gdybym przestał – «если бы я перестал»: -m уже есть в gdybym, второй раз оно не нужно. Лучшей отговорки для курильщика ещё не придумали.',
          'Gdybym przestał is “if I stopped”: gdybym already has the -m for “I”, so the verb doesn’t need one. As excuses for not quitting go, it’s hard to beat.',
        ]
      )
    ),
  ],
  // 7. Zacząć and zadzwonić po, alone or together
  [
    easier(
      tiles(
        ['Бартек начал петь. Вызывай такси!', 'Bartek’s started singing. Call a taxi!'],
        [
          ...mixed(
            ['Bartek zaczął śpiewać.', 'Bartek śpiewać zaczął.', 'Zaczął śpiewać Bartek.'],
            ['Zadzwoń po taksówkę!', 'Po taksówkę zadzwoń!']
          ),
          ...mixed(
            ['Zadzwoń po taksówkę!', 'Po taksówkę zadzwoń!'],
            ['Bartek zaczął śpiewać.', 'Bartek śpiewać zaczął.', 'Zaczął śpiewać Bartek.']
          ),
        ],
        'zaczęła taksówce śpiewają',
        [
          'Вечер удался, но пора домой. Какой падеж после po, если машина должна приехать?',
          'Lovely evening, but time to go. Which case does po take when you want a car to come?',
        ],
        [
          'Zaczął śpiewać – начал петь, zadzwonić po taksówkę – вызвать такси. Водителю лучше сразу дать на чай.',
          'Zaczął śpiewać: he’s started singing. Zadzwonić po taksówkę: to call a taxi. It’s best to tip the driver in advance.',
        ]
      )
    ),
    tiles(
      [
        'Как только мы начали красить потолок, кот начал красить пол.',
        'As soon as we started painting the ceiling, the cat started painting the floor.',
      ],
      [
        ...mixed(
          [
            'Jak tylko zaczęliśmy malować sufit,',
            'Jak tylko zaczęliśmy sufit malować,',
            'Jak tylko sufit zaczęliśmy malować,',
          ],
          [
            'kot zaczął malować podłogę.',
            'podłogę zaczął malować kot.',
            'kot podłogę zaczął malować.',
            'kot zaczął podłogę malować.',
            'zaczął kot malować podłogę.',
          ]
        ),
        ...mixed(
          [
            'Kot zaczął malować podłogę,',
            'Kot zaczął podłogę malować,',
            'Podłogę zaczął malować kot,',
          ],
          [
            'jak tylko zaczęliśmy malować sufit.',
            'jak tylko zaczęliśmy sufit malować.',
            'jak tylko sufit zaczęliśmy malować.',
          ]
        ),
      ],
      'zaczęła podłoga sufitem',
      [
        'Кто-то не закрыл банку с краской. Мы «начали», а он «начал»: формы разные.',
        'Somebody left the lid off the paint. Mind the two forms: “we started”, “he started”.',
      ],
      [
        'Jak tylko – «как только». Мы zaczęliśmy, кот zaczął. Работал он лапами и закончил раньше нас, на белом диване.',
        'Jak tylko is “as soon as”. We zaczęliśmy, the cat zaczął. He used his paws and finished before we did, on the white sofa.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда из крана начало литься вино, никто не хотел вызывать сантехника.',
          'When wine started coming out of the tap, nobody wanted to call a plumber.',
        ],
        [
          ...mixed(
            ['Kiedy'],
            [
              'z kranu zaczęło lecieć wino,',
              'z kranu zaczęło wino lecieć,',
              'z kranu wino zaczęło lecieć,',
              'zaczęło lecieć z kranu wino,',
              'zaczęło lecieć wino z kranu,',
              'zaczęło z kranu lecieć wino,',
              'wino zaczęło lecieć z kranu,',
              'wino zaczęło z kranu lecieć,',
              'wino z kranu zaczęło lecieć,',
            ],
            [
              'nikt nie chciał dzwonić po hydraulika.',
              'nikt nie chciał po hydraulika dzwonić.',
              'nikt po hydraulika nie chciał dzwonić.',
              'po hydraulika nikt nie chciał dzwonić.',
              'dzwonić po hydraulika nikt nie chciał.',
            ]
          ),
          ...mixed(
            [
              'Nikt nie chciał dzwonić po hydraulika,',
              'Nikt nie chciał po hydraulika dzwonić,',
              'Nikt po hydraulika nie chciał dzwonić,',
              'Po hydraulika nikt nie chciał dzwonić,',
              'Dzwonić po hydraulika nikt nie chciał,',
            ],
            ['kiedy'],
            [
              'z kranu zaczęło lecieć wino.',
              'z kranu zaczęło wino lecieć.',
              'z kranu wino zaczęło lecieć.',
              'zaczęło lecieć z kranu wino.',
              'zaczęło lecieć wino z kranu.',
              'zaczęło z kranu lecieć wino.',
              'wino zaczęło lecieć z kranu.',
              'wino zaczęło z kranu lecieć.',
              'wino z kranu zaczęło lecieć.',
            ]
          ),
        ],
        'zaczął wina hydraulikowi',
        [
          'Из польского крана вода не льётся, а «летит».',
          'In Polish, water doesn’t run out of a tap, it “flies” out.',
        ],
        [
          'Z kranu leci woda, а wino – среднего рода: zaczęło lecieć. И это не выдумка: так случилось в 2020 году в деревне под Моденой.',
          'Z kranu leci woda, and wino is neuter, so zaczęło lecieć. It isn’t made up, either: it happened in 2020 in a village near Modena.',
        ]
      )
    ),
  ],
  // 8. Zepsuć się: whose it is and what gender it is
  [
    easier(
      sort(
        [
          ...mixed(
            ['Nic nie zrobiłem,', 'Nie zrobiłem nic,'],
            ['samo się zepsuło!', 'samo zepsuło się!', 'zepsuło się samo!']
          ),
          ...mixed(
            ['Samo się zepsuło,', 'Samo zepsuło się,', 'Zepsuło się samo,'],
            ['nic nie zrobiłem!', 'nie zrobiłem nic!']
          ),
        ],
        [
          'Самое древнее оправдание на свете. Начни со слова «ничего».',
          'The oldest excuse in the world. Start with “nothing”.',
        ],
        [
          'Samo się zepsuło – «оно само». Nic требует второго отрицания: nic nie zrobiłem. Дети говорят так об игрушке, взрослые – о рабочем ноутбуке.',
          'Samo się zepsuło: it broke all by itself. Nic needs a second negative: nic nie zrobiłem. Children say it about toys, adults about the office laptop.',
        ]
      )
    ),
    gap(
      'Znowu mi się zepsuło ___, więc jadę do biura hulajnogą córki.',
      ['auto', 'samochód', 'rower'],
      0,
      [
        'Сломаться могло всё. Но посмотри на последнюю букву глагола.',
        'Any of the three could have broken. But look at the last letter of the verb.',
      ],
      [
        'Zepsuło się – средний род, значит, auto. Samochód и rower требуют zepsuł się. Зато звонок на самокате работает.',
        'Zepsuło się is neuter, so it has to be auto. Samochód and rower need zepsuł się. The bell on the scooter works, at least.',
      ]
    ),
    harder(
      gap(
        '___ zepsuł się budzik, więc nikt dziś nie pisał sprawdzianu.',
        ['Nauczycielka', 'Nauczycielki', 'Nauczycielce'],
        2,
        [
          'Хозяйка сломанной вещи стоит в том же падеже, что mi, ci и mu.',
          'The owner of a broken thing is in the same case as mi, ci and mu.',
        ],
        [
          'Zepsuł się komu? – nauczycielce: дательный падеж, и k превращается в c. Класс надеется, что починить будильник нельзя.',
          'The owner goes into the dative, and k turns into c: nauczycielka, nauczycielce. The class is hoping the alarm clock can’t be repaired.',
        ]
      )
    ),
  ],
  // 9. Zepsuć się of milk, a doorbell and a train
  [
    easier(
      tiles(
        [
          'Молоко испортилось. Кофе будет чёрный.',
          'The milk’s gone off. The coffee will be black.',
        ],
        [
          ...mixed(
            ['Mleko się zepsuło.', 'Zepsuło się mleko.', 'Mleko zepsuło się.'],
            ['Kawa będzie czarna.', 'Będzie czarna kawa.', 'Będzie kawa czarna.']
          ),
          ...mixed(
            ['Kawa będzie czarna.', 'Będzie czarna kawa.'],
            ['Mleko się zepsuło.', 'Zepsuło się mleko.', 'Mleko zepsuło się.']
          ),
          'Mleko się zepsuło. Czarna będzie kawa.',
        ],
        'zepsuł czarny kawę',
        [
          'Молоко не телефон, но глагол тот же. А какого рода kawa?',
          'Milk isn’t a phone, but the verb is the same. And what gender is kawa?',
        ],
        [
          'Zepsuć się – и «сломаться», и «испортиться». А kawa всегда женского рода, и никто о ней не спорит.',
          'Zepsuć się covers both: phones break, and milk goes off. One verb for the whole kitchen.',
        ]
      )
    ),
    tiles(
      [
        'У нас сломался звонок. Просим громко лаять, собака откроет.',
        'Our doorbell’s broken. Please bark loudly, and the dog will let you in.',
      ],
      [
        ...mixed(
          [
            'Zepsuł nam się dzwonek.',
            'Dzwonek nam się zepsuł.',
            'Dzwonek zepsuł nam się.',
            'Zepsuł się nam dzwonek.',
            'Dzwonek się nam zepsuł.',
            'Dzwonek zepsuł się nam.',
            'Nam się zepsuł dzwonek.',
            'Nam się dzwonek zepsuł.',
            // On a door it is clear whose doorbell it is.
            'Zepsuł się dzwonek.',
            'Dzwonek się zepsuł.',
            'Dzwonek zepsuł się.',
          ],
          [
            'Proszę głośno szczekać, pies otworzy.',
            'Proszę szczekać głośno, pies otworzy.',
            'Proszę głośno szczekać, otworzy pies.',
            'Proszę szczekać głośno, otworzy pies.',
            'Pies otworzy, proszę głośno szczekać.',
            'Pies otworzy, proszę szczekać głośno.',
          ]
        ),
        ...mixed(
          ['Proszę głośno szczekać, pies otworzy.', 'Proszę szczekać głośno, pies otworzy.'],
          [
            'Zepsuł nam się dzwonek.',
            'Dzwonek nam się zepsuł.',
            'Zepsuł się dzwonek.',
            'Dzwonek się zepsuł.',
          ]
        ),
      ],
      'zepsuła nas głośny',
      [
        'Записка на двери. Чей это звонок? Хватит одного короткого слова перед się.',
        'A note on a door. Whose doorbell is it? One short word before się will do.',
      ],
      [
        'Zepsuł nam się – «у нас сломался»: хозяева в дательном падеже. Почтальон, говорят, лает уже без акцента.',
        'Zepsuł nam się: the owners are in the dative. The postman, they say, now barks without an accent.',
      ]
    ),
    harder(
      tiles(
        [
          'Проводник говорит, что ничего не сломалось, просто машинист пошёл за кофе.',
          'The conductor says nothing’s broken, the driver’s just gone to get a coffee.',
        ],
        mixed(
          ['Konduktor mówi, że'],
          [
            'nic się nie zepsuło,',
            'się nic nie zepsuło,',
            'nie zepsuło się nic,',
            'się nie zepsuło nic,',
          ],
          [
            'tylko maszynista poszedł po kawę.',
            'tylko maszynista po kawę poszedł.',
            'tylko poszedł maszynista po kawę.',
            'tylko po kawę poszedł maszynista.',
            'maszynista tylko poszedł po kawę.',
            'maszynista tylko po kawę poszedł.',
            'maszynista poszedł tylko po kawę.',
          ]
        ),
        'za kawą zepsuły',
        [
          'Поезд стоит в поле. За кофе идут с тем же предлогом, с каким вызывают мастера.',
          'The train’s in a field. Going for coffee takes the same little word as calling in a repairman.',
        ],
        [
          'Po + винительный падеж – за тем, что нужно принести: iść po kawę, zadzwonić po pizzę. Ближайшее кафе, увы, в соседнем городе.',
          'Po + accusative is for whatever you want fetched: iść po kawę, zadzwonić po pizzę. The nearest café, sadly, is in the next town.',
        ]
      )
    ),
  ],
  // 10. Calls and messages about trouble: what they leave unsaid
  [
    easier(
      scene(
        'Po co Magda dzwoni po straż pożarną?',
        {
          context:
            'Halo, straż pożarna? Tu Magda. Mój kot siedzi na drzewie i boi się zejść. Ja też.',
        },
        ['Żeby pomogli tylko kotu.', 'Żeby pomogli jej i kotu.', 'Żeby zgasili pożar.'],
        1,
        ['О ком последние два слова?', 'Who are the last two words about?'],
        [
          'Ja też – и я: Магда тоже сидит на дереве и тоже боится слезть. Кот, скорее всего, справился бы и сам.',
          'Ja też: so is Magda. She’s up there too, and just as scared. The cat would probably have managed on his own.',
        ]
      )
    ),
    scene(
      'Dlaczego Teodor zadzwonił po fachowca?',
      {
        lines: [
          ['teodor', 'Zadzwoniłem po fachowca od pieców. Przyjdzie za pół roku.'],
          ['karolina', 'Po co? Przecież nasz piec działa!'],
          ['teodor', 'Dziś działa. Za pół roku może przestać.'],
        ],
      },
      ['Piec może się zepsuć.', 'Piec już się zepsuł.', 'Piec nie grzeje od pół roku.'],
      0,
      [
        'Сравни, что Теодор говорит о печи сегодня и через полгода.',
        'Compare what Teodor says about the boiler now and in six months.',
      ],
      [
        'Dziś działa значит «сегодня работает», а za pół roku może przestać — «через полгода может перестать». Столько и ждать мастера.',
        'Dziś działa means “it works today”. Za pół roku może przestać means “in six months it might stop working”, just when the repairman is due.',
      ]
    ),
    harder(
      scene(
        'Dlaczego na spotkaniach nikogo nie ma?',
        {
          context:
            'Mail z klubu: „Drodzy miłośnicy gór! W poniedziałek zepsuła się winda i od tej pory nikt nie przychodzi na nasze spotkania. Przypominamy, że jesteśmy tylko na czwartym piętrze”.',
        },
        ['Wszyscy wyjechali w góry.', 'Klub ma już nowy adres.', 'Nikt nie chce iść po schodach.'],
        2,
        [
          'Что случилось в понедельник и на каком этаже клуб?',
          'What happened on Monday, and which floor is the club on?',
        ],
        [
          'Od tej pory – с тех пор, то есть с поломки лифта. Miłośnicy gór – любители гор, но пятый этаж для них, видимо, высоковат.',
          'Od tej pory is “since then”, so ever since the lift broke down. Miłośnicy gór are mountain lovers, though apparently not on the stairs.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'apetyt ma doskonały': ['аппетит у него отличный', 'it has an excellent appetite'],
  'boi się zejść': ['боится слезть', 'is afraid to come down'],
  chłodzi: ['холодит', 'is cooling'],
  chrapał: ['храпел', 'was snoring'],
  'co za awaria': ['вот это поломка', 'what a breakdown'],
  czesać: ['расчёсывать', 'brushing'],
  'czułbym zapachy': ['я бы чувствовал запахи', 'I’d be able to smell things'],
  'do biura': ['в офис', 'to the office'],
  'drodzy miłośnicy gór': ['дорогие любители гор', 'dear mountain lovers'],
  'dwie skarpetki': ['два носка', 'two socks'],
  'dzwonię po': ['вызываю', 'I’m calling in'],
  'dzwoni po straż pożarną': ['вызывает пожарных', 'is calling the fire brigade'],
  fachowca: ['мастера', 'a repairman'],
  gdybym: ['если бы я', 'if I'],
  'hulajnogą córki': ['на самокате дочери', 'on my daughter’s scooter'],
  'ja też': ['я тоже', 'me too, I also'],
  'jest włączona': ['включён', 'is switched on'],
  'kupiłem u państwa': ['я купил у вас', 'I bought from you'],
  mail: ['письмо', 'an email'],
  mechanik: ['механик', 'the mechanic'],
  'mi się zepsuło': ['у меня сломалось', 'my … has broken'],
  'moją szczotką': ['моей щёткой', 'with my brush'],
  'może przestać': ['может перестать', 'may stop'],
  myślała: ['думала', 'thought'],
  'nad sklepem rybnym': ['над рыбным магазином', 'above a fish shop'],
  'nastawiam rosół': ['ставлю вариться бульон', 'I’m putting some broth on'],
  'nasz piec': ['наш котёл', 'our boiler'],
  'na czwartym piętrze': ['на пятом этаже', 'on the fourth floor'],
  'na drzewie': ['на дереве', 'up a tree'],
  'na nasze spotkania': ['на наши встречи', 'to our meetings'],
  'na razie zjadł': ['пока съел', 'so far it has eaten'],
  'na spotkaniach': ['на встречах', 'at the meetings'],
  'nikt nie przychodzi': ['никто не приходит', 'nobody comes'],
  'nikogo nie ma': ['никого нет', 'there’s nobody'],
  'nikt dziś nie pisał sprawdzianu': [
    'сегодня никто не писал контрольную',
    'nobody had a test today',
  ],
  'nowoczesna reżyseria': ['современная постановка', 'modern staging'],
  odkurzaczem: ['пылесосом', 'the vacuum cleaner'],
  'od pieców': ['по котлам', 'for boilers'],
  'od tej pory': ['с тех пор', 'since then'],
  ogona: ['хвоста', 'tail'],
  pająk: ['паук', 'a spider'],
  palić: ['курить', 'smoking'],
  'pod naszym łóżkiem': ['под нашей кроватью', 'under our bed'],
  'po kierownika': ['за управляющим', 'for the manager'],
  pomyślała: ['подумала', 'thought'],
  'są otwarte': ['открыта', 'is open'],
  'się dopinać': ['застёгиваться', 'doing up'],
  'się zepsuły': ['сломались', 'have broken'],
  spodnie: ['брюки', 'trousers'],
  szwagier: ['шурин, зять', 'my brother-in-law'],
  'straż pożarna': ['пожарная служба', 'the fire brigade'],
  'śpiewałam dalej': ['пела дальше', 'went on singing'],
  'tysiąc złotych': ['тысячу злотых', 'a thousand zlotys'],
  'w hotelu': ['в гостинице', 'at the hotel'],
  'w połowie arii': ['посреди арии', 'halfway through the aria'],
  wezwiemy: ['вызовем', 'we’ll call'],
  'wpadł na pomysł': ['придумал', 'came up with the idea'],
  'zadzwoniłem po': ['я вызвал', 'I’ve called in'],
  'zadzwonił po': ['вызвал', 'called in'],
  'zadzwoń po': ['вызови', 'get … to come'],
  zamkniemy: ['закроем', 'we’ll close'],
  'zaraz po świętach': ['сразу после праздников', 'right after Christmas'],
  'zepsuła się winda': ['сломался лифт', 'the lift broke down'],
  'zepsuł się': ['сломался', 'broke'],
  'zgasło światło': ['погас свет', 'the lights went out'],
  'z klubu': ['из клуба', 'from the club'],
};
