import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. What works, and for whom.
  [
    easier(
      tiles(
        ['Отлично, мне тоже подходит!', 'Great, that works for me too!'],
        [
          'Super, mnie też pasuje!',
          'Mnie też pasuje, super!',
          'Super, pasuje też mnie!',
          'Super, pasuje mnie też!',
        ],
        'mną ja pasować',
        ['Подходит кому? «Мне» здесь под ударением.', 'Works for whom? The “me” is stressed here.'],
        [
          'Под ударением нужна полная форма: mnie też. С коротким mi порядок другой: też mi pasuje.',
          'A stressed “me” takes the full form: mnie też. With the short mi the order changes: też mi pasuje.',
        ]
      )
    ),
    tiles(
      [
        'Петуху подходит пять утра, а нам нет.',
        'Five in the morning works for the cockerel, but not for us.',
      ],
      [
        'Kogutowi pasuje piąta rano, a nam nie.',
        'Piąta rano pasuje kogutowi, a nam nie.',
        'Kogutowi piąta rano pasuje, a nam nie.',
        'Piąta rano kogutowi pasuje, a nam nie.',
        'Pasuje kogutowi piąta rano, a nam nie.',
        'Piąta rano pasuje kogutowi, a nie nam.',
        'Kogutowi pasuje piąta rano, a nie nam.',
        'Kogutowi, a nie nam, pasuje piąta rano.',
        'Kogutowi pasuje piąta rano, nam nie.',
        'Piąta rano pasuje kogutowi, nam nie.',
      ],
      'kogut nas piątej',
      [
        'Подходит кому? «Петух» и «мы» стоят в одном падеже.',
        'Works for whom? The cockerel and “us” take the same case.',
      ],
      [
        'Подходит кому? – kogutowi, nam. Подходит что? – piąta rano, без предлога.',
        'Works for whom? Kogutowi, nam, both dative. What works? Piąta rano, with no preposition.',
      ]
    ),
    harder(
      tiles(
        [
          'Дедушке подходит любое время, когда не идёт его любимый сериал.',
          'Any time works for Grandad, as long as his favourite soap isn’t on.',
        ],
        [
          'Dziadkowi pasuje każda godzina, o której nie leci jego ulubiony serial.',
          'Dziadkowi pasuje każda godzina, o której jego ulubiony serial nie leci.',
          'Dziadkowi pasuje każda godzina, o której nie leci ulubiony serial.',
          'Pasuje dziadkowi każda godzina, o której nie leci jego ulubiony serial.',
          'Pasuje dziadkowi każda godzina, o której jego ulubiony serial nie leci.',
          'Każda godzina, o której nie leci jego ulubiony serial, pasuje dziadkowi.',
          'Każda godzina, o której jego ulubiony serial nie leci, pasuje dziadkowi.',
          'Każda godzina, o której nie leci jego ulubiony serial, dziadkowi pasuje.',
          'Każda godzina, o której jego ulubiony serial nie leci, dziadkowi pasuje.',
          'Dziadkowi każda godzina, o której nie leci jego ulubiony serial, pasuje.',
          'Dziadkowi każda godzina, o której jego ulubiony serial nie leci, pasuje.',
          'Dziadkowi każda godzina pasuje, o której nie leci jego ulubiony serial.',
          'Dziadkowi każda godzina pasuje, o której jego ulubiony serial nie leci.',
          'Każda godzina pasuje dziadkowi, o której nie leci jego ulubiony serial.',
          'Każda godzina pasuje dziadkowi, o której jego ulubiony serial nie leci.',
        ],
        'dziadek ulubionego serialu',
        [
          'Здесь «когда» – это «в который час». А сериал – подлежащее.',
          'In Polish it’s “any hour at which…”. And the soap is the subject.',
        ],
        [
          'Отрицание не трогает подлежащее: nie leci jego ulubiony serial. Leci – «идёт» о фильмах и передачах: co dziś leci?',
          'Negation leaves the subject alone: nie leci jego ulubiony serial. Leci is how you say something is on TV: co dziś leci?',
        ]
      )
    ),
  ],
  // 2. Busy until when.
  [
    easier(
      gap(
        'Łazienka jest zajęta do ___. Siostra się maluje.',
        ['osiem', 'ósma', 'ósmej'],
        2,
        [
          'Час называют порядковым числительным, как «восьмой».',
          'Clock time uses ordinals, as in “the eighth”.',
        ],
        [
          'Ósma, а не osiem: часы называют порядковыми числительными. После do – родительный падеж: do ósmej.',
          'Ósma, not osiem: clock time uses ordinals. Do takes the genitive: do ósmej.',
        ]
      )
    ),
    gap(
      'Zjedz moją kolację, ale deser zostaw! Jestem dziś zajęty do ___, wrócę ostatnim autobusem.',
      ['późno', 'późna', 'późnego'],
      1,
      ['Так же устроено do rana.', 'Do rana works the same way.'],
      [
        'Do późna – допоздна, по образцу do rana. А do późnego требует существительного: do późnego wieczora.',
        'Do późna means “until late”, just like do rana. Do późnego would need a noun: do późnego wieczora.',
      ]
    ),
    harder(
      gap(
        'Nie pytaj mnie o wolny weekend. Jestem zajęta do ___, bo urodziły nam się bliźniaki.',
        ['odwołania', 'zobaczenia', 'dyspozycji'],
        0,
        [
          'Так пишут на дверях, когда неизвестно, откроют ли их вообще.',
          'You see it on a closed door when nobody knows if it will ever open again.',
        ],
        [
          'Do odwołania – до особого распоряжения. Do zobaczenia – прощание, а do dyspozycji – «к вашим услугам».',
          'Do odwołania means “until further notice”. Do zobaczenia is a goodbye, and do dyspozycji means “at your service”.',
        ]
      )
    ),
  ],
  // 3. Can it be done, can it be squeezed in.
  [
    easier(
      tiles(
        ['Я справлюсь, это всего четыре этажа.', 'I’ll manage, it’s only four floors.'],
        [
          'Dam radę, to tylko cztery piętra.',
          'To tylko cztery piętra, dam radę.',
          'Tylko cztery piętra, to dam radę.',
          'Dam radę, tylko cztery piętra.',
          'Tylko cztery piętra, dam radę.',
        ],
        'rady pięter dasz',
        [
          'Справиться – выражение со словом rada. Отрицания здесь нет.',
          '“Manage” is the phrase with rada. There’s no negation here.',
        ],
        [
          'Dam radę, но nie dam rady. И cztery piętra, но pięć pięter.',
          'Dam radę, but nie dam rady. And cztery piętra, but pięć pięter.',
        ]
      )
    ),
    tiles(
      [
        'Сможем втиснуть в багажник ещё один чемодан?',
        'Can we squeeze one more suitcase into the boot?',
      ],
      [
        'Damy radę wcisnąć do bagażnika jeszcze jedną walizkę?',
        'Damy radę wcisnąć jeszcze jedną walizkę do bagażnika?',
        'Damy radę do bagażnika wcisnąć jeszcze jedną walizkę?',
        'Damy radę do bagażnika jeszcze jedną walizkę wcisnąć?',
        'Damy radę jeszcze jedną walizkę wcisnąć do bagażnika?',
        'Damy radę jeszcze jedną walizkę do bagażnika wcisnąć?',
        'Damy radę jeszcze wcisnąć jedną walizkę do bagażnika?',
        'Damy radę jeszcze wcisnąć do bagażnika jedną walizkę?',
        'Damy radę wcisnąć jeszcze do bagażnika jedną walizkę?',
        'Damy jeszcze radę wcisnąć jedną walizkę do bagażnika?',
        'Damy jeszcze radę wcisnąć do bagażnika jedną walizkę?',
        'Do bagażnika damy radę wcisnąć jeszcze jedną walizkę?',
        'Do bagażnika damy radę jeszcze jedną walizkę wcisnąć?',
        'Do bagażnika damy jeszcze radę wcisnąć jedną walizkę?',
        'Jeszcze jedną walizkę damy radę wcisnąć do bagażnika?',
        'Jeszcze jedną walizkę damy radę do bagażnika wcisnąć?',
      ],
      'jeden walizka bagażnik',
      ['Чемодан по-польски женского рода.', 'A suitcase is feminine in Polish.'],
      [
        'Wcisnąć co? – jeszcze jedną walizkę, винительный падеж. Куда? – do bagażnika.',
        'You squeeze in jeszcze jedną walizkę, the accusative. Where to? Do bagażnika.',
      ]
    ),
    harder(
      tiles(
        [
          'Я не смогу посмотреть этот ужастик иначе как из-под одеяла.',
          'There’s no way I can watch this horror film except from under a blanket.',
        ],
        [
          'Nie dam rady obejrzeć tego horroru inaczej niż spod koca.',
          'Nie dam rady tego horroru obejrzeć inaczej niż spod koca.',
          'Tego horroru nie dam rady obejrzeć inaczej niż spod koca.',
          'Tego horroru nie dam rady inaczej obejrzeć niż spod koca.',
          'Nie dam rady tego horroru inaczej obejrzeć niż spod koca.',
          'Nie dam rady inaczej obejrzeć tego horroru niż spod koca.',
          'Nie dam rady inaczej niż spod koca obejrzeć tego horroru.',
          'Inaczej niż spod koca nie dam rady obejrzeć tego horroru.',
          'Inaczej niż spod koca nie dam rady tego horroru obejrzeć.',
          'Inaczej niż spod koca tego horroru nie dam rady obejrzeć.',
          'Tego horroru inaczej niż spod koca nie dam rady obejrzeć.',
          'Tego horroru inaczej nie dam rady obejrzeć niż spod koca.',
          'Obejrzeć tego horroru nie dam rady inaczej niż spod koca.',
          'Obejrzeć tego horroru inaczej niż spod koca nie dam rady.',
        ],
        'ten horror radę',
        ['Посмотреть что? Но впереди стоит nie.', 'Watch what? Remember the nie at the front.'],
        [
          'Nie дотягивается и до дополнения второго глагола: nie dam rady obejrzeć tego horroru. Inaczej niż – «иначе как».',
          'Nie reaches as far as the object of the second verb: nie dam rady obejrzeć tego horroru. Inaczej niż is “other than”.',
        ]
      )
    ),
  ],
  // 4. Understand when, and why.
  [
    easier(
      scene(
        'Co Teodor chce robić po piątej?',
        {
          lines: [
            ['karolina', 'Dasz radę przyjść na kawę o czwartej?'],
            ['teodor', 'Nie, do piątej maluję ścianę.'],
            ['karolina', 'A po piątej?'],
            ['teodor', 'Po piątej będę patrzeć, jak schnie.'],
          ],
        },
        ['Oglądać ścianę.', 'Kończyć malowanie.', 'Pić kawę z Karoliną.'],
        0,
        [
          'Обрати внимание на глаголы до и после po piątej.',
          'Compare the verbs before and after po piątej.',
        ],
        [
          'До пяти он красит, а потом смотрит, как сохнет стена. Кофе подождёт.',
          'He paints until five and then watches the wall dry. The coffee can wait.',
        ]
      )
    ),
    scene(
      'Dlaczego panu Rudkowi pasuje ósma?',
      {
        lines: [
          ['dzejson', 'Panie Rudku, jutro o ósmej rano mam trening w domu. Pasuje panu?'],
          ['rudek', 'Nad moją głową?'],
          ['dzejson', 'No tak. I sztanga czasem spada.'],
          ['rudek', 'Pasuje. O ósmej będę już u siostry, na drugim końcu miasta.'],
        ],
      },
      ['Bo chce ćwiczyć z Dzejsonem.', 'Bo Dzejson obiecał ciszę.', 'Bo nie będzie go w domu.'],
      2,
      ['Где Рудек будет в восемь?', 'Where will Rudek be at eight?'],
      [
        'В восемь он уже у сестры на другом конце города. Штанга может падать сколько угодно.',
        'By eight he’ll be at his sister’s, across town. The barbell can fall as often as it likes.',
      ]
    ),
    harder(
      scene(
        'Kiedy zegarmistrz może najwcześniej naprawić zegarek?',
        {
          lines: [
            ['karolina', 'Mogę przyjść teraz albo w środę. Kiedy pan ma czas?'],
            [
              'professor',
              'Do środy jestem zajęty, a potem zamykam zakład na święta. Zegarek naprawię najwcześniej w styczniu. Chyba że przyjdzie pani teraz: mam akurat okienko, bo klient zaspał.',
            ],
          ],
        },
        ['W środę.', 'Od razu.', 'W styczniu.'],
        1,
        [
          'Дослушай до chyba że: после этих слов план меняется.',
          'Wait for chyba że: the plan changes after it.',
        ],
        [
          'Chyba że значит «разве что». Из-за проспавшего клиента у часовщика есть окно прямо сейчас, а без этого окна пришлось бы ждать до января.',
          'Chyba że means “unless”. A customer overslept, so the watchmaker can squeeze her in now. Otherwise she’d have to wait until January.',
        ]
      )
    ),
  ],
  // 5. A gap in the day, in your own words.
  [
    easier(
      translate(
        ['У меня окно, пойдём погуляем!', 'I’ve got a free slot, let’s go for a walk!'],
        [
          'Mam okienko, chodźmy na spacer!',
          'Mam okienko, chodź na spacer!',
          'Mam okienko, idziemy na spacer!',
          'Mam okienko, idźmy na spacer!',
          'Mam okienko, pójdźmy na spacer!',
          'Mam okienko, chodźmy pospacerować!',
          'Mam okienko, chodźmy się przejść!',
          'Mam okienko, chodź się przejść!',
          'Mam okienko, przejdźmy się!',
          'Mam okienko, wyjdźmy na spacer!',
          'Mam okienko, może pójdziemy na spacer?',
          'Mam teraz okienko, chodźmy na spacer!',
          'Mam wolne okienko, chodźmy na spacer!',
          'Mam okienko, więc chodźmy na spacer!',
          'Chodźmy na spacer, mam okienko!',
          'Chodź na spacer, mam okienko!',
          'Mam wolną chwilę, chodźmy na spacer!',
          'Mam wolną chwilę, chodź na spacer!',
          'Mam wolną godzinę, chodźmy na spacer!',
          'Mam chwilę, chodźmy na spacer!',
          'Mam czas, chodźmy na spacer!',
          'Mam przerwę, chodźmy na spacer!',
          'Mam wolne, chodźmy na spacer!',
        ],
        [
          'Пойти на прогулку – na и винительный падеж.',
          'To go for a walk: na plus the accusative.',
        ],
        [
          'Chodźmy na spacer – «пойдём погуляем». Одному человеку можно сказать и просто chodź.',
          'Chodźmy na spacer: let’s go for a walk. To one person you can also just say chodź.',
        ]
      )
    ),
    translate(
      [
        'Тихо, у учительницы окно, и она спит!',
        'Shh, the teacher has a free period and she’s asleep!',
      ],
      [
        'Cicho, nauczycielka ma okienko i śpi!',
        'Cicho, nauczycielka ma okienko, śpi!',
        'Cicho, nauczycielka ma okienko i zasnęła!',
        'Cicho, pani ma okienko i śpi!',
        'Cicho, nasza pani ma okienko i śpi!',
        'Ciszej, nauczycielka ma okienko i śpi!',
        'Ciszej, pani ma okienko i śpi!',
        'Cisza, nauczycielka ma okienko i śpi!',
        'Cisza, pani ma okienko i śpi!',
        'Cii, nauczycielka ma okienko i śpi!',
        'Ciii, nauczycielka ma okienko i śpi!',
        'Cii, pani ma okienko i śpi!',
        'Bądź cicho, nauczycielka ma okienko i śpi!',
        'Bądźcie cicho, nauczycielka ma okienko i śpi!',
        'Cicho, nauczycielka ma wolną godzinę i śpi!',
        'Cicho, nauczycielka ma wolną lekcję i śpi!',
        'Cicho, nauczycielka ma przerwę i śpi!',
        'Cicho, nauczycielka ma wolne i śpi!',
      ],
      [
        'Вспомни mam okienko. А как сказать это о ней?',
        'Think of mam okienko. How do you say it about her?',
      ],
      [
        'По-польски окно «имеют»: nauczycielka ma okienko, а не u nauczycielki. В школе это свободный урок посреди дня.',
        'At school an okienko is a free period in the middle of the day. To hush people you say cicho or ciszej.',
      ]
    ),
    harder(
      translate(
        [
          'В пятницу после обеда у меня было окно, но шеф его сразу заметил.',
          'On Friday afternoon I had a free slot, but the boss spotted it straight away.',
        ],
        [
          'W piątek po południu miałem okienko, ale szef od razu je zauważył',
          'W piątek po południu miałam okienko, ale szef od razu je zauważył',
          'W piątek po południu miałem okienko, ale szef je od razu zauważył',
          'W piątek po południu miałam okienko, ale szef je od razu zauważył',
          'Miałem okienko w piątek po południu, ale szef od razu je zauważył',
          'Miałam okienko w piątek po południu, ale szef od razu je zauważył',
          'Miałem okienko w piątek po południu, ale szef je od razu zauważył',
          'Miałam okienko w piątek po południu, ale szef je od razu zauważył',
          'Miałem w piątek po południu okienko, ale szef od razu je zauważył',
          'Miałam w piątek po południu okienko, ale szef od razu je zauważył',
          'Miałem w piątek po południu okienko, ale szef je od razu zauważył',
          'Miałam w piątek po południu okienko, ale szef je od razu zauważył',
          'W piątek po obiedzie miałem okienko, ale szef od razu je zauważył',
          'W piątek po obiedzie miałam okienko, ale szef od razu je zauważył',
          'W piątek po obiedzie miałem okienko, ale szef natychmiast je zauważył',
          'W piątek po obiedzie miałam okienko, ale szef natychmiast je zauważył',
          'W piątek po południu miałem okienko, ale szef zauważył je od razu',
          'W piątek po południu miałam okienko, ale szef zauważył je od razu',
          'W piątek po południu miałem okienko, ale szefowa od razu je zauważyła',
          'W piątek po południu miałam okienko, ale szefowa od razu je zauważyła',
          'W piątek po południu miałem okienko, ale szef natychmiast je zauważył',
          'W piątek po południu miałam okienko, ale szef natychmiast je zauważył',
          'W piątek po południu miałem okienko, ale szef od razu to zauważył',
          'W piątek po południu miałam okienko, ale szef od razu to zauważył',
          'W piątek po południu miałem wolną chwilę, ale szef od razu ją zauważył',
          'W piątek po południu miałam wolną chwilę, ale szef od razu ją zauważył',
        ],
        [
          'Okienko – среднего рода. Каким местоимением его заменить?',
          'Okienko is neuter. Which pronoun stands for it?',
        ],
        [
          'Заметил что? – je: okienko среднего рода. Go подошло бы к слову мужского рода, например termin.',
          'He spotted what? Je, because okienko is neuter. Go would stand for a masculine word such as termin.',
        ]
      )
    ),
  ],
  // 6. Busy until when, and what comes of it.
  [
    easier(
      tiles(
        ['То есть вы заняты до мая?', 'So you’re busy until May?'],
        [
          'Czyli jest pan zajęty do maja?',
          'Czyli pan jest zajęty do maja?',
          'Czyli do maja jest pan zajęty?',
          'Czyli jest pan do maja zajęty?',
          'Czyli pan do maja jest zajęty?',
          'Czyli do maja pan jest zajęty?',
          'Czyli pan jest do maja zajęty?',
          'Czyli zajęty jest pan do maja?',
          'Czyli pan zajęty jest do maja?',
          'Czyli pan zajęty do maja?',
          'Czyli do maja pan zajęty?',
          'Czyli pan do maja zajęty?',
        ],
        'maj maju od',
        ['До чего? Май меняет окончание.', 'Until when? The month changes its ending.'],
        [
          'Do maja – до мая, od maja – с мая. Падеж один и тот же, всё решает предлог.',
          'Do maja is “until May”, od maja is “from May”. The case is the same, so it all depends on the preposition.',
        ]
      )
    ),
    tiles(
      [
        'Корт занят до девяти, давай сыграем в шахматы.',
        'The court’s taken until nine, let’s play chess.',
      ],
      [
        'Kort jest zajęty do dziewiątej, zagrajmy w szachy.',
        'Kort do dziewiątej jest zajęty, zagrajmy w szachy.',
        'Kort jest do dziewiątej zajęty, zagrajmy w szachy.',
        'Kort zajęty jest do dziewiątej, zagrajmy w szachy.',
        'Do dziewiątej kort jest zajęty, zagrajmy w szachy.',
        'Kort zajęty do dziewiątej, zagrajmy w szachy.',
        'Kort do dziewiątej zajęty, zagrajmy w szachy.',
        'Do dziewiątej kort zajęty, zagrajmy w szachy.',
        'Zagrajmy w szachy, kort jest zajęty do dziewiątej.',
        'Zagrajmy w szachy, kort do dziewiątej jest zajęty.',
        'Zagrajmy w szachy, kort jest do dziewiątej zajęty.',
        'Zagrajmy w szachy, kort zajęty jest do dziewiątej.',
        'Zagrajmy w szachy, do dziewiątej kort jest zajęty.',
        'Zagrajmy w szachy, kort zajęty do dziewiątej.',
        'Zagrajmy w szachy, kort do dziewiątej zajęty.',
        'Zagrajmy w szachy, do dziewiątej kort zajęty.',
      ],
      'dziewiąta zajęta szachach',
      ['Играют во что? W и винительный падеж.', 'To play a game is grać w. Which case comes next?'],
      [
        'Grać w + винительный: w szachy, w karty. Kort – мужского рода, поэтому zajęty.',
        'Grać w takes the accusative: w szachy, w karty. Kort is masculine, so it’s zajęty.',
      ]
    ),
    harder(
      tiles(
        [
          'Каждый раз, когда надо помыть посуду, мой брат вдруг занят до полуночи.',
          'Every time the washing-up needs doing, my brother is suddenly busy until midnight.',
        ],
        [
          'Za każdym razem, kiedy trzeba pozmywać, mój brat jest nagle zajęty do północy.',
          'Za każdym razem, kiedy trzeba pozmywać, mój brat nagle jest zajęty do północy.',
          'Za każdym razem, kiedy trzeba pozmywać, brat jest nagle zajęty do północy.',
          'Za każdym razem, kiedy trzeba pozmywać, nagle mój brat jest zajęty do północy.',
          'Za każdym razem, kiedy trzeba pozmywać, mój brat jest nagle do północy zajęty.',
          'Mój brat jest nagle zajęty do północy za każdym razem, kiedy trzeba pozmywać.',
          'Mój brat jest nagle do północy zajęty za każdym razem, kiedy trzeba pozmywać.',
          'Mój brat nagle jest zajęty do północy za każdym razem, kiedy trzeba pozmywać.',
          'Nagle mój brat jest zajęty do północy za każdym razem, kiedy trzeba pozmywać.',
          'Mój brat za każdym razem, kiedy trzeba pozmywać, jest nagle zajęty do północy.',
          'Mój brat za każdym razem, kiedy trzeba pozmywać, nagle jest zajęty do północy.',
          'Za każdym razem mój brat jest nagle zajęty do północy, kiedy trzeba pozmywać.',
          'Za każdym razem mój brat nagle jest zajęty do północy, kiedy trzeba pozmywać.',
          'Kiedy trzeba pozmywać, mój brat za każdym razem jest nagle zajęty do północy.',
          'Kiedy trzeba pozmywać, mój brat za każdym razem nagle jest zajęty do północy.',
          'Kiedy trzeba pozmywać, za każdym razem mój brat jest nagle zajęty do północy.',
          'Kiedy trzeba pozmywać, za każdym razem mój brat nagle jest zajęty do północy.',
          'Kiedy trzeba pozmywać, mój brat jest za każdym razem nagle zajęty do północy.',
        ],
        'każdy raz północ',
        ['«Каждый раз» – выражение с предлогом za.', '“Every time” is a phrase with za.'],
        [
          'Za każdym razem, kiedy… – каждый раз, когда: творительный падеж. До полуночи – do północy.',
          'Za każdym razem, kiedy… is “every time”, in the instrumental. Until midnight is do północy.',
        ]
      )
    ),
  ],
  // 7. At the earliest.
  [
    easier(
      tiles(
        [
          'Когда самое раннее ты вернёшь мне велосипед?',
          'What’s the earliest you can give me my bike back?',
        ],
        [
          'Kiedy najwcześniej oddasz mi rower?',
          'Kiedy najwcześniej mi oddasz rower?',
          'Kiedy najwcześniej mi rower oddasz?',
          'Kiedy oddasz mi rower najwcześniej?',
          'Kiedy oddasz mi najwcześniej rower?',
          'Kiedy mi oddasz rower najwcześniej?',
          'Kiedy mi oddasz najwcześniej rower?',
          'Kiedy mi najwcześniej oddasz rower?',
          'Kiedy mi najwcześniej rower oddasz?',
          'Kiedy mi rower najwcześniej oddasz?',
          'Kiedy mi rower oddasz najwcześniej?',
          'Najwcześniej kiedy oddasz mi rower?',
          'Najwcześniej kiedy mi oddasz rower?',
        ],
        'wcześnie roweru mną',
        [
          '«Самое раннее» – одно слово, и это не wcześnie.',
          '“The earliest” is a single word, and it isn’t wcześnie.',
        ],
        [
          'Kiedy najwcześniej…? – вопрос о самом раннем сроке. Wcześnie – просто «рано».',
          'Kiedy najwcześniej…? asks for the earliest possible time. Wcześnie is just “early”.',
        ]
      )
    ),
    tiles(
      [
        'Барабанщик встаёт самое раннее за час до концерта.',
        'The drummer gets up an hour before the gig at the earliest.',
      ],
      [
        'Perkusista wstaje najwcześniej godzinę przed koncertem.',
        'Perkusista najwcześniej wstaje godzinę przed koncertem.',
        'Perkusista wstaje godzinę przed koncertem najwcześniej.',
        'Perkusista najwcześniej godzinę przed koncertem wstaje.',
        'Najwcześniej perkusista wstaje godzinę przed koncertem.',
        'Najwcześniej godzinę przed koncertem wstaje perkusista.',
        'Najwcześniej godzinę przed koncertem perkusista wstaje.',
      ],
      'za do koncertu',
      [
        '«За час до» по-польски обходится без za.',
        'An hour before what? Mind the case after przed.',
      ],
      [
        'Godzinę przed + творительный: godzinę przed koncertem. А za godzinę – «через час».',
        'Godzinę przed takes the instrumental: godzinę przed koncertem. Za godzinę would be “in an hour’s time”.',
      ]
    ),
    harder(
      tiles(
        [
          'Наш мастер обещал прийти с самого утра, то есть самое раннее после обеда.',
          'Our handyman promised to come first thing in the morning, which means after lunch at the earliest.',
        ],
        [
          'Nasz fachowiec obiecał, że przyjdzie z samego rana, czyli najwcześniej po obiedzie.',
          'Nasz fachowiec obiecał, że przyjdzie z samego rana, czyli po obiedzie najwcześniej.',
          'Nasz fachowiec obiecał, że z samego rana przyjdzie, czyli najwcześniej po obiedzie.',
          'Nasz fachowiec obiecał, że z samego rana przyjdzie, czyli po obiedzie najwcześniej.',
        ],
        'obiadu ranem wcześniej',
        [
          'Обещал, что придёт. И проверь падеж после po.',
          'He promised that he’d come. And mind the case after po.',
        ],
        [
          'Z samego rana – с самого утра. После po – местный падеж: po obiedzie.',
          'Z samego rana means “first thing in the morning”. Po takes the locative: po obiedzie.',
        ]
      )
    ),
  ],
  // 8. Read a message and work out the rest.
  [
    easier(
      scene(
        'Kiedy mama najwcześniej wróci z boksu?',
        { context: 'Obiad masz w lodówce. Ja jestem na boksie do dziewiątej. Mama' },
        ['Po dziewiątej.', 'Przed dziewiątą.', 'Dokładnie o dziewiątej.'],
        0,
        ['До какого часа мама на тренировке?', 'What time does boxing practice finish?'],
        [
          'Na boksie do dziewiątej значит «на тренировке по боксу до девяти». Домой мама вернётся позже, а точное время она не называет.',
          'Na boksie do dziewiątej means “at boxing practice until nine”. She’ll get home later, though she doesn’t say exactly when.',
        ]
      )
    ),
    scene(
      'O co prosi autor wiadomości?',
      {
        context:
          'Mój pociąg odjeżdża o szóstej rano, a pierwszy autobus mam dopiero o siódmej. Masz samochód i dobre serce, prawda?',
      },
      ['Żeby mu kupić bilet.', 'Żeby go zawieźć na dworzec.', 'Żeby z nim pojechać autobusem.'],
      1,
      ['Успеет ли он к поезду на автобусе?', 'Will the bus get him to the train in time?'],
      [
        'Первый автобус идёт на час позже поезда. Поэтому он вспоминает о машине и добром сердце.',
        'The first bus leaves an hour after the train. Hence the car and the good heart.',
      ]
    ),
    harder(
      scene(
        'Co autorka myśli o kiosku?',
        {
          context:
            'Nie kupiłam ci biletu, bo kiosk jest zamknięty. Na szybie wisi kartka „Zaraz wracam”. Sądząc po kurzu, wisi tam od wakacji.',
        },
        [
          'Sprzedawca wyszedł tylko na chwilę.',
          'Dzisiaj zabrakło już biletów.',
          'Kiosk jest od dawna zamknięty.',
        ],
        2,
        ['О чём говорит пыль на записке?', 'What does the dust on the note tell you?'],
        [
          'Sądząc po kurzu – судя по пыли. Записка «сейчас вернусь» висит с лета, и верить ей не стоит.',
          'Sądząc po kurzu means “judging by the dust”. The “back in a minute” note has been there since the summer, so don’t believe it.',
        ]
      )
    ),
  ],
  // 9. An answer of your own.
  [
    easier(
      write(
        ['Согласись на один из двух вариантов.', 'Accept one of the two times.'],
        'Dobrze, pasuje mi siódma.',
        'Accept one of the two times, six or seven in the morning. A few words are enough.',
        [
          'Pasuje mi…, а дальше сам час, без предлога.',
          'Pasuje mi…, then just the hour, with no preposition.',
        ],
        [
          'Pasuje mi siódma или spotkajmy się o siódmej. Ворчать, что это рано, тоже можно.',
          'Pasuje mi siódma or spotkajmy się o siódmej. Grumbling about the early hour is fine too.',
        ],
        [['szarlotka', 'Idziemy jutro na basen? Mogę o szóstej albo o siódmej rano!']]
      )
    ),
    write(
      [
        'В восемь не получится. Объясни почему и назови самое раннее время, когда сможешь прийти.',
        'Eight doesn’t work. Explain why and give the earliest time you can come.',
      ],
      'O ósmej nie dam rady, bo mam wizytę u lekarza. Będę najwcześniej o dziesiątej.',
      'Say that eight o’clock does not work, give any reason, and name a time when the learner can come. Any later time is fine, with or without „najwcześniej”.',
      [
        'Причину вводит bo, а самое раннее время – слово на naj-.',
        'Bo introduces the reason, and a word with naj- introduces the earliest time.',
      ],
      [
        'Nie dam rady, bo… – отказ с причиной. Najwcześniej o dziesiątej – в десять или позже, когда рояль уже наверху.',
        'Nie dam rady, bo… gives your reason. Najwcześniej o dziesiątej is ten or later, when the piano is already upstairs.',
      ],
      [['bociana', 'Jutro o ósmej rano wnosimy po schodach mój fortepian! Dasz radę pomóc?']]
    ),
    harder(
      write(
        [
          'В четверг у тебя работа. Вежливо объясни это и предложи другое время.',
          'You’re working on Thursday. Explain this politely and suggest another time.',
        ],
        'Dzień dobry, w czwartek jestem w pracy do szesnastej i nie dam rady być w domu. Czy kontrola mogłaby się odbyć po siedemnastej albo w piątek rano?',
        'Politely tell the building management that the learner works on Thursday and cannot be at home between eight and two, and suggest another time or ask for one.',
        [
          'Вежливую просьбу к организации можно начать с czy mogliby państwo… или czy byłoby możliwe…',
          'A polite request to an office can start with czy mogliby państwo… or czy byłoby możliwe…',
        ],
        [
          'Czy kontrola mogłaby się odbyć…? звучит мягче, чем proszę przyjść później. Лучше сразу назвать один-два удобных варианта.',
          'Czy kontrola mogłaby się odbyć…? sounds softer than proszę przyjść później. It helps to offer one or two times that suit you.',
        ],
        [
          [
            'rudek',
            'Dzień dobry, tu administracja. W czwartek między ósmą a czternastą będzie kontrola gazu. Ktoś musi być w domu.',
          ],
        ]
      )
    ),
  ],
  // 10. Nothing works, for anyone.
  [
    easier(
      tiles(
        ['Тебе никогда ничего не подходит!', 'Nothing ever suits you!'],
        [
          'Nigdy nic ci nie pasuje!',
          'Nic ci nigdy nie pasuje!',
          'Nigdy ci nic nie pasuje!',
          'Nic nigdy ci nie pasuje!',
          'Nic ci nie pasuje nigdy!',
          'Nic nie pasuje ci nigdy!',
          'Nigdy nie pasuje ci nic!',
          'Nigdy ci nie pasuje nic!',
          'Nie pasuje ci nigdy nic!',
          'Nie pasuje ci nic nigdy!',
          'Nigdy nic nie pasuje ci!',
          'Nic nigdy nie pasuje ci!',
        ],
        'niczego cię coś',
        [
          'Отрицаний столько же, сколько в русской фразе.',
          'Polish repeats the negative: never, nothing and not.',
        ],
        [
          'Nic – подлежащее, поэтому не niczego. И глагол всё равно с nie: nigdy nic nie pasuje.',
          'Nic is the subject, so it isn’t niczego. The verb still needs nie: nigdy nic nie pasuje.',
        ]
      )
    ),
    tiles(
      ['Нашим детям не подходит никакое время для сна.', 'No bedtime suits our children.'],
      [
        'Naszym dzieciom nie pasuje żadna pora na spanie.',
        'Żadna pora na spanie nie pasuje naszym dzieciom.',
        'Naszym dzieciom żadna pora na spanie nie pasuje.',
        'Żadna pora na spanie naszym dzieciom nie pasuje.',
        'Nie pasuje naszym dzieciom żadna pora na spanie.',
        'Nie pasuje żadna pora na spanie naszym dzieciom.',
        'Naszym dzieciom nie pasuje na spanie żadna pora.',
        'Naszym dzieciom na spanie nie pasuje żadna pora.',
        'Naszym dzieciom na spanie żadna pora nie pasuje.',
        'Naszym dzieciom żadna pora nie pasuje na spanie.',
        'Na spanie naszym dzieciom nie pasuje żadna pora.',
        'Na spanie naszym dzieciom żadna pora nie pasuje.',
        'Na spanie nie pasuje naszym dzieciom żadna pora.',
        'Na spanie żadna pora nie pasuje naszym dzieciom.',
        'Na spanie żadna pora naszym dzieciom nie pasuje.',
        'Żadna pora nie pasuje naszym dzieciom na spanie.',
        'Żadna pora naszym dzieciom nie pasuje na spanie.',
      ],
      'dzieci naszymi żaden',
      ['Кому не подходит? И какого рода pora?', 'For whom? And what gender is pora?'],
      [
        'Кому? – naszym dzieciom. Pora – женского рода, поэтому żadna, и глагол с nie.',
        'For whom? Naszym dzieciom. Pora is feminine, so it’s żadna, and the verb keeps its nie.',
      ]
    ),
    harder(
      tiles(
        [
          'Ни одно время, которое предлагает тренер, не подходит моему будильнику.',
          'None of the times my trainer suggests works for my alarm clock.',
        ],
        [
          'Żadna z godzin, które proponuje trener, nie pasuje mojemu budzikowi.',
          'Żadna z godzin, które trener proponuje, nie pasuje mojemu budzikowi.',
          'Żadna z godzin, które proponuje trener, mojemu budzikowi nie pasuje.',
          'Żadna z godzin, które trener proponuje, mojemu budzikowi nie pasuje.',
          'Mojemu budzikowi nie pasuje żadna z godzin, które proponuje trener.',
          'Mojemu budzikowi nie pasuje żadna z godzin, które trener proponuje.',
          'Mojemu budzikowi żadna z godzin, które proponuje trener, nie pasuje.',
          'Mojemu budzikowi żadna z godzin, które trener proponuje, nie pasuje.',
          'Nie pasuje mojemu budzikowi żadna z godzin, które proponuje trener.',
          'Nie pasuje mojemu budzikowi żadna z godzin, które trener proponuje.',
        ],
        'godziny żaden budzik',
        [
          'Ни одна из чего? «Время» здесь – godzina, женский род.',
          'None of what? A time of day is godzina, which is feminine.',
        ],
        [
          'Żadna z + родительный падеж множественного числа: z godzin. Подходит кому? – mojemu budzikowi.',
          'Żadna z takes the genitive plural: z godzin. Works for whom? Mojemu budzikowi.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  administracja: ['управляющая компания', 'the building management'],
  akurat: ['как раз', 'right now, as it happens'],
  albo: ['или', 'or'],
  'autor wiadomości': ['автор сообщения', 'the writer of the message'],
  autorka: ['автор', 'the writer'],
  'będę patrzeć': ['буду смотреть', 'I’ll watch'],
  biletu: ['билет', 'a ticket'],
  bliźniaki: ['близнецы', 'twins'],
  boksu: ['тренировки по боксу', 'boxing practice'],
  'chyba że': ['разве что, если только не', 'unless'],
  'czasem spada': ['иногда падает', 'sometimes falls'],
  czternastą: ['14 часов', '2 p.m.'],
  deser: ['десерт', 'the dessert'],
  'dobre serce': ['доброе сердце', 'a good heart'],
  fortepian: ['рояль', 'grand piano'],
  gazu: ['газа', 'gas'],
  'jak schnie': ['как она сохнет', 'it dry'],
  kiosk: ['киоск', 'the kiosk'],
  kiosku: ['киоске', 'the kiosk'],
  kontrola: ['проверка', 'an inspection'],
  kurzu: ['пыли', 'the dust'],
  lodówce: ['холодильнике', 'the fridge'],
  'łazienka jest zajęta': ['ванная занята', 'the bathroom is taken'],
  maluję: ['крашу', 'I’m painting'],
  mama: ['мама', 'Mum'],
  'moją kolację': ['мой ужин', 'my dinner'],
  'na boksie': ['на боксе', 'at boxing'],
  'na drugim końcu miasta': ['на другом конце города', 'on the other side of town'],
  'nad moją głową': ['над моей головой', 'above my head'],
  'naprawić zegarek': ['починить часы', 'repair the watch'],
  'nie pytaj': ['не спрашивай', 'don’t ask'],
  'no tak': ['ну да', 'well, yes'],
  'o co': ['о чём', 'for what; about what'],
  'o wolny weekend': ['о свободных выходных', 'about a free weekend'],
  'od wakacji': ['с летних каникул', 'since the summer holidays'],
  ósmą: ['восемь (часов)', 'eight (o’clock)'],
  'ostatnim autobusem': ['последним автобусом', 'on the last bus'],
  'pasuje panu': ['вам подходит', 'does it suit you'],
  'po schodach': ['по лестнице', 'up the stairs'],
  pomóc: ['помочь', 'to help'],
  'przyjdzie pani': ['вы придёте', 'you come'],
  samochód: ['машина', 'a car'],
  'się maluje': ['красится', 'is doing her make-up'],
  siostra: ['сестра', 'my sister'],
  siostry: ['сестры', 'my sister’s'],
  styczniu: ['январе', 'January'],
  szybie: ['стекле', 'the window'],
  sztanga: ['штанга', 'the barbell'],
  'sądząc po': ['судя по', 'judging by'],
  ścianę: ['стену', 'the wall'],
  środy: ['среды', 'Wednesday'],
  'urodziły nam się': ['у нас родились', 'we’ve had'],
  wisi: ['висит', 'is hanging'],
  wnosimy: ['заносим', 'we’re carrying'],
  wrócę: ['вернусь', 'I’ll be back'],
  'zakład na święta': ['мастерскую на праздники', 'the shop for Christmas'],
  zamykam: ['закрываю', 'I’m closing'],
  'zaraz wracam': ['сейчас вернусь', 'back in a minute'],
  zaspał: ['проспал', 'has overslept'],
  'zegarek naprawię': ['часы починю', 'I’ll repair the watch'],
  zegarmistrz: ['часовщик', 'the watchmaker'],
  zjedz: ['съешь', 'eat'],
  zostaw: ['оставь', 'leave'],
};
