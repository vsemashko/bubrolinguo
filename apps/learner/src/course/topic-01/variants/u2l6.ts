import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  [
    easier(
      tiles(
        ['Билеты на завтра ещё есть?', 'Are there any tickets left for tomorrow?'],
        [
          'Są jeszcze bilety na jutro?',
          'Jeszcze są bilety na jutro?',
          'Są jeszcze na jutro bilety?',
          'Są na jutro jeszcze bilety?',
          'Jeszcze są na jutro bilety?',
          'Są bilety jeszcze na jutro?',
          'Są bilety na jutro jeszcze?',
          'Bilety na jutro jeszcze są?',
          'Bilety na jutro są jeszcze?',
          'Bilety jeszcze są na jutro?',
          'Bilety są jeszcze na jutro?',
          'Na jutro są jeszcze bilety?',
          'Na jutro jeszcze są bilety?',
          'Na jutro bilety jeszcze są?',
          'Na jutro bilety są jeszcze?',
        ],
        'jest biletów już',
        [
          'Речь не об одном билете. Какая форма у być?',
          'It’s about more than one ticket. Which form of być?',
        ],
        [
          'Są jeszcze – ещё остались. Są już – уже появились: так узнают, началась ли продажа.',
          'Są jeszcze: there are still some left. Są już would ask whether they’ve gone on sale yet.',
        ]
      )
    ),
    tiles(
      [
        'Муж ещё играет в футбол, но уже не бегает.',
        'My husband still plays football, but he doesn’t run any more.',
      ],
      [
        'Mąż jeszcze gra w piłkę, ale już nie biega.',
        'Mąż gra jeszcze w piłkę, ale już nie biega.',
        'Mąż w piłkę jeszcze gra, ale już nie biega.',
        'Mąż w piłkę gra jeszcze, ale już nie biega.',
        'Mąż jeszcze w piłkę gra, ale już nie biega.',
        'Mąż gra w piłkę jeszcze, ale już nie biega.',
        'W piłkę mąż jeszcze gra, ale już nie biega.',
        'W piłkę mąż gra jeszcze, ale już nie biega.',
        'W piłkę jeszcze mąż gra, ale już nie biega.',
        'Mąż jeszcze gra w piłkę, ale nie biega już.',
        'Mąż gra jeszcze w piłkę, ale nie biega już.',
        'Mąż w piłkę jeszcze gra, ale nie biega już.',
        'W piłkę mąż jeszcze gra, ale nie biega już.',
      ],
      'piłka piłce biegam',
      [
        'Что он делает до сих пор, а что бросил?',
        'What does he still do, and what has he given up?',
      ],
      [
        'Jeszcze gra – всё ещё играет, już nie biega – больше не бегает. Играть во что? – w piłkę, винительный падеж.',
        'Jeszcze gra: he still plays. Już nie biega: he doesn’t run any more. Grać w takes the accusative: w piłkę.',
      ]
    ),
    harder(
      tiles(
        [
          'Ремонт должен был занять месяц, а у нас и через год ещё нет двери в ванную.',
          'The renovation was supposed to take a month, but a year on we still don’t have a bathroom door.',
        ],
        [
          'Remont miał trwać miesiąc, a po roku jeszcze nie mamy drzwi do łazienki.',
          'Remont miał trwać miesiąc, a po roku nie mamy jeszcze drzwi do łazienki.',
          'Remont miał trwać miesiąc, a po roku drzwi do łazienki jeszcze nie mamy.',
          'Remont miał trwać miesiąc, a po roku jeszcze drzwi do łazienki nie mamy.',
          'Remont miał trwać miesiąc, a po roku do łazienki jeszcze nie mamy drzwi.',
          'Remont miał trwać miesiąc, a do łazienki po roku jeszcze nie mamy drzwi.',
          'Remont miał trwać miesiąc, a drzwi do łazienki po roku jeszcze nie mamy.',
          'Remont miał trwać miesiąc, a drzwi do łazienki jeszcze po roku nie mamy.',
          'Remont miał trwać miesiąc, a drzwi do łazienki jeszcze nie mamy po roku.',
          'Remont miał trwać miesiąc, a jeszcze po roku nie mamy drzwi do łazienki.',
          'Remont miał trwać miesiąc, po roku jeszcze nie mamy drzwi do łazienki.',
          'Miesiąc miał trwać remont, a po roku jeszcze nie mamy drzwi do łazienki.',
          'Miesiąc miał trwać remont, a po roku nie mamy jeszcze drzwi do łazienki.',
          'Po roku jeszcze nie mamy drzwi do łazienki, a remont miał trwać miesiąc.',
          'Po roku nie mamy jeszcze drzwi do łazienki, a remont miał trwać miesiąc.',
        ],
        'łazience miesiąca już',
        [
          'Сначала план, потом то, чего до сих пор нет.',
          'First the plan, then what’s still missing.',
        ],
        [
          'Miał trwać – должен был длиться, но вышло иначе. Po roku już nie mamy значило бы, что дверь была, а теперь её нет.',
          'Miał trwać: that was the plan, not what happened. Po roku już nie mamy would mean there used to be a door and now there isn’t.',
        ]
      )
    ),
  ],
  [
    easier(
      gap(
        'Śpisz już czy ___ nie? Jeśli śpisz, nie odpowiadaj.',
        ['już', 'jeszcze', 'dopiero'],
        1,
        ['Сейчас вечер, а не утро.', 'It’s bedtime, not morning.'],
        [
          'Już czy jeszcze nie? – уже или ещё нет? Утром спросят наоборот: śpisz jeszcze czy już nie? Самый надёжный ответ – храп.',
          'Już czy jeszcze nie? Already, or not yet? In the morning it’s the other way round: śpisz jeszcze czy już nie? The safest answer is a snore.',
        ]
      )
    ),
    gap(
      'Dziadek ___ się nie boi robota sprzątającego. Pierwszego dnia uciekał do kuchni, a teraz mówi do niego po imieniu.',
      ['jeszcze', 'dopiero', 'już'],
      2,
      ['Сравни первый день с тем, что сейчас.', 'Compare the first day with now.'],
      [
        'Раньше боялся, теперь нет: już się nie boi. Jeszcze się nie boi значило бы, что страх ещё впереди.',
        'He used to be afraid and now he isn’t: już się nie boi. Jeszcze się nie boi would mean the fear is yet to come.',
      ]
    ),
    harder(
      gap(
        'Tomka od rana bolał brzuch, ale zanim mama dodzwoniła się do przychodni, ___ nic mu nie było. Sprawdzian właśnie się skończył.',
        ['już', 'jeszcze', 'dopiero'],
        0,
        [
          'Подумай, что было утром, а что стало потом.',
          'Think about the morning and about what came later.',
        ],
        [
          'Боль прошла вместе с контрольной: już nic mu nie było. С jeszcze вышло бы, что болезнь ещё впереди.',
          'The pain ended when the test did: już nic mu nie było. With jeszcze, the illness would still be to come.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Диван привезут только осенью.', 'They’re not delivering the sofa until autumn.'],
        [
          'Kanapę przywiozą dopiero jesienią.',
          'Kanapę dopiero jesienią przywiozą.',
          'Kanapę przywiozą jesienią dopiero.',
          'Kanapę jesienią dopiero przywiozą.',
          'Przywiozą kanapę dopiero jesienią.',
          'Przywiozą kanapę jesienią dopiero.',
          'Dopiero jesienią przywiozą kanapę.',
          'Dopiero jesienią kanapę przywiozą.',
          'Jesienią dopiero przywiozą kanapę.',
          'Jesienią dopiero kanapę przywiozą.',
        ],
        'kanapa jesień już',
        ['До осени придётся сидеть на полу.', 'It’s the floor until then.'],
        [
          'Dopiero jesienią – не раньше осени, а już jesienią звучало бы как «совсем скоро». Привезут что? – kanapę, винительный падеж.',
          'Dopiero jesienią: not until autumn, while już jesienią would sound like “quite soon”. The sofa is the object here: kanapę.',
        ]
      )
    ),
    tiles(
      [
        'Теодор понял шутку только на следующий день.',
        'Teodor didn’t get the joke until the next day.',
      ],
      [
        'Teodor zrozumiał żart dopiero następnego dnia.',
        'Teodor dopiero następnego dnia zrozumiał żart.',
        'Teodor dopiero następnego dnia żart zrozumiał.',
        'Dopiero następnego dnia Teodor zrozumiał żart.',
        'Dopiero następnego dnia Teodor żart zrozumiał.',
        'Dopiero następnego dnia zrozumiał Teodor żart.',
        'Żart Teodor zrozumiał dopiero następnego dnia.',
        'Żart zrozumiał Teodor dopiero następnego dnia.',
        'Teodor żart zrozumiał dopiero następnego dnia.',
        'Teodor zrozumiał żart następnego dnia dopiero.',
        'Teodor następnego dnia dopiero zrozumiał żart.',
        'Następnego dnia dopiero Teodor zrozumiał żart.',
      ],
      'tylko następny dzień',
      ['До него дошло не сразу.', 'It took a while to sink in.'],
      [
        'Dopiero показывает, что дошло поздно, tylko здесь не подходит. «На следующий день» – następnego dnia, без предлога.',
        'Dopiero shows how long it took, and tylko doesn’t work here. “The next day” is następnego dnia, with no preposition.',
      ]
    ),
    harder(
      tiles(
        [
          'Только дома она заметила, что забрала из поезда чужой чемодан.',
          'It wasn’t until she got home that she noticed she’d taken someone else’s suitcase from the train.',
        ],
        [
          'Dopiero w domu zauważyła, że zabrała z pociągu cudzą walizkę.',
          'Dopiero w domu zauważyła, że z pociągu zabrała cudzą walizkę.',
          'Dopiero w domu zauważyła, że zabrała cudzą walizkę z pociągu.',
          'Dopiero w domu zauważyła, że cudzą walizkę zabrała z pociągu.',
          'Zauważyła dopiero w domu, że zabrała z pociągu cudzą walizkę.',
          'Zauważyła dopiero w domu, że z pociągu zabrała cudzą walizkę.',
          'Zauważyła dopiero w domu, że zabrała cudzą walizkę z pociągu.',
          'W domu dopiero zauważyła, że zabrała z pociągu cudzą walizkę.',
          'W domu dopiero zauważyła, że z pociągu zabrała cudzą walizkę.',
          'W domu dopiero zauważyła, że zabrała cudzą walizkę z pociągu.',
          'Że zabrała z pociągu cudzą walizkę, zauważyła dopiero w domu.',
          'Że zabrała z pociągu cudzą walizkę, dopiero w domu zauważyła.',
        ],
        'cudzej walizki domem',
        [
          'Начни с того, где она была, когда заметила.',
          'Start with where she was when she noticed.',
        ],
        [
          'Dopiero w domu – только дома, не раньше. «Чужой» о вещи – cudzy, о незнакомом человеке – obcy.',
          'Dopiero w domu: not until she was home. Cudzy is “someone else’s”, while obcy is “unfamiliar”.',
        ]
      )
    ),
  ],
  [
    easier(
      scene(
        'Co klient może dziś odebrać?',
        {
          lines: [
            [
              'rudek',
              'Dzień dobry! Pana prawy but już przyszedł. Lewy przyjdzie dopiero w piątek. Zapraszamy!',
            ],
            ['teodor', 'A ja za godzinę mam ślub! W czym mam iść?'],
          ],
        },
        ['Jeden but.', 'Całą parę.', 'Jeszcze nic.'],
        0,
        [
          'Сравни, что сказано о правом ботинке и что о левом.',
          'Compare what it says about the right shoe and about the left one.',
        ],
        [
          'Правый już przyszedł, он на месте. Левый придёт dopiero w piątek, не раньше пятницы.',
          'The right one już przyszedł: it’s there. The left one comes dopiero w piątek: not until Friday.',
        ]
      )
    ),
    scene(
      'O co Ania prosi sąsiadów?',
      {
        lines: [
          ['dzejson', 'Kto tak hałasuje? Przeczytaj tę kartkę na drzwiach.'],
          [
            'szarlotka',
            'Drodzy sąsiedzi! W sobotę urządzam parapetówkę. Do ósmej będzie cicho, później już nie. Zamiast dzwonić na policję, proszę wpaść na ciasto. Ania spod piątki',
          ],
        ],
      },
      [
        'Żeby wezwali policję po ósmej.',
        'Żeby po ósmej ściszyli muzykę.',
        'Żeby wpadli na przyjęcie.',
      ],
      2,
      ['Что Аня предлагает вместо звонка?', 'What does Ania suggest instead of a phone call?'],
      [
        'Później już nie: после восьми тихо не будет. Поэтому Аня и зовёт соседей на пирог.',
        'Później już nie: after eight it won’t be quiet any more. That’s why Ania invites the neighbours for cake.',
      ]
    ),
    harder(
      scene(
        'Kiedy urząd wyda nowy paszport?',
        {
          lines: [
            ['karolina', 'Mój paszport stracił ważność. Mogę go zostawić w domu?'],
            [
              'rudek',
              'Uprzejmie informujemy, że Pani paszport jest już gotowy do odbioru. Nowy dokument wydajemy dopiero po anulowaniu poprzedniego, dlatego prosimy przynieść stary, nawet jeśli stracił już ważność.',
            ],
          ],
        },
        ['Kiedy stary straci ważność.', 'Kiedy anuluje stary.', 'Kiedy dostanie nowy wniosek.'],
        1,
        [
          'Найди, что должно случиться до выдачи.',
          'Find what has to happen before they hand it over.',
        ],
        [
          'Dopiero po anulowaniu – только после того, как старый аннулируют. Поэтому его просят принести, даже просроченный.',
          'Dopiero po anulowaniu: only once the old one has been cancelled. That’s why they want it, even if it has expired.',
        ]
      )
    ),
  ],
  [
    easier(
      translate(
        ['Мы ещё не знакомы.', 'We don’t know each other yet.'],
        [
          'Jeszcze się nie znamy',
          'My się jeszcze nie znamy',
          'My się nie znamy jeszcze',
          'My jeszcze się nie znamy',
          'Nie znamy się jeszcze',
          'My nie znamy się jeszcze',
          'Jeszcze nie znamy się',
          'My jeszcze nie znamy się',
          'Jeszcze się nie poznaliśmy',
          'My się jeszcze nie poznaliśmy',
          'My jeszcze się nie poznaliśmy',
          'Nie poznaliśmy się jeszcze',
          'Jeszcze nie poznaliśmy się',
          'My jeszcze nie poznaliśmy się',
          'Jeszcze się nie poznałyśmy',
          'My się jeszcze nie poznałyśmy',
          'My jeszcze się nie poznałyśmy',
          'Nie poznałyśmy się jeszcze',
          'Jeszcze nie poznałyśmy się',
          'My jeszcze nie poznałyśmy się',
        ],
        ['По-польски здесь глагол с się.', 'Polish uses a verb with się here.'],
        [
          'Znać się – знать друг друга. С этой фразы удобно начать знакомство: chyba się jeszcze nie znamy.',
          'Znać się is to know each other. Chyba się jeszcze nie znamy is a good way to introduce yourself.',
        ]
      )
    ),
    translate(
      ['Он ещё не отдал мне деньги.', 'He hasn’t given me my money back yet.'],
      [
        'On jeszcze nie oddał mi pieniędzy',
        'Jeszcze nie oddał mi pieniędzy',
        'On nie oddał mi jeszcze pieniędzy',
        'Nie oddał mi jeszcze pieniędzy',
        'On jeszcze mi nie oddał pieniędzy',
        'Jeszcze mi nie oddał pieniędzy',
        'On mi jeszcze nie oddał pieniędzy',
        'On mi nie oddał jeszcze pieniędzy',
        'On jeszcze pieniędzy mi nie oddał',
        'Jeszcze pieniędzy mi nie oddał',
        'Pieniędzy jeszcze mi nie oddał',
        'Pieniędzy mi jeszcze nie oddał',
        'Jeszcze mi pieniędzy nie oddał',
        'On mi jeszcze pieniędzy nie oddał',
        'On mi pieniędzy jeszcze nie oddał',
        'On jeszcze nie oddał mi moich pieniędzy',
        'Jeszcze nie oddał mi moich pieniędzy',
        'On nie oddał mi jeszcze moich pieniędzy',
        'Nie oddał mi jeszcze moich pieniędzy',
        'On jeszcze mi nie oddał moich pieniędzy',
        'Jeszcze mi nie oddał moich pieniędzy',
        'On mi jeszcze nie oddał moich pieniędzy',
        'On jeszcze nie oddał moich pieniędzy',
        'Jeszcze nie oddał moich pieniędzy',
        'On nie oddał jeszcze moich pieniędzy',
        'Nie oddał jeszcze moich pieniędzy',
        'On jeszcze nie oddał mi kasy',
        'Jeszcze nie oddał mi kasy',
        'On nie oddał mi jeszcze kasy',
        'Nie oddał mi jeszcze kasy',
        'Jeszcze mi nie oddał kasy',
        'On mi jeszcze nie oddał kasy',
        'On jeszcze nie zwrócił mi pieniędzy',
        'Jeszcze nie zwrócił mi pieniędzy',
        'On nie zwrócił mi jeszcze pieniędzy',
        'Nie zwrócił mi jeszcze pieniędzy',
        'On jeszcze nie zwrócił mi moich pieniędzy',
        'Jeszcze nie zwrócił mi moich pieniędzy',
        'On nie zwrócił mi jeszcze moich pieniędzy',
        'Nie zwrócił mi jeszcze moich pieniędzy',
        'On jeszcze mi nie zwrócił pieniędzy',
        'Jeszcze mi nie zwrócił pieniędzy',
        'On mi jeszcze nie zwrócił pieniędzy',
      ],
      [
        'Деньги после nie стоят в родительном падеже.',
        'After nie, the money goes into the genitive.',
      ],
      [
        'Nie oddał czego? – pieniędzy, родительный падеж. Долг можно oddać или zwrócić, а wrócić – это вернуться.',
        'Negation takes the genitive: nie oddał pieniędzy. You can oddać or zwrócić what you owe, but wrócić is to come back.',
      ]
    ),
    harder(
      translate(
        [
          'Мы ещё никогда так долго не ждали официанта.',
          'We’ve never waited this long for a waiter before.',
        ],
        [
          'Jeszcze nigdy tak długo nie czekaliśmy na kelnera',
          'Jeszcze nigdy nie czekaliśmy tak długo na kelnera',
          'Jeszcze nigdy nie czekaliśmy na kelnera tak długo',
          'Jeszcze nigdy tak długo na kelnera nie czekaliśmy',
          'Tak długo jeszcze nigdy nie czekaliśmy na kelnera',
          'Tak długo na kelnera jeszcze nigdy nie czekaliśmy',
          'Na kelnera jeszcze nigdy tak długo nie czekaliśmy',
          'Na kelnera jeszcze nigdy nie czekaliśmy tak długo',
          'My jeszcze nigdy tak długo nie czekaliśmy na kelnera',
          'My jeszcze nigdy nie czekaliśmy tak długo na kelnera',
          'My jeszcze nigdy nie czekaliśmy na kelnera tak długo',
          'Nigdy jeszcze tak długo nie czekaliśmy na kelnera',
          'Nigdy jeszcze nie czekaliśmy tak długo na kelnera',
          'Nigdy jeszcze nie czekaliśmy na kelnera tak długo',
          'Nigdy tak długo nie czekaliśmy na kelnera',
          'Nigdy nie czekaliśmy tak długo na kelnera',
          'Nigdy nie czekaliśmy na kelnera tak długo',
          'Nigdy wcześniej tak długo nie czekaliśmy na kelnera',
          'Nigdy wcześniej nie czekaliśmy tak długo na kelnera',
          'Nigdy wcześniej nie czekaliśmy na kelnera tak długo',
          'Jeszcze nigdy tak długo nie czekałyśmy na kelnera',
          'Jeszcze nigdy nie czekałyśmy tak długo na kelnera',
          'Jeszcze nigdy nie czekałyśmy na kelnera tak długo',
          'Jeszcze nigdy tak długo na kelnera nie czekałyśmy',
          'Tak długo jeszcze nigdy nie czekałyśmy na kelnera',
          'Tak długo na kelnera jeszcze nigdy nie czekałyśmy',
          'Na kelnera jeszcze nigdy tak długo nie czekałyśmy',
          'Na kelnera jeszcze nigdy nie czekałyśmy tak długo',
          'My jeszcze nigdy tak długo nie czekałyśmy na kelnera',
          'My jeszcze nigdy nie czekałyśmy tak długo na kelnera',
          'My jeszcze nigdy nie czekałyśmy na kelnera tak długo',
          'Nigdy jeszcze tak długo nie czekałyśmy na kelnera',
          'Nigdy jeszcze nie czekałyśmy tak długo na kelnera',
          'Nigdy jeszcze nie czekałyśmy na kelnera tak długo',
          'Nigdy tak długo nie czekałyśmy na kelnera',
          'Nigdy nie czekałyśmy tak długo na kelnera',
          'Nigdy nie czekałyśmy na kelnera tak długo',
          'Nigdy wcześniej tak długo nie czekałyśmy na kelnera',
          'Nigdy wcześniej nie czekałyśmy tak długo na kelnera',
          'Nigdy wcześniej nie czekałyśmy na kelnera tak długo',
        ],
        [
          'Усиль «никогда» словом из этого раздела и вспомни предлог после czekać.',
          'Strengthen “never” with a word from this unit, and remember the preposition after czekać.',
        ],
        [
          'Jeszcze nigdy nie – ещё ни разу. Ждать кого? – czekać na kogo: na kelnera.',
          'Jeszcze nigdy nie: never before. Czekać needs na plus the accusative: na kelnera.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Тихо, я пока только на второй странице!', 'Shh, I’m only on page two!'],
        [
          'Cicho, jestem dopiero na drugiej stronie!',
          'Cicho, jestem dopiero na stronie drugiej!',
          'Cicho, jestem na drugiej stronie dopiero!',
          'Cicho, dopiero jestem na drugiej stronie!',
          'Cicho, dopiero jestem na stronie drugiej!',
          'Cicho, dopiero na drugiej stronie jestem!',
          'Cicho, na drugiej stronie dopiero jestem!',
          'Cicho, na drugiej stronie jestem dopiero!',
          'Jestem dopiero na drugiej stronie, cicho!',
          'Dopiero jestem na drugiej stronie, cicho!',
        ],
        'drugą stronę strona',
        [
          'Кто убийца, станет ясно ещё не скоро.',
          'It’ll be a while before you find out who did it.',
        ],
        [
          'Dopiero – пока только, дальше будет больше. На какой странице? – na drugiej stronie, местный падеж.',
          'Dopiero: only this far for now. Na takes the locative here: na drugiej stronie.',
        ]
      )
    ),
    tiles(
      [
        'Матч идёт всего десять минут, а мы уже проигрываем.',
        'The match has only been on for ten minutes, and we’re already losing.',
      ],
      [
        'Mecz trwa dopiero dziesięć minut, a my już przegrywamy.',
        'Mecz trwa dopiero dziesięć minut, a już przegrywamy.',
        'Mecz dopiero dziesięć minut trwa, a my już przegrywamy.',
        'Mecz dopiero dziesięć minut trwa, a już przegrywamy.',
        'Mecz dopiero trwa dziesięć minut, a my już przegrywamy.',
        'Mecz trwa dziesięć minut dopiero, a my już przegrywamy.',
        'Dopiero dziesięć minut trwa mecz, a my już przegrywamy.',
        'Dopiero dziesięć minut trwa mecz, a już przegrywamy.',
        'Dopiero dziesięć minut mecz trwa, a my już przegrywamy.',
        'Dziesięć minut dopiero trwa mecz, a my już przegrywamy.',
        'My już przegrywamy, a mecz trwa dopiero dziesięć minut.',
        'Już przegrywamy, a mecz trwa dopiero dziesięć minut.',
      ],
      'minuty meczu przegrać',
      [
        'Времени прошло мало, а дела уже плохи.',
        'It has hardly started, and it already looks bad.',
      ],
      [
        'Dopiero dziesięć minut – прошло всего десять минут. После dziesięć – родительный множественного числа: minut, а не minuty.',
        'Dopiero dziesięć minut: only ten minutes so far. After dziesięć comes the genitive plural: minut, not minuty.',
      ]
    ),
    harder(
      tiles(
        [
          'У меня нет времени на обед, не говоря уже о курсах танцев.',
          'I haven’t got time for lunch, let alone a dance class.',
        ],
        [
          'Nie mam czasu na obiad, a co dopiero na kurs tańca.',
          'Na obiad nie mam czasu, a co dopiero na kurs tańca.',
          'Nie mam na obiad czasu, a co dopiero na kurs tańca.',
          'Czasu na obiad nie mam, a co dopiero na kurs tańca.',
          'Na obiad czasu nie mam, a co dopiero na kurs tańca.',
          'Czasu nie mam na obiad, a co dopiero na kurs tańca.',
        ],
        'czas obiadu tańcu',
        [
          '«Не говоря уже о» по-польски – это три слова, и dopiero среди них.',
          '“Let alone” is three words in Polish, and dopiero is one of them.',
        ],
        [
          'A co dopiero – не говоря уже о. Сначала то, что проще: nie umiem pływać, a co dopiero nurkować.',
          'A co dopiero means “let alone”. The easier thing comes first: nie umiem pływać, a co dopiero nurkować.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Беги, мороженое уже тает!', 'Run, the ice cream’s already melting!'],
        [
          'Biegnij, lody już się topią!',
          'Biegnij, lody się już topią!',
          'Biegnij, już się topią lody!',
          'Biegnij, już się lody topią!',
          'Biegnij, już lody się topią!',
          'Biegnij, lody topią się już!',
          'Biegnij, lody już topią się!',
          'Lody już się topią, biegnij!',
          'Lody się już topią, biegnij!',
          'Już się topią lody, biegnij!',
        ],
        'topi lodów biegnie',
        ['Мороженое по-польски – во множественном числе.', 'Ice cream is plural in Polish.'],
        [
          'Lody się topią: мороженое во множественном числе, и глагол тоже. А lód – это лёд.',
          'Lody się topią: ice cream is plural, and so is the verb. Lód is ice.',
        ]
      )
    ),
    tiles(
      ['Не верь коту, он уже завтракал.', 'Don’t believe the cat, he’s already had breakfast.'],
      [
        'Nie wierz kotu, już jadł śniadanie.',
        'Nie wierz kotu, jadł już śniadanie.',
        'Nie wierz kotu, śniadanie już jadł.',
        'Nie wierz kotu, śniadanie jadł już.',
        'Nie wierz kotu, już śniadanie jadł.',
        'Kotu nie wierz, już jadł śniadanie.',
        'Kotu nie wierz, jadł już śniadanie.',
        'Kotu nie wierz, śniadanie już jadł.',
        'Już jadł śniadanie, nie wierz kotu.',
        'Już jadł śniadanie, kotu nie wierz.',
        'Jadł już śniadanie, nie wierz kotu.',
      ],
      'kota jeść jeszcze',
      [
        'Верить кому? У слова kot здесь особое окончание.',
        'Wierzyć takes the dative, and kot has an unusual ending there.',
      ],
      [
        'Wierzyć komu? – kotu. В мужском роде окончание -u здесь редкое: kotu, psu, ojcu, panu.',
        'Wierzyć takes the dative: kotu. Only a few masculine nouns end in -u there: kotu, psu, ojcu, panu.',
      ]
    ),
    harder(
      tiles(
        [
          'Весь отдел уже видел твои фотографии с пляжа, так что не оправдывайся гриппом.',
          'The whole department has already seen your beach photos, so don’t blame it on the flu.',
        ],
        [
          'Cały dział już widział twoje zdjęcia z plaży, więc nie tłumacz się grypą.',
          'Cały dział już widział twoje zdjęcia z plaży, więc się nie tłumacz grypą.',
          'Cały dział już widział twoje zdjęcia z plaży, więc grypą się nie tłumacz.',
          'Cały dział widział już twoje zdjęcia z plaży, więc nie tłumacz się grypą.',
          'Cały dział widział już twoje zdjęcia z plaży, więc się nie tłumacz grypą.',
          'Cały dział widział już twoje zdjęcia z plaży, więc grypą się nie tłumacz.',
          'Cały dział już widział twoje zdjęcia z plaży, nie tłumacz się grypą.',
          'Cały dział widział już twoje zdjęcia z plaży, nie tłumacz się grypą.',
          'Już cały dział widział twoje zdjęcia z plaży, więc nie tłumacz się grypą.',
          'Cały dział twoje zdjęcia z plaży już widział, więc nie tłumacz się grypą.',
          'Twoje zdjęcia z plaży widział już cały dział, więc nie tłumacz się grypą.',
          'Twoje zdjęcia z plaży widział już cały dział, więc się nie tłumacz grypą.',
          'Twoje zdjęcia z plaży widział już cały dział, więc grypą się nie tłumacz.',
          'Twoje zdjęcia z plaży już widział cały dział, więc nie tłumacz się grypą.',
          'Twoje zdjęcia z plaży już widział cały dział, więc się nie tłumacz grypą.',
          'Twoje zdjęcia z plaży już widział cały dział, więc grypą się nie tłumacz.',
          'Twoje zdjęcia z plaży cały dział już widział, więc nie tłumacz się grypą.',
          'Twoje zdjęcia z plaży już cały dział widział, więc nie tłumacz się grypą.',
        ],
        'widzieli grypę plaża',
        [
          'Отдел один, хотя людей в нём много. А чем оправдываются?',
          'It’s one department, however many people work there. And which case does the excuse go in?',
        ],
        [
          'Оправдываться чем? – tłumaczyć się grypą, korkami, kotem: творительный падеж. Dział один, поэтому cały dział widział.',
          'Tłumaczyć się, “to make excuses”, takes the instrumental: grypą, korkami, kotem. Dział is singular, so it’s cały dział widział.',
        ]
      )
    ),
  ],
  [
    easier(
      scene(
        'Dlaczego Dzejson dzwoni?',
        {
          listen: 'Halo, ratunku! Siłownię już zamknęli, a ja jeszcze jestem w środku!',
          actor: 'dzejson',
        },
        ['Nie może wejść na siłownię.', 'Nie może wyjść z siłowni.', 'Nie ma siły ćwiczyć.'],
        1,
        ['Где он, а где все остальные?', 'Where is he, and where is everyone else?'],
        [
          'Jeszcze jestem w środku – он всё ещё внутри, а двери уже закрыли.',
          'Jeszcze jestem w środku: he’s still inside, and they’ve already locked up.',
        ]
      )
    ),
    scene(
      'Ile herbat wypił profesor przez te trzy dni?',
      {
        listen:
          'Herbatę piję dopiero po spacerze, a na spacer nie wychodzę, kiedy pada. Niestety pada już trzeci dzień.',
        actor: 'professor',
      },
      ['Ani jednej.', 'Po jednej dziennie.', 'Jedną, po spacerze.'],
      0,
      [
        'Чай, прогулка, дождь: что от чего зависит?',
        'Tea, a walk, the rain: which depends on which?',
      ],
      [
        'Чай он пьёт dopiero po spacerze, а в дождь не гуляет. Третий день без прогулки – третий день без чая.',
        'He doesn’t have tea until after his walk, and he doesn’t go out in the rain. Three days without a walk means three days without tea.',
      ]
    ),
    harder(
      scene(
        'Na co czeka pan Rudek?',
        {
          listen:
            'Tu Rudek. Siedzę obok telefonu i czekam, aż przestanie dzwonić. Jeśli sprawa może poczekać, proszę poczekać. Jeśli nie może, to i tak jest już za późno.',
          actor: 'rudek',
        },
        [
          'Aż ktoś odbierze telefon.',
          'Aż ktoś do niego oddzwoni.',
          'Aż telefon przestanie dzwonić.',
        ],
        2,
        [
          'Что должно произойти с телефоном? Слушай фразу после czekam, aż.',
          'What does he want the phone to do? Listen for the words after czekam, aż.',
        ],
        [
          'Czekam, aż przestanie dzwonić значит «жду, пока он перестанет звонить». Рудек сидит у телефона, но брать трубку не собирается.',
          'Czekam, aż przestanie dzwonić means “I’m waiting for it to stop ringing”. Rudek is sitting by the phone with no intention of picking it up.',
        ]
      )
    ),
  ],
  [
    easier(
      write(
        [
          'На дворе июль. Ответь, что ещё нет, и скажи, когда начнёшь.',
          'It’s July. Say “not yet” and when you’ll start.',
        ],
        'Jeszcze nie! Zacznę dopiero w grudniu.',
        'It is July. Say that the learner has not bought any Christmas presents yet and when they will start. Any later time is fine.',
        ['Сначала короткое «ещё нет», потом месяц.', 'First a short “not yet”, then a month.'],
        [
          'Jeszcze nie – пока нет, это уже готовый ответ. Dopiero w grudniu – не раньше декабря.',
          'Jeszcze nie, “not yet”, is a complete answer. Dopiero w grudniu: not until December.',
        ],
        [['szarlotka', 'Kupiłam już wszystkie prezenty na święta! A ty?']]
      )
    ),
    write(
      [
        'Признайся, что нет. Назови новый срок и причину.',
        'Admit that it isn’t. Give a new date and a reason.',
      ],
      'Niestety jeszcze nie. Skończę dopiero w czwartek, bo czekam na zdjęcia od klienta.',
      'Admit that the project is not finished yet, say when it will be and why. Any reason is fine, serious or funny.',
      [
        'Сначала честный ответ, затем новый срок, затем причина с bo.',
        'An honest answer first, then the new date, then a reason with bo.',
      ],
      [
        'Jeszcze nie – пока не готов. Dopiero w czwartek сразу даёт понять, что придётся подождать.',
        'Jeszcze nie: not finished yet. Dopiero w czwartek admits straight away that there’ll be a wait.',
      ],
      [['teodor', 'Projekt miał być na dziś. Czy jest już gotowy?']]
    ),
    harder(
      write(
        [
          'Сосед сверху сверлит с шести утра. Оставь ему вежливую записку: объясни, в чём дело, и попроси начинать позже.',
          'Your upstairs neighbour starts drilling at six in the morning. Leave him a polite note: explain the problem and ask him to start later.',
        ],
        'Dzień dobry! Od tygodnia wierci Pan już o szóstej rano, kiedy jeszcze śpimy. Czy mógłby Pan zaczynać dopiero po ósmej? Z góry dziękujemy. Sąsiedzi z dołu',
        'Write a polite note to the neighbour upstairs, a man who drills from six in the morning: the learner is still asleep then, and he should please start later. Two to four sentences are enough.',
        [
          'Вежливая просьба к мужчине начинается с czy mógłby pan.',
          'A polite request to a man starts with czy mógłby pan.',
        ],
        [
          'Już o szóstej – так рано, dopiero po ósmej – не раньше восьми. Z góry dziękujemy – заранее спасибо, а sąsiad z góry – сосед сверху.',
          'Już o szóstej: as early as six. Dopiero po ósmej: not before eight. Z góry dziękujemy is “thanks in advance”, but sąsiad z góry is the neighbour upstairs.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Заходите, собака уже не кусается.', 'Come in, the dog doesn’t bite any more.'],
        [
          'Proszę wejść, pies już nie gryzie.',
          'Proszę wejść, pies nie gryzie już.',
          'Proszę wejść, już pies nie gryzie.',
          'Pies już nie gryzie, proszę wejść.',
          'Pies nie gryzie już, proszę wejść.',
        ],
        'jeszcze psa gryźć',
        ['Раньше кусалась. А теперь?', 'It used to. And now?'],
        [
          'Już nie gryzie – больше не кусается, и без всякого się. А jeszcze nie gryzie значит «пока не кусается»: тут гость задумается.',
          'Już nie gryzie: it has given up biting. Jeszcze nie gryzie means “not yet”, and that might keep your guest outside.',
        ]
      )
    ),
    tiles(
      [
        'Мы уже не помним, из-за чего поссорились.',
        'We can’t remember any more what we argued about.',
      ],
      [
        'Już nie pamiętamy, o co się pokłóciliśmy.',
        'Nie pamiętamy już, o co się pokłóciliśmy.',
        'O co się pokłóciliśmy, już nie pamiętamy.',
        'O co się pokłóciliśmy, nie pamiętamy już.',
      ],
      'czego pamiętają pokłócić',
      [
        'Поссориться из-за чего? В польском здесь винительный падеж.',
        'Polish puts “what” in the accusative here.',
      ],
      [
        'Już nie pamiętamy – уже не помним. Kłócić się o co? – o pieniądze, o politykę: винительный падеж. А się встаёт сразу после o co.',
        'Już nie pamiętamy: not any more. Kłócić się o takes the accusative: o pieniądze, o politykę. And się comes right after o co.',
      ]
    ),
    harder(
      tiles(
        [
          'Никого уже не удивляет, что директор приходит на работу в тапочках.',
          'Nobody’s surprised any more that the CEO comes to work in slippers.',
        ],
        [
          'Nikogo już nie dziwi, że prezes przychodzi do pracy w kapciach.',
          'Nikogo już nie dziwi, że prezes do pracy przychodzi w kapciach.',
          'Nikogo już nie dziwi, że do pracy prezes przychodzi w kapciach.',
          'Nikogo już nie dziwi, że prezes przychodzi w kapciach do pracy.',
          'Nikogo już nie dziwi, że prezes w kapciach przychodzi do pracy.',
          'Już nikogo nie dziwi, że prezes przychodzi do pracy w kapciach.',
          'Już nikogo nie dziwi, że prezes do pracy przychodzi w kapciach.',
          'Już nikogo nie dziwi, że do pracy prezes przychodzi w kapciach.',
          'Już nikogo nie dziwi, że prezes przychodzi w kapciach do pracy.',
          'Już nikogo nie dziwi, że prezes w kapciach przychodzi do pracy.',
          'Nikogo nie dziwi już, że prezes przychodzi do pracy w kapciach.',
          'Nikogo nie dziwi już, że prezes do pracy przychodzi w kapciach.',
          'Nikogo nie dziwi już, że prezes przychodzi w kapciach do pracy.',
          'Nie dziwi już nikogo, że prezes przychodzi do pracy w kapciach.',
          'Nie dziwi już nikogo, że prezes do pracy przychodzi w kapciach.',
          'Nie dziwi już nikogo, że prezes przychodzi w kapciach do pracy.',
          'Już nie dziwi nikogo, że prezes przychodzi do pracy w kapciach.',
          'Już nie dziwi nikogo, że prezes do pracy przychodzi w kapciach.',
          'Już nie dziwi nikogo, że prezes przychodzi w kapciach do pracy.',
          'Że prezes przychodzi do pracy w kapciach, nikogo już nie dziwi.',
          'Że prezes przychodzi do pracy w kapciach, już nikogo nie dziwi.',
        ],
        'nikt pracę kapcie',
        ['Удивляет кого? Начни с этого слова.', 'Who does it surprise? Start with that word.'],
        [
          'Dziwi kogo? – nikogo, а не nikt. Już nie dziwi – больше не удивляет, все привыкли.',
          'Dziwi takes an object: nikogo, not nikt. Już nie dziwi: it used to surprise people, but not any more.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  ania: ['Аня', 'Ania'],
  anulowaniu: ['аннулирования', 'cancelling'],
  aż: ['пока', 'until'],
  bolał: ['болел', 'hurt'],
  brzuch: ['живот', 'stomach'],
  czekam: ['жду', 'I’m waiting'],
  dlatego: ['поэтому', 'that’s why'],
  'do odbioru': ['к выдаче', 'for collection'],
  'dodzwoniła się': ['дозвонилась', 'got through'],
  dokument: ['документ', 'document'],
  drodzy: ['дорогие', 'dear'],
  dziadek: ['дедушка', 'Grandad'],
  dzwoni: ['звонит', 'is calling'],
  dzwonić: ['звонить', 'calling; ringing'],
  hałasuje: ['шумит', 'makes noise'],
  herbatę: ['чай', 'tea'],
  'ile herbat': ['сколько чашек чая', 'how many cups of tea'],
  jeśli: ['если', 'if'],
  kuchni: ['кухню', 'the kitchen'],
  lewy: ['левый', 'the left one'],
  mama: ['мама', 'Mum'],
  'miał być na dziś': ['должен был быть готов сегодня', 'was due today'],
  'mówi do niego po imieniu': ['зовёт его по имени', 'calls it by its first name'],
  'na święta': ['к Рождеству', 'for Christmas'],
  'nic mu nie było': ['с ним всё было в порядке', 'there was nothing wrong with him'],
  'o co': ['о чём', 'for what; about what'],
  odebrać: ['забрать', 'to collect'],
  odpowiadaj: ['отвечай', 'answer'],
  'pana prawy but': ['ваш правый ботинок', 'your right shoe'],
  parapetówkę: ['новоселье', 'a housewarming party'],
  paszport: ['паспорт', 'a passport'],
  'pierwszego dnia': ['в первый день', 'on the first day'],
  piję: ['пью', 'I drink'],
  poczekać: ['подождать', 'to wait'],
  policję: ['полицию', 'the police'],
  poprzedniego: ['предыдущего', 'the previous one'],
  prezenty: ['подарки', 'the presents'],
  projekt: ['проект', 'the project'],
  przeczytaj: ['прочитай', 'read it'],
  przestanie: ['перестанет', 'it stops'],
  'przez te trzy dni': ['за эти три дня', 'over these three days'],
  przychodni: ['поликлинику', 'the clinic'],
  ratunku: ['помогите', 'help'],
  'robota sprzątającego': ['робота-пылесоса', 'the robot vacuum'],
  sąsiadów: ['соседей', 'the neighbours'],
  sąsiedzi: ['соседи', 'neighbours'],
  'się skończył': ['закончилась', 'had finished'],
  siłownię: ['спортзал', 'the gym'],
  spacer: ['прогулку', 'a walk'],
  spacerze: ['прогулки', 'a walk'],
  'spod piątki': ['из пятой квартиры', 'from flat five'],
  sprawa: ['дело', 'the matter'],
  sprawdzian: ['контрольная', 'the test at school'],
  'stracił już ważność': ['уже просрочен', 'has already expired'],
  stary: ['старый', 'the old one'],
  'stracił ważność': ['утратил силу, просрочен', 'has expired'],
  śpisz: ['спишь', 'you’re asleep'],
  telefonu: ['телефоном', 'the phone'],
  tomka: ['Томека', 'Tomek'],
  'trzeci dzień': ['третий день', 'for the third day'],
  uciekał: ['убегал', 'he ran away'],
  urząd: ['госучреждение', 'the government office'],
  urządzam: ['устраиваю', 'I’m having'],
  wychodzę: ['выхожу', 'I go out'],
  wyda: ['выдаст', 'will issue'],
  wydajemy: ['выдаём', 'we issue'],
  wypił: ['выпил', 'drank'],
  zanim: ['прежде чем', 'before, by the time'],
  zapraszamy: ['ждём вас', 'we look forward to seeing you'],
};
