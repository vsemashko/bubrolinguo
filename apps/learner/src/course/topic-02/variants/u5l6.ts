import type { Words } from '../../../concert/words.ts';
import {
  easier,
  gap,
  harder,
  scene,
  sort,
  tiles,
  translate,
  write,
  type Draft,
} from '../../author.ts';

const sentence = (text: string) => text[0].toLocaleUpperCase('pl') + text.slice(1);

/** Every way to join one piece of each list, in this order. */
const joined = (...lists: string[][]) =>
  lists.reduce((all, list) => all.flatMap((a) => list.map((b) => a + ' ' + b)));

/** Two sentences that may stand in either order. */
const either = (first: string[], second: string[]) => [
  ...joined(first, second),
  ...joined(second, first),
];

/** Both halves have their natural orders, and either of them may come first. */
const halves = (first: string[], second: string[], end = '.') =>
  first.flatMap((a) =>
    second.flatMap((b) => [sentence(a + ', ' + b + end), sentence(b + ', ' + a + end)])
  );

/** What comes later, and what happens before it. */
const before = (events: string[], first: string[], end = '.') =>
  halves(
    events.map((event) => 'zanim ' + event),
    first,
    end
  );

/**
 * A fact and a conclusion. „To” may be left out, and in speech it also opens a conclusion that comes
 * first: „To dlaczego myje podłogę, skoro zadzwoniła po karetkę?”
 */
const since = (facts: string[], conclusions: string[], end = '.') =>
  halves(
    facts.map((fact) => 'skoro ' + fact),
    conclusions.flatMap((then) => ['to ' + then, then]),
    end
  );

