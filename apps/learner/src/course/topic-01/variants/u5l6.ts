import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** The parts of a sentence have their natural orders and wordings, and any of them go together. */
const mixed = (...parts: string[][]) =>
  parts.reduce((all, part) => all.flatMap((a) => part.map((b) => a + ' ' + b)));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Units 1 and 2: a free slot, and not before when.
  [
    easier(
      tiles(
        [
          'Собаку втисну сегодня, вас – только завтра.',
          'I can squeeze the dog in today, but I can’t fit you in until tomorrow.',
        ],
        [
          'Psa wcisnę dziś, pana dopiero jutro.',
          'Psa wcisnę dziś, a pana dopiero jutro.',
          'Psa dziś wcisnę, pana dopiero jutro.',
          'Psa dziś wcisnę, a pana dopiero jutro.',
          'Psa wcisnę dziś, pana jutro dopiero.',
          'Psa wcisnę dziś, a pana jutro dopiero.',
          'Psa dziś wcisnę, a pana jutro dopiero.',
          'Psa dziś, pana wcisnę dopiero jutro.',
          'Psa dziś, a pana wcisnę dopiero jutro.',
          'Psa dziś, pana dopiero jutro wcisnę.',
          'Psa dziś, a pana dopiero jutro wcisnę.',
          'Dziś wcisnę psa, pana dopiero jutro.',
          'Dziś wcisnę psa, a pana dopiero jutro.',
          'Dziś psa wcisnę, a pana dopiero jutro.',
          'Dziś psa wcisnę, pana dopiero jutro.',
          'Wcisnę psa dziś, pana dopiero jutro.',
          'Wcisnę psa dziś, a pana dopiero jutro.',
          'Wcisnę dziś psa, pana dopiero jutro.',
          'Wcisnę dziś psa, a pana dopiero jutro.',
          'Dziś wcisnę psa, a dopiero jutro pana.',
          'Psa wcisnę dziś, a dopiero jutro pana.',
          'Psa wcisnę dziś, a jutro dopiero pana.',
          'Pana wcisnę dopiero jutro, psa dziś.',
          'Pana wcisnę dopiero jutro, a psa dziś.',
          'Pana dopiero jutro wcisnę, a psa dziś.',
          'Dopiero jutro wcisnę pana, a psa dziś.',
        ],
        'a pies jutra',
        [
          'Втиснуть кого? И пёс, и клиент – в одном падеже.',
          'The dog and the client are both objects here, so mind the case.',
        ],
        [
          'Wcisnąć kogo? – psa, pana, винительный падеж. Dopiero jutro – не раньше завтрашнего дня. Пёс, видимо, записался заранее.',
          'Wcisnąć takes the accusative: psa, pana. Dopiero jutro: not until tomorrow. The dog must have booked ahead.',
        ]
      )
    ),
    tiles(
      [
        'У меня образовалось окно, так что наконец помою окна.',
        'A window’s opened up in my day, so I’ll finally clean the windows.',
      ],
      [
        'Zrobiło mi się okienko, więc wreszcie umyję okna.',
        'Zrobiło mi się okienko, więc umyję wreszcie okna.',
        'Zrobiło mi się okienko, więc wreszcie okna umyję.',
        'Zrobiło mi się okienko, więc okna wreszcie umyję.',
        'Zrobiło mi się okienko, więc okna umyję wreszcie.',
        'Zrobiło mi się okienko, więc umyję okna wreszcie.',
        'Okienko mi się zrobiło, więc wreszcie umyję okna.',
        'Okienko mi się zrobiło, więc umyję wreszcie okna.',
        'Zrobiło mi się okienko, wreszcie umyję okna.',
        'Zrobiło mi się okienko, umyję wreszcie okna.',
        'Wreszcie umyję okna, zrobiło mi się okienko.',
      ],
      'zrobił okien mnie',
      [
        'Одно окно – в расписании, остальные – в стенах. В польском это разные слова.',
        'One window is in your diary, the others are in the walls. Polish has a word for each.',
      ],
      [
        'Zrobiło mi się okienko – вдруг появилось свободное время. Okienko бывает в расписании, okno – в стене, и мыть пора именно второе.',
        'Zrobiło mi się okienko: a free slot has turned up. An okienko is in your diary, an okno is in the wall, and only the second kind needs washing.',
      ]
    ),
    harder(
      tiles(
        [
          'Я нашла окошко для спортзала, но только в следующем году и только если не будет дождя.',
          'I’ve found a slot for the gym, but not until next year, and only if it isn’t raining.',
        ],
        [
          'Znalazłam okienko na siłownię, ale dopiero w przyszłym roku i tylko jeśli nie będzie padać.',
          'Znalazłam na siłownię okienko, ale dopiero w przyszłym roku i tylko jeśli nie będzie padać.',
          'Okienko na siłownię znalazłam, ale dopiero w przyszłym roku i tylko jeśli nie będzie padać.',
          'Na siłownię znalazłam okienko, ale dopiero w przyszłym roku i tylko jeśli nie będzie padać.',
          'Na siłownię okienko znalazłam, ale dopiero w przyszłym roku i tylko jeśli nie będzie padać.',
          'Znalazłam okienko na siłownię, ale dopiero w przyszłym roku i tylko jeśli padać nie będzie.',
          'Znalazłam okienko na siłownię, ale dopiero w przyszłym roku i jeśli tylko nie będzie padać.',
          'Znalazłam okienko na siłownię, ale w przyszłym roku dopiero i tylko jeśli nie będzie padać.',
          'Znalazłam okienko na siłownię, ale dopiero w roku przyszłym i tylko jeśli nie będzie padać.',
          'Znalazłam okienko na siłownię, ale tylko jeśli nie będzie padać i dopiero w przyszłym roku.',
          'Znalazłam na siłownię okienko, ale tylko jeśli nie będzie padać i dopiero w przyszłym roku.',
        ],
        'siłownią przyszły rok',
        [
          '«Только» здесь дважды, но в польском это разные слова.',
          '“Not until” and “only” are two different words in Polish.',
        ],
        [
          'Dopiero – о времени: не раньше следующего года. Tylko – об условии: только в сухую погоду. Про крышу спортзала лучше не напоминать.',
          'Dopiero is about time: not until next year. Tylko sets a condition: only in dry weather. Best not to mention that the gym has a roof.',
        ]
      )
    ),
  ],
  // 2. Unit 3: a choice, a conclusion and a reported question.
  [
    easier(
      gap(
        'Jaki ładny rysunek! To kot ___ krowa? Ach, to ja!',
        ['czyli', 'czy', 'ani'],
        1,
        ['Кого нарисовал ребёнок? Догадок две.', 'What did the child draw? There are two guesses.'],
        [
          'Выбираем из двух: kot czy krowa? Czyli значит «то есть»: кот, то есть корова, – так не бывает. Даже на детских рисунках.',
          'Czy offers a choice: kot czy krowa? Czyli means “in other words”, and a cat isn’t another word for a cow. Not even in a child’s drawing.',
        ]
      )
    ),
    gap(
      'Dietetyk pozwolił mi jeść wszystko, co zielone, ___ lody pistacjowe też.',
      ['czyli', 'żeby', 'zamiast'],
      0,
      ['Вторая часть – вывод из первой.', 'The second part follows from the first.'],
      [
        'Czyli – «то есть», «значит»: зелёное можно, значит, можно и фисташковое. Żeby указывает цель, а zamiast – это «вместо».',
        'Czyli is “so”, “in other words”: green is allowed, so pistachio is too. Żeby is “so that”, for a purpose, and zamiast is “instead of”.',
      ]
    ),
    harder(
      gap(
        'Kiedy szef pyta, ___ są jeszcze jakieś pytania, ma na myśli „do widzenia”.',
        ['jeśli', 'że', 'czy'],
        2,
        [
          'Вспомни, с какого слова начинается сам вопрос шефа.',
          'Think of the boss’s actual question. Which word does it start with?',
        ],
        [
          'Вопрос Czy są pytania? и в пересказе сохраняет czy: pyta, czy są pytania. Jeśli – это условие. А задавать вопросы в этот момент небезопасно.',
          'Czy są pytania? keeps its czy when you report it: pyta, czy są pytania. Jeśli is “if” only in conditions. And whatever you do, don’t ask a question.',
        ]
      )
    ),
  ],
  // 3. I’d love to, but: unit 5 meets units 2 and 4.
  [
    easier(
      tiles(
        ['Я бы с радостью встала, но я ещё сплю.', 'I’d love to get up, but I’m still asleep.'],
        [
          'Chętnie bym wstała, ale jeszcze śpię.',
          'Chętnie bym wstała, ale śpię jeszcze.',
          'Chętnie bym wstał, ale jeszcze śpię.',
          'Chętnie bym wstał, ale śpię jeszcze.',
        ],
        'wstał wstać spać',
        [
          'После by – форма прошедшего времени, а сон пока продолжается.',
          'By goes with the past form, and the sleep isn’t over yet.',
        ],
        [
          'Chętnie bym wstała, ale… – вежливый отказ. Jeszcze śpię – ещё сплю, а już śpię – уже сплю. Будильнику, впрочем, всё равно.',
          'Chętnie bym wstała, ale… is a polite no. Jeszcze śpię: I’m still asleep. Już śpię: I’m already asleep. Not that the alarm clock cares.',
        ]
      )
    ),
    tiles(
      [
        'Все бы с радостью перенесли понедельник, но никто не знает на когда.',
        'Everyone would love to move Monday, but nobody knows when to.',
      ],
      [
        'Wszyscy chętnie by przełożyli poniedziałek, ale nikt nie wie na kiedy.',
        'Wszyscy by chętnie przełożyli poniedziałek, ale nikt nie wie na kiedy.',
        'Chętnie by wszyscy przełożyli poniedziałek, ale nikt nie wie na kiedy.',
        'Wszyscy chętnie by poniedziałek przełożyli, ale nikt nie wie na kiedy.',
        'Wszyscy by chętnie poniedziałek przełożyli, ale nikt nie wie na kiedy.',
        'Wszyscy by poniedziałek chętnie przełożyli, ale nikt nie wie na kiedy.',
        'Wszyscy poniedziałek chętnie by przełożyli, ale nikt nie wie na kiedy.',
        'Wszyscy poniedziałek by chętnie przełożyli, ale nikt nie wie na kiedy.',
        'Poniedziałek wszyscy chętnie by przełożyli, ale nikt nie wie na kiedy.',
        'Poniedziałek wszyscy by chętnie przełożyli, ale nikt nie wie na kiedy.',
        'Poniedziałek by wszyscy chętnie przełożyli, ale nikt nie wie na kiedy.',
        'Poniedziałek chętnie by wszyscy przełożyli, ale nikt nie wie na kiedy.',
        'Wszyscy chętnie by przełożyli poniedziałek, ale na kiedy, nikt nie wie.',
        'Wszyscy by chętnie przełożyli poniedziałek, ale na kiedy, nikt nie wie.',
        'Wszyscy chętnie by przełożyli poniedziałek, ale na kiedy, nie wie nikt.',
      ],
      'bym przełożyć poniedziałku',
      [
        'Wszyscy – множественное число. Проверь глагол.',
        'Wszyscy is “everyone”, but Polish treats it as a plural.',
      ],
      [
        'Wszyscy chętnie by przełożyli: у «они» by без окончания, а глагол во множественном числе. Na kiedy? – на какой день? Предложения принимаются до воскресенья.',
        'Wszyscy takes plain by and a plural verb: chętnie by przełożyli. Na kiedy? asks for the new date. Suggestions are welcome until Sunday.',
      ]
    ),
    harder(
      tiles(
        [
          'Я бы с радостью перенесла этот разговор, но поезд встал в туннеле, и бежать мне некуда.',
          'I’d gladly put off this conversation, but the train has stopped in a tunnel and I’ve got nowhere to run.',
        ],
        [
          'Chętnie bym przełożyła tę rozmowę, ale pociąg stanął w tunelu i nie mam dokąd uciec.',
          'Chętnie bym tę rozmowę przełożyła, ale pociąg stanął w tunelu i nie mam dokąd uciec.',
          'Tę rozmowę chętnie bym przełożyła, ale pociąg stanął w tunelu i nie mam dokąd uciec.',
          'Chętnie bym przełożyła tę rozmowę, ale pociąg stanął w tunelu i uciec nie mam dokąd.',
          'Chętnie bym tę rozmowę przełożyła, ale pociąg stanął w tunelu i uciec nie mam dokąd.',
          'Chętnie bym przełożyła tę rozmowę, ale pociąg stanął w tunelu, nie mam dokąd uciec.',
          'Chętnie bym przełożyła tę rozmowę, ale nie mam dokąd uciec, pociąg stanął w tunelu.',
          'Chętnie bym przełożył tę rozmowę, ale pociąg stanął w tunelu i nie mam dokąd uciec.',
          'Chętnie bym tę rozmowę przełożył, ale pociąg stanął w tunelu i nie mam dokąd uciec.',
          'Tę rozmowę chętnie bym przełożył, ale pociąg stanął w tunelu i nie mam dokąd uciec.',
          'Chętnie bym przełożył tę rozmowę, ale pociąg stanął w tunelu i uciec nie mam dokąd.',
          'Chętnie bym tę rozmowę przełożył, ale pociąg stanął w tunelu i uciec nie mam dokąd.',
          'Chętnie bym przełożył tę rozmowę, ale pociąg stanął w tunelu, nie mam dokąd uciec.',
          'Chętnie bym przełożył tę rozmowę, ale nie mam dokąd uciec, pociąg stanął w tunelu.',
        ],
        'przełożył tej tunel',
        [
          '«Некуда» в польском начинается с «не имею».',
          '“I’ve got nowhere to…” starts with “I don’t have” in Polish.',
        ],
        [
          'Бежать некуда – nie mam dokąd uciec, сесть негде – nie mam gdzie usiąść. Przełożyć co? – tę rozmowę, винительный падеж.',
          'Nie mam dokąd uciec: I’ve nowhere to run. Likewise nie mam gdzie usiąść: I’ve nowhere to sit. Przełożyć takes the accusative: tę rozmowę.',
        ]
      )
    ),
  ],
  // 4. Read a message: is it a no, a yes, or something in between?
  [
    easier(
      scene(
        'Jak Ola odpowiada na zaproszenie?',
        {
          lines: [
            ['teodor', 'Czekamy z tańcami na Olę. Co odpisała?'],
            [
              'karolina',
              'Dzięki za zaproszenie! Niestety jestem już w piżamie. Tak, wiem, że jest dopiero siódma. Bawcie się dobrze! Ola',
            ],
          ],
        },
        ['Chce przyjść w piżamie.', 'Proponuje spotkanie o siódmej.', 'Grzecznie odmawia.'],
        2,
        ['Кому желают хорошо повеселиться?', 'Who is being told to have a good time?'],
        [
          'Слова nie здесь нет, но niestety jestem już w piżamie говорит само за себя: вечер окончен, хотя ещё только семь. Bawcie się dobrze желают тем, кто веселится без нас.',
          'She never says no, but niestety jestem już w piżamie says it for her: the evening’s over, even at seven. Bawcie się dobrze is what you tell people who are about to have fun without you.',
        ]
      )
    ),
    scene(
      'Kiedy według wiadomości pojawi się Kuba?',
      {
        lines: [
          ['szarlotka', 'Kuba obiecał, że wniesie fortepian. Co pisze?'],
          [
            'dzejson',
            'Chętnie bym Ci pomógł w przeprowadzce, ale coś mi strzeliło w plecach, jak tylko przeczytałem Twoją wiadomość. Za to na parapetówkę dam radę przyjść! Kuba',
          ],
        ],
      },
      ['Na parapetówce.', 'Przy wnoszeniu fortepianu.', 'Przy pakowaniu mebli.'],
      0,
      ['Что ему по силам, а что нет?', 'What can he manage, and what can’t he?'],
      [
        'Таскать мебель спина не даёт, а на новоселье, parapetówkę, силы найдутся. Coś mi strzeliło w plecach – в спине что-то хрустнуло, и очень вовремя.',
        'His back won’t let him carry furniture, but he can manage the parapetówka, the housewarming party. Coś mi strzeliło w plecach: something went in my back, and just in time.',
      ]
    ),
    harder(
      scene(
        'Ile urlopu ma tym razem ciocia Halina?',
        {
          lines: [
            ['teodor', 'Ciocia ostatnio była u nas cały miesiąc. Co tym razem napisała?'],
            [
              'karolina',
              'Kochani! Dziękuję za zaproszenie na sylwestra. Chętnie bym została dłużej niż ostatnio, ale tym razem mam tylko dwa tygodnie urlopu. Poproszę ten sam pokój co zawsze. Ciocia Halina',
            ],
          ],
        },
        ['Cały miesiąc.', 'Dwa tygodnie.', 'Trzy tygodnie.'],
        1,
        [
          'Теодор вспоминает прошлый визит. Какой срок называет сама тётя?',
          'Teodor recalls her last visit. What length of time does she give this time?',
        ],
        [
          'Tym razem mam tylko dwa tygodnie urlopu значит «в этот раз у меня всего две недели отпуска». Сколько дней из них тётя проведёт в гостях, она не говорит.',
          'Tym razem mam tylko dwa tygodnie urlopu means “I’ve only got two weeks off this time”. She doesn’t say how much of that time she’ll spend visiting.',
        ]
      )
    ),
  ],
  // 5. Bad news in your own words: niestety.
  [
    easier(
      translate(
        ['К сожалению, я не шучу.', 'Unfortunately, I’m not joking.'],
        [
          'Niestety nie żartuję',
          'Nie żartuję, niestety',
          'Niestety ja nie żartuję',
          'Ja niestety nie żartuję',
          'Niestety wcale nie żartuję',
          'Niestety ja wcale nie żartuję',
          'Niestety to nie żart',
          'Niestety to nie jest żart',
          'Niestety to nie żarty',
          'Niestety to nie są żarty',
          'To niestety nie żart',
          'To niestety nie jest żart',
          'To nie żart, niestety',
          'Niestety to wcale nie żart',
          'Niestety mówię poważnie',
          'Niestety mówię serio',
          'Niestety mówię na serio',
          'Niestety ja mówię poważnie',
          'Niestety ja mówię serio',
          'Niestety mówię całkiem poważnie',
          'Niestety mówię zupełnie poważnie',
          'Niestety nie żartuję sobie',
          'Niestety nie robię sobie żartów',
          'Przykro mi, ale nie żartuję',
        ],
        ['Глагол образован от слова żart.', 'The verb comes from the noun żart.'],
        [
          'Żart – шутка, żartować – шутить. С niestety в начале улыбаться перестают сразу.',
          'Żart is a joke, and żartować is to joke. With niestety in front, people stop smiling at once.',
        ]
      )
    ),
    translate(
      [
        'К сожалению, соседи тоже купили себе караоке.',
        'Unfortunately, the neighbours have bought themselves a karaoke machine too.',
      ],
      [
        ...mixed(
          ['Niestety'],
          ['sąsiedzi', 'nasi sąsiedzi', 'moi sąsiedzi'],
          ['też', 'również', 'także'],
          ['kupili sobie', 'sobie kupili', 'kupili'],
          [
            'karaoke',
            'zestaw do karaoke',
            'sprzęt do karaoke',
            'maszynę do karaoke',
            'urządzenie do karaoke',
          ]
        ),
        ...mixed(
          ['Sąsiedzi niestety', 'Nasi sąsiedzi niestety', 'Moi sąsiedzi niestety'],
          ['też kupili sobie karaoke', 'też kupili karaoke']
        ),
        'Sąsiedzi też kupili sobie karaoke, niestety',
        'Sąsiedzi też kupili karaoke, niestety',
        'Niestety sąsiedzi też sprawili sobie karaoke',
        'Niestety karaoke kupili też sąsiedzi',
        'Niestety karaoke kupili sobie też sąsiedzi',
        'Niestety karaoke kupili również sąsiedzi',
        'Niestety karaoke kupili też nasi sąsiedzi',
      ],
      [
        'Sąsiad во множественном числе меняет гласную.',
        'Sąsiad changes a vowel in the plural. You can leave “machine” out.',
      ],
      [
        'Sąsiad – sąsiedzi: a в корне превращается в e. Też относится к соседям, поэтому стоит сразу после них. Похоже, начинается конкурс.',
        'Sąsiad – sąsiedzi: the a in the middle turns into e. Też is about the neighbours, so it comes right after them. Let the contest begin.',
      ]
    ),
    harder(
      translate(
        [
          'К сожалению, я слишком поздно поняла, что меня все слышат.',
          'Unfortunately, I realised too late that everyone could hear me.',
        ],
        mixed(
          [
            ...mixed(
              ['Niestety'],
              ['za późno', 'zbyt późno'],
              [
                'zrozumiałam,',
                'zrozumiałem,',
                'zorientowałam się,',
                'zorientowałem się,',
                'się zorientowałam,',
                'się zorientowałem,',
                'zdałam sobie sprawę,',
                'zdałem sobie sprawę,',
                'zdałam sobie sprawę z tego,',
                'zdałem sobie sprawę z tego,',
                'uświadomiłam sobie,',
                'uświadomiłem sobie,',
                'zauważyłam,',
                'zauważyłem,',
                'dotarło do mnie,',
              ]
            ),
            ...mixed(
              ['Niestety'],
              [
                'zrozumiałam',
                'zrozumiałem',
                'zorientowałam się',
                'zorientowałem się',
                'zdałam sobie sprawę',
                'zdałem sobie sprawę',
                'uświadomiłam sobie',
                'uświadomiłem sobie',
                'zauważyłam',
                'zauważyłem',
                'dotarło do mnie',
              ],
              ['za późno,', 'zbyt późno,']
            ),
          ],
          [
            'że wszyscy mnie słyszą',
            'że mnie wszyscy słyszą',
            'że słyszą mnie wszyscy',
            'że każdy mnie słyszy',
            'że wszyscy mnie słyszeli',
            'że wszyscy mogą mnie słyszeć',
            'że wszyscy mogli mnie słyszeć',
          ]
        ),
        ['«Слишком» – слово из двух букв.', '“Too” is a two-letter word here.'],
        [
          'Za późno – слишком поздно. Все слышат в тот же момент, поэтому время настоящее, как и в русском: że wszyscy mnie słyszą. Песня, кстати, всем понравилась.',
          'Za późno: too late. English says “could hear”, but Polish keeps the present: że wszyscy mnie słyszą. Everyone loved the song, by the way.',
        ]
      )
    ),
  ],
  // 6. So that’s what has become of it: czyli and the verbs of unit 4.
  [
    easier(
      tiles(
        [
          'То есть стоматолог отменил приём? Я его люблю!',
          'So the dentist has cancelled my appointment? I love him!',
        ],
        [
          'Czyli dentysta odwołał wizytę? Kocham go!',
          'Czyli wizytę odwołał dentysta? Kocham go!',
          'Czyli dentysta wizytę odwołał? Kocham go!',
          'Czyli wizytę dentysta odwołał? Kocham go!',
          'Czyli odwołał dentysta wizytę? Kocham go!',
        ],
        'wizyta odwołała niego',
        ['Dentysta кончается на -a, но это «он».', 'Dentysta ends in -a, but it’s a he.'],
        [
          'Dentysta – мужского рода: odwołał, kocham go. Отменил что? – wizytę. Редкий случай, когда стоматолога любят так искренне.',
          'Dentysta is masculine: odwołał, kocham go. Odwołać takes the accusative: wizytę. Dentists don’t often get this much love.',
        ]
      )
    ),
    tiles(
      [
        'То есть свадьба по-прежнему в силе, только жених сменился?',
        'So the wedding’s still on, it’s just the groom that’s changed?',
      ],
      [
        'Czyli ślub jest dalej aktualny, tylko pan młody się zmienił?',
        'Czyli ślub dalej jest aktualny, tylko pan młody się zmienił?',
        'Czyli ślub dalej aktualny, tylko pan młody się zmienił?',
        'Czyli ślub jest dalej aktualny, tylko zmienił się pan młody?',
        'Czyli ślub dalej jest aktualny, tylko zmienił się pan młody?',
        'Czyli ślub dalej aktualny, tylko zmienił się pan młody?',
        'Czyli ślub jest dalej aktualny, zmienił się tylko pan młody?',
        'Czyli ślub dalej jest aktualny, zmienił się tylko pan młody?',
        'Czyli ślub dalej aktualny, zmienił się tylko pan młody?',
        'Czyli ślub jest dalej aktualny, tylko się zmienił pan młody?',
        'Czyli ślub dalej jest aktualny, tylko się zmienił pan młody?',
        'Czyli ślub dalej aktualny, tylko się zmienił pan młody?',
        'Czyli ślub jest dalej aktualny, tylko się pan młody zmienił?',
        'Czyli ślub dalej jest aktualny, tylko się pan młody zmienił?',
        'Czyli ślub dalej aktualny, tylko się pan młody zmienił?',
        'Czyli ślub jest dalej aktualny, tylko pan młody zmienił się?',
        'Czyli ślub dalej jest aktualny, tylko pan młody zmienił się?',
        'Czyli ślub dalej aktualny, tylko pan młody zmienił się?',
        'Czyli tylko pan młody się zmienił, ślub jest dalej aktualny?',
        'Czyli tylko pan młody się zmienił, ślub dalej jest aktualny?',
        'Czyli tylko pan młody się zmienił, ślub dalej aktualny?',
      ],
      'ślubu aktualna zmieniła',
      [
        '«По-прежнему в силе» – короткое слово и прилагательное. Проверь его род.',
        '“Still on” is a short word plus an adjective. Check its gender.',
      ],
      [
        'Ślub – мужского рода, поэтому aktualny. Жених – pan młody, даже если ему семьдесят. Приглашения, наверное, придётся перепечатать.',
        'Ślub is masculine, so it’s aktualny. The groom is pan młody, “young gentleman”, even at seventy. The invitations may need reprinting.',
      ]
    ),
    harder(
      tiles(
        [
          'То есть наш рейс отменили, а чемоданы, которые мы сдали утром, уже загорают на Крите?',
          'So they’ve cancelled our flight, and the suitcases we checked in this morning are already sunbathing in Crete?',
        ],
        [
          ...mixed(
            ['Czyli nasz lot odwołali,', 'Czyli odwołali nasz lot,'],
            ['a walizki, które nadaliśmy rano,', 'a walizki, które rano nadaliśmy,'],
            [
              'już się opalają na Krecie?',
              'opalają się już na Krecie?',
              'już opalają się na Krecie?',
              'na Krecie już się opalają?',
              'na Krecie się już opalają?',
              'już się na Krecie opalają?',
              'już na Krecie się opalają?',
            ]
          ),
          ...mixed(
            ['Czyli nasz lot odwołali,', 'Czyli odwołali nasz lot,'],
            ['a na Krecie już się opalają walizki,', 'a na Krecie opalają się już walizki,'],
            ['które nadaliśmy rano?', 'które rano nadaliśmy?']
          ),
        ],
        'lotu Kretę których',
        [
          'Где сейчас чемоданы? Не куда, а именно где.',
          'Where are the suitcases now? Not where to, just where.',
        ],
        [
          'Nadać walizkę – сдать чемодан в багаж. Na Krecie – где, na Kretę – куда. Пока туда попали только чемоданы.',
          'Nadać walizkę is to check in a suitcase. Na Krecie is where something is, na Kretę is where it’s going. So far, only the suitcases have made it.',
        ]
      )
    ),
  ],
  // 7. By ear: yes or no, and what comes after ale.
  [
    easier(
      scene(
        'Dokąd zaprasza cię Dzejson?',
        {
          listen:
            'Cześć, tu Dzejson! Boli mnie noga, nie dam rady ćwiczyć. Ale zjeść pizzę dam radę! Idziesz?',
          actor: 'dzejson',
        },
        ['Do pizzerii.', 'Na siłownię.', 'Do lekarza.'],
        0,
        ['На что у него хватит сил?', 'What does he still feel up to?'],
        [
          'Nie dam rady ćwiczyć – тренироваться не смогу. Zjeść pizzę dam radę – а пиццу осилю. Ноги для этого не нужны.',
          'Nie dam rady ćwiczyć: I can’t work out. Zjeść pizzę dam radę: but I can manage a pizza. You don’t need your legs for that.',
        ]
      )
    ),
    scene(
      'Co zrobi pan Rudek?',
      {
        listen:
          'Dzień dobry, tu Rudek. Chodzi o sobotę. Chętnie bym nie przyszedł, ale podobno będzie sernik. Proszę mi zostawić miejsce w kącie.',
        actor: 'rudek',
      },
      ['Zostanie jednak w domu.', 'Przyjdzie na sernik.', 'Przyniesie własny sernik.'],
      1,
      ['Послушай, куда он вставил nie.', 'Listen for where he puts nie.'],
      [
        'Chętnie bym przyszedł, ale… – это вежливое «нет». У Рудека всё наоборот: chętnie bym nie przyszedł. Он бы лучше остался дома, но чизкейк важнее.',
        'Chętnie bym przyszedł, ale… is a polite no. Rudek turns it round with nie: he’d gladly stay away, but cheesecake is cheesecake.',
      ]
    ),
    harder(
      scene(
        'Przed czym Bociana ostrzega pierwszy rząd?',
        {
          listen:
            'Kochani, dziękuję, że przyszliście! Niestety mikrofon odmówił posłuszeństwa, ale ja nie. Kto siedzi w pierwszym rzędzie, może się jeszcze przesiąść.',
          actor: 'bociana',
        },
        ['Przed słabym dźwiękiem.', 'Przed odwołaniem koncertu.', 'Przed głośnym śpiewem.'],
        2,
        [
          'Пересесть она предлагает тем, кто сидит ближе всех. Почему?',
          'It’s the people closest to her who can still move. Why them?',
        ],
        [
          'Odmówić posłuszeństwa – «отказаться слушаться»: так говорят о сломавшейся технике. Микрофон сдался, а Бочана нет, и в первом ряду это услышат лучше всех.',
          'Odmówić posłuszeństwa, literally “to refuse obedience”, is what machines do when they break. The microphone has given up, Bociana hasn’t, and the front row will hear it best.',
        ]
      )
    ),
  ],
  // 8. Misheard, and what it was really about.
  [
    easier(
      tiles(
        ['Пёс ослышался: это звонок в фильме!', 'The dog misheard: it’s a doorbell in the film!'],
        [
          'Pies się przesłyszał, to dzwonek w filmie!',
          'Pies przesłyszał się, to dzwonek w filmie!',
          'Przesłyszał się pies, to dzwonek w filmie!',
          'Pies się przesłyszał, to w filmie dzwonek!',
          'Pies przesłyszał się, to w filmie dzwonek!',
          'To dzwonek w filmie, pies się przesłyszał!',
          'To dzwonek w filmie, pies przesłyszał się!',
          'To w filmie dzwonek, pies się przesłyszał!',
        ],
        'przesłyszała film dzwonka',
        ['Где этот звонок? Местный падеж.', 'Where’s that doorbell? Use the locative.'],
        [
          'Przesłyszał się – ослышался: звонят не нам, а героям фильма. Но гавкнуть на всякий случай стоило.',
          'Przesłyszał się: he heard it wrong. Nobody’s at our door, it’s only the film. Still, better safe than sorry.',
        ]
      )
    ),
    tiles(
      [
        'Кондитер ослышался, и теперь все думают, что маме исполняется шестьдесят.',
        'The baker misheard, and now everyone thinks Mum’s turning sixty.',
      ],
      [
        'Cukiernik się przesłyszał i teraz wszyscy myślą, że mama kończy sześćdziesiąt lat.',
        'Cukiernik przesłyszał się i teraz wszyscy myślą, że mama kończy sześćdziesiąt lat.',
        'Cukiernik się przesłyszał i teraz wszyscy myślą, że mama kończy sześćdziesiąt.',
        'Cukiernik przesłyszał się i teraz wszyscy myślą, że mama kończy sześćdziesiąt.',
        'Cukiernik się przesłyszał i wszyscy teraz myślą, że mama kończy sześćdziesiąt lat.',
        'Cukiernik przesłyszał się i wszyscy teraz myślą, że mama kończy sześćdziesiąt lat.',
        'Cukiernik się przesłyszał i wszyscy teraz myślą, że mama kończy sześćdziesiąt.',
        'Cukiernik przesłyszał się i wszyscy teraz myślą, że mama kończy sześćdziesiąt.',
        'Cukiernik się przesłyszał i wszyscy myślą teraz, że mama kończy sześćdziesiąt lat.',
        'Cukiernik przesłyszał się i wszyscy myślą teraz, że mama kończy sześćdziesiąt lat.',
        'Cukiernik się przesłyszał i wszyscy myślą teraz, że mama kończy sześćdziesiąt.',
        'Cukiernik się przesłyszał i teraz wszyscy myślą, że mama sześćdziesiąt lat kończy.',
        'Cukiernik przesłyszał się i teraz wszyscy myślą, że mama sześćdziesiąt lat kończy.',
        'Cukiernik się przesłyszał, teraz wszyscy myślą, że mama kończy sześćdziesiąt lat.',
        'Cukiernik przesłyszał się, teraz wszyscy myślą, że mama kończy sześćdziesiąt lat.',
        'Cukiernik się przesłyszał, teraz wszyscy myślą, że mama kończy sześćdziesiąt.',
        'Cukiernik przesłyszał się, teraz wszyscy myślą, że mama kończy sześćdziesiąt.',
        'Teraz wszyscy myślą, że mama kończy sześćdziesiąt lat, cukiernik się przesłyszał.',
      ],
      'mamie lata kończyć',
      ['По-польски годы «заканчивают».', 'In Polish you “finish” your years.'],
      [
        'По-русски «маме исполняется», а по-польски mama kończy. На самом деле ей пятьдесят, но pięćdziesiąt и sześćdziesiąt по телефону легко спутать.',
        'Mama kończy sześćdziesiąt lat: Mum’s turning sixty. She’s actually turning fifty, but pięćdziesiąt and sześćdziesiąt are easy to mix up on the phone.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда речь о мытье посуды, папа ничего не слышит, зато холодильник слышит даже из сада.',
          'When it comes to washing up, Dad can’t hear a thing, but he can hear the fridge even from the garden.',
        ],
        [
          ...mixed(
            ['Jeśli chodzi o zmywanie,', 'Jeśli o zmywanie chodzi,'],
            ['tata nic nie słyszy,', 'tata nie słyszy nic,', 'nic tata nie słyszy,'],
            [
              'za to lodówkę słyszy nawet z ogrodu.',
              'za to słyszy lodówkę nawet z ogrodu.',
              'za to nawet z ogrodu słyszy lodówkę.',
              'za to nawet z ogrodu lodówkę słyszy.',
              'za to lodówkę nawet z ogrodu słyszy.',
              'lodówkę za to słyszy nawet z ogrodu.',
            ]
          ),
          ...mixed(
            ['Tata nic nie słyszy,', 'Tata nie słyszy nic,'],
            ['jeśli chodzi o zmywanie,'],
            [
              'za to lodówkę słyszy nawet z ogrodu.',
              'za to słyszy lodówkę nawet z ogrodu.',
              'za to nawet z ogrodu słyszy lodówkę.',
            ]
          ),
          'Tata, jeśli chodzi o zmywanie, nic nie słyszy, za to lodówkę słyszy nawet z ogrodu.',
        ],
        'zmywaniu lodówką ogród',
        [
          'По-польски здесь не «когда речь», а «если речь».',
          'Where English says “when it comes to”, Polish starts with “if”.',
        ],
        [
          'Jeśli chodzi o + винительный – «что касается», «когда речь о». Za to – зато. Слух у папы отличный, просто избирательный.',
          'Jeśli chodzi o plus the accusative is “when it comes to” or “as for”. Za to brings in the contrast. Dad’s hearing is perfect, just selective.',
        ]
      )
    ),
  ],
  // 9. Say no and stay friends.
  [
    easier(
      write(
        [
          'Вежливо откажись. Хватит одной-двух фраз.',
          'Say no politely. A sentence or two will do.',
        ],
        'Dzięki, że pytasz, ale w sobotę mam już plany. Może innym razem!',
        'Politely turn down Teodor’s invitation to spend Saturday measuring windows. Thanks, a reason or another time are welcome. One or two short sentences are enough.',
        [
          'Спасибо, потом ale и готовая фраза о планах.',
          'Thanks, then ale and a ready-made line about your plans.',
        ],
        [
          'Dzięki, ale mam już plany – вежливо и без подробностей. Что это за планы, можно не уточнять, даже если это диван.',
          'Dzięki, ale mam już plany is polite and needs no details. Nobody has to know that the plan is the sofa.',
        ],
        [['teodor', 'W sobotę mierzę wszystkie okna w mieście. Idziesz ze mną?']]
      )
    ),
    write(
      [
        'Вежливо откажись и предложи пану Рудеку что-нибудь другое.',
        'Politely say no to Pan Rudek and suggest something else.',
      ],
      'Dziękuję za zaproszenie, panie Rudku! Niestety w niedzielę mam już plany. Może pomilczymy razem w poniedziałek?',
      'Politely decline Pan Rudek’s invitation to sit on a bench in silence on Sunday, addressing him as pan, and suggest another day or something else to do. Two or three short sentences are enough.',
      [
        'Начни с обращения panie Rudku, а замену введи через może.',
        'Start with panie Rudku, and bring in your idea with może.',
      ],
      [
        'К Рудеку – на pan: dziękuję, panie Rudku, niestety… Помолчать вместе – pomilczeć razem. Для Рудека это почти вечеринка.',
        'With Rudek you keep to pan: dziękuję, panie Rudku, niestety… Pomilczeć razem is to be quiet together. For Rudek, that’s practically a party.',
      ],
      [['rudek', 'W niedzielę siedzę na ławce i milczę. Zapraszam.']]
    ),
    harder(
      write(
        [
          'Начальница записала весь отдел на курс выживания: ноябрь, горы, палатки. Напиши ей: вежливо откажись, объясни почему и предложи что-нибудь потеплее.',
          'Your boss has signed the whole department up for a survival course: November, mountains, tents. Write to her: say no politely, explain why and suggest something warmer.',
        ],
        'Dzień dobry, Pani Doroto! Dziękuję, że pomyślała Pani o całym dziale. Niestety nie dam rady pojechać, bo w namiocie od razu łapię katar. A może zamiast tego pójdziemy wszyscy na kręgle? Chętnie to zorganizuję.',
        'Write to the boss, a woman, addressing her as pani. Politely turn down the November survival course in the mountains, give any believable reason and suggest something warmer for the team. Two to five sentences are enough.',
        [
          'Сначала спасибо за то, что она подумала об отделе, а свою идею введи через a może.',
          'First thank her for thinking of the team, then bring in your idea with a może.',
        ],
        [
          'Друзьям – dzięki, że…, начальнице – dziękuję, że pomyślała Pani o…, и в письме Pani с большой буквы. A może zamiast tego…? мягко переводит разговор на другой план.',
          'Friends get dzięki, że…, the boss gets dziękuję, że pomyślała Pani o…, with a capital P in writing. A może zamiast tego…? is a gentle way to change the plan.',
        ]
      )
    ),
  ],
  // 10. Something drops out, and somebody lets somebody know.
  [
    easier(
      tiles(
        ['У тебя что-то выпало, кажется, ключи!', 'You’ve dropped something, your keys, I think!'],
        [
          'Coś ci wypadło, chyba klucze!',
          'Coś ci wypadło, klucze chyba!',
          'Coś wypadło ci, chyba klucze!',
          'Wypadło ci coś, chyba klucze!',
          'Coś ci chyba wypadło, klucze!',
          'Coś chyba ci wypadło, klucze!',
          'Chyba coś ci wypadło, klucze!',
        ],
        'cię wypadł kluczy',
        [
          'Фраза о внезапных делах, но на этот раз всё буквально.',
          'You know this phrase from cancelled plans. This time it’s literal.',
        ],
        [
          'Coś mi wypadło – это и «появились срочные дела», и «что-то выпало из кармана». У кого? – ci, дательный падеж.',
          'Coś mi wypadło covers both sudden changes of plan and holes in pockets. The person is in the dative: ci.',
        ]
      )
    ),
    tiles(
      [
        'Дам тебе знать, как только пойму, что я сломал.',
        'I’ll let you know as soon as I work out what I’ve broken.',
      ],
      [
        'Dam ci znać, jak tylko zrozumiem, co zepsułem.',
        'Jak tylko zrozumiem, co zepsułem, dam ci znać.',
        'Dam ci znać, co zepsułem, jak tylko zrozumiem.',
        'Jak tylko zrozumiem, dam ci znać, co zepsułem.',
        'Dam znać, jak tylko zrozumiem, co zepsułem.',
        'Jak tylko zrozumiem, co zepsułem, dam znać.',
        'Dam ci znać, jak tylko zrozumiem, co zepsułam.',
        'Jak tylko zrozumiem, co zepsułam, dam ci znać.',
        'Dam ci znać, co zepsułam, jak tylko zrozumiem.',
        'Jak tylko zrozumiem, dam ci znać, co zepsułam.',
        'Dam znać, jak tylko zrozumiem, co zepsułam.',
        'Jak tylko zrozumiem, co zepsułam, dam znać.',
      ],
      'zepsułam rozumiem cię',
      [
        '«Пойму» – один раз и в будущем.',
        'It hasn’t happened yet, so after “as soon as” Polish uses the future.',
      ],
      [
        'Jak tylko zrozumiem – как только пойму: совершенный вид, будущее время. Dać znać komu? – ci. Соседям снизу тоже стоит сообщить.',
        'Jak tylko zrozumiem: literally “as soon as I will understand”. Dać znać takes the dative: ci. The neighbours downstairs might like to know too.',
      ]
    ),
    harder(
      tiles(
        [
          'Если вдруг у кого-то что-то случится, пусть даст знать сегодня, ведь бабушка уже лепит вареники.',
          'If something comes up for anyone, they should let us know today, because Grandma’s already making the pierogi.',
        ],
        mixed(
          [
            'Gdyby komuś coś wypadło,',
            'Gdyby coś komuś wypadło,',
            'Gdyby komuś wypadło coś,',
            'Gdyby coś wypadło komuś,',
          ],
          ['niech da znać dziś,', 'niech dziś da znać,', 'niech da dziś znać,'],
          [
            'bo babcia już lepi pierogi.',
            'bo babcia lepi już pierogi.',
            'bo babcia już pierogi lepi.',
            'bo babcia pierogi już lepi.',
            'bo już babcia lepi pierogi.',
            'bo pierogi babcia już lepi.',
          ]
        ),
        'kogoś wypadnie znam',
        [
          'После gdyby глагол выглядит как прошедшее время.',
          'After gdyby, the verb looks like the past tense.',
        ],
        [
          'Gdyby coś wypadło – «если вдруг», мягче, чем jeśli coś wypadnie. У кого? – komuś, дательный падеж. Niech da znać – пусть сообщит, пока не кончилось тесто.',
          'Gdyby coś wypadło, “should anything come up”, is softer than jeśli coś wypadnie. The person is in the dative: komuś. Niech da znać: let them tell us, while there’s still dough.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  ach: ['ах', 'oh'],
  'bawcie się dobrze': ['хорошо вам повеселиться', 'have fun'],
  'będzie sernik': ['будет чизкейк', 'there’ll be cheesecake'],
  'boli mnie noga': ['у меня болит нога', 'my leg hurts'],
  'chodzi o': ['речь о, дело в', 'it’s about'],
  'ci pomógł': ['тебе помог', 'help you'],
  'ciocia halina': ['тётя Халина', 'Aunt Halina'],
  'co powiesz na': ['как насчёт', 'how about'],
  'co zawsze': ['что и всегда', 'as always'],
  'co zielone': ['что зелёное', 'that’s green'],
  dietetyk: ['диетолог', 'the dietitian'],
  'do widzenia': ['до свидания', 'goodbye'],
  'jak tylko': ['как только', 'as soon as'],
  jeść: ['есть', 'to eat'],
  'jeszcze jakieś pytania': ['ещё какие-нибудь вопросы', 'any more questions'],
  kącie: ['углу', 'the corner'],
  krowa: ['корова', 'a cow'],
  kuba: ['Куба (мужское имя)', 'Kuba (a man’s name)'],
  'lody pistacjowe': ['фисташковое мороженое', 'pistachio ice cream'],
  ładny: ['красивый', 'nice, pretty'],
  ławce: ['скамейке', 'a bench'],
  mierzę: ['измеряю', 'I’m measuring'],
  mieście: ['городе', 'town'],
  mikrofon: ['микрофон', 'the microphone'],
  milczę: ['молчу', 'I say nothing'],
  'na parapetówkę': ['на новоселье', 'to the housewarming party'],
  'na sylwestra': ['на новогоднюю ночь', 'for New Year’s Eve'],
  niż: ['чем', 'than'],
  'odmówił posłuszeństwa': ['отказался работать', 'has stopped working'],
  odpisała: ['ответила', 'wrote back'],
  ola: ['Оля', 'Ola'],
  olę: ['Олю', 'Ola'],
  ostrzega: ['предупреждает', 'warns'],
  'pierwszy rząd': ['первый ряд', 'the front row'],
  piżamie: ['пижаме', 'pyjamas'],
  podobno: ['говорят', 'apparently'],
  'pojawi się': ['появится', 'will turn up'],
  'poproszę ten sam pokój': ['мне ту же комнату, пожалуйста', 'I’d like the same room'],
  pozwolił: ['разрешил', 'allowed'],
  przeczytałem: ['я прочитал', 'I read'],
  'przed czym': ['о чём, от чего', 'about what'],
  przesiąść: ['пересесть', 'to change seats'],
  przyszliście: ['вы пришли', 'you’ve come'],
  rysunek: ['рисунок', 'drawing'],
  siedzi: ['сидит', 'is sitting'],
  'strzeliło w plecach': ['хрустнуло в спине', 'went in my back'],
  szef: ['начальник', 'the boss'],
  tańcami: ['танцами', 'dancing'],
  'twoją wiadomość': ['твоё сообщение', 'your message'],
  'tygodnie urlopu': ['недели отпуска', 'weeks off'],
  'tym razem': ['в этот раз', 'this time'],
  'w pierwszym rzędzie': ['в первом ряду', 'in the front row'],
  'w przeprowadzce': ['с переездом', 'with the move'],
  'według wiadomości': ['судя по сообщению', 'according to the message'],
  wiem: ['знаю', 'I know'],
  wniesie: ['занесёт', 'will carry in'],
  'wszystkie okna': ['все окна', 'all the windows'],
  zaprasza: ['приглашает', 'invites'],
  'zjeść pizzę dam radę': ['съесть пиццу смогу', 'I can manage a pizza'],
  'została dłużej': ['осталась дольше', 'stay longer'],
  'zostawić miejsce': ['оставить место', 'save a seat'],
  zrobi: ['сделает', 'will do'],
  ćwiczyć: ['тренироваться', 'to work out'],
};
