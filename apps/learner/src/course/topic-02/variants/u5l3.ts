import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

const sentence = (text: string) => text[0].toLocaleUpperCase('pl') + text.slice(1);

/**
 * A fact and a conclusion, each in its natural orders. „To” may be left out, and the conclusion may
 * come first, in speech even with „to”.
 */
const since = (facts: string[], conclusions: string[], end = '.') =>
  facts.flatMap((fact) =>
    conclusions.flatMap((then) => [
      'Skoro ' + fact + ', to ' + then + end,
      'Skoro ' + fact + ', ' + then + end,
      sentence(then) + ', skoro ' + fact + end,
      'To ' + then + ', skoro ' + fact + end,
    ])
  );

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Po połowie: a ticket, a cake and a room for two
  [
    easier(
      tiles(
        ['Давай купим лотерейный билет пополам!', 'Let’s go halves on a lottery ticket!'],
        [
          'Kupmy los na loterię po połowie!',
          'Kupmy po połowie los na loterię!',
          'Los na loterię kupmy po połowie!',
          'Po połowie kupmy los na loterię!',
          // Los alone is a lottery ticket too.
          'Kupmy los po połowie!',
          'Kupmy po połowie los!',
        ],
        'loteria połowę kupić',
        [
          'Яхту вы уже выбрали, осталось выиграть. По-польски «давай купим» – одно слово.',
          'The yacht’s chosen, you just have to win. “Let’s buy” is one word in Polish.',
        ],
        [
          'Kupmy – «давай купим», po połowie – «пополам». Los – это и лотерейный билет, и судьба, но судьбу пополам не продают.',
          'The -my in kupmy is “let’s”, and po połowie is half each. Los is a lottery ticket and also “fate”, which doesn’t come in halves.',
        ]
      )
    ),
    tiles(
      [
        'Раз мы оба на диете, давай съедим этот торт пополам.',
        'Since we’re both on a diet, let’s eat half of this cake each.',
      ],
      since(
        [
          'oboje jesteśmy na diecie',
          'jesteśmy oboje na diecie',
          'na diecie jesteśmy oboje',
          'jesteśmy na diecie oboje',
          'oboje na diecie jesteśmy',
        ],
        [
          'zjedzmy ten tort po połowie',
          'zjedzmy po połowie ten tort',
          'ten tort zjedzmy po połowie',
          'po połowie zjedzmy ten tort',
        ]
      ),
      'połowę dieta zjeść',
      [
        'Один торт, две вилки и ноль силы воли. После na и po – один и тот же падеж.',
        'One cake, two forks and no willpower. Na and po want the same case here.',
      ],
      [
        'Na diecie, po połowie – местный падеж. Oboje – это он и она. Полторта на человека, если смотреть издалека, – почти салат.',
        'Na diecie, po połowie: both are locative. Oboje means a man and a woman. From a distance, half a cake is practically a salad.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз мы делим комнату пополам, почему весь беспорядок на моей половине?',
          'If we’re splitting the room half and half, why is all the mess in my half?',
        ],
        since(
          [
            'dzielimy pokój po połowie',
            'pokój dzielimy po połowie',
            'dzielimy po połowie pokój',
            'po połowie dzielimy pokój',
            'pokój po połowie dzielimy',
          ],
          [
            'dlaczego cały bałagan jest w mojej połowie',
            'dlaczego w mojej połowie jest cały bałagan',
            'dlaczego bałagan jest cały w mojej połowie',
            'dlaczego bałagan cały jest w mojej połowie',
          ],
          '?'
        ),
        'połowę moją dzielić',
        [
          'Граница проходит точно под люстрой. «Половина» нужна дважды, предлоги разные.',
          'The border runs under the lamp. You need “half” twice, with two different prepositions.',
        ],
        [
          'Po połowie – «пополам», w mojej połowie – «на моей половине». И без jest не обойтись. О границе не предупредили только носки.',
          'Po połowie is how you share, and w mojej połowie is where the mess is. Nobody’s told the socks about the border.',
        ]
      )
    ),
  ],
  // 2. Powinien: it agrees with whoever should, or with nobody at all
  [
    easier(
      gap(
        'Rodzice ___ mi płacić za dobre oceny. Na razie dużo oszczędzają.',
        ['powinny', 'powinien', 'powinni'],
        2,
        ['Их двое, и один из них – папа.', 'There are two of them, and one of them is Dad.'],
        [
          'Если среди «них» есть мужчина, нужно powinni, а powinny – о мамах, книгах и кошках. Судя по экономии, оценки так себе.',
          'With a man among them, “they” takes powinni. Powinny is for women, books and cats. Judging by the savings, the marks aren’t great.',
        ]
      )
    ),
    gap(
      'Lody ___ być zimne, a zupa gorąca. W tej restauracji jest odwrotnie.',
      ['powinno', 'powinny', 'powinna'],
      1,
      [
        'По-русски мороженое – «оно». А по-польски?',
        'In English, ice cream is one thing. And in Polish?',
      ],
      [
        'Lody – слово множественного числа: lody są zimne, lody powinny być zimne. А zupa – powinna. Повар уверяет, что это гаспачо.',
        'Lody is a plural word: lody są zimne, so lody powinny być zimne. A soup powinna. The chef swears it’s gazpacho.',
      ]
    ),
    harder(
      gap(
        'O pieniądzach nie ___ się rozmawiać przy stole, więc teściowa czeka na mnie w kuchni.',
        ['powinno', 'powinni', 'powinien'],
        0,
        [
          'Кому именно нельзя? Никому конкретно: это правило для всех.',
          'Who shouldn’t? Nobody in particular. It’s a rule for everyone.',
        ],
        [
          'Nie powinno się – «не следует»: правило без лица, поэтому средний род. О кухне в правиле ничего не сказано.',
          'Nie powinno się is “one shouldn’t”. It’s a rule for nobody in particular, so it’s neuter. The rule says nothing about kitchens.',
        ]
      )
    ),
  ],
  // 3. Messages about money: who wants what, and why
  [
    easier(
      scene(
        'Dlaczego serwis radzi kupić nowy zegarek?',
        {
          lines: [
            [
              'dzejson',
              'Szanowny Panie! Naprawa zegarka kosztuje dwieście złotych, a nowy – sto pięćdziesiąt. Skoro tak, to powinien Pan kupić nowy. My też tak zrobiliśmy. Serwis',
            ],
            ['teodor', 'Myślałem, że za sto pięćdziesiąt mi go naprawią.'],
          ],
        },
        ['Starego nie można naprawić.', 'Nowy będzie na gwarancji.', 'Naprawa kosztuje więcej.'],
        2,
        ['Сравни две суммы.', 'Compare the two prices.'],
        [
          'Dwieście – 200, sto pięćdziesiąt – 150, вот и весь аргумент. My też tak zrobiliśmy – «мы и сами так сделали». Честнее мастерской не найти.',
          'Dwieście is 200 and sto pięćdziesiąt is 150, so there’s your reason. My też tak zrobiliśmy: they did the same. How’s that for an honest repair shop?',
        ]
      )
    ),
    scene(
      'Ile według Natalii powinien kosztować sweter po praniu?',
      {
        lines: [
          ['karolina', 'Sweter kosztował sto złotych. Co napisała Natalia?'],
          [
            'szarlotka',
            'Dzień dobry! Po pierwszym praniu mój nowy sweter jest o połowę mniejszy. Skoro tak, to chyba powinien też być o połowę tańszy. Natalia',
          ],
        ],
      },
      ['50 zł.', '75 zł.', '100 zł.'],
      0,
      [
        'Каролина называет начальную цену. Наталия говорит, на сколько её нужно снизить.',
        'Karolina gives the original price. Natalia says how much lower it should be.',
      ],
      [
        'O połowę tańszy значит «вдвое дешевле». Свитер стоил сто злотых, поэтому Наталия предлагает цену в пятьдесят.',
        'O połowę tańszy means “half the price”. The jumper cost a hundred złoty, so Natalia thinks it should cost fifty.',
      ]
    ),
    harder(
      scene(
        'Na co czeka właściciel?',
        {
          lines: [
            ['karolina', 'Właściciel obiecał oddać kaucję. Co tym razem napisał?'],
            [
              'dzejson',
              'Szanowni Państwo! Skoro już się Państwo wyprowadzili, to kaucję chętnie oddam. Powinniśmy jednak zacząć od kluczy. Od tygodnia stoję pod drzwiami własnego mieszkania i dzwonię. Właściciel',
            ],
          ],
        },
        ['Na kaucję od lokatorów.', 'Na klucze do mieszkania.', 'Na wyprowadzkę lokatorów.'],
        1,
        ['С чего он предлагает начать?', 'What does he want to start with?'],
        [
          'Zacząć od kluczy – «начать с ключей»: сначала ключи, потом залог. Жильцы увезли их с собой, а дверь почему-то никто не открывает.',
          'Zacząć od kluczy is to start with the keys: keys first, deposit second. The tenants still have them, and oddly, nobody’s answering the door.',
        ]
      )
    ),
  ],
  // 4. Powinien: what ought to work, to survive or to be paid back
  [
    easier(
      tiles(
        [
          'Это должно работать, только ничего не трогай!',
          'It should work, just don’t touch anything!',
        ],
        [
          'To powinno działać, tylko niczego nie dotykaj!',
          'To powinno działać, tylko nie dotykaj niczego!',
          'To powinno działać, nie dotykaj tylko niczego!',
          'To działać powinno, tylko niczego nie dotykaj!',
          'To działać powinno, tylko nie dotykaj niczego!',
          'Działać to powinno, tylko niczego nie dotykaj!',
          'Działać to powinno, tylko nie dotykaj niczego!',
          'Powinno to działać, tylko niczego nie dotykaj!',
          'Powinno to działać, tylko nie dotykaj niczego!',
          'Tylko niczego nie dotykaj, to powinno działać!',
          'Tylko nie dotykaj niczego, to powinno działać!',
          'Tylko niczego nie dotykaj, powinno to działać!',
          'Tylko nie dotykaj niczego, powinno to działać!',
          'Nie dotykaj tylko niczego, to powinno działać!',
          // It is clear what should work, so „to” may be left out.
          'Powinno działać, tylko niczego nie dotykaj!',
          'Powinno działać, tylko nie dotykaj niczego!',
          'Tylko niczego nie dotykaj, powinno działać!',
          'Tylko nie dotykaj niczego, powinno działać!',
        ],
        'powinien powinna działam',
        [
          'Роутер мигает, и всё держится на изоленте. Какого рода to?',
          'It’s all held together with tape. Which “should” goes with Polish to?',
        ],
        [
          'To – «это», поэтому powinno. А dotykać требует родительного падежа: niczego. Чихать лучше в коридоре.',
          'To is neuter, so it’s powinno. Dotykać takes the genitive: niczego, “anything”. If you have to sneeze, please do it outside.',
        ]
      )
    ),
    tiles(
      [
        'Раз телефон водонепроницаемый, он должен пережить стирку.',
        'Since the phone’s waterproof, it should survive the wash.',
      ],
      [
        ...since(
          // In speech „jest” may be left out after „skoro”.
          ['telefon jest wodoodporny', 'telefon wodoodporny jest', 'telefon wodoodporny'],
          [
            'powinien przeżyć pranie',
            'pranie powinien przeżyć',
            'powinien pranie przeżyć',
            'przeżyć pranie powinien',
          ]
        ),
        ...since(
          ['jest wodoodporny', 'wodoodporny'],
          [
            'telefon powinien przeżyć pranie',
            'telefon pranie powinien przeżyć',
            'telefon powinien pranie przeżyć',
            'pranie telefon powinien przeżyć',
            'pranie powinien telefon przeżyć',
            'powinien telefon przeżyć pranie',
          ]
        ),
        'Telefon, skoro jest wodoodporny, powinien przeżyć pranie.',
        'Telefon, skoro jest wodoodporny, to powinien przeżyć pranie.',
        'Telefon, skoro jest wodoodporny, pranie powinien przeżyć.',
      ],
      'powinna prania wodoodporna',
      [
        'Барабан крутится, а за стеклом кто-то звонит. Какого рода telefon?',
        'The drum’s turning, and something in there is ringing. What gender is telefon?',
      ],
      [
        'Powinien – это и «обязан», и «скорее всего»: powinien przeżyć, «должен пережить». Сообщения теперь приходят чистые и пахнут лавандой.',
        'Powinien can also be a guess: powinien przeżyć, “it ought to survive”. At least the messages will come out nice and clean.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз поезд опоздал на два часа, нам должны вернуть половину денег.',
          'Since the train was two hours late, they should give us half our money back.',
        ],
        since(
          [
            'pociąg spóźnił się o dwie godziny',
            'pociąg się spóźnił o dwie godziny',
            'się pociąg spóźnił o dwie godziny',
            'się spóźnił pociąg o dwie godziny',
            'się pociąg o dwie godziny spóźnił',
            'pociąg o dwie godziny się spóźnił',
            'pociąg się o dwie godziny spóźnił',
            'spóźnił się pociąg o dwie godziny',
            'o dwie godziny spóźnił się pociąg',
            'o dwie godziny pociąg się spóźnił',
            'o dwie godziny się pociąg spóźnił',
            // Without „o” it is just as good.
            'pociąg spóźnił się dwie godziny',
            'pociąg się spóźnił dwie godziny',
          ],
          [
            'powinni nam oddać połowę pieniędzy',
            'powinni oddać nam połowę pieniędzy',
            'powinni nam połowę pieniędzy oddać',
            'powinni połowę pieniędzy nam oddać',
            'powinni oddać połowę pieniędzy nam',
            'powinni połowę pieniędzy oddać nam',
            'połowę pieniędzy powinni nam oddać',
            'połowę pieniędzy powinni oddać nam',
            'połowę pieniędzy nam powinni oddać',
            'nam powinni oddać połowę pieniędzy',
            'oddać nam powinni połowę pieniędzy',
          ]
        ),
        'na połowie powinna',
        [
          'Кто должен, ясно и так: железная дорога. А вот предлог перед «два часа» коварный.',
          '“They” are the railway, so no pronoun. Watch the tiny word before the two hours.',
        ],
        [
          'Spóźnić się o dwie godziny: o, а не na. Powinni без «кто» – «должны». И это не шутка: по правилам ЕС за два часа возвращают полцены.',
          'Late by two hours: o dwie godziny. Powinni alone is “they should”, whoever they are. No joke: under EU rules you do get half your fare back.',
        ]
      )
    ),
  ],
  // 5. Po połowie: who pays half, and with whom
  [
    easier(
      gap(
        'Jedna ładowarka, dwa telefony. Ładujemy ___ połowie: każdy do pięćdziesięciu procent!',
        ['na', 'po', 'za'],
        1,
        [
          'Всё честно: половина тебе, половина мне.',
          'It’s only fair: half for you and half for me.',
        ],
        [
          'Po połowie – «по половине каждому». «На половине» – na połowie, «за половину» – za połowę. Осталось решить, кто первый.',
          'Po połowie is half each. Na połowie is “on one half”, and za would need połowę. Now you only have to agree who goes first.',
        ]
      )
    ),
    gap(
      'Koszt nowego płotu podzieliliśmy z sąsiadem ___ i dlatego dalej się lubimy.',
      ['o połowę', 'do połowy', 'po połowie'],
      2,
      [
        'Половина с тебя, половина с него. Какая из трёх «половин» делит счёт?',
        'Half from you, half from him. Which of the three halves does the sharing?',
      ],
      [
        'Po połowie – «пополам», o połowę – «вдвое» (o połowę taniej), do połowy – «до половины». Хороший забор – хорошие соседи, а за полцены – отличные.',
        'Po połowie is half each, o połowę is “by half”, and do połowy is “halfway”. Good fences make good neighbours, and half the price makes better ones.',
      ]
    ),
    harder(
      gap(
        'Za nasze wesele ___ po połowie rodzice i goście. Rodzice przelewem, a goście w kopertach.',
        ['zapłacili', 'zapłaciło', 'zapłacono'],
        0,
        [
          'Кто заплатил, выясняется только в конце фразы.',
          'The people who paid only turn up at the end of the sentence.',
        ],
        [
          'Платили rodzice i goście, поэтому zapłacili. Zapłacono – когда не сказано, кто платил. На польскую свадьбу принято дарить конверт с деньгами.',
          'Rodzice i goście paid, so it’s zapłacili. Zapłacono is for when nobody says who paid. At Polish weddings, the usual gift is cash in an envelope.',
        ]
      )
    ),
  ],
  // 6. Chyba and powinien: a claim or advice that keeps the peace
  [
    easier(
      tiles(
        ['По-моему, это вы должны извиниться.', 'I think it’s you who should apologise.'],
        [
          'To chyba pani powinna przeprosić.',
          'To pani chyba powinna przeprosić.',
          'To pani powinna chyba przeprosić.',
          'Chyba to pani powinna przeprosić.',
          'To chyba powinna pani przeprosić.',
          'To powinna chyba pani przeprosić.',
          'To powinna pani chyba przeprosić.',
          'To chyba pani przeprosić powinna.',
          'To chyba powinna przeprosić pani.',
          'To chyba przeprosić powinna pani.',
          'To powinna chyba przeprosić pani.',
          'To powinna przeprosić chyba pani.',
          'To przeprosić chyba powinna pani.',
          'To przeprosić powinna chyba pani.',
          'Przeprosić to chyba powinna pani.',
          'Przeprosić to powinna chyba pani.',
          'Przeprosić to pani chyba powinna.',
          'Pani to chyba powinna przeprosić.',
          'Pani to powinna chyba przeprosić.',
          'Chyba pani powinna przeprosić.',
          'Chyba powinna pani przeprosić.',
          'Chyba powinna przeprosić pani.',
          'Powinna chyba przeprosić pani.',
          'Pani chyba powinna przeprosić.',
          'Pani powinna chyba przeprosić.',
          'Powinna pani chyba przeprosić.',
          'Powinna chyba pani przeprosić.',
          'Powinna przeprosić chyba pani.',
          'Przeprosić chyba powinna pani.',
          'Przeprosić powinna chyba pani.',
          'Przeprosić chyba pani powinna.',
          'Przeprosić pani chyba powinna.',
          'Chyba przeprosić powinna pani.',
        ],
        'powinien panią przepraszam',
        [
          'Она заняла два парковочных места и сама же сигналит. Глагол – как для «она».',
          'She’s parked across two spaces, and now she’s honking. Pani takes the “she” form.',
        ],
        [
          'Pani powinna przeprosić: форма для «она» и инфинитив. To указывает прямо на неё, а chyba спасает твои фары.',
          'Pani powinna przeprosić: the “she” form and an infinitive. To points straight at her, and chyba may well save your headlights.',
        ]
      )
    ),
    tiles(
      [
        'Раз вы с курьером на «ты», тебе, наверное, стоит меньше покупать.',
        'Since you’re on first-name terms with the courier, you should probably buy less.',
      ],
      since(
        [
          'jesteś z kurierem po imieniu',
          'z kurierem jesteś po imieniu',
          'jesteś po imieniu z kurierem',
          'po imieniu jesteś z kurierem',
          'z kurierem po imieniu jesteś',
        ],
        [
          'chyba powinnaś mniej kupować',
          'powinnaś chyba mniej kupować',
          'chyba powinnaś kupować mniej',
          'powinnaś chyba kupować mniej',
          'chyba mniej powinnaś kupować',
          'mniej chyba powinnaś kupować',
          'mniej powinnaś chyba kupować',
          'powinnaś kupować chyba mniej',
          'kupować powinnaś chyba mniej',
          'kupować chyba powinnaś mniej',
        ]
      ),
      'kurier imię powinna',
      [
        'Он уже поздравил её с днём рождения. «На ты» по-польски – «по имени».',
        'He’s even sent her a birthday card. After po, “name” gets a new ending.',
      ],
      [
        'Być z kimś po imieniu – «быть на ты»: к человеку обращаются по имени. Powinnaś говорят женщине. Курьер, кстати, против: у него ипотека.',
        'Być z kimś po imieniu is to be on first-name terms, and powinnaś is what you say to a woman. The courier disagrees. He’s got a mortgage.',
      ]
    ),
    harder(
      tiles(
        [
          'Наверное, нам стоит продать телевизор, раз мы всё равно каждый вечер смотрим на соседей.',
          'We should probably sell the TV, since we watch the neighbours every evening anyway.',
        ],
        [
          'chyba powinniśmy sprzedać telewizor',
          'powinniśmy chyba sprzedać telewizor',
          'chyba powinniśmy telewizor sprzedać',
          'powinniśmy chyba telewizor sprzedać',
          'chyba telewizor powinniśmy sprzedać',
          'telewizor chyba powinniśmy sprzedać',
          'telewizor powinniśmy chyba sprzedać',
          'powinniśmy telewizor chyba sprzedać',
          'sprzedać telewizor chyba powinniśmy',
        ].flatMap((then) =>
          [
            'i tak co wieczór oglądamy sąsiadów',
            'co wieczór i tak oglądamy sąsiadów',
            'i tak oglądamy sąsiadów co wieczór',
            'i tak oglądamy co wieczór sąsiadów',
            'i tak co wieczór sąsiadów oglądamy',
            'i tak sąsiadów oglądamy co wieczór',
            'i tak sąsiadów co wieczór oglądamy',
            'co wieczór i tak sąsiadów oglądamy',
            'co wieczór oglądamy i tak sąsiadów',
            'oglądamy i tak sąsiadów co wieczór',
            'oglądamy i tak co wieczór sąsiadów',
            'oglądamy sąsiadów i tak co wieczór',
            'sąsiadów i tak oglądamy co wieczór',
            'sąsiadów i tak co wieczór oglądamy',
            'sąsiadów co wieczór i tak oglądamy',
            'co wieczór sąsiadów i tak oglądamy',
            'sąsiadów oglądamy i tak co wieczór',
          ].flatMap((fact) => [
            sentence(then) + ', skoro ' + fact + '.',
            'Skoro ' + fact + ', ' + then + '.',
          ])
        ),
        'powinni na sąsiadami',
        [
          'Напротив снова забыли про шторы. Сначала вывод, потом факт.',
          'No curtains across the street tonight either. This time the conclusion comes first.',
        ],
        [
          'I tak – «всё равно». Oglądać – «смотреть», как фильм, поэтому без предлога. Сегодня финал сезона: они клеят обои.',
          'I tak is “anyway”. Oglądać takes no preposition, whether it’s a film or the neighbours. Tonight’s the season finale: they’re hanging wallpaper.',
        ]
      )
    ),
  ],
  // 7. Skoro: a fact, and what follows from it: a conclusion, an order or a question
  [
    easier(
      sort(
        [
          ...since(
            [
              'sklep jest zamknięty',
              'sklep zamknięty jest',
              'zamknięty jest sklep',
              'jest zamknięty sklep',
              'jest sklep zamknięty',
              'sklep zamknięty',
            ],
            ['oszczędzamy']
          ),
          // The other way round it makes sense too.
          ...since(
            ['oszczędzamy'],
            ['sklep jest zamknięty', 'zamknięty jest sklep', 'jest zamknięty sklep']
          ),
          'Skoro to jest zamknięty sklep, oszczędzamy.',
        ],
        [
          'Кошелёк вздохнул с облегчением. Сначала факт, потом вывод.',
          'Your wallet breathes a sigh of relief. First the fact, then the conclusion.',
        ],
        [
          'Skoro вводит факт, to – вывод. В Польше почти все магазины по воскресеньям закрыты, так что экономит сразу вся страна.',
          'Skoro introduces the fact, and to introduces the conclusion. In Poland most shops are closed on Sundays, so the whole country saves together.',
        ]
      )
    ),
    sort(
      [
        ...since(
          ['pieniądze to nie wszystko'],
          ['pożycz mi kartę', 'kartę mi pożycz', 'kartę pożycz mi'],
          '!'
        ),
        // Mi leans on the word before it, so here it cannot do without „to”.
        'Skoro pieniądze to nie wszystko, to mi pożycz kartę!',
        'Skoro pieniądze to nie wszystko, to mi kartę pożycz!',
        'To mi pożycz kartę, skoro pieniądze to nie wszystko!',
        ...since(['nie wszystko to pieniądze'], ['pożycz mi kartę'], '!'),
      ],
      [
        'Друг говорит, что не в деньгах счастье. Лови его на слове. To нужно дважды.',
        'Money can’t buy happiness, says your friend. Test him! Polish to has two jobs.',
      ],
      [
        'Pieniądze to nie wszystko – «деньги – это не всё», а второе to – «то». Философ внезапно вспомнил, что очень спешит.',
        'In pieniądze to nie wszystko, to does the job of “is”. The second to is “then”. The philosopher has just remembered he’s in a hurry.',
      ]
    ),
    harder(
      gap(
        'Znowu pada. A skoro ___ o deszczu, to kiedy oddasz mi parasol?',
        ['mowy', 'mówiąc', 'mowa'],
        2,
        [
          'Разговор о погоде иногда очень кстати. После skoro здесь стоит не глагол.',
          'Small talk about the weather has its uses. There’s no verb after skoro here.',
        ],
        [
          'Skoro mowa o… – «раз уж речь о…»: так невзначай меняют тему. Mówiąc o… тоже бывает, но без skoro. Зонт гостит у друга с осени.',
          'Skoro mowa o… is “speaking of…”, a handy way to change the subject. Mówiąc o… works too, but not after skoro. The umbrella moved out last autumn.',
        ]
      )
    ),
  ],
  // 8. Skoro and a fair share: of a cinema ticket, of the tomatoes, of a piano
  [
    easier(
      tiles(
        ['Раз я уснул, плачу только половину!', 'Since I fell asleep, I’m only paying half!'],
        since(['zasnąłem'], ['płacę tylko połowę', 'tylko połowę płacę'], '!'),
        'zasnąć połowie płaci',
        [
          'Фильм шёл три часа, и храпел в нём не главный герой. Платишь что?',
          'A three-hour film, and the snoring wasn’t on the soundtrack. Paying what?',
        ],
        [
          'Płacę połowę – «плачу половину», а po połowie – «по половине каждый». За вторую половину друг расскажет, чем всё кончилось.',
          'Tylko stands right before what it limits: płacę tylko połowę. For the other half, your friend will tell you how it ended.',
        ]
      )
    ),
    tiles(
      [
        'Раз балкон у нас общий, помидоры тоже общие.',
        'Since we share a balcony, the tomatoes are shared too.',
      ],
      since(
        [
          'mamy wspólny balkon',
          'mamy balkon wspólny',
          'balkon mamy wspólny',
          'wspólny mamy balkon',
          'wspólny balkon mamy',
          'balkon wspólny mamy',
        ],
        [
          'pomidory też są wspólne',
          'pomidory są też wspólne',
          'wspólne są też pomidory',
          'wspólne też są pomidory',
          'są też wspólne pomidory',
        ]
      ),
      'wspólni wspólna pomidorów',
      [
        'Поливает их, правда, только один из вас. «У нас» – по-польски глагол.',
        'Only one of you ever waters them. In Polish, you “have” a shared balcony.',
      ],
      [
        'Wspólny balkon, но wspólne pomidory: окончания как у «общий» и «общие». И не забудь są: pomidory są wspólne. Воробьи давно того же мнения.',
        'Wspólny balkon, but wspólne pomidory: the ending has to agree. As far as the sparrows are concerned, the tomatoes always were shared.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз пианино мы купили пополам, я беру белые клавиши, а ты чёрные.',
          'Since we went halves on the piano, I’ll take the white keys and you take the black ones.',
        ],
        since(
          [
            'pianino kupiliśmy po połowie',
            'kupiliśmy pianino po połowie',
            'kupiliśmy po połowie pianino',
            'po połowie kupiliśmy pianino',
            'pianino po połowie kupiliśmy',
            'po połowie pianino kupiliśmy',
          ],
          [
            'ja biorę białe klawisze, a ty czarne',
            'białe klawisze biorę ja, a czarne ty',
            'białe klawisze biorę ja, a ty czarne',
            'białe klawisze ja biorę, a ty czarne',
            'biorę białe klawisze, a ty czarne',
            'biorę ja białe klawisze, a ty czarne',
            'ja białe klawisze biorę, a ty czarne',
            'ja biorę białe klawisze, a czarne ty',
            'ja biorę klawisze białe, a ty czarne',
            'klawisze białe biorę ja, a czarne ty',
            'ja biorę białe, a ty czarne klawisze',
          ]
        ),
        'białych klawiszy połowę',
        [
          'Справедливость тоже бывает чёрно-белой. Одного «беру» хватит на двоих.',
          'Fairness in black and white. You only need to “take” once.',
        ],
        [
          'Kupić po połowie – «купить вскладчину». После a ty глагол лишний: a ty czarne. Белых клавиш 52, чёрных 36: кое-кто умеет считать.',
          'Kupić po połowie is to go halves on something, and a ty czarne needs no verb. There are 52 white keys and 36 black ones. Somebody can count.',
        ]
      )
    ),
  ],
  // 9. Dialogues and a message: what they really mean by half
  [
    easier(
      scene(
        'Kto zapłaci za taksówkę?',
        {
          lines: [
            ['dzejson', 'Panie profesorze, płacimy za taksówkę po połowie?'],
            ['professor', 'Oczywiście. Ja zapłacę pierwszą połowę, a potem drugą.'],
          ],
        },
        ['Obaj po połowie.', 'Tylko Dzejson.', 'Tylko profesor.'],
        2,
        [
          'Сосчитай, сколько половин берёт на себя профессор.',
          'Count how many halves the professor’s offering to pay.',
        ],
        [
          'Pierwszą połowę, a potem drugą – обе половины его. Oczywiście звучит как согласие, но это очень вежливое «уберите кошелёк».',
          'Pierwszą połowę, a potem drugą: that’s both halves. His oczywiście sounds like a yes, but it’s a very polite “put your wallet away”.',
        ]
      )
    ),
    scene(
      'Z kim ma przyjść Teodor?',
      {
        lines: [
          ['dzejson', 'Siema, Teodorze! W sobotę robię grilla. Przyjdź z drugą połową!'],
          ['teodor', 'Chętnie. Ale z drugą połową czego?'],
        ],
      },
      ['Z połową kolegów.', 'Z żoną albo dziewczyną.', 'Z drugim architektem.'],
      1,
      ['Вторая половина бывает не только у пиццы.', 'It isn’t only pizzas that have another half.'],
      [
        'Druga połowa – как и «вторая половина»: жена или девушка. Теодор понял буквально и на всякий случай берёт с собой линейку.',
        'Druga połowa is your other half: a wife or a girlfriend. Teodor took it literally, and he’s bringing a ruler just in case.',
      ]
    ),
    harder(
      scene(
        'Dlaczego Bociana umrze już w pierwszym akcie?',
        {
          listen:
            'Kochani, dyrektor chce mi zapłacić tylko połowę! Dobrze. Skoro tak, to zaśpiewam pół opery. Umrę już w pierwszym akcie i o ósmej będę w domu.',
          actor: 'bociana',
        },
        [
          'Bo dostanie tylko połowę pieniędzy.',
          'Bo jest chora i traci głos.',
          'Bo tak jest napisane w tej operze.',
        ],
        0,
        ['Сколько ей хотят заплатить?', 'How much do they want to pay her?'],
        [
          'Skoro tak, to… – «раз так, то…»: полцены – пол-оперы. Героиня умрёт до антракта, а зрители успеют на ужин. Довольны, кажется, все.',
          'Skoro tak, to… is “in that case”: half the money, half the opera. She’ll be dead by the interval, and the audience will be home for dinner.',
        ]
      )
    ),
  ],
  // 10. Skoro and nie, or a contract that has to wait
  [
    easier(
      tiles(
        ['Раз не знаешь, не гадай!', 'If you don’t know, don’t guess!'],
        since(['nie wiesz'], ['nie zgaduj'], '!'),
        'wiedzieć zgadywać zgadujesz',
        [
          'Шеф спросил, сколько денег на счёте. Ответ: «Э-э… много?» Nie нужно дважды.',
          'The boss asked about the budget and heard: “Um… a lot?” You need nie twice.',
        ],
        [
          'Nie стоит прямо перед глаголом, и так оба раза: nie wiesz, nie zgaduj. Гадал, между прочим, главный бухгалтер.',
          'Nie goes right before the verb, both times: nie wiesz, nie zgaduj. The one guessing, by the way, was the chief accountant.',
        ]
      )
    ),
    tiles(
      [
        'Раз кот спит на договоре, подпишем его завтра.',
        'Since the cat’s asleep on the contract, we’ll sign it tomorrow.',
      ],
      since(
        [
          'kot śpi na umowie',
          'na umowie śpi kot',
          'kot na umowie śpi',
          'śpi kot na umowie',
          'śpi na umowie kot',
          'na umowie kot śpi',
        ],
        [
          'podpiszemy ją jutro',
          'jutro ją podpiszemy',
          'jutro podpiszemy ją',
          'ją podpiszemy jutro',
          'ją jutro podpiszemy',
          // What we sign is clear, so „ją” may be left out.
          'podpiszemy jutro',
          'jutro podpiszemy',
        ]
      ),
      'go umowa jej',
      [
        'Подписываем всё-таки не кота. Какого рода umowa?',
        'It’s the contract you’re signing, not the cat. What gender is umowa?',
      ],
      [
        'Umowa – «она»: podpiszemy ją. С go подпись досталась бы коту. А будить его никто не решается: это хозяин квартиры.',
        'Umowa is a “she”: podpiszemy ją. With go, you’d be signing the cat. And nobody dares to wake him: he’s the landlord.',
      ]
    ),
    harder(
      tiles(
        [
          'Раз продавец перекрестился перед тест-драйвом, давай не будем покупать эту машину.',
          'Since the seller crossed himself before the test drive, let’s not buy this car.',
        ],
        since(
          ['przed jazdą próbną', 'przed próbną jazdą'].flatMap((drive) => [
            'sprzedawca przeżegnał się ' + drive,
            'sprzedawca się przeżegnał ' + drive,
            'się sprzedawca przeżegnał ' + drive,
            'się przeżegnał sprzedawca ' + drive,
            'przeżegnał się sprzedawca ' + drive,
            'przeżegnał się ' + drive + ' sprzedawca',
            'sprzedawca się ' + drive + ' przeżegnał',
            'się sprzedawca ' + drive + ' przeżegnał',
            'sprzedawca ' + drive + ' się przeżegnał',
            'sprzedawca ' + drive + ' przeżegnał się',
            drive + ' sprzedawca się przeżegnał',
            drive + ' się sprzedawca przeżegnał',
            drive + ' sprzedawca przeżegnał się',
            drive + ' przeżegnał się sprzedawca',
          ]),
          ['nie kupujmy tego auta', 'tego auta nie kupujmy']
        ),
        'auto jazda kupować',
        [
          'Кузов блестит, цена смешная, а продавец побледнел. Nie меняет падеж «машины».',
          'The paint shines, and the seller’s gone pale. Nie changes the case of “this car”.',
        ],
        [
          'После nie – родительный падеж: nie kupujmy tego auta. Jazda próbna – «тест-драйв». Сам продавец поехал следом на автобусе.',
          'After nie comes the genitive: nie kupujmy tego auta. Jazda próbna is a test drive. The seller, by the way, followed by bus.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'a zupa gorąca': ['а суп горячим', 'and the soup hot'],
  'być zimne': ['быть холодным', 'be cold'],
  'do pięćdziesięciu procent': ['до пятидесяти процентов', 'to fifty per cent'],
  'dobre oceny': ['хорошие оценки', 'good marks'],
  'dwa telefony': ['два телефона', 'two phones'],
  dyrektor: ['директор', 'the director'],
  'jest odwrotnie': ['всё наоборот', 'it’s the other way round'],
  'już w pierwszym akcie': ['уже в первом акте', 'as early as the first act'],
  kopertach: ['конвертах', 'envelopes'],
  'koszt nowego płotu': ['стоимость нового забора', 'the cost of the new fence'],
  kosztować: ['стоить', 'to cost'],
  kosztował: ['стоил', 'cost'],
  'kosztuje dwieście złotych': ['стоит двести злотых', 'costs two hundred zlotys'],
  kupić: ['купить', 'to buy'],
  ładowarka: ['зарядка', 'charger'],
  ładujemy: ['заряжаем', 'we’re charging'],
  'ma przyjść': ['должен прийти', 'is supposed to come'],
  'na co czeka': ['чего ждёт', 'what is … waiting for'],
  'na razie dużo oszczędzają': ['пока они много экономят', 'so far they’re saving a lot'],
  naprawa: ['ремонт', 'the repair'],
  naprawią: ['починят', 'they’ll repair'],
  'o deszczu': ['о дожде', 'about the rain'],
  'o połowę mniejszy': ['вдвое меньше', 'half the size'],
  'o połowę tańszy': ['вдвое дешевле', 'half the price'],
  'od kluczy': ['с ключей', 'with the keys'],
  oddasz: ['вернёшь', 'will you give back'],
  pieniądzach: ['деньгах', 'money'],
  'pierwszą połowę': ['первую половину', 'the first half'],
  płacimy: ['платим', 'we’re paying'],
  'po pierwszym praniu': ['после первой стирки', 'after the first wash'],
  'po praniu': ['после стирки', 'after washing'],
  podzieliliśmy: ['мы поделили', 'we split'],
  'potem drugą': ['потом вторую', 'then the second one'],
  przelewem: ['переводом', 'by bank transfer'],
  przyjdź: ['приходи', 'come'],
  radzi: ['советует', 'advises'],
  'robię grilla': ['устраиваю барбекю', 'I’m having a barbecue'],
  serwis: ['сервис, мастера', 'the service team'],
  'się lubimy': ['мы в хороших отношениях', 'we get on well'],
  'się państwo wyprowadzili': ['вы съехали', 'you’ve moved out'],
  'się rozmawiać przy stole': ['разговаривать за столом', 'talk at the table'],
  'szanowni państwo': ['уважаемые дамы и господа', 'ladies and gentlemen'],
  teściowa: ['тёща, свекровь', 'my mother-in-law'],
  umrę: ['умру', 'I’ll die'],
  umrze: ['умрёт', 'will die'],
  'według natalii': ['по мнению Натальи', 'according to Natalia'],
  'własnego mieszkania i dzwonię': [
    'собственной квартиры и звоню',
    'my own flat, ringing the bell',
  ],
  'z drugą połową': ['со второй половиной', 'with the other half'],
  'z sąsiadem': ['с соседом', 'with the neighbour'],
  zapłaci: ['заплатит', 'will pay'],
  zapłacę: ['я заплачу', 'I’ll pay'],
  'zaśpiewam pół opery': ['спою пол-оперы', 'I’ll sing half the opera'],
  zegarek: ['часы', 'a watch'],
  zegarka: ['часов', 'the watch'],
};