/** „Znów” is „znowu”, only shorter. Both are listed, or the grader calls one a slip of the other. */
const again = (questions: string[]) => questions.flatMap((q) => [q, q.replace('znowu', 'znów')]);

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. The deposit, and what comes before it.
  [
    easier(
      tiles(
        [
          'Прежде чем вносить залог, познакомься с соседями!',
          'Meet the neighbours before you pay the deposit!',
        ],
        before(
          ['zapłacisz kaucję', 'kaucję zapłacisz'],
          ['poznaj sąsiadów', 'sąsiadów poznaj'],
          '!'
        ),
        'zapłacić kaucji sąsiedzi',
        [
          'Хозяин уверяет, что дом тихий. Почему-то шёпотом. А zanim не терпит инфинитива.',
          'The landlord swears it’s a quiet building. In a whisper. And zanim can’t stand infinitives.',
        ],
        [
          'Zanim zapłacisz – «прежде чем заплатишь». Poznać кого? – sąsiadów, без предлога. Лучшее время для знакомства – два часа ночи.',
          'Zanim zapłacisz: before you pay. Poznać is to meet for the first time: poznaj sąsiadów. The best time to do it is two in the morning.',
        ]
      )
    ),
    tiles(
      [
        'Прежде чем я съеду, мама должна вернуть мне залог.',
        'Before I move out, Mum has to give me my deposit back.',
      ],
      [
        ...before(
          ['się wyprowadzę', 'wyprowadzę się'],
          [
            'mama musi mi oddać kaucję',
            'mama musi oddać mi kaucję',
            'mama mi musi oddać kaucję',
            'mama musi mi kaucję oddać',
            'mama musi kaucję mi oddać',
            'mama kaucję musi mi oddać',
            'mama mi musi kaucję oddać',
            'mama kaucję mi musi oddać',
            'musi mi mama oddać kaucję',
            'musi mi mama kaucję oddać',
            'musi mama oddać mi kaucję',
            'musi mama mi oddać kaucję',
            'musi mi oddać kaucję mama',
            'musi oddać mi kaucję mama',
            'musi mi kaucję oddać mama',
            'kaucję mama musi mi oddać',
            'kaucję mama mi musi oddać',
            'kaucję musi mama mi oddać',
            'kaucję musi mi oddać mama',
            'kaucję musi mi mama oddać',
            'kaucję musi oddać mi mama',
          ]
        ),
        'Mama, zanim się wyprowadzę, musi mi oddać kaucję.',
        'Mama, zanim się wyprowadzę, musi oddać mi kaucję.',
      ],
      'wyprowadzić oddam kaucji',
      [
        'Коробки собраны, борщ съеден. Zanim хочет знать, кто именно съезжает.',
        'The boxes are packed and the soup’s finished. Zanim wants to know who’s moving out.',
      ],
      [
        'Zanim się wyprowadzę: после zanim – личная форма, и время здесь будущее. Мама согласна, но сначала вычтет тридцать восемь лет завтраков.',
        'Zanim się wyprowadzę: “before I move out” takes the future in Polish. Mum has agreed, minus thirty-eight years of breakfasts.',
      ]
    ),
    harder(
      tiles(
        [
          'Хозяин вернул мне залог раньше, чем его попугай начал ругаться моим голосом.',
          'The landlord gave me my deposit back before his parrot started swearing in my voice.',
        ],
        [
          'Właściciel oddał mi kaucję, zanim jego papuga zaczęła przeklinać moim głosem.',
          ...before(
            [
              'jego papuga zaczęła przeklinać moim głosem',
              'jego papuga zaczęła moim głosem przeklinać',
              'jego papuga moim głosem zaczęła przeklinać',
              'zaczęła przeklinać moim głosem jego papuga',
              'zaczęła jego papuga przeklinać moim głosem',
              'zaczęła jego papuga moim głosem przeklinać',
            ],
            [
              'właściciel oddał mi kaucję',
              'właściciel mi oddał kaucję',
              'właściciel kaucję mi oddał',
              'właściciel mi kaucję oddał',
              'kaucję właściciel oddał mi',
              'kaucję właściciel mi oddał',
              'kaucję oddał mi właściciel',
              'oddał mi właściciel kaucję',
              'oddał mi kaucję właściciel',
            ]
          ),
          'Właściciel, zanim jego papuga zaczęła przeklinać moim głosem, oddał mi kaucję.',
        ],
        'zaczął głos w',
        [
          'Попугай – «он». А papuga? И голос здесь отвечает на вопрос «чем?».',
          'However rude it gets, papuga ends in -a. And do you really need “in” before the voice?',
        ],
        [
          'Papuga – «она», поэтому zaczęła. Moim głosem – творительный, как и по-русски. С тех пор хозяин звонит каждый день. Попугай тоже.',
          'Papuga is feminine, so zaczęła. “In my voice” is moim głosem, with no preposition. The landlord has been ringing ever since. So has the parrot.',
        ]
      )
    ),
  ],
  // 2. What has stopped.
  [
    easier(
      gap(
        'Kelner przestał się ___. Chyba zobaczył napiwek.',
        ['uśmiecha', 'uśmiechać', 'uśmiechnąć'],
        1,
        [
          'Улыбка держалась весь вечер. Длилась, а не мелькнула.',
          'The smile had lasted all evening. Lasted is the word.',
        ],
        [
          'После przestać – несовершенный вид: uśmiechać się. Uśmiechnąć się – «улыбнуться» один раз. Монету он даже перевернул: вдруг на обороте больше.',
          'After przestać the verb is always imperfective. Uśmiechnąć się is one quick smile. He even turned the coin over, in case it was worth more on the back.',
        ]
      )
    ),
    sort(
      since(
        [
          'wszyscy przestali klaskać',
          'przestali wszyscy klaskać',
          'przestali klaskać wszyscy',
          'wszyscy klaskać przestali',
          'klaskać przestali wszyscy',
          'klaskać wszyscy przestali',
        ],
        ['kto dalej klaszcze', 'kto klaszcze dalej'],
        '?'
      ),
      [
        'Зал уже в пальто. Из двух форм «хлопать» после przestać годится только одна.',
        'The coats are already on. Przestać accepts only one of the two forms of “clap”.',
      ],
      [
        'Przestali klaskać, но kto klaszcze: в настоящем времени sk превращается в szcz. Это мама тенора, и она только начала.',
        'Przestali klaskać, but kto klaszcze: in the present, sk turns into szcz. It’s the tenor’s mum, and she’s only just warming up.',
      ]
    ),
    harder(
      gap(
        'Kosiarka i mąż ___ działać tego samego dnia. Skoro tak, to trawa może sobie rosnąć.',
        ['przestał', 'przestały', 'przestali'],
        2,
        [
          'Косилка и муж – это «они». А «они» в польском бывают двух видов.',
          'A mower and a husband make “they”. Polish has two kinds of “they”.',
        ],
        [
          'Хватит и одного мужчины, чтобы получилось przestali. А вот kosiarka i lodówka – przestały. Мастера уже вызвали. К косилке.',
          'One man is enough to make it przestali. Kosiarka i lodówka would be przestały. A repairman has been called. For the mower.',
        ]
      )
    ),
  ],
  // 3. If that’s how things are, what should we do?
  [
    easier(
      tiles(
        ['Раз уж начала, рассказывай дальше!', 'Now that you’ve started, go on!'],
        [
          ...since(['już zaczęłaś', 'zaczęłaś już', 'zaczęłaś'], ['mów dalej', 'dalej mów'], '!'),
          'Skoro zaczęłaś, to już mów dalej!',
          'Skoro zaczęłaś, to mów już dalej!',
          // Here „to” is what she has started.
          ...halves(['skoro już to zaczęłaś', 'skoro to już zaczęłaś'], ['mów dalej'], '!'),
        ],
        'zacząć mówi daleko',
        [
          '«Только никому!» – сказала она и замолчала. «Дальше» – не то же, что «далеко».',
          '“Don’t tell a soul,” she said, and stopped. “Go on” has nothing to do with walking here.',
        ],
        [
          'Skoro już zaczęłaś – «раз уж начала», mów dalej – «рассказывай дальше». С «только никому» начинаются все лучшие истории.',
          'Skoro już zaczęłaś: now that you’ve started. Mów dalej is “go on”. All the best stories begin with “don’t tell a soul”.',
        ]
      )
    ),
    tiles(
      [
        'Раз мама вызвала скорую, почему она моет пол?',
        'If Mum’s called an ambulance, why is she washing the floor?',
      ],
      [
        ...since(
          [
            'mama zadzwoniła po karetkę',
            'zadzwoniła mama po karetkę',
            'zadzwoniła po karetkę mama',
            'mama po karetkę zadzwoniła',
            'po karetkę zadzwoniła mama',
          ],
          ['dlaczego myje podłogę', 'dlaczego podłogę myje'],
          '?'
        ),
        ...since(
          ['zadzwoniła po karetkę', 'po karetkę zadzwoniła'],
          [
            'dlaczego mama myje podłogę',
            'dlaczego myje podłogę mama',
            'dlaczego mama podłogę myje',
          ],
          '?'
        ),
      ],
      'do karetka myć',
      [
        'Маме надо, чтобы скорая приехала, а не поговорила. Отсюда и предлог.',
        'Mum doesn’t want a chat with the ambulance, she wants it to come. Mind the preposition.',
      ],
      [
        'Zadzwonić po karetkę – «вызвать», zadzwonić do – «позвонить кому-то». Почему она моет пол? Чужие люди придут, а у нас не убрано!',
        'Zadzwonić po karetkę is to send for one, zadzwonić do is to ring somebody up. And why the floor? Strangers are coming, and look at the state of the place!',
      ]
    ),
    harder(
      tiles(
        [
          'Врач говорит, что мне надо перестать читать интернет, а интернет – что мне надо сменить врача.',
          'My doctor says I should stop reading the internet, and the internet says I should change my doctor.',
        ],
        [
          'powinienem przestać czytać internet',
          'internet powinienem przestać czytać',
          'powinienem internet przestać czytać',
        ].flatMap((stop) =>
          [
            'powinienem zmienić lekarza',
            'lekarza powinienem zmienić',
            'zmienić lekarza powinienem',
            'powinienem lekarza zmienić',
          ].flatMap((change) => [
            'Lekarz mówi, że ' + stop + ', a internet, że ' + change + '.',
            'Internet mówi, że ' + change + ', a lekarz, że ' + stop + '.',
          ])
        ),
        'powinien czytam',
        [
          'Оба дают советы тебе, а не самим себе. Окончание об этом знает.',
          'They’re both giving advice to you, not to themselves. The ending knows it.',
        ],
        [
          'Powinienem – «мне надо», а женщина скажет powinnam. Powinien – «ему надо». Третье мнение есть у соседки: она всё лечит луком с мёдом.',
          'Powinienem is “I should”, and a woman says powinnam. Powinien is “he should”. For a third opinion, try the neighbour. She treats everything with onions and honey.',
        ]
      )
    ),
  ],
  // 4. Notes that say more than they seem to.
  [
    easier(
      scene(
        'Kto napisał tę kartkę?',
        {
          lines: [
            ['karolina', 'Zginęło coś? Przecież drzwi były otwarte!'],
            [
              'dzejson',
              'Kartka na stole: „Skoro nie ma tu czego ukraść, to zostawiam dwadzieścia złotych. Trzymajcie się!”',
            ],
          ],
        },
        ['Hydraulik.', 'Złodziej.', 'Listonosz.'],
        1,
        [
          'Гость надеялся уйти не с пустыми руками.',
          'The visitor had been hoping to leave with something.',
        ],
        [
          'Nie ma czego ukraść – «красть нечего»: такое пишет тот, кто искал. Zostawiam – «оставляю». Дверь теперь не запирают: вдруг он зайдёт ещё.',
          'Nie ma czego ukraść: there’s nothing to steal, and he should know, he’s had a good look. They leave the door unlocked now, in case he drops in again.',
        ]
      )
    ),
    scene(
      'Kogo autor kartki podejrzewa o zjedzenie ciasta?',
      {
        lines: [
          [
            'dzejson',
            'Kartka w kuchni: „Zanim zapytasz: nie, ciasta już nie ma. Zanim zapytasz, kto je zjadł: lustro wisi w łazience”.',
          ],
          ['szarlotka', 'A ja już chciałam zapytać, czy został choć kawałek!'],
        ],
      },
      ['Osobę, do której pisze.', 'Osobę, która piekła ciasto.', 'Osobę, która była w łazience.'],
      0,
      [
        'Кого увидит в зеркале человек, которому адресована записка?',
        'Who will the person the note is addressed to see in the mirror?',
      ],
      [
        'Zanim zapytasz значит «прежде чем спросишь». Автор посылает за ответом к зеркалу самого адресата.',
        'Zanim zapytasz means “before you ask”. The writer sends the recipient to the mirror for the answer.',
      ]
    ),
    harder(
      scene(
        'Kogo autor naprawdę podejrzewa?',
        {
          lines: [
            ['rudek', 'I co pan w końcu napisał w tej sprawie?'],
            [
              'dzejson',
              'Szanowna Pani! Umawialiśmy się, że po dziesiątej chodzi Pani w kapciach. W nocy znowu było słychać obcasy. Skoro to na pewno nie Pani, to chyba powinniśmy zadzwonić po policję.',
            ],
          ],
        },
        ['Złodzieja.', 'Policjanta.', 'Sąsiadkę.'],
        2,
        [
          'Вежливый человек не обвиняет, он предлагает вызвать полицию. Главное слово – znowu.',
          'Polite people don’t accuse anybody, they offer to call the police. The word to watch is znowu.',
        ],
        [
          'Umawialiśmy się и znowu выдают автора: он знает, чьи это каблуки. Skoro to na pewno nie Pani – ирония. А на следующую ночь были тапочки.',
          'Umawialiśmy się and znowu give the author away: he knows whose heels they are. Skoro to na pewno nie Pani is irony. The next night, it was slippers.',
        ]
      )
    ),
  ],
  // 5. A fact, and what follows from it.
  [
    easier(
      translate(
        ['Раз так, я иду спать.', 'In that case, I’m going to bed.'],
        [
          ...[
            'idę spać',
            'ja idę spać',
            'idę do łóżka',
            'ja idę do łóżka',
            'idę się położyć',
            'ja idę się położyć',
            'kładę się spać',
            'ja kładę się spać',
            'pójdę spać',
            'ja pójdę spać',
            'pójdę do łóżka',
          ].flatMap((bed) => [
            'Skoro tak, to ' + bed,
            'Skoro tak, ' + bed,
            'W takim razie ' + bed,
            'To w takim razie ' + bed,
            'No to w takim razie ' + bed,
            'W takim wypadku ' + bed,
            'W takim przypadku ' + bed,
            'W tym wypadku ' + bed,
            'W takiej sytuacji ' + bed,
            'Wobec tego ' + bed,
            'Jeśli tak, to ' + bed,
            'Jeśli tak, ' + bed,
            'Jeżeli tak, to ' + bed,
            'Jeżeli tak, ' + bed,
            'Jak tak, to ' + bed,
            'Skoro tak jest, to ' + bed,
            'Skoro tak jest, ' + bed,
            'Jeśli tak jest, to ' + bed,
            'No to ' + bed,
            'To ' + bed,
          ]),
          'Skoro tak, to się kładę',
          'Skoro tak, to ja się kładę',
          'W takim razie się kładę',
          'Skoro tak, to lecę spać',
          'W takim razie lecę spać',
          'Idę spać, skoro tak',
          'To idę spać, skoro tak',
        ],
        [
          'Гости второй час выбирают фильм. Слово raz оставь для счёта.',
          'They’ve been choosing a film for two hours. “In that case” can be just two words.',
        ],
        [
          'Skoro tak, to… – «раз так, то…», а можно и w takim razie. Польское raz – это «один раз». К завтраку они, наверное, выберут.',
          'Skoro tak, to… is “in that case”, and w takim razie is just as good. They should have picked something by breakfast.',
        ]
      )
    ),
    translate(
      [
        'Раз это была твоя идея, ты и звони хозяину.',
        'Since it was your idea, you ring the landlord.',
      ],
      [
        ...since(
          ['to był twój pomysł', 'to twój pomysł', 'to jest twój pomysł', 'pomysł był twój'],
          [
            'ty zadzwoń do właściciela',
            'zadzwoń ty do właściciela',
            'dzwoń ty do właściciela',
            'zadzwoń do właściciela',
            'ty dzwoń do właściciela',
            'dzwoń do właściciela',
            'do właściciela zadzwoń ty',
            'do właściciela dzwoń ty',
            'do właściciela dzwonisz ty',
            'do właściciela ty zadzwoń',
            'do właściciela ty dzwoń',
            'ty do właściciela zadzwoń',
            'ty do właściciela dzwoń',
            'ty dzwonisz do właściciela',
            'ty zadzwonisz do właściciela',
            'sam zadzwoń do właściciela',
            'sama zadzwoń do właściciela',
            'sam dzwoń do właściciela',
            'sama dzwoń do właściciela',
            'zadzwoń sam do właściciela',
            'zadzwoń sama do właściciela',
            'zadzwoń do właściciela sam',
            'zadzwoń do właściciela sama',
            'dzwoń sam do właściciela',
            'dzwoń sama do właściciela',
            'ty zadzwoń do właściciela mieszkania',
            'ty dzwoń do właściciela mieszkania',
            'zadzwoń do właściciela mieszkania',
            'ty powinieneś zadzwonić do właściciela',
            'ty powinnaś zadzwonić do właściciela',
            'ty musisz zadzwonić do właściciela',
          ],
          ''
        ),
        // Other words for the idea, with the most usual requests.
        ...since(
          [
            'to ty to wymyśliłeś',
            'to ty to wymyśliłaś',
            'ty to wymyśliłeś',
            'ty to wymyśliłaś',
            'to ty wymyśliłeś',
            'to ty wymyśliłaś',
            'to ty wpadłeś na ten pomysł',
            'to ty wpadłaś na ten pomysł',
            'ty wpadłeś na ten pomysł',
            'ty wpadłaś na ten pomysł',
          ],
          [
            'ty zadzwoń do właściciela',
            'zadzwoń do właściciela',
            'ty dzwoń do właściciela',
            'dzwoń do właściciela',
            'ty dzwonisz do właściciela',
            'sam zadzwoń do właściciela',
            'sama zadzwoń do właściciela',
            'sam dzwoń do właściciela',
            'sama dzwoń do właściciela',
          ],
          ''
        ),
        // Without skoro, and just as Polish.
        ...[
          'ty zadzwoń do właściciela',
          'zadzwoń do właściciela',
          'ty dzwoń do właściciela',
          'dzwoń do właściciela',
          'ty dzwonisz do właściciela',
          'sam zadzwoń do właściciela',
          'sama zadzwoń do właściciela',
        ].flatMap((call) => [
          'To był twój pomysł, więc ' + call,
          'To twój pomysł, więc ' + call,
          'To był twój pomysł, to ' + call,
          'To twój pomysł, to ' + call,
          'Ponieważ to był twój pomysł, ' + call,
          'Ponieważ to był twój pomysł, to ' + call,
          'Jeśli to był twój pomysł, to ' + call,
          'Jak to był twój pomysł, to ' + call,
        ]),
      ],
      [
        'Стены на кухне больше нет. «Позвонить кому» по-польски требует предлога.',
        'The kitchen wall is gone. In Polish you don’t ring people, you ring “to” them.',
      ],
      [
        'Skoro to był twój pomysł, to ty zadzwoń do właściciela. Ty здесь нужно: звонит тот, кто придумал. Начать можно так: «Вы ведь мечтали о большой кухне?»',
        'Skoro to był twój pomysł, to ty zadzwoń do właściciela. Ty stays in: you and nobody else. You could start with “Remember how you wanted a bigger kitchen?”',
      ]
    ),
    harder(
      translate(
        [
          'Почему опять плачу я, раз мы договаривались платить по очереди?',
          'Why am I paying again if we agreed to take turns?',
        ],
        [
          'Dlaczego znowu ja płacę, skoro umawialiśmy się, że płacimy na zmianę',
          // The grader takes umawiałyśmy and umówiłyśmy for the same words.
          ...since(
            [
              'umawialiśmy się, że płacimy na zmianę',
              'się umawialiśmy, że płacimy na zmianę',
              'umówiliśmy się, że płacimy na zmianę',
              'się umówiliśmy, że płacimy na zmianę',
              'umawialiśmy się, że będziemy płacić na zmianę',
              'umówiliśmy się, że będziemy płacić na zmianę',
              'umawialiśmy się płacić na zmianę',
              'umówiliśmy się płacić na zmianę',
              'mieliśmy płacić na zmianę',
            ],
            again([
              'dlaczego znowu ja płacę',
              'dlaczego znowu płacę ja',
              'dlaczego ja znowu płacę',
              'dlaczego znowu płacę',
              'dlaczego to ja znowu płacę',
              'dlaczego to znowu ja płacę',
              'dlaczego znowu ja mam płacić',
              'dlaczego znowu ja muszę płacić',
              'dlaczego znowu muszę płacić',
              'czemu znowu ja płacę',
              'czemu znowu płacę ja',
              'czemu ja znowu płacę',
              'czemu znowu płacę',
            ]),
            ''
          ),
          // Other words for the deal, with the most usual questions.
          ...since(
            [
              'umawialiśmy się, że będziemy płacili na zmianę',
              'umówiliśmy się, że będziemy płacili na zmianę',
              'się umawialiśmy, że będziemy płacić na zmianę',
              'się umówiliśmy, że będziemy płacić na zmianę',
              'umawialiśmy się, że płacimy po kolei',
              'umówiliśmy się, że płacimy po kolei',
              'umówiliśmy się, że będziemy płacić po kolei',
              'mieliśmy płacić po kolei',
              'umawialiśmy się, że płacimy na przemian',
              'umawialiśmy się, że płacimy raz ja, raz ty',
              'ustaliliśmy, że płacimy na zmianę',
              'ustaliliśmy, że będziemy płacić na zmianę',
              'uzgodniliśmy, że płacimy na zmianę',
              'dogadaliśmy się, że płacimy na zmianę',
            ],
            again([
              'dlaczego znowu ja płacę',
              'dlaczego znowu płacę ja',
              'dlaczego ja znowu płacę',
              'czemu znowu ja płacę',
            ]),
            ''
          ),
          // Without skoro, and just as Polish.
          ...[
            'umawialiśmy się, że płacimy na zmianę',
            'umówiliśmy się, że płacimy na zmianę',
            'umówiliśmy się, że będziemy płacić na zmianę',
            'umówiliśmy się płacić na zmianę',
            'mieliśmy płacić na zmianę',
          ].flatMap((deal) =>
            again([
              'dlaczego znowu ja płacę',
              'dlaczego znowu płacę ja',
              'dlaczego ja znowu płacę',
              'dlaczego znowu płacę',
            ]).flatMap((why) => [
              sentence(why) + ', jeśli ' + deal,
              sentence(why) + ', jeżeli ' + deal,
              sentence(why) + ', przecież ' + deal,
              'Jeśli ' + deal + ', to ' + why,
              'Jeżeli ' + deal + ', to ' + why,
              sentence(deal) + ', więc ' + why,
              sentence(deal) + ', to ' + why,
            ])
          ),
        ],
        [
          'Счёт на столе, и все вдруг изучают потолок. «По очереди» здесь – от слова «смена».',
          'The bill’s here. Everybody’s admiring the ceiling. “By turns” comes from the word for “change”.',
        ],
        [
          'Skoro может стоять и в середине. Płacimy na zmianę – «платим по очереди». Друг уверяет, что в прошлый раз платил он. За парковку.',
          'Skoro can open the second half too. Płacimy na zmianę is “we take turns paying”. Your friend swears he paid last time. For the parking.',
        ]
      )
    ),
  ],
  // 6. Half and half, in theory.
  [
    easier(
      tiles(
        [
          'Платим пополам. Одолжишь мне мою половину?',
          'We’re going halves. Could you lend me my half?',
        ],
        either(
          ['Płacimy po połowie.', 'Po połowie płacimy.'],
          [
            'Pożyczysz mi moją połowę?',
            'Moją połowę mi pożyczysz?',
            'Moją połowę pożyczysz mi?',
            'Pożyczysz moją połowę mi?',
          ]
        ),
        'połowa mój płacić',
        [
          'Подарок общий, а кошелёк остался дома. «Половина» нужна дважды, в двух формах.',
          'It’s a joint present, and the wallet’s at home. You need “half” twice, in two forms.',
        ],
        [
          'После po – местный падеж: po połowie. После pożyczyć – винительный: moją połowę. Долг обещают вернуть. Половину.',
          'Po takes the locative: po połowie. Pożyczyć takes the accusative: moją połowę. The loan will be paid back. Half of it, anyway.',
        ]
      )
    ),
    tiles(
      [
        'Мы договаривались, что машину ведём пополам, а ты спишь с самого Берлина.',
        'We agreed to split the driving half and half, and you’ve been asleep since Berlin.',
      ],
      ['prowadzimy po połowie', 'po połowie prowadzimy'].flatMap((deal) =>
        [
          'a ty śpisz od Berlina',
          'a ty od Berlina śpisz',
          'a od Berlina ty śpisz',
          'a od Berlina śpisz',
          'a śpisz od Berlina',
          'ty śpisz od Berlina',
          'ty od Berlina śpisz',
        ].map((nap) => 'Umawialiśmy się, że ' + deal + ', ' + nap + '.')
      ),
      'połowa spać Berlinie',
      [
        'Указатели уже польские, а храп всё тот же. То, что ещё длится, стоит в настоящем.',
        'The road signs are in Polish by now, but the snoring goes on. So does the present tense.',
      ],
      [
        'Śpisz od Berlina – «спишь с самого Берлина»: настоящее время и od. Свою половину кто-то, видимо, ведёт во сне.',
        'Śpisz od Berlina: the sleep isn’t over, so it’s the present with od. Somebody must be driving their half in a dream.',
      ]
    ),
    harder(
      tiles(
        [
          'Выигрыш мы должны были поделить пополам, но шурин уже неделю не берёт трубку.',
          'We were supposed to go halves on the winnings, but my brother-in-law hasn’t answered his phone for a week.',
        ],
        [
          'Wygraną mieliśmy podzielić po połowie',
          'Wygraną mieliśmy po połowie podzielić',
          'Wygraną po połowie mieliśmy podzielić',
          'Mieliśmy podzielić wygraną po połowie',
          'Mieliśmy wygraną podzielić po połowie',
          'Mieliśmy po połowie podzielić wygraną',
          'Mieliśmy podzielić po połowie wygraną',
          'Mieliśmy wygraną po połowie podzielić',
          'Po połowie mieliśmy podzielić wygraną',
        ].flatMap((deal) =>
          [
            'szwagier od tygodnia nie odbiera telefonu',
            'od tygodnia szwagier nie odbiera telefonu',
            'szwagier nie odbiera telefonu od tygodnia',
            'szwagier nie odbiera od tygodnia telefonu',
            'szwagier od tygodnia telefonu nie odbiera',
            'szwagier telefonu od tygodnia nie odbiera',
            'szwagier telefonu nie odbiera od tygodnia',
            'od tygodnia nie odbiera telefonu szwagier',
            'od tygodnia nie odbiera szwagier telefonu',
            // Odbierać is enough without the phone.
            'szwagier od tygodnia nie odbiera',
            'szwagier nie odbiera od tygodnia',
            'od tygodnia szwagier nie odbiera',
          ].map((but) => deal + ', ale ' + but + '.')
        ),
        'telefon połowę mieć',
        [
          '«Должны были» по уговору – это mieć. И посмотри, что nie делает с телефоном.',
          '“Were supposed to” is mieć in the past. And watch what nie does to the phone.',
        ],
        [
          'Mieliśmy podzielić – «должны были поделить». После nie – родительный: nie odbiera telefonu. На его автоответчике теперь шумит океан.',
          'Mieliśmy podzielić: we were supposed to split it. Od tygodnia nie odbiera is in the present: he still isn’t picking up. You can hear the ocean on his voicemail.',
        ]
      )
    ),
  ],
  // 7. By ear: listen to the end.
  [
    easier(
      scene(
        'Co powinien zrobić słuchacz?',
        {
          listen:
            'Tu Karolina. Dostaliśmy list: „Proszę mówić ciszej, bo moja żona już śpi”. Drogi słuchaczu, radio można ściszyć!',
          actor: 'karolina',
        },
        ['Ściszyć radio.', 'Obudzić żonę.', 'Napisać drugi list.'],
        0,
        [
          'Каролину тише не сделаешь. А что сделаешь?',
          'There’s no turning Karolina down. So what can be turned down?',
        ],
        [
          'Ściszyć – «сделать потише»: radio, telewizor. С Каролиной пробовали, не помогает.',
          'Ściszyć is to turn something down: radio, telewizor. It’s been tried on Karolina. No luck.',
        ]
      )
    ),
    scene(
      'Kiedy zamknięto bibliotekę?',
      {
        listen:
          'Dobry wieczór. Przepraszam, że szepczę, ale jestem w bibliotece. Nie, nikt tu nie czyta. Zamknęli ją godzinę temu.',
        actor: 'professor',
      },
      ['Przed chwilą.', 'Dwie godziny temu.', 'Godzinę temu.'],
      2,
      [
        'В последней фразе профессор называет промежуток времени.',
        'Listen for the length of time in the professor’s last sentence.',
      ],
      [
        'Zamknęli ją godzinę temu значит «её закрыли час назад». Профессор до сих пор внутри и по привычке шепчет.',
        'Zamknęli ją godzinę temu means “they closed it an hour ago”. The professor is still inside, whispering out of habit.',
      ]
    ),
    harder(
      scene(
        'Czy Teodor ma zakręcić wodę?',
        {
          listen:
            'Dzień dobry, panie Teodorze. Z sufitu kapie mi prosto do zupy. Była za słona, a teraz jest w sam raz. Proszę na razie nie zakręcać wody.',
          actor: 'rudek',
        },
        ['Tak, już.', 'Jeszcze nie.', 'Tak, na chwilę.'],
        1,
        [
          'Обрати внимание на na razie и на частицу перед zakręcać.',
          'Listen for na razie and the small word before zakręcać.',
        ],
        [
          'Proszę na razie nie zakręcać wody значит «пока не перекрывайте воду». Суп был пересолен, а теперь он w sam raz, в самый раз.',
          'Proszę na razie nie zakręcać wody means “please don’t turn off the water just yet”. The soup was too salty and now it’s w sam raz, just right.',
        ]
      )
    ),
  ],
  // 8. Coming to terms.
  [
    easier(
      tiles(
        ['Без шоколада мы не договоримся.', 'We won’t come to an agreement without chocolate.'],
        [
          'Bez czekolady się nie dogadamy.',
          'Bez czekolady nie dogadamy się.',
          'Nie dogadamy się bez czekolady.',
        ],
        'czekolada dogadać dogadacie',
        [
          'Одной из сторон пять лет. Шоколад после bez меняет окончание.',
          'One of the two sides is five years old. Bez does something to the end of the chocolate.',
        ],
        [
          'После bez – родительный: bez czekolady. Dogadać się – «договориться». Стороны сошлись на двух плитках и одном мультике.',
          'Bez takes the genitive: bez czekolady. Dogadać się is to come to an agreement. The two sides settled on two bars and a cartoon.',
        ]
      )
    ),
    tiles(
      [
        'С нашим шефом легко договориться: достаточно соглашаться.',
        'It’s easy to reach an agreement with our boss: all you have to do is agree.',
      ],
      joined(
        [
          'Z naszym szefem łatwo się dogadać:',
          'Z naszym szefem łatwo dogadać się:',
          'Z naszym szefem się łatwo dogadać:',
          'Z naszym szefem dogadać się łatwo:',
          'Z naszym szefem się dogadać łatwo:',
          'Łatwo się dogadać z naszym szefem:',
          'Łatwo dogadać się z naszym szefem:',
          'Łatwo się z naszym szefem dogadać:',
          'Łatwo z naszym szefem się dogadać:',
          'Łatwo z naszym szefem dogadać się:',
          'Dogadać się z naszym szefem łatwo:',
          'Dogadać się łatwo z naszym szefem:',
        ],
        ['wystarczy się zgadzać.', 'wystarczy zgadzać się.']
      ),
      'nasz szefa zgadzam',
      [
        'За шесть лет ни одного спора. Договориться с кем? «Наш» меняется вместе с шефом.',
        'Six years without a single argument. Z changes both of the words that follow.',
      ],
      [
        'Dogadać się z kim? – z naszym szefem. Zgadzać się – «соглашаться», после wystarczy – инфинитив. Переговоры обычно занимают полминуты.',
        'Dogadać się is to reach an agreement, zgadzać się is just to agree. After wystarczy comes an infinitive. Negotiations usually last half a minute.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы никак не договоримся, чья очередь менять лампочку, поэтому ругаемся в темноте.',
          'We can’t agree whose turn it is to change the light bulb, so we’re arguing in the dark.',
        ],
        joined(
          [
            'Nie możemy się dogadać, czyja kolej wymienić żarówkę,',
            'Nie możemy dogadać się, czyja kolej wymienić żarówkę,',
            'Nie możemy się dogadać, czyja kolej żarówkę wymienić,',
            'Czyja kolej wymienić żarówkę, nie możemy się dogadać,',
          ],
          [
            'więc kłócimy się po ciemku.',
            'więc się kłócimy po ciemku.',
            'więc po ciemku się kłócimy.',
            'więc po ciemku kłócimy się.',
            'więc się po ciemku kłócimy.',
          ]
        ),
        'czyj ciemno',
        [
          'Для спора свет не нужен. Kolej – «она», и «чья» это учитывает.',
          'You don’t need light to argue. Kolej is a “she”, and “whose” has to agree.',
        ],
        [
          'После czyja kolej – инфинитив: wymienić żarówkę. Po ciemku – «в темноте». Свечи, кстати, тоже кто-то должен был купить.',
          'Czyja kolej takes an infinitive: wymienić żarówkę. Po ciemku is “in the dark”. It was somebody’s turn to buy candles, too.',
        ]
      )
    ),
  ],
  // 9. In your own words.
  [
    easier(
      write(
        [
          'Дрель Джейсона умерла у тебя в руках. Признайся и предложи решение.',
          'Dzejson’s drill has died in your hands. Own up and suggest what to do.',
        ],
        'Cześć! Przepraszam, wiertarka mi się zepsuła. Zapłacę za naprawę!',
        'Tell Dzejson that his drill has broken, and offer any solution, for example to pay for the repair or to buy a new one.',
        [
          'Сначала плохая новость, потом выход. Хватит двух предложений.',
          'First the bad news, then the way out. Two sentences will do.',
        ],
        [
          'Wiertarka mi się zepsuła: в польском вещи ломаются сами, а ты просто рядом. Полку Джейсон пока прибьёт кулаком.',
          'Wiertarka mi się zepsuła: in Polish, things break all by themselves and you just happen to be there. Dzejson will put the shelf up with his bare hands.',
        ],
        [['dzejson', 'Siema! Oddasz mi dziś wiertarkę? Obiecałem sąsiadce półkę!']]
      )
    ),
    write(
      [
        'В воскресенье ты съезжаешь, а залог хозяин обещает «как-нибудь потом». Вежливо предложи точный день и объясни почему.',
        'You’re moving out on Sunday, and the landlord has promised you the deposit “some time later”. Politely suggest an exact day and say why.',
      ],
      'Dzień dobry! Skoro w niedzielę oddaję klucze, to czy mógłby Pan tego samego dnia oddać mi kaucję? W poniedziałek płacę następną, za nowe mieszkanie. Dziękuję!',
      'Write a polite message to the landlord: the learner is moving out on Sunday, asks to get the deposit back on or by an exact day, and gives a reason.',
      [
        'Skoro поможет с причиной, а czy mógłby Pan – с просьбой.',
        'Skoro will help with the reason, and czy mógłby Pan with the request.',
      ],
      [
        'Oddać kaucję – «вернуть залог», zwrócić – то же, но официальнее. Pan в письме пишут с большой буквы, даже если хозяин этого пока не заслужил.',
        'Oddać kaucję is to give back the deposit, and zwrócić is more formal. In a letter Pan takes a capital, whether he’s earned it or not.',
      ]
    ),
    harder(
      write(
        [
          'Завтра к тебе въезжает новый сосед по квартире, Пётр. Предложи ему три правила: про деньги, про уборку и про шум.',
          'Piotr, your new flatmate, is moving in tomorrow. Suggest three rules: one about money, one about cleaning and one about noise.',
        ],
        'Cześć, Piotrze! Skoro od jutra mieszkamy razem, to mam trzy propozycje. Za prąd i internet płacimy po połowie, łazienkę sprzątamy na zmianę, a po jedenastej mówimy ciszej. Resztę ustalimy przy pizzy!',
        'Write to a new flatmate, Piotr, and suggest three rules for living together: one about money, one about cleaning and one about noise.',
        [
          'Деньги – раздел пятый, уборка – четвёртый, шум – третий.',
          'Money is unit five, cleaning is unit four, and noise is unit three.',
        ],
        [
          'Płacimy, sprzątamy, mówimy: настоящее время звучит как уговор, а не как приказ. Umowa to umowa, говорит пан Рудек.',
          'Płacimy, sprzątamy, mówimy: the plain present sounds like a deal, not like an order. Umowa to umowa, as Pan Rudek says.',
        ]
      )
    ),
  ],
  // 10. Understanding each other.
  [
    easier(
      tiles(
        ['Мы поняли друг друга без слов.', 'We understood each other without words.'],
        ['Dogadaliśmy się bez słów.', 'Bez słów się dogadaliśmy.', 'Bez słów dogadaliśmy się.'],
        'słowo dogadali siebie',
        [
          'Две машины, одно место на парковке. «Друг друга» здесь – совсем короткое слово.',
          'Two cars, one parking space. “Each other” is one very short word in Polish.',
        ],
        [
          'Dogadać się – и «договориться», и «понять друг друга». После bez – родительный: bez słów. Слова тоже звучали, но окна были закрыты.',
          'Dogadać się is also to understand each other. Bez takes the genitive: bez słów. There were words too, but the windows were up.',
        ]
      )
    ),
    tiles(
      [
        'Раз ты понимаешь польские шутки, тебе не нужно бояться экзамена.',
        'Since you understand Polish jokes, you don’t need to be afraid of the exam.',
      ],
      [
        ...since(
          [
            'rozumiesz polskie dowcipy',
            'polskie dowcipy rozumiesz',
            'dowcipy polskie rozumiesz',
            'rozumiesz dowcipy polskie',
          ],
          [
            'nie musisz się bać egzaminu',
            'nie musisz bać się egzaminu',
            'nie musisz się egzaminu bać',
            'egzaminu nie musisz się bać',
            'egzaminu nie musisz bać się',
            'egzaminu się nie musisz bać',
            'egzaminu się bać nie musisz',
            'egzaminu bać się nie musisz',
            'bać się egzaminu nie musisz',
          ]
        ),
        // Się leans on the word before it, so here it cannot do without „to”.
        ...halves(
          ['skoro rozumiesz polskie dowcipy', 'skoro polskie dowcipy rozumiesz'],
          ['to się nie musisz bać egzaminu', 'to się egzaminu nie musisz bać']
        ),
      ],
      'egzamin polski rozumie',
      [
        'Экзаменатор тоже любит шутки, но скрывает это. Бояться – чего?',
        'The examiner likes jokes too, but hides it well. Bać się wants the genitive.',
      ],
      [
        'Bać się czego? – egzaminu. Nie musisz – «тебе не нужно». Смеяться в конце шутки – это B2, а раньше всех – уже C1.',
        'Bać się takes the genitive: egzaminu. Nie musisz is “you don’t have to”, not “you mustn’t”. Laughing at the end of a joke is B2. Laughing before everyone else is C1.',
      ]
    ),
    harder(
      tiles(
        [
          'Бабушка поладила с испанцами, хотя она говорила по-силезски, а они – о футболе.',
          'Gran got on well with the Spaniards, although she spoke Silesian and they spoke about football.',
        ],
        halves(
          [
            'babcia dogadała się z Hiszpanami',
            'babcia się dogadała z Hiszpanami',
            'babcia się z Hiszpanami dogadała',
            'babcia z Hiszpanami się dogadała',
            'babcia z Hiszpanami dogadała się',
            'z Hiszpanami babcia się dogadała',
            'z Hiszpanami babcia dogadała się',
            'z Hiszpanami dogadała się babcia',
          ],
          [
            'chociaż ona mówiła po śląsku, a oni o piłce',
            'chociaż ona po śląsku mówiła, a oni o piłce',
            'chociaż mówiła ona po śląsku, a oni o piłce',
            'chociaż mówiła po śląsku, a oni o piłce',
            'chociaż po śląsku mówiła ona, a o piłce oni',
          ]
        ),
        'Hiszpanów piłka',
        [
          'Глагол один на двоих, а предлоги разные. «По-силезски» – как po polsku.',
          'One verb does for both of them. Speaking Silesian works like po polsku.',
        ],
        [
          'Языки – с po, темы – с o: po śląsku, o piłce. А dogadać się – с z: z Hiszpanami. Общий язык нашёлся, когда заговорили о судье.',
          'Languages go with po, topics with o: po śląsku, o piłce. And dogadać się takes z: z Hiszpanami. They found a common language once the referee came up.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'autor kartki': ['автор записки', 'the writer of the note'],
  bibliotece: ['библиотеке', 'the library'],
  bibliotekę: ['библиотеку', 'the library'],
  'była za słona': ['он был пересолен', 'it was too salty'],
  'chodzi pani w kapciach': ['вы ходите в тапочках', 'you wear slippers'],
  'choć kawałek': ['хоть кусочек', 'even a small piece'],
  'ciasta już nie ma': ['пирога уже нет', 'there’s no cake left'],
  dostaliśmy: ['мы получили', 'we got'],
  kelner: ['официант', 'the waiter'],
  kogo: ['кого', 'who'],
  kosiarka: ['газонокосилка', 'the lawnmower'],
  'kto je zjadł': ['кто его съел', 'who ate it'],
  'może sobie rosnąć': ['пусть себе растёт', 'can grow all it likes'],
  'na razie nie zakręcać wody': ['пока не перекрывать воду', 'not to turn the water off yet'],
  napiwek: ['чаевые', 'the tip'],
  'nie ma tu czego ukraść': ['красть здесь нечего', 'there’s nothing here to steal'],
  'o zjedzenie ciasta': ['в том, что съел пирог', 'of eating the cake'],
  obcasy: ['каблуки', 'high heels'],
  obiecałem: ['я обещал', 'I promised'],
  oddasz: ['вернёшь', 'will you give back'],
  podejrzewa: ['подозревает', 'suspects'],
  'prosto do zupy': ['прямо в суп', 'straight into the soup'],
  półkę: ['полку', 'a shelf'],
  stole: ['столе', 'the table'],
  'szanowna pani': ['уважаемая госпожа', 'Dear Madam'],
  sąsiadce: ['соседке', 'the neighbour'],
  słuchaczu: ['слушатель (обращение)', 'listener'],
  'tego samego dnia': ['в тот же день', 'on the same day'],
  'tę kartkę': ['эту записку', 'this note'],
  trawa: ['трава', 'the grass'],
  'trzymajcie się': ['держитесь', 'hang in there'],
  'w sam raz': ['в самый раз', 'just right'],
  zapytasz: ['спросишь', 'you ask'],
  zginęło: ['пропало', 'went missing'],
  zobaczył: ['увидел', 'saw'],
  zostawiam: ['я оставляю', 'I’m leaving'],
};
