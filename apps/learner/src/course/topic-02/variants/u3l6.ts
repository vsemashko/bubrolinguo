import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Every beginning of a sentence with every ending. */
const pairs = (first: string[], second: string[], between = ' ') =>
  first.flatMap((a) => second.map((b) => a + between + b));

/** Could you…? One person or several, politely and among friends. */
const could = [
  'Czy mógłby pan',
  'Czy mogłaby pani',
  'Czy mogliby państwo',
  'Czy pan mógłby',
  'Czy pani mogłaby',
  'Czy państwo mogliby',
  'Mógłby pan',
  'Mogłaby pani',
  'Mogliby państwo',
  'Przepraszam, czy mógłby pan',
  'Przepraszam, czy mogłaby pani',
  'Przepraszam, mógłby pan',
  'Przepraszam, mogłaby pani',
  'Czy może pan',
  'Czy może pani',
  'Może pan',
  'Może pani',
  'Czy mógłbyś',
  'Czy mogłabyś',
  'Mógłbyś',
  'Mogłabyś',
  'Czy moglibyście',
  'Moglibyście',
  'Czy możesz',
  'Możesz',
];
/** We were asleep: men or a mixed group, and women. The usual ways to say it, and others. */
const asleep = ['Spaliśmy', 'Spałyśmy', 'My spaliśmy', 'My spałyśmy'];
const dozed = ['Bo spaliśmy', 'Bo spałyśmy', 'Zasnęliśmy', 'Zasnęłyśmy'];
/** A bit louder. */
const louder = [
  'mówić trochę głośniej',
  'mówić odrobinę głośniej',
  'mówić nieco głośniej',
  'mówić troszkę głośniej',
  'mówić ciut głośniej',
  'mówić głośniej',
  'trochę głośniej mówić',
  'głośniej mówić',
  'trochę głośniej',
  'głośniej',
];

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Sorry for…
  [
    easier(
      tiles(
        [
          'Извините, что не встаю: у меня дырка на брюках.',
          'Sorry for not getting up, there’s a hole in my trousers.',
        ],
        [
          'Przepraszam, że nie wstaję, mam dziurę w spodniach.',
          'Przepraszam, że nie wstaję, mam w spodniach dziurę.',
          'Przepraszam, że nie wstaję, w spodniach mam dziurę.',
          'Przepraszam, że nie wstaję, dziurę mam w spodniach.',
          'Przepraszam, że nie wstaję, dziurę w spodniach mam.',
          'Przepraszam, że nie wstaję, w spodniach dziurę mam.',
          'Mam dziurę w spodniach, przepraszam, że nie wstaję.',
          'Mam w spodniach dziurę, przepraszam, że nie wstaję.',
          'W spodniach mam dziurę, przepraszam, że nie wstaję.',
          'Dziurę mam w spodniach, przepraszam, że nie wstaję.',
          'Dziurę w spodniach mam, przepraszam, że nie wstaję.',
          'W spodniach dziurę mam, przepraszam, że nie wstaję.',
        ],
        'wstać dziurą spodnie',
        [
          'Кто не встаёт? Глагол после że должен это показать.',
          'Polish is sorry “that I’m not getting up”. The verb shows who.',
        ],
        [
          'После przepraszam, że глагол стоит в личной форме: że nie wstaję. Дырка где? – w spodniach. Только бы не пригласили танцевать.',
          'After przepraszam, że the verb shows the person: że nie wstaję. The hole is w spodniach, in the locative. Let’s hope nobody asks for a dance.',
        ]
      )
    ),
    tiles(
      [
        'Извините, что бужу вас, но из вашего чемодана слышно мяуканье.',
        'Sorry to wake you, but I can hear miaowing coming from your suitcase.',
      ],
      [
        ...pairs(
          [
            'Przepraszam, że pana budzę, ale',
            'Przepraszam, że budzę pana, ale',
            'Przepraszam pana, że budzę, ale',
            'Przepraszam, że budzę, ale',
          ],
          [
            'z pana walizki słychać miauczenie.',
            'słychać miauczenie z pana walizki.',
            'słychać z pana walizki miauczenie.',
            'miauczenie słychać z pana walizki.',
            'z pana walizki miauczenie słychać.',
            'miauczenie z pana walizki słychać.',
            'z walizki pana słychać miauczenie.',
            'słychać miauczenie z walizki pana.',
          ]
        ),
        ...pairs(
          ['Z pana walizki słychać miauczenie,', 'Słychać miauczenie z pana walizki,'],
          ['przepraszam, że pana budzę.', 'przepraszam, że budzę pana.', 'przepraszam, że budzę.']
        ),
      ],
      'walizka budzić słuchać',
      [
        'Пассажир – мужчина. И «вас», и «вашего» здесь – одно и то же слово.',
        'The passenger is a man, and here “you” and “your” are the same word.',
      ],
      [
        'Pana – это и «вас», и «вашего»: budzę pana, z pana walizki. У пассажира билет есть, а у кота, похоже, нет.',
        'Pana is both “you” and “your” here: budzę pana, z pana walizki. He has a ticket. The cat, it seems, doesn’t.',
      ]
    ),
    harder(
      tiles(
        [
          'Извините, что вмешиваюсь, но это платье, кажется, занавеска из примерочной.',
          'Sorry to butt in, but I think that dress is the curtain from the fitting room.',
        ],
        [
          'Przepraszam, że się wtrącam, ale ta sukienka to chyba zasłona z przymierzalni.',
          'Przepraszam, że się wtrącam, ale chyba ta sukienka to zasłona z przymierzalni.',
          'Przepraszam, że się wtrącam, ale ta sukienka to zasłona z przymierzalni, chyba.',
          'Przepraszam, że się wtrącam, ale to chyba zasłona z przymierzalni, ta sukienka.',
          'Przepraszam, że wtrącam się, ale ta sukienka to chyba zasłona z przymierzalni.',
          'Przepraszam, że wtrącam się, ale chyba ta sukienka to zasłona z przymierzalni.',
          'Ta sukienka to chyba zasłona z przymierzalni, przepraszam, że się wtrącam.',
          'Ta sukienka to chyba zasłona z przymierzalni, przepraszam, że wtrącam się.',
          'Chyba ta sukienka to zasłona z przymierzalni, przepraszam, że się wtrącam.',
        ],
        'wtrącać zasłonę przymierzalnia',
        [
          'Между платьем и занавеской – только to и капля сомнения.',
          'Between the dress and the curtain there’s only to and a touch of doubt.',
        ],
        [
          'Przepraszam, że się wtrącam – извините, что вмешиваюсь: выручает и в магазине, и в чужом разговоре. «X – это, кажется, Y» – X to chyba Y.',
          'Przepraszam, że się wtrącam is “sorry to butt in”, handy in shops and in other people’s conversations. “I think X is Y” is X to chyba Y.',
        ]
      )
    ),
  ],
  // 2. A note, and what it really says.
  [
    easier(
      scene(
        'O co Zosia prosi Kubę?',
        {
          lines: [
            [
              'bociana',
              'Kuba! Przepraszam, że zjadłam Twoją sałatkę. Następnym razem dodaj trochę więcej sera. Zosia',
            ],
            ['karolina', 'A Kuba na to: „Następnym razem zamknę lodówkę na klucz”.'],
          ],
        },
        ['Żeby dodał więcej sera.', 'Żeby zamknął lodówkę.', 'Żeby zostawił jej sałatkę.'],
        0,
        [
          'Отдели предложение Зоси от ответа Кубы.',
          'Separate Zosia’s suggestion from Kuba’s reply.',
        ],
        [
          'Dodaj trochę więcej sera значит «добавь ещё немного сыра». А вот запереть холодильник решил сам Куба.',
          'Dodaj trochę więcej sera means “add a little more cheese”. Locking the fridge is Kuba’s idea.',
        ]
      )
    ),
    scene(
      'Co się stanie z kogutem?',
      {
        lines: [
          [
            'teodor',
            'Drodzy Sąsiedzi! Przepraszam, że mój kogut budzi cały blok. Od niedzieli nie będzie go słychać. Zapraszam wszystkich na rosół! Kuba',
          ],
          ['szarlotka', 'Chyba jednak nie przyjdę. Polubiłam tego koguta.'],
        ],
      },
      ['Znajdzie nowy dom.', 'Będzie dłużej spać.', 'Skończy w zupie.'],
      2,
      ['Из чего варят rosół?', 'What goes into rosół?'],
      [
        'Rosół – прозрачный куриный бульон, главный суп польского воскресенья. Вот почему петуха больше не будет слышно.',
        'Rosół is clear chicken soup, the star of a Polish Sunday lunch. That’s the last anybody will hear of the cockerel.',
      ]
    ),
    harder(
      scene(
        'Co autor opinii myśli o jedzeniu?',
        {
          lines: [
            ['karolina', 'Rezerwujemy tam stolik? Przeczytaj ostatnią opinię.'],
            [
              'teodor',
              'Elegancka restauracja, świece, cicha muzyka. Może trochę za cicha: po każdym zamówieniu było słychać, jak w kuchni piszczy mikrofalówka. Świeży był tylko rachunek.',
            ],
          ],
        },
        [
          'Że jest drogie, ale świeże.',
          'Że jest tylko odgrzewane.',
          'Że trzeba na nie długo czekać.',
        ],
        1,
        ['Зачем ресторану микроволновка?', 'Why would a restaurant need a microwave?'],
        [
          'Пищит микроволновка – значит, ужин просто разогрели: odgrzewane jedzenie. А старую идею, которую выдают за новую, поляки зовут odgrzewany kotlet.',
          'The microwave beeps, so dinner’s only been warmed up: odgrzewane jedzenie. An old idea passed off as new is an odgrzewany kotlet, a warmed-up cutlet.',
        ]
      )
    ),
  ],
  // 3. What you can hear, what you can’t, and what you will.
  [
    easier(
      gap(
        'Komarów nie widać i nie ___. Nareszcie zima!',
        ['słuchać', 'słychać', 'słyszeć'],
        1,
        [
          'Рядом стоит widać – «видно». Ему нужна пара.',
          'There’s widać, “you can see”, right beside it. It needs a partner.',
        ],
        [
          'Nie widać i nie słychać – не видно и не слышно. А słuchać и słyszeć – «слушать» и «слышать»: им нужен помощник вроде chcę или mogę.',
          'Nie widać i nie słychać: neither seen nor heard. Słuchać and słyszeć, “to listen” and “to hear”, need a helper such as chcę or mogę.',
        ]
      )
    ),
    gap(
      'Lecimy dopiero godzinę, a już nie słychać ___. Czy to normalne?',
      ['silników', 'silniki', 'silnikami'],
      0,
      [
        'Маленькое слово перед słychać меняет падеж.',
        'The little word in front of słychać changes the case.',
      ],
      [
        'Słychać silniki, но nie słychać silników: после nie вместо винительного нужен родительный. Без паники: вдруг это планёр?',
        'Słychać silniki, but nie słychać silników: after nie the accusative turns into the genitive. Don’t panic, it might be a glider.',
      ]
    ),
    harder(
      gap(
        'Kiedy skończą budowę metra, znowu ___ słychać ptaki. Moje wnuki na pewno się ucieszą.',
        ['będą', 'było', 'będzie'],
        2,
        [
          'С чем согласуется глагол? Точно не с птицами.',
          'What does the verb agree with? Not with the birds.',
        ],
        [
          'Słychać безличное, как и «слышно», поэтому в будущем всегда będzie słychać, сколько бы птиц ни пело. Внуков, кстати, ещё нет.',
          'Słychać has no subject, so the future is always będzie słychać, however many birds there are. The grandchildren, by the way, haven’t been born yet.',
        ]
      )
    ),
  ],
  // 4. Turn it down.
  [
    easier(
      tiles(
        [
          'Давайте сделаем музыку потише, а то не услышим пиццу!',
          'Let’s turn the music down, or we won’t hear the pizza!',
        ],
        [
          ...pairs(
            ['Ściszmy muzykę, bo', 'Muzykę ściszmy, bo', 'Ściszmy muzykę,', 'Muzykę ściszmy,'],
            ['nie usłyszymy pizzy!', 'pizzy nie usłyszymy!']
          ),
          ...pairs(
            ['Nie usłyszymy pizzy,', 'Pizzy nie usłyszymy,'],
            ['ściszmy muzykę!', 'muzykę ściszmy!']
          ),
        ],
        'muzyka usłyszeć pizzę',
        [
          '«А то» здесь – просто bo. И вспомни, что делает с падежом nie.',
          '“Or” is simply bo here. And remember what nie does to the case.',
        ],
        [
          'Ściszmy – «давайте сделаем потише» одним словом. Nie usłyszymy чего? – pizzy, родительный падеж. Соседи просили трижды, но пицца убедительнее.',
          'Ściszmy is “let’s turn it down” in one word. After nie it’s the genitive: pizzy. The neighbours have asked three times, but pizza is more persuasive.',
        ]
      )
    ),
    tiles(
      [
        'Тренер сделала музыку потише и спросила, все ли ещё живы.',
        'The trainer turned the music down and asked if everybody was still alive.',
      ],
      pairs(
        ['Trenerka ściszyła muzykę i zapytała, czy', 'Trenerka muzykę ściszyła i zapytała, czy'],
        [
          'wszyscy jeszcze żyją.',
          'jeszcze wszyscy żyją.',
          'wszyscy żyją jeszcze.',
          'jeszcze żyją wszyscy.',
          'żyją jeszcze wszyscy.',
          'wszyscy żyją.',
        ]
      ),
      'jeśli ściszyć żyć',
      [
        'Польское «ли» стоит не после слова, а в самом начале вопроса.',
        'This “if” isn’t a condition, it’s a question.',
      ],
      [
        'Спросить, все ли живы, – zapytać, czy wszyscy żyją: «ли» здесь czy, а jeśli – это условие. Отвечать на такой вопрос удобнее всего лёжа.',
        'A reported question takes czy, never jeśli: zapytała, czy wszyscy żyją. It’s best answered lying down.',
      ]
    ),
    harder(
      tiles(
        [
          'Я попросила сына сделать музыку потише, а он протянул мне беруши.',
          'I asked my son to turn his music down, and he handed me some earplugs.',
        ],
        pairs(
          [
            'Poprosiłam syna, żeby ściszył muzykę, a on',
            'Poprosiłam syna, żeby muzykę ściszył, a on',
            'Syna poprosiłam, żeby ściszył muzykę, a on',
            'Syna poprosiłam, żeby muzykę ściszył, a on',
          ],
          [
            'podał mi zatyczki do uszu.',
            'mi podał zatyczki do uszu.',
            'mi zatyczki do uszu podał.',
            'zatyczki do uszu mi podał.',
            'podał mi zatyczki.',
            'mi podał zatyczki.',
          ]
        ),
        'ściszyć podać uszy',
        [
          '«Попросить сделать» по-польски – «попросить, чтобы сделал».',
          'Polish doesn’t ask somebody “to do” something, but “so that he did it”.',
        ],
        [
          'После poprosić, żeby идёт форма прошедшего времени: żeby ściszył. Инфинитив здесь не годится. А проблему сын, в общем-то, решил.',
          'Poprosić, żeby takes the past form: żeby ściszył. An infinitive won’t do. And he did solve the problem, in a way.',
        ]
      )
    ),
  ],
  // 5. Could you…? In your own words.
  [
    easier(
      translate(
        [
          'Не могли бы вы повторить? Мы спали.',
          'Could you say that again, please? We were asleep.',
        ],
        [
          ...pairs(
            pairs(could, [
              'powtórzyć',
              'to powtórzyć',
              'powtórzyć to',
              'powtórzyć jeszcze raz',
              'jeszcze raz powtórzyć',
              'powtórzyć to jeszcze raz',
              'powiedzieć jeszcze raz',
              'powiedzieć to jeszcze raz',
              'to powiedzieć jeszcze raz',
              'jeszcze raz to powiedzieć',
            ]),
            asleep,
            '? '
          ),
          ...pairs(
            pairs(could, [
              'powtórzyć',
              'to powtórzyć',
              'powtórzyć jeszcze raz',
              'powiedzieć to jeszcze raz',
            ]),
            dozed,
            '? '
          ),
          ...pairs(
            [
              'Czy mógłby to pan powtórzyć',
              'Czy mogłaby to pani powtórzyć',
              'Czy mogliby to państwo powtórzyć',
              'Mógłby to pan powtórzyć',
              'Mogłaby to pani powtórzyć',
              'Mogliby to państwo powtórzyć',
              'Czy nie mógłby pan powtórzyć',
              'Czy nie mogłaby pani powtórzyć',
              'Czy nie mogliby państwo powtórzyć',
              'Nie mógłby pan powtórzyć',
              'Nie mogłaby pani powtórzyć',
              'Nie mogliby państwo powtórzyć',
              'Czy mogę prosić o powtórzenie',
              'Czy można prosić o powtórzenie',
              'Czy można jeszcze raz',
              'Można jeszcze raz',
            ],
            [...asleep, ...dozed],
            '? '
          ),
          ...pairs(
            [
              'Proszę powtórzyć',
              'Proszę to powtórzyć',
              'Proszę powtórzyć jeszcze raz',
              'Proszę powiedzieć to jeszcze raz',
              'Proszę jeszcze raz',
              'Poproszę jeszcze raz',
            ],
            [...asleep, ...dozed],
            '. '
          ),
        ],
        [
          'Лектор – pan или pani, и глагол меняется вместе с ним.',
          'The lecturer is a pan or a pani, and the verb changes to match.',
        ],
        [
          'Czy mógłby pan powtórzyć? – самая полезная фраза этого курса. Spaliśmy скажут мужчины или смешанная компания, spałyśmy – только женщины.',
          'Czy mógłby pan powtórzyć? is the most useful sentence in this course. Spaliśmy is for men or a mixed group, spałyśmy for women only.',
        ]
      )
    ),
    translate(
      [
        'Не мог бы ты говорить чуть громче? Соседи не слышат.',
        'Could you speak a bit louder? The neighbours can’t hear you.',
      ],
      [
        ...pairs(
          pairs(
            [
              'Mógłbyś',
              'Mogłabyś',
              'Czy mógłbyś',
              'Czy mogłabyś',
              'Możesz',
              'Czy możesz',
              'Nie mógłbyś',
              'Nie mogłabyś',
              'Czy nie mógłbyś',
              'Czy nie mogłabyś',
            ],
            louder
          ),
          [
            'Sąsiedzi nie słyszą',
            'Sąsiedzi cię nie słyszą',
            'Sąsiedzi nic nie słyszą',
            'Sąsiedzi źle cię słyszą',
            'Bo sąsiedzi nie słyszą',
            'Bo sąsiedzi cię nie słyszą',
            'Bo sąsiedzi nic nie słyszą',
          ],
          '? '
        ),
        ...pairs(
          pairs(
            [
              'Czy mógłby pan',
              'Czy mogłaby pani',
              'Czy mogliby państwo',
              'Mógłby pan',
              'Mogłaby pani',
              'Czy moglibyście',
              'Moglibyście',
            ],
            louder
          ),
          [
            'Sąsiedzi nie słyszą',
            'Sąsiedzi nic nie słyszą',
            'Bo sąsiedzi nie słyszą',
            'Bo sąsiedzi nic nie słyszą',
          ],
          '? '
        ),
        ...pairs(
          pairs(['Czy mógłby pan', 'Mógłby pan'], louder),
          ['Sąsiedzi pana nie słyszą'],
          '? '
        ),
        ...pairs(
          pairs(['Czy mogłaby pani', 'Mogłaby pani'], louder),
          ['Sąsiedzi pani nie słyszą'],
          '? '
        ),
        ...pairs(
          pairs(['Czy mogliby państwo', 'Mogliby państwo'], louder),
          ['Sąsiedzi państwa nie słyszą'],
          '? '
        ),
        ...pairs(
          pairs(['Czy moglibyście', 'Moglibyście'], louder),
          ['Sąsiedzi was nie słyszą'],
          '? '
        ),
      ],
      [
        '«Громче» – от głośno, точно так же, как ciszej – от cicho.',
        '“Louder” comes from głośno, just as ciszej comes from cicho.',
      ],
      [
        'Głośno – głośniej. Так поляки говорят с иронией тому, кто и без того кричит. На самом деле это значит ciszej.',
        'Głośno, głośniej. Poles say this to somebody who’s already shouting. What it really means is ciszej.',
      ]
    ),
    harder(
      translate(
        [
          'Не могли бы вы не говорить моей жене, сколько это стоило?',
          'Could you not tell my wife how much it cost, please?',
        ],
        pairs(
          pairs(
            [...could, 'Proszę'],
            [
              'nie mówić mojej żonie',
              'nie mówić żonie',
              'mojej żonie nie mówić',
              'żonie nie mówić',
              'nie zdradzać mojej żonie',
              'nie wspominać mojej żonie',
            ]
          ),
          [
            'ile to kosztowało',
            'ile kosztowało',
            'ile to kosztuje',
            'ile zapłaciłem',
            'ile zapłaciłam',
            'ile za to zapłaciłem',
            'ile za to zapłaciłam',
          ],
          ', '
        ),
        [
          'Первое «не» – только вежливость, в польском обойдёмся без него. А вот второе нужно.',
          'The first verb is positive. It’s the second one that needs a nie.',
        ],
        [
          'Просьба чего-то не делать – nie и несовершенный вид: nie mówić. Кому? – żonie. Продавцы слышат это каждый день.',
          'To ask somebody not to do something, put nie before an imperfective verb: nie mówić. Żonie is the dative. Shop assistants hear this every day.',
        ]
      )
    ),
  ],
  // 6. More quietly, and by how much.
  [
    easier(
      tiles(
        ['Тише не умею, я учительница!', 'I can’t talk any more quietly, I’m a teacher!'],
        [
          ...pairs(
            ['Ciszej nie umiem,', 'Nie umiem ciszej,'],
            ['jestem nauczycielką!', 'nauczycielką jestem!']
          ),
          ...pairs(
            ['Jestem nauczycielką,', 'Nauczycielką jestem,'],
            ['ciszej nie umiem!', 'nie umiem ciszej!']
          ),
        ],
        'cichsza nauczycielka umieć',
        [
          'После jestem профессия отвечает на вопрос «кем?».',
          'After jestem, a job takes the instrumental.',
        ],
        [
          'Ciszej – сравнительная степень от cicho. Профессия после jestem – в творительном: nauczycielką. Такой голос привык долетать до последней парты.',
          'Ciszej is the comparative of cicho. After jestem a job goes into the instrumental: nauczycielką. That voice was trained on the back row.',
        ]
      )
    ),
    tiles(
      [
        'Очередь всё длиннее, а женщина в окошке говорит всё тише.',
        'The queue’s getting longer and longer, and the lady at the counter is talking more and more quietly.',
      ],
      [
        ...pairs(
          [
            'Kolejka jest coraz dłuższa, a',
            'Coraz dłuższa jest kolejka, a',
            'Jest coraz dłuższa kolejka, a',
            'Kolejka coraz dłuższa, a',
            'Coraz dłuższa kolejka, a',
          ],
          [
            'pani w okienku mówi coraz ciszej.',
            'pani w okienku coraz ciszej mówi.',
            'w okienku pani mówi coraz ciszej.',
          ]
        ),
        ...pairs(
          ['Pani w okienku mówi coraz ciszej, a', 'Pani w okienku coraz ciszej mówi, a'],
          ['kolejka jest coraz dłuższa.', 'kolejka coraz dłuższa.', 'coraz dłuższa jest kolejka.']
        ),
      ],
      'długa cichy okienko',
      [
        'Очередь какая? А говорит как? Это два разных вопроса.',
        'What’s the queue like, and how is she talking? One needs an adjective, the other an adverb.',
      ],
      [
        'Coraz дружит и с прилагательным, и с наречием: coraz dłuższa, coraz ciszej. К закрытию в окошке, видимо, перейдут на записки.',
        'Coraz goes with adjectives and adverbs alike: coraz dłuższa, coraz ciszej. By closing time she’ll be passing notes.',
      ]
    ),
    harder(
      tiles(
        [
          'Соседи ссорятся тише, чем обычно: похоже, у них кончаются тарелки.',
          'The neighbours are arguing more quietly than usual. They must be running out of plates.',
        ],
        [
          ...pairs(
            [
              'Sąsiedzi kłócą się ciszej niż zwykle,',
              'Sąsiedzi się kłócą ciszej niż zwykle,',
              'Sąsiedzi ciszej niż zwykle się kłócą,',
              'Sąsiedzi ciszej się kłócą niż zwykle,',
              'Ciszej niż zwykle kłócą się sąsiedzi,',
            ],
            [
              'chyba kończą im się talerze.',
              'chyba im się kończą talerze.',
              'chyba talerze im się kończą.',
              'chyba im się talerze kończą.',
              'chyba talerze kończą im się.',
              'kończą im się chyba talerze.',
              'talerze im się chyba kończą.',
              'talerze chyba im się kończą.',
              'chyba kończą się im talerze.',
              'chyba się im kończą talerze.',
              'chyba talerze się im kończą.',
              'chyba się im talerze kończą.',
              'kończą się im chyba talerze.',
              'talerze się im chyba kończą.',
              'talerze chyba się im kończą.',
              'chyba kończą się talerze.',
              'chyba się kończą talerze.',
              'chyba talerze się kończą.',
              'chyba się talerze kończą.',
            ]
          ),
          'Chyba kończą im się talerze, sąsiedzi kłócą się ciszej niż zwykle.',
          'Chyba talerze im się kończą, sąsiedzi kłócą się ciszej niż zwykle.',
        ],
        'cichsi zwykły talerzy',
        [
          'Тарелки кончаются так же, как ломается телефон: zepsuł mi się…',
          'Plates run out the way phones break: zepsuł mi się…',
        ],
        [
          'Kończą im się talerze – у них кончаются тарелки: хозяева в дательном падеже, а глагол согласуется с тарелками. Ciszej niż zwykle – тише обычного.',
          'Kończą im się talerze: the people go into the dative, im, and the verb agrees with the plates. Ciszej niż zwykle is “more quietly than usual”.',
        ]
      )
    ),
  ],
  // 7. By ear: who or what is making the noise.
  [
    easier(
      scene(
        'Kogo słychać w tle?',
        {
          listen:
            'Halo, przychodnia? Czy mogłaby mnie pani zapisać do lekarza? Nie, nie jestem w operze! To tylko moja sąsiadka!',
          actor: 'professor',
        },
        ['Śpiewaków w operze.', 'Pacjentów w przychodni.', 'Sąsiadkę profesora.'],
        2,
        [
          'Профессор не в опере. Кто же тогда поёт?',
          'The professor isn’t at the opera. So who’s singing?',
        ],
        [
          'Nie jestem w operze – «я не в опере». Kogo słychać? – sąsiadkę, винительный падеж. Бочана, между прочим, приняла бы это за комплимент.',
          'Nie jestem w operze: he’s not at the opera. The one you hear is in the accusative: słychać sąsiadkę. Bociana would take it as a compliment.',
        ]
      )
    ),
    scene(
      'Dlaczego pan Rudek chce inny stolik?',
      {
        listen:
          'Dzień dobry. Czy mogłaby mi pani znaleźć inny stolik? Trochę dalej od orkiestry. Może być w innej restauracji.',
        actor: 'rudek',
      },
      [
        'Orkiestra gra dla niego za głośno.',
        'Siedzi za daleko od orkiestry.',
        'Nie smakuje mu tutejsza kuchnia.',
      ],
      0,
      [
        'Насколько далеко от оркестра ему хочется сесть?',
        'How far from the band does he want to be?',
      ],
      [
        'Trochę dalej od orkiestry – немного подальше от оркестра. Ещё чуть-чуть дальше – и это уже другой ресторан.',
        'Trochę dalej od orkiestry: a little further from the band. A little further still, and it’s another restaurant.',
      ]
    ),
    harder(
      scene(
        'O co Teodor prosi Dzejsona?',
        {
          listen:
            'Cześć, Dzejson. Wiem, że jest późno. Przez ścianę słychać, jak kroisz chleb. Nie, hałas mi nie przeszkadza. Ale czy mógłbyś kroić trochę równiej?',
          actor: 'teodor',
        },
        ['Żeby kroił trochę ciszej.', 'Żeby kroił dokładniej.', 'Żeby nie jadł tak późno.'],
        1,
        [
          'Шум его не беспокоит. Что же тогда не так с хлебом?',
          'It isn’t the noise. So what’s wrong with the bread?',
        ],
        [
          'Ждёшь ciszej, а слышишь równiej – «ровнее». Кривой кусок Теодор узнаёт на слух даже через стену.',
          'You expect ciszej, but he says równiej, “more evenly”. Teodor can hear a crooked slice through a wall.',
        ]
      )
    ),
  ],
  // 8. Could you…?
  [
    easier(
      tiles(
        [
          'Марек, не мог бы ты отдать мне кусочек одеяла?',
          'Marek, could you give me a bit of the duvet back, please?',
        ],
        [
          'Marek, mógłbyś mi oddać kawałek kołdry?',
          'Marek, mógłbyś oddać mi kawałek kołdry?',
          'Marek, mógłbyś mi kawałek kołdry oddać?',
          'Marek, mógłbyś kawałek kołdry mi oddać?',
          'Marek, kawałek kołdry mógłbyś mi oddać?',
          'Mógłbyś mi oddać kawałek kołdry, Marek?',
          'Mógłbyś oddać mi kawałek kołdry, Marek?',
          'Mógłbyś mi kawałek kołdry oddać, Marek?',
          'Mógłbyś kawałek kołdry mi oddać, Marek?',
          'Mógłbyś mi oddać, Marek, kawałek kołdry?',
          'Mógłbyś mi, Marek, oddać kawałek kołdry?',
          'Mógłbyś, Marek, oddać mi kawałek kołdry?',
          'Mógłbyś, Marek, mi oddać kawałek kołdry?',
        ],
        'mogłabyś mnie kołdra',
        [
          'Кому отдать? У «мне» в польском есть две формы, длинная и короткая.',
          'Give it back to whom? Polish has a long “me” and a short one.',
        ],
        [
          'Mi – «мне», а mógłbyś mnie oddać значило бы «не мог бы ты меня отдать». Отдавать надо одеяло.',
          'Mi is “to me”. With mnie Marek would have to give you away, and all you want is the duvet.',
        ]
      )
    ),
    tiles(
      [
        'Не могли бы вы отдать нам мяч? Стекло уже было разбито.',
        'Could we have our ball back, please? The window was already broken.',
      ],
      [
        ...pairs(
          [
            ...pairs(
              [
                'Czy mógłby nam pan',
                'Czy mógłby pan nam',
                'Czy pan mógłby nam',
                'Mógłby nam pan',
                'Mógłby pan nam',
                'Pan mógłby nam',
              ],
              ['oddać piłkę?', 'piłkę oddać?']
            ),
            ...pairs(
              ['Czy mógłby pan', 'Czy pan mógłby', 'Mógłby pan', 'Pan mógłby'],
              ['oddać nam piłkę?', 'piłkę nam oddać?', 'oddać piłkę?']
            ),
          ],
          ['Szyba już była zbita.', 'Szyba była już zbita.']
        ),
        ...pairs(
          ['Szyba już była zbita.', 'Szyba była już zbita.'],
          [
            'Czy mógłby nam pan oddać piłkę?',
            'Czy mógłby pan nam oddać piłkę?',
            'Czy mógłby pan oddać nam piłkę?',
            'Czy pan mógłby nam oddać piłkę?',
            'Czy pan mógłby oddać nam piłkę?',
            'Mógłby nam pan oddać piłkę?',
            'Mógłby pan nam oddać piłkę?',
            'Mógłby pan oddać nam piłkę?',
          ]
        ),
      ],
      'nas piłka zbity',
      [
        'Отдать кому? Короткое слово может проскочить вперёд pan.',
        'Give it back to whom? The short word may slip in before pan.',
      ],
      [
        'Кому? – nam, и оно любит стоять перед pan: czy mógłby nam pan oddać… Zbita szyba – разбитое стекло. Мяч, разумеется, ни при чём.',
        'Nam, “to us”, likes to stand before pan: czy mógłby nam pan oddać…? Zbita szyba is a broken window pane. The ball had nothing to do with it, of course.',
      ]
    ),
    harder(
      tiles(
        [
          'Не могли бы вы объяснить сыну, что наша такса – не лошадь?',
          'Could you explain to your son that our dachshund isn’t a horse, please?',
        ],
        pairs(
          ['Czy mogłaby pani', 'Czy pani mogłaby', 'Mogłaby pani', 'Pani mogłaby'],
          [
            'wytłumaczyć synowi, że nasz jamnik to nie koń?',
            'synowi wytłumaczyć, że nasz jamnik to nie koń?',
            'wytłumaczyć synowi, że to nasz jamnik, nie koń?',
            'synowi wytłumaczyć, że to nasz jamnik, nie koń?',
          ]
        ),
        'mógłby syna koniem',
        [
          'Объяснить кому? И не ищи глагол «быть»: его заменяет to.',
          'Explain to whom? And don’t look for “is”: to does its job.',
        ],
        [
          'Wytłumaczyć кому? – synowi, дательный падеж. Jamnik to nie koń – такса не лошадь. Седло уже пришлось спрятать.',
          'Wytłumaczyć takes the dative: synowi. “X isn’t Y” is X to nie Y: jamnik to nie koń. We’ve already had to hide the saddle.',
        ]
      )
    ),
  ],
  // 9. Ask for less noise in your own words.
  [
    easier(
      write(
        [
          'Каролина ведёт эфир прямо из читального зала. Вежливо попроси её говорить потише.',
          'Karolina is on air, live from the reading room. Politely ask her to keep her voice down.',
        ],
        'Karolino, słychać tylko ciebie! Mogłabyś mówić trochę ciszej?',
        'Karolina, a friend and a radio host, is broadcasting live from a library and does not notice that she is the only noise there. Politely ask her to speak more quietly, to stop or to go outside. One sentence is enough.',
        ['Mogłabyś… и глагол в инфинитиве.', 'Mogłabyś… and an infinitive.'],
        [
          'С Каролиной на ты: mogłabyś mówić ciszej. Bądź cicho она тоже поймёт, но так говорят расшумевшимся детям.',
          'Karolina is ty: mogłabyś mówić ciszej. She’d understand bądź cicho too, but that’s for noisy children.',
        ],
        [
          ['karolina', 'Dzień dobry, tu Karolina, na żywo z biblioteki!'],
          ['karolina', 'Słyszycie? Nic nie słychać! Cudownie!'],
        ]
      )
    ),
    write(
      [
        'Скоро полночь, а профессор этажом выше читает вслух. Извинись, скажи, что у тебя слышно, и попроси о тишине.',
        'It’s nearly midnight, and the professor upstairs is reading aloud. Say sorry, say what you can hear, and ask for some quiet.',
      ],
      'Dobry wieczór, panie profesorze! Przepraszam, że przerywam, ale u mnie słychać każde słowo. Czy mógłby pan czytać dalej po cichu? Albo jutro?',
      'Professor Żubrowski, a very polite neighbour, is reading a long poem aloud at midnight and offers to go on. Tell him politely that he can be heard and ask him to read more quietly, to himself or tomorrow. He has to be addressed with pan. An apology at the start is welcome but not required.',
      [
        'Przepraszam, że…, u mnie słychać…, czy mógłby pan…',
        'Przepraszam, że…, u mnie słychać…, czy mógłby pan…',
      ],
      [
        'Профессору говорят pan, поэтому czy mógłby pan, а не mógłbyś. В «Пане Тадеуше» двенадцать книг, так что лучше не откладывать.',
        'The professor is pan, so it’s czy mógłby pan, not mógłbyś. Pan Tadeusz, the Polish national epic, has twelve books, so don’t wait too long.',
      ],
      [
        ['professor', 'Dobry wieczór! Czytam na głos „Pana Tadeusza”.'],
        ['professor', 'Jestem przy trzeciej księdze, zostało dziewięć. Czytać dalej?'],
      ]
    ),
    harder(
      write(
        [
          'Над тобой открылась школа степа, уроки до одиннадцати вечера. Напиши им: что у тебя слышно, о чём ты просишь и какой компромисс предлагаешь.',
          'A tap-dancing school has opened upstairs, with lessons until eleven at night. Write to them: what you can hear, what you’d like, and a compromise.',
        ],
        'Dzień dobry! Mieszkam pod Państwa szkołą i słychać u mnie każdy krok, nawet ten niepewny. Czy mogliby Państwo kończyć lekcje o dziewiątej? W zamian chętnie podaruję szkole gruby dywan.',
        'Write to a tap-dancing school that has opened above the learner’s flat and has lessons until eleven at night. Say politely what can be heard, make a request (finish earlier, dance more quietly, put down a carpet or anything sensible) and offer a compromise. Address the school as Państwo. Two to four sentences are enough.',
        [
          'Школа – это много людей: czy mogliby Państwo… Уроки там kończą się o jedenastej.',
          'A school is several people: czy mogliby Państwo… Their lessons kończą się o jedenastej.',
        ],
        [
          'В письме Państwo пишут с большой буквы, а глагол стоит во множественном числе: mogliby Państwo. Компромисс удобно начать с w zamian – «взамен».',
          'In a letter Państwo has a capital letter and a plural verb: mogliby Państwo. W zamian, “in return”, is a good way into a compromise.',
        ]
      )
    ),
  ],
  // 10. All you can hear is…
  [
    easier(
      tiles(
        ['Слышны шаги, спрячьте карты!', 'I can hear footsteps, hide the cards!'],
        [
          ...pairs(
            ['Słychać kroki,', 'Kroki słychać,'],
            ['schowajcie karty!', 'karty schowajcie!']
          ),
          ...pairs(
            ['Schowajcie karty,', 'Karty schowajcie,'],
            ['słychać kroki!', 'kroki słychać!']
          ),
        ],
        'kroków słyszeć kart',
        [
          'Слышно что? Рядом нет nie, и падеж обычный.',
          'What can you hear? There’s no nie around to change the case.',
        ],
        [
          'Słychać что? – kroki, а kroków было бы после nie. Играли всего лишь на печенье.',
          'Słychać kroki, but nie słychać kroków. They were only playing for biscuits.',
        ]
      )
    ),
    tiles(
      [
        'За столом слышно только ложки, значит, суп удался.',
        'All you can hear at the table is spoons, so the soup’s a success.',
      ],
      pairs(
        [
          'Przy stole słychać tylko łyżki, czyli',
          'Przy stole tylko słychać łyżki, czyli',
          'Przy stole tylko łyżki słychać, czyli',
          'Słychać przy stole tylko łyżki, czyli',
          'Słychać tylko łyżki przy stole, czyli',
          'Tylko słychać łyżki przy stole, czyli',
          'Tylko słychać przy stole łyżki, czyli',
          'Tylko łyżki słychać przy stole, czyli',
          'Tylko łyżki przy stole słychać, czyli',
        ],
        ['zupa się udała.', 'zupa udała się.', 'udała się zupa.', 'się zupa udała.']
      ),
      'stołem łyżek udał',
      [
        'Суп по-польски – «она». И удаётся он с хвостиком się.',
        'Zupa is feminine, and when it turns out well, it does so with się.',
      ],
      [
        'Słychać tylko łyżki – слышно только ложки, винительный падеж. Udać się – удаться. Лучшего комплимента повару не бывает.',
        'Słychać takes the accusative: łyżki. Udać się is to turn out well. No cook could ask for a better compliment.',
      ]
    ),
    harder(
      tiles(
        [
          'С тех пор как мы сделали в квартире звукоизоляцию, соседей не слышно, и мы не знаем, как у них дела.',
          'Since we soundproofed the flat, we can’t hear the neighbours, and we’ve no idea how they are.',
        ],
        [
          ...pairs(
            [
              'Odkąd wyciszyliśmy mieszkanie, nie słychać sąsiadów i nie wiemy,',
              'Odkąd wyciszyliśmy mieszkanie, sąsiadów nie słychać i nie wiemy,',
              'Odkąd mieszkanie wyciszyliśmy, nie słychać sąsiadów i nie wiemy,',
              'Odkąd mieszkanie wyciszyliśmy, sąsiadów nie słychać i nie wiemy,',
              'Nie słychać sąsiadów, odkąd wyciszyliśmy mieszkanie, i nie wiemy,',
              'Sąsiadów nie słychać, odkąd wyciszyliśmy mieszkanie, i nie wiemy,',
              'Sąsiadów, odkąd wyciszyliśmy mieszkanie, nie słychać i nie wiemy,',
            ],
            ['co u nich słychać.', 'co słychać u nich.', 'co u nich.']
          ),
          ...pairs(
            ['Nie słychać sąsiadów i nie wiemy,', 'Sąsiadów nie słychać i nie wiemy,'],
            [
              'co u nich słychać, odkąd wyciszyliśmy mieszkanie.',
              'co słychać u nich, odkąd wyciszyliśmy mieszkanie.',
              'co u nich, odkąd wyciszyliśmy mieszkanie.',
            ]
          ),
        ],
        'ściszyliśmy sąsiedzi znamy',
        [
          'Одно слово понадобится дважды, и каждый раз с новым смыслом.',
          'One word comes up twice here, with two different meanings.',
        ],
        [
          'Ściszyć – убавить звук, а wyciszyć mieszkanie – сделать звукоизоляцию. Co u nich słychać – как у них дела: раньше на это отвечала стена.',
          'Ściszyć is to turn a sound down, wyciszyć mieszkanie to soundproof a flat. Co u nich słychać is how they are: the wall used to answer that one.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'autor opinii': ['автор отзыва', 'the reviewer'],
  'budowę metra': ['строительство метро', 'building the underground'],
  'cały blok': ['весь дом', 'the whole block'],
  'cicha muzyka': ['тихая музыка', 'quiet music'],
  'czy mogłaby mi pani znaleźć': ['не могли бы вы найти мне', 'could you find me'],
  'czy mogłaby mnie pani zapisać': ['не могли бы вы записать меня', 'could you book me in'],
  'czy mógłbyś': ['не мог бы ты', 'could you'],
  'czytać dalej': ['читать дальше', 'keep reading'],
  'dalej od orkiestry': ['подальше от оркестра', 'further from the band'],
  dodaj: ['добавь', 'add'],
  dziewięć: ['девять', 'nine'],
  'elegancka restauracja': ['элегантный ресторан', 'an elegant restaurant'],
  'inny stolik': ['другой столик', 'another table'],
  'jest późno': ['поздно', 'it’s late'],
  'jestem przy trzeciej księdze': ['я на третьей книге', 'I’m on book three'],
  'kogo słychać': ['кого слышно', 'who can you hear'],
  kogut: ['петух', 'cockerel'],
  koguta: ['петуха', 'the rooster'],
  kogutem: ['петухом', 'the cockerel'],
  komarów: ['комаров', 'mosquitoes'],
  kroić: ['резать', 'slice'],
  'kroisz chleb': ['ты режешь хлеб', 'you’re slicing bread'],
  kubę: ['Кубу', 'Kuba'],
  lecimy: ['летим', 'we’re flying'],
  mikrofalówka: ['микроволновка', 'the microwave'],
  'mi nie przeszkadza': ['мне не мешает', 'doesn’t bother me'],
  'na klucz': ['на ключ', 'with a key'],
  'następnym razem': ['в следующий раз', 'next time'],
  'nie będzie go słychać': ['его не будет слышно', 'you won’t hear him'],
  normalne: ['нормально', 'normal'],
  'o jedzeniu': ['о еде', 'about the food'],
  'od niedzieli': ['с воскресенья', 'from Sunday on'],
  'ostatnią opinię': ['последний отзыв', 'the latest review'],
  piszczy: ['пищит', 'beeps'],
  'po każdym zamówieniu': ['после каждого заказа', 'after every order'],
  polubiłam: ['полюбила', 'took a liking to'],
  przychodnia: ['поликлиника', 'the clinic'],
  rachunek: ['счёт', 'the bill'],
  rezerwujemy: ['бронируем', 'shall we book'],
  równiej: ['ровнее', 'more evenly'],
  sera: ['сыра', 'cheese'],
  'się stanie z': ['случится с', 'will happen to'],
  'się ucieszą': ['обрадуются', 'will be pleased'],
  skończą: ['закончат', 'they finish'],
  'słychać ptaki': ['слышно птиц', 'hear the birds'],
  stolik: ['столик', 'table'],
  świece: ['свечи', 'candles'],
  świeży: ['свежий', 'fresh'],
  'twoją sałatkę': ['твой салат', 'your salad'],
  'w innej restauracji': ['в другом ресторане', 'in another restaurant'],
  'w tle': ['на фоне', 'in the background'],
  wnuki: ['внуки', 'grandchildren'],
  'z biblioteki': ['из библиотеки', 'from the library'],
  'za cicha': ['слишком тихая', 'too quiet'],
  zamknę: ['я закрою', 'I’ll close'],
  'zapraszam wszystkich': ['приглашаю всех', 'everybody’s invited'],
};
