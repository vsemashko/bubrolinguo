import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, scene, tiles, type Draft } from '../../author.ts';

const capital = (text: string) => text[0].toLocaleUpperCase('pl') + text.slice(1);

/** Both halves of a sentence have their natural orders, and any two of them go together. */
const halves = (first: string[], second: string[], link = ', ') =>
  first.flatMap((a) => second.map((b) => capital(a) + link + b + '.'));

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Na zmianę: first one, then the other, never both at once
  [
    easier(
      meaning(
        'Czego chce Szarlotka?',
        {
          lines: [
            ['szarlotka', 'Huśtamy się na zmianę! Teraz ja!'],
            ['dzejson', 'Jeszcze dwie serie po dziesięć!'],
          ],
        },
        'na zmianę',
        [
          'Żeby huśtali się razem.',
          'Żeby Dzejson oddał jej huśtawkę.',
          'Żeby poszli na inny plac zabaw.',
        ],
        1,
        ['Качели одни, а желающих двое.', 'One swing, two takers.'],
        [
          'Na zmianę – по очереди: сначала один, потом другой. Но Джейсон и на качелях считает подходы.',
          'Na zmianę is “by turns”: first one, then the other. But Dzejson counts in sets, even on a swing.',
        ]
      )
    ),
    meaning(
      'Co oglądają dziadkowie?',
      {
        context:
          'Dziadkowie oglądają mecz i serial na zmianę, po pięć minut. Dziadek jest pewien, że sędzia się rozwodzi.',
      },
      'na zmianę',
      ['Trochę meczu, trochę serialu.', 'Mecz i serial jednocześnie.', 'Serial o życiu sędziego.'],
      0,
      [
        'Дольше пяти минут подряд они не смотрят ничего.',
        'They never watch anything for more than five minutes at a time.',
      ],
      [
        'Na zmianę говорят не только о двух людях, но и о двух занятиях: то матч, то сериал. Судья о своём разводе пока не знает.',
        'Na zmianę isn’t only for two people. It works for two activities as well: now the match, now the series. Nobody has told the referee about his divorce yet.',
      ]
    ),
    harder(
      meaning(
        'Kiedy denerwował się profesor?',
        {
          listen:
            'Egzamin był bardzo sprawiedliwy. Denerwowaliśmy się na zmianę: student przed każdą odpowiedzią, a ja po niej.',
          actor: 'professor',
        },
        'na zmianę',
        ['Przed każdą odpowiedzią.', 'Przez cały egzamin.', 'Po każdej odpowiedzi.'],
        2,
        ['А когда волновался студент?', 'And when was the student nervous?'],
        [
          'Na zmianę – по очереди: студент волновался до ответа, профессор – после, po niej. Видимо, было из-за чего.',
          'Na zmianę: by turns. The student was nervous before each answer and the professor after it, po niej. With answers like those, who wouldn’t be?',
        ]
      )
    ),
  ],
  // 2. Na zmianę in sentences
  [
    easier(
      tiles(
        [
          'С сентября дети болеют по очереди.',
          'The kids have been taking turns being ill since September.',
        ],
        [
          'Od września dzieci chorują na zmianę.',
          'Od września dzieci na zmianę chorują.',
          'Od września chorują dzieci na zmianę.',
          'Od września chorują na zmianę dzieci.',
          'Od września na zmianę chorują dzieci.',
          'Od września na zmianę dzieci chorują.',
          'Dzieci chorują na zmianę od września.',
          'Dzieci na zmianę chorują od września.',
          'Dzieci od września chorują na zmianę.',
          'Dzieci od września na zmianę chorują.',
          'Dzieci chorują od września na zmianę.',
          'Na zmianę chorują dzieci od września.',
          'Na zmianę dzieci chorują od września.',
          'Na zmianę od września chorują dzieci.',
          'Na zmianę od września dzieci chorują.',
        ],
        'wrzesień zmiana chorować',
        [
          'В садике делятся не только игрушками. После od – родительный падеж.',
          'At nursery, children share more than toys. And od takes the genitive.',
        ],
        [
          'Od września – с сентября, родительный падеж. Na zmianę – по очереди: один выздоровел, заболел другой. Педиатр уже почти член семьи.',
          'Od września: since September, in the genitive. Na zmianę: one gets better, the next one starts sneezing. The paediatrician’s practically family by now.',
        ]
      )
    ),
    tiles(
      [
        'У родителей одни очки, и они теряют их по очереди.',
        'My parents have one pair of glasses and take turns losing them.',
      ],
      [
        'Rodzice mają jedne okulary i gubią je na zmianę.',
        'Rodzice mają jedne okulary i na zmianę je gubią.',
        'Rodzice mają jedne okulary i je na zmianę gubią.',
        'Rodzice mają jedne okulary i je gubią na zmianę.',
        'Rodzice mają jedne okulary i na zmianę gubią je.',
        'Rodzice mają jedne okulary, gubią je na zmianę.',
        'Rodzice mają jedne okulary, na zmianę je gubią.',
        'Rodzice jedne okulary mają i gubią je na zmianę.',
        'Rodzice jedne okulary mają i na zmianę je gubią.',
      ],
      'jeden zmiana ich',
      [
        'Очки – во множественном числе, и «одни» тоже.',
        'Glasses are plural, so “one” has to be plural too.',
      ],
      [
        'Jedne okulary – одни очки. Теряют их – gubią je: ich в винительном падеже говорят только о компании, где есть мужчина. Ищут, впрочем, всегда вместе.',
        'Jedne okulary: with glasses, even “one” is plural. And it’s gubią je: in the accusative, ich is only for a group with a man in it. The looking, mind you, they always do together.',
      ]
    ),
    harder(
      tiles(
        [
          'Пилоты спят по очереди, а я на всякий случай вообще не сплю.',
          'The pilots take turns sleeping, and I don’t sleep at all, just in case.',
        ],
        [
          ...halves(
            ['piloci śpią na zmianę', 'piloci na zmianę śpią', 'na zmianę śpią piloci'],
            [
              'a ja na wszelki wypadek nie śpię wcale',
              'a ja na wszelki wypadek wcale nie śpię',
              'a ja nie śpię wcale na wszelki wypadek',
              'a ja wcale nie śpię na wszelki wypadek',
              'a ja nie śpię na wszelki wypadek wcale',
              'a ja wcale na wszelki wypadek nie śpię',
              'a na wszelki wypadek ja nie śpię wcale',
              'a na wszelki wypadek ja wcale nie śpię',
            ]
          ),
          ...halves(
            [
              'ja na wszelki wypadek nie śpię wcale',
              'ja na wszelki wypadek wcale nie śpię',
              'ja nie śpię wcale na wszelki wypadek',
              'ja wcale nie śpię na wszelki wypadek',
              'na wszelki wypadek ja nie śpię wcale',
              'na wszelki wypadek ja wcale nie śpię',
            ],
            ['a piloci śpią na zmianę', 'a piloci na zmianę śpią']
          ),
        ],
        'zmiana spać wypadku',
        [
          'Здесь два выражения с na. Не перепутай, кому какое.',
          'Two phrases here start with na. Make sure each goes to the right person.',
        ],
        [
          'Na zmianę – по очереди, na wszelki wypadek – на всякий случай. Nie śpię wcale – «вообще не сплю»: кто-то же должен следить за крылом.',
          'Na zmianę: by turns. Na wszelki wypadek: just in case. Nie śpię wcale: I don’t sleep at all. Somebody has to keep an eye on the wing.',
        ]
      )
    ),
  ],
  // 3. Moja kolej: a turn, not a queue and not a railway
  [
    easier(
      meaning(
        'Co ma zrobić Tomek?',
        {
          lines: [
            ['karolina', 'Auto nie chce jechać. Ania woła: „Tomek, ja już pchałam, twoja kolej!”'],
            ['dzejson', 'A Tomek na to: „Przecież ja trzymam kierownicę!”'],
          ],
        },
        'twoja kolej',
        ['Popchać samochód.', 'Pojechać pociągiem.', 'Zadzwonić po pomoc.'],
        0,
        ['Что только что делала сама Аня?', 'What has Ania just been doing herself?'],
        [
          'Twoja kolej – твоя очередь: Аня своё оттолкала. Kolej – это ещё и железная дорога, и поездом, пожалуй, было бы быстрее.',
          'Twoja kolej is “your turn”: Ania’s done her share of the pushing. Kolej is also the railway, and the train might have been quicker.',
        ]
      )
    ),
    meaning(
      'Jak tata może spełnić prośbę syna?',
      {
        lines: [
          [
            'karolina',
            'Syn dostał na urodziny kolejkę elektryczną. Od godziny powtarza: „Tato, teraz moja kolej!”',
          ],
          ['teodor', 'To kto w końcu dostał ten prezent, syn czy tata?'],
        ],
      },
      'moja kolej',
      ['Kupić mu drugą kolejkę.', 'Złożyć mu tory.', 'Dać mu się pobawić.'],
      2,
      [
        'Сын уже получил подарок. Почему он всё ещё ждёт своей очереди?',
        'The boy already has his present. Why is he still waiting for his turn?',
      ],
      [
        'Kolejka elektryczna — игрушечная железная дорога. Сын повторяет teraz moja kolej, «теперь моя очередь», чтобы папа дал ему поиграть.',
        'Kolejka elektryczna is a model railway. The boy keeps saying teraz moja kolej, “it’s my turn now”, because he wants his dad to let him play.',
      ]
    ),
    harder(
      meaning(
        'Kto naprawdę stoi w tej kolejce?',
        {
          lines: [
            [
              'bociana',
              'Kochani, jaka długa kolejka! Proszę się nie pchać, dla każdego będzie autograf! Jak to, teraz kolej na mnie? Jak to, poczta?',
            ],
            ['teodor', 'Ile czasu stałaś w tej kolejce?'],
          ],
        },
        'kolej na mnie',
        ['Fani Bociany.', 'Klienci poczty.', 'Pasażerowie pociągu.'],
        1,
        [
          'Сначала Бочана принимает людей за поклонников. В какой момент она понимает ошибку?',
          'At first Bociana thinks the people are fans. When does she realise her mistake?',
        ],
        [
          'Kolej na mnie значит «моя очередь». В конце Бочана переспрашивает «Jak to, poczta?» и понимает, что люди стоят в очереди на почте.',
          'Kolej na mnie means “it’s my turn”. When Bociana asks “Jak to, poczta?” she’s realised that these people are queuing at the post office.',
        ]
      )
    ),
  ],
  // 4. Czyja kolej, twoja kolej, moja kolej: a feminine word that does not look it
  [
    easier(
      tiles(
        ['Милый, чья сегодня очередь быть правым?', 'Darling, whose turn is it to be right today?'],
        [
          ...[
            'czyja dziś kolej mieć rację',
            'czyja kolej dziś mieć rację',
            'czyja kolej mieć dziś rację',
            'czyja kolej mieć rację dziś',
            'dziś czyja kolej mieć rację',
          ].flatMap((question) => [
            'Kochanie, ' + question + '?',
            capital(question) + ', kochanie?',
          ]),
          'Czyja, kochanie, dziś kolej mieć rację?',
          'Czyja dziś, kochanie, kolej mieć rację?',
          'Czyja dziś kolej, kochanie, mieć rację?',
          'Czyja kolej, kochanie, mieć dziś rację?',
          'Czyja kolej dziś, kochanie, mieć rację?',
        ],
        'czyj być prawy',
        [
          'Правым по-польски не «бывают»: правоту «имеют».',
          'In Polish, being right is something you have.',
        ],
        [
          'Mieć rację – быть правым. А prawy – правый, как рука. Безопасного ответа на этот вопрос, увы, не существует.',
          'Mieć rację is to be right, while prawy is right as in “right hand”. Sadly, there’s no safe answer to this question.',
        ]
      )
    ),
    tiles(
      [
        'Твоя очередь быть Дедом Морозом, потому что моя борода в стирке.',
        'It’s your turn to be Father Christmas, because my beard’s in the wash.',
      ],
      [
        'Twoja kolej być Mikołajem, bo moja broda jest w praniu.',
        'Twoja kolej być Mikołajem, bo w praniu jest moja broda.',
        'Twoja kolej być Mikołajem, bo moja broda w praniu jest.',
        'Twoja kolej być Mikołajem, bo jest w praniu moja broda.',
        'Twoja kolej być Mikołajem, bo moja broda w praniu.',
        'Twoja kolej być Mikołajem, bo w praniu moja broda.',
        'Twoja kolej być Mikołajem, moja broda jest w praniu.',
        'Twoja kolej być Mikołajem, moja broda w praniu.',
        'Moja broda jest w praniu, twoja kolej być Mikołajem.',
        'Moja broda w praniu, twoja kolej być Mikołajem.',
      ],
      'Mikołaj twój pranie',
      ['Быть кем? Творительный падеж.', 'Być, to be somebody, takes the instrumental.'],
      [
        'Twoja kolej + инфинитив, а być требует творительного: Mikołajem. В Польше он приходит дважды, шестого декабря и в сочельник, так что вторая борода не помешает.',
        'Twoja kolej takes an infinitive, and być the instrumental: Mikołajem. In Poland he comes twice, on the sixth of December and on Christmas Eve, so get a spare beard.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда наконец подошла моя очередь, на блюде осталась только петрушка.',
          'When my turn finally came, all that was left on the platter was the parsley.',
        ],
        [
          ...halves(
            [
              'kiedy wreszcie przyszła moja kolej',
              'kiedy przyszła wreszcie moja kolej',
              'kiedy moja kolej wreszcie przyszła',
              'kiedy wreszcie moja kolej przyszła',
              'kiedy moja kolej przyszła wreszcie',
              'kiedy przyszła moja kolej wreszcie',
            ],
            [
              'na półmisku została tylko pietruszka',
              'na półmisku tylko pietruszka została',
              'na półmisku pietruszka tylko została',
              'tylko pietruszka została na półmisku',
              'tylko pietruszka na półmisku została',
              'została na półmisku tylko pietruszka',
              'została tylko pietruszka na półmisku',
              'pietruszka tylko została na półmisku',
            ]
          ),
          ...halves(
            [
              'na półmisku została tylko pietruszka',
              'na półmisku tylko pietruszka została',
              'tylko pietruszka została na półmisku',
              'została na półmisku tylko pietruszka',
              'została tylko pietruszka na półmisku',
            ],
            [
              'kiedy wreszcie przyszła moja kolej',
              'kiedy przyszła wreszcie moja kolej',
              'kiedy moja kolej wreszcie przyszła',
              'kiedy wreszcie moja kolej przyszła',
            ]
          ),
        ],
        'przyszedł mój został',
        ['Kolej – женского рода, и петрушка тоже.', 'Kolej is feminine, and so is the parsley.'],
        [
          'Przyszła moja kolej, została pietruszka: обе женского рода, поэтому оба глагола на -ła. В следующий раз садись поближе к кухне.',
          'Przyszła moja kolej, została pietruszka: both are feminine, so both verbs end in -ła. Next time, sit closer to the kitchen.',
        ]
      )
    ),
  ],
  // 5. Umawialiśmy się, że…: what was agreed, and by whom
  [
    easier(
      gap(
        'Mamo, nie przy kolegach! Umawialiśmy się, ___ w szkole się nie znamy.',
        ['co', 'że', 'żeby'],
        1,
        [
          'По-русски тут «что», и в этом ловушка.',
          'English can leave this word out. Polish can’t.',
        ],
        [
          'Umawialiśmy się, że… – мы договаривались, что… А co – это «что?» в вопросе. Дома знакомство возобновляется, обычно ближе к ужину.',
          'Umawialiśmy się, że…: we agreed that… Co is “what”, for questions, and żeby is “so that”. At home he does remember who she is, usually around dinner time.',
        ]
      )
    ),
    gap(
      '___ się, że bierzemy małego psa, a ten nie mieści się w windzie!',
      ['Spotkaliśmy', 'Zamieniliśmy', 'Umawialiśmy'],
      2,
      [
        'Что было до собаки: встреча, обмен или уговор?',
        'What came before the dog: a date, a swap or a deal?',
      ],
      [
        'Umawialiśmy się, że… – мы договаривались, что… После spotkaliśmy się и zamieniliśmy się слово że не ставят. А пёс, между прочим, ещё щенок.',
        'Umawialiśmy się, że…: we agreed that… Spotkaliśmy się is “we met”, zamieniliśmy się “we swapped”, and neither goes with że. And he’s still a puppy, by the way.',
      ]
    ),
    harder(
      gap(
        'Moja przyjaciółka i ja ___ się, że żadna z nas nie wyjdzie za mąż przed czterdziestką. W sobotę łapię jej bukiet.',
        ['umówiłyśmy', 'umówiliśmy', 'umówiły'],
        0,
        [
          'Кто эти «мы»? Подскажет слово żadna.',
          'Who exactly is “we”? The word żadna will tell you.',
        ],
        [
          'Żadna z nas – «ни одна из нас»: обе – женщины, поэтому umówiłyśmy się. С одним мужчиной в компании было бы umówiliśmy się. Жениха об уговоре не предупредили.',
          'Żadna z nas, “neither of us”, means two women, so it’s umówiłyśmy się. One man among them, and it would be umówiliśmy się. Nobody told the groom about the deal.',
        ]
      )
    ),
  ],
  // 6. Umawialiśmy się, że…: the deal and what became of it
  [
    easier(
      tiles(
        ['Папа, мы договаривались, что ты не танцуешь!', 'Dad, we agreed you wouldn’t dance!'],
        [
          'Tato, umawialiśmy się, że nie tańczysz!',
          'Umawialiśmy się, tato, że nie tańczysz!',
          'Umawialiśmy się, że nie tańczysz, tato!',
        ],
        'tańczyć tańcz tatą',
        ['После że нужна форма «ты».', 'After że you need the “you” form, in the present.'],
        [
          'Umawialiśmy się, że nie tańczysz: после że глагол с лицом, а не инфинитив. Папа честно держался. До первой песни.',
          'Umawialiśmy się, że nie tańczysz: after że comes a verb with a person, not an infinitive. Dad did his best. He held out until the first song.',
        ]
      )
    ),
    tiles(
      [
        'Мы договаривались, что ходим по музеям, а это уже третья кондитерская.',
        'We agreed we were doing museums, and this is already the third cake shop.',
      ],
      [
        ...halves(
          ['umawialiśmy się, że zwiedzamy muzea', 'umawialiśmy się, że muzea zwiedzamy'],
          [
            'a to już trzecia cukiernia',
            'a to trzecia już cukiernia',
            'a to trzecia cukiernia już',
            'a cukiernia to już trzecia',
            'a to cukiernia już trzecia',
          ]
        ),
        ...halves(
          [
            'to już trzecia cukiernia',
            'to trzecia już cukiernia',
            'to trzecia cukiernia już',
            'cukiernia to już trzecia',
          ],
          ['a umawialiśmy się, że zwiedzamy muzea', 'a umawialiśmy się, że muzea zwiedzamy']
        ),
      ],
      'muzeach trzeci cukiernię',
      [
        'Zwiedzać – осматривать, и предлог тут не нужен.',
        'Zwiedzać, “to see the sights”, takes no preposition.',
      ],
      [
        'Zwiedzać muzea – ходить по музеям, без предлога. Третья кондитерская, впрочем, тоже галерея, только экспонаты можно есть.',
        'Zwiedzać muzea: to go round museums, with no preposition. To be fair, the third cake shop is a gallery too. You’re just allowed to eat the exhibits.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы договаривались, что каждый подготовит свою часть презентации, а у нас пять вступлений.',
          'We agreed that everyone would prepare their own part of the presentation, and we’ve got five introductions.',
        ],
        [
          ...halves(
            [
              'umawialiśmy się, że każdy przygotuje swoją część prezentacji',
              'umawialiśmy się, że każdy swoją część prezentacji przygotuje',
              'umawialiśmy się, że swoją część prezentacji przygotuje każdy',
              'umawialiśmy się, że swoją część prezentacji każdy przygotuje',
              'umawialiśmy się, że przygotuje każdy swoją część prezentacji',
            ],
            [
              'a mamy pięć wstępów',
              'a wstępów mamy pięć',
              'a pięć wstępów mamy',
              'a mamy wstępów pięć',
            ]
          ),
          ...halves(
            ['mamy pięć wstępów', 'wstępów mamy pięć', 'mamy wstępów pięć'],
            [
              'a umawialiśmy się, że każdy przygotuje swoją część prezentacji',
              'a umawialiśmy się, że każdy swoją część prezentacji przygotuje',
              'a umawialiśmy się, że swoją część prezentacji przygotuje każdy',
              'a umawialiśmy się, że swoją część prezentacji każdy przygotuje',
              'a umawialiśmy się, że przygotuje każdy swoją część prezentacji',
            ]
          ),
        ],
        'wstępy swoja prezentacja',
        [
          'После pięć – родительный падеж множественного числа.',
          'After pięć comes the genitive plural.',
        ],
        [
          'Pięć wstępów: с пяти начинается родительный множественного. Презентация выйдет редкая: пять раз начнётся и ни разу не закончится.',
          'Pięć wstępów: from five up, the noun goes into the genitive plural. It’ll be a rare kind of presentation: five beginnings and no end.',
        ]
      )
    ),
  ],
  // 7. Za niego, za nią, za mnie: in somebody’s place
  [
    easier(
      meaning(
        'Co robi dziś Karolina?',
        {
          lines: [
            ['karolina', 'Teodor jest chory, więc dziś ja mierzę ściany za niego.'],
            ['karolina', 'Pierwsza jest ładna. Druga też.'],
          ],
        },
        'za niego',
        [
          'Wychodzi za mąż za Teodora.',
          'Mierzy ścianę za Teodorem.',
          'Mierzy ściany zamiast Teodora.',
        ],
        2,
        [
          'Теодор лежит с градусником. Кто же тогда на стройке?',
          'Teodor’s in bed with a thermometer. So who’s on the building site?',
        ],
        [
          'Za niego – вместо него, а «позади него» было бы za nim. Теодор назвал бы миллиметры, а Каролина меряет на глаз.',
          'Za niego: in his place. “Behind him” would be za nim. Teodor would have given you millimetres. Karolina measures by eye.',
        ]
      )
    ),
    meaning(
      'Dlaczego asystent się denerwuje?',
      {
        context: 'Lekarz zabronił szefowej się denerwować. Teraz denerwuje się za nią asystent.',
      },
      'denerwuje się za nią',
      ['Bo martwi się o szefową.', 'Bo szefowej nie wolno.', 'Bo szefowa na niego krzyczy.'],
      1,
      [
        'Запрет врача касается только одного из двоих.',
        'The doctor’s ban is only for one of the two.',
      ],
      [
        'Denerwuje się za nią – нервничает вместо неё, раз уж ей нельзя. «Волнуется за неё» по-польски martwi się o nią. Зато у начальницы давление как у космонавта.',
        'Denerwuje się za nią: he gets worked up in her place, since she isn’t allowed to. “He’s worried about her” would be martwi się o nią. Her blood pressure is perfect now. His, less so.',
      ]
    ),
    harder(
      meaning(
        'Czyje zęby obejrzał dentysta?',
        {
          listen:
            'Od rana boli mnie ząb. Szarlotka chciała pomóc i poszła do dentysty za mnie. Podobno mam idealne zęby.',
          actor: 'teodor',
        },
        'za mnie',
        ['Szarlotki.', 'Teodora.', 'Ich obojga.'],
        0,
        [
          'Кто из них сидел в кресле с открытым ртом?',
          'Which of them sat in that chair with their mouth open?',
        ],
        [
          'Poszła za mnie – пошла вместо меня. «Следом за мной» было бы za mną. Так что идеальные зубы у Шарлотки, а у Теодора болит по-прежнему.',
          'Poszła za mnie: she went in my place. “She followed me” would be za mną. So the perfect teeth are Szarlotka’s, and Teodor’s still hurts.',
        ]
      )
    ),
  ],
  // 8. Zamienić się: to swap, not to change
  [
    easier(
      meaning(
        'Co chce zrobić brat?',
        {
          context:
            'W hotelu puka do ciebie brat: „Zamienimy się pokojami? Ty masz widok na morze, a ja na śmietnik”.',
        },
        'zamienimy się',
        ['Zmienić hotel.', 'Wynieść śmieci.', 'Wziąć twój pokój.'],
        2,
        ['Кому из вас больше повезло с окном?', 'Which of you has done better for a view?'],
        [
          'Zamienić się pokojami – поменяться комнатами. А zmienić hotel, без a, – сменить отель. Скажи брату, что море по ночам ужасно шумит.',
          'Zamienić się pokojami is to swap rooms. Without the a, zmienić hotel is to change hotels. Tell him the sea’s awfully noisy at night.',
        ]
      )
    ),
    meaning(
      'Co wiemy o drugim bramkarzu?',
      {
        context: 'Po meczu bramkarze zamienili się koszulkami. Nasz wygląda teraz jak w sukience.',
      },
      'zamienili się',
      ['Jest o wiele większy.', 'Właśnie zmienił drużynę.', 'Lubi nosić sukienki.'],
      0,
      ['Чья футболка теперь на нашем вратаре?', 'Whose shirt is our goalkeeper wearing now?'],
      [
        'Zamienić się czym? – koszulkami, творительный падеж: обменяться футболками. На нашем теперь чужая, и она ему до колен. А zmienić drużynę – сменить команду.',
        'Zamienić się koszulkami, with the instrumental, is to swap shirts. Ours has got the other man’s, and it’s down to his knees. Zmienić drużynę would be to change teams.',
      ]
    ),
    harder(
      meaning(
        'Co się dzieje w domu autora?',
        {
          context:
            'Ogłoszenie: „Zamienię się z kimś na weekend. Oddam dwóch nastolatków, wezmę psa. Może szczekać, byle nie trzaskał drzwiami”.',
        },
        'zamienię się',
        [
          'Pies za głośno szczeka.',
          'Nastolatki trzaskają drzwiami.',
          'Ktoś zmienia zamek w drzwiach.',
        ],
        1,
        [
          'Собаке ставят всего одно условие. Почему именно такое?',
          'There’s just one thing the dog mustn’t do. Why that, of all things?',
        ],
        [
          'Zamienię się – поменяюсь: подростков отдам, собаку возьму. Byle nie trzaskał – «лишь бы не хлопал»: понятно, кто хлопает сейчас. Откликов пока нет.',
          'Zamienię się: I’ll swap. Byle nie trzaskał, “as long as it doesn’t slam”, shows what goes on there now. So far nobody has replied.',
        ]
      )
    ),
  ],
  // 9. Za mnie, za nas in sentences
  [
    easier(
      tiles(
        ['Подумай за меня, сегодня понедельник!', 'Do my thinking for me, it’s Monday today!'],
        ['pomyśl za mnie', 'za mnie pomyśl'].flatMap((plea) =>
          ['dziś poniedziałek', 'poniedziałek dziś'].flatMap((excuse) => [
            capital(plea) + ', ' + excuse + '!',
            capital(excuse) + ', ' + plea + '!',
          ])
        ),
        'mną myśleć poniedziałku',
        [
          'Вместо меня или позади меня? От этого зависит падеж.',
          'In my place, or behind me? The case depends on it.',
        ],
        [
          'Za mnie, винительный падеж, – вместо меня. Za mną – позади меня, но и там понедельник.',
          'Za mnie, with the accusative: in my place. Za mną is “behind me”, and it’s Monday there too.',
        ]
      )
    ),
    tiles(
      [
        'Телефоны помнят за нас всё, кроме того, где они лежат.',
        'Our phones remember everything for us except where they are.',
      ],
      [
        'Telefony pamiętają za nas wszystko oprócz tego, gdzie leżą.',
        'Telefony za nas pamiętają wszystko oprócz tego, gdzie leżą.',
        'Telefony pamiętają wszystko za nas oprócz tego, gdzie leżą.',
        'Telefony wszystko za nas pamiętają oprócz tego, gdzie leżą.',
        'Telefony wszystko pamiętają za nas oprócz tego, gdzie leżą.',
        'Telefony za nas wszystko pamiętają oprócz tego, gdzie leżą.',
        'Telefony wszystko oprócz tego, gdzie leżą, pamiętają za nas.',
        'Telefony wszystko oprócz tego, gdzie leżą, za nas pamiętają.',
        'Wszystko pamiętają za nas telefony oprócz tego, gdzie leżą.',
        'Wszystko za nas pamiętają telefony oprócz tego, gdzie leżą.',
        'Wszystko telefony pamiętają za nas oprócz tego, gdzie leżą.',
        'Wszystko telefony za nas pamiętają oprócz tego, gdzie leżą.',
        'Wszystko oprócz tego, gdzie leżą, pamiętają za nas telefony.',
        'Wszystko oprócz tego, gdzie leżą, za nas pamiętają telefony.',
        'Wszystko oprócz tego, gdzie leżą, telefony pamiętają za nas.',
        'Wszystko oprócz tego, gdzie leżą, telefony za nas pamiętają.',
        'Za nas wszystko pamiętają telefony oprócz tego, gdzie leżą.',
        'Za nas pamiętają wszystko telefony oprócz tego, gdzie leżą.',
        'Za nas pamiętają telefony wszystko oprócz tego, gdzie leżą.',
        'Za nas telefony pamiętają wszystko oprócz tego, gdzie leżą.',
        'Za nas telefony wszystko pamiętają oprócz tego, gdzie leżą.',
        'Pamiętają za nas telefony wszystko oprócz tego, gdzie leżą.',
        'Pamiętają za nas wszystko telefony oprócz tego, gdzie leżą.',
        'Oprócz tego, gdzie leżą, telefony pamiętają za nas wszystko.',
        'Oprócz tego, gdzie leżą, telefony za nas pamiętają wszystko.',
        'Oprócz tego, gdzie leżą, telefony pamiętają wszystko za nas.',
        'Oprócz tego, gdzie leżą, telefony wszystko pamiętają za nas.',
        'Oprócz tego, gdzie leżą, telefony wszystko za nas pamiętają.',
        'Oprócz tego, gdzie leżą, telefony za nas wszystko pamiętają.',
        'Oprócz tego, gdzie leżą, wszystko pamiętają za nas telefony.',
        'Oprócz tego, gdzie leżą, wszystko za nas pamiętają telefony.',
      ],
      'nami wszystkiego leżeć',
      ['Oprócz – «кроме», и падеж после него тот же.', 'Oprócz, “except”, takes the genitive.'],
      [
        'Za nas – вместо нас, oprócz tego, gdzie – кроме того, где. К счастью, на телефон всегда можно позвонить. С другого телефона.',
        'Za nas: in our place. Oprócz tego, gdzie…: except where… Luckily, you can always ring your phone. From another phone.',
      ]
    ),
    harder(
      tiles(
        [
          'На собеседовании за меня отвечала мама, и взяли именно её.',
          'Mum answered for me at the job interview, and she’s the one they took on.',
        ],
        halves(
          [
            'na rozmowie o pracę odpowiadała za mnie mama',
            'na rozmowie o pracę za mnie odpowiadała mama',
            'na rozmowie o pracę mama odpowiadała za mnie',
            'na rozmowie o pracę mama za mnie odpowiadała',
            'na rozmowie o pracę odpowiadała mama za mnie',
            'na rozmowie o pracę za mnie mama odpowiadała',
            'mama odpowiadała za mnie na rozmowie o pracę',
            'mama za mnie odpowiadała na rozmowie o pracę',
            'mama odpowiadała na rozmowie o pracę za mnie',
            'mama na rozmowie o pracę odpowiadała za mnie',
            'mama na rozmowie o pracę za mnie odpowiadała',
            'mama za mnie na rozmowie o pracę odpowiadała',
            'za mnie odpowiadała na rozmowie o pracę mama',
            'za mnie odpowiadała mama na rozmowie o pracę',
            'za mnie na rozmowie o pracę odpowiadała mama',
            'za mnie na rozmowie o pracę mama odpowiadała',
            'za mnie mama odpowiadała na rozmowie o pracę',
            'odpowiadała za mnie mama na rozmowie o pracę',
            'odpowiadała za mnie na rozmowie o pracę mama',
          ],
          ['to ją przyjęli', 'ją przyjęli', 'przyjęli ją'],
          ' i '
        ),
        'mną rozmowę ona',
        [
          'Где отвечала мама и кого взяли? Два вопроса, два падежа.',
          'Where did Mum answer, and whom did they take on? Two questions, two cases.',
        ],
        [
          'Odpowiadała za mnie – отвечала вместо меня. I to ją przyjęli – «и взяли именно её»: to выделяет главное. С тех пор маму дважды повысили.',
          'Za mnie: in my place. In i to ją przyjęli, the little to puts the stress on “her”. She’s been promoted twice since.',
        ]
      )
    ),
  ],
  // 10. Deals, reminders and swaps without a quarrel
  [
    easier(
      scene(
        'Dlaczego nikt nie wstaje?',
        {
          context:
            'Umówiliśmy się, że kawę robi ten, kto wstanie pierwszy. Jest południe. Nikt już nie śpi i nikt nie wstaje.',
        },
        ['Nikt nie chce robić kawy.', 'Wszyscy jeszcze mocno śpią.', 'W domu nie ma już kawy.'],
        0,
        ['Что придётся делать тому, кто встанет первым?', 'What does the first one up have to do?'],
        [
          'Umówiliśmy się, że… – мы договорились, что… Уговор честный, только кофе от него не появится.',
          'Umówiliśmy się, że…: we agreed that… It’s a perfectly fair deal. It just never produces any coffee.',
        ]
      )
    ),
    scene(
      'Jak odzyskać drabinę i nie stracić sąsiada?',
      {
        context:
          'Sąsiad pożyczył od ciebie drabinę na jeden dzień. Minął rok i rosną na niej pomidory.',
      },
      [
        'Zamieńmy się: pan bierze drabinę, a ja pomidory.',
        'Proszę oddać drabinę, bo wezwę policję!',
        'Umawialiśmy się, że to na jeden dzień. Mogę ją zabrać?',
      ],
      2,
      ['Помидоры хороши, но лестница-то твоя.', 'They’re lovely tomatoes, but it’s your ladder.'],
      [
        'Umawialiśmy się, że… – напоминание без упрёков. После zamieńmy się, «давайте поменяемся», лестница останется у соседа, а после полиции не останется самого соседа.',
        'Umawialiśmy się, że… is a reminder with no blame in it. Zamieńmy się, “let’s swap”, leaves him the ladder, and the police would leave you without a neighbour.',
      ]
    ),
    harder(
      scene(
        'Co będzie za pięć minut?',
        {
          listen:
            'Panie Dzejsonie, umówmy się tak. Teraz pan mówi, a ja nie słucham. Za pięć minut się zamienimy.',
          actor: 'rudek',
        },
        [
          'Dzejson będzie mówić, a Rudek będzie słuchać.',
          'Rudek będzie mówić, a Dzejson nie będzie słuchać.',
          'Rudek będzie mówić, a Dzejson będzie słuchać.',
        ],
        1,
        [
          'Поменяй их ролями и ничего не добавляй от себя.',
          'Swap the roles, and don’t add any manners of your own.',
        ],
        [
          'Się zamienimy – поменяемся ролями: говорить будет Рудек, а не слушать – Джейсон. Каждому достанется по пять минут покоя.',
          'Się zamienimy: we’ll swap roles. Rudek will do the talking, and Dzejson will do the not listening. Five peaceful minutes each.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'a ja na śmietnik': ['а у меня – на помойку', 'and mine’s of the bins'],
  'a ja po niej': ['а я – после него', 'and I was, after it'],
  'ania woła': ['Аня кричит', 'Ania calls out'],
  asystent: ['ассистент', 'the assistant'],
  auto: ['машина', 'the car'],
  autograf: ['автограф', 'an autograph'],
  bierzemy: ['мы берём', 'we’re getting'],
  'boli mnie ząb': ['у меня болит зуб', 'my tooth hurts'],
  bramkarze: ['вратари', 'the goalkeepers'],
  czyje: ['чьи', 'whose'],
  'denerwował się': ['волновался', 'was nervous'],
  'denerwowaliśmy się': ['мы волновались', 'we were nervous'],
  'denerwuje się za nią': ['нервничает вместо неё', 'gets worked up in her place'],
  'dostał na urodziny': ['получил на день рождения', 'got for his birthday'],
  'druga też': ['вторая тоже', 'so is the second'],
  dziadkowie: ['бабушка с дедушкой', 'the grandparents'],
  'egzamin był': ['экзамен был', 'the exam was'],
  'huśtamy się': ['качаемся на качелях', 'we go on the swing'],
  'idealne zęby': ['идеальные зубы', 'perfect teeth'],
  'jak w sukience': ['как в платье', 'like he’s in a dress'],
  'jaka długa kolejka': ['какая длинная очередь', 'what a long queue'],
  'jest chory': ['болен', 'is ill'],
  'jest pewien': ['уверен', 'is sure'],
  'jest południe': ['сейчас полдень', 'it’s midday'],
  'jeszcze dwie serie': ['ещё два подхода', 'two more sets'],
  'kawę robi ten, kto': ['кофе варит тот, кто', 'the coffee is made by whoever'],
  'kolej na mnie': ['моя очередь', 'my turn'],
  'kolejkę elektryczną': ['игрушечную железную дорогу', 'an electric train set'],
  koszulkami: ['футболками', 'shirts'],
  stałaś: ['ты стояла', 'you stood'],
  'łapię jej bukiet': ['ловлю её букет', 'I’m catching her bouquet'],
  'małego psa': ['маленькую собаку', 'a small dog'],
  'minął rok': ['прошёл год', 'a year has gone by'],
  'moja przyjaciółka': ['моя подруга', 'my friend'],
  'może szczekać': ['может лаять', 'it may bark'],
  'na weekend': ['на выходные', 'for the weekend'],
  'nasz wygląda': ['наш выглядит', 'ours looks'],
  'nie chce jechać': ['не хочет ехать', 'won’t go'],
  'nie mieści się': ['не помещается', 'doesn’t fit'],
  'nie przy kolegach': ['не при друзьях', 'not in front of my friends'],
  'nie stracić': ['не потерять', 'not lose'],
  'nie trzaskał drzwiami': ['не хлопал дверью', 'it doesn’t slam doors'],
  'nie wyjdzie za mąż': ['не выйдет замуж', 'won’t get married'],
  'o drugim bramkarzu': ['о втором вратаре', 'about the other goalkeeper'],
  'obejrzał dentysta': ['осмотрел зубной врач', 'did the dentist look at'],
  'oddam dwóch nastolatków': ['отдам двух подростков', 'I’ll hand over two teenagers'],
  odzyskać: ['вернуть себе', 'get back'],
  oglądają: ['смотрят', 'are watching'],
  'pan mówi': ['вы говорите', 'you talk'],
  pchałam: ['толкала', 'pushed'],
  'pierwsza jest ładna': ['первая красивая', 'the first one’s pretty'],
  'po dziesięć': ['по десять раз', 'of ten'],
  'po meczu': ['после матча', 'after the match'],
  'po pięć minut': ['по пять минут', 'five minutes at a time'],
  poczta: ['почта', 'the post office'],
  pokojami: ['комнатами', 'rooms'],
  pomidory: ['помидоры', 'tomatoes'],
  'poszła do dentysty': ['пошла к зубному', 'went to the dentist'],
  powtarza: ['повторяет', 'keeps saying'],
  'pożyczył od ciebie': ['одолжил у тебя', 'borrowed from you'],
  'proszę się nie pchać': ['не толкайтесь', 'no pushing, please'],
  'przed czterdziestką': ['до сорока лет', 'before forty'],
  'przed każdą odpowiedzią': ['перед каждым ответом', 'before every answer'],
  'puka do ciebie': ['стучится к тебе', 'is knocking at your door'],
  'rosną na niej': ['на ней растут', 'are growing on it'],
  sędzia: ['судья', 'the referee'],
  'się denerwować': ['нервничать', 'to get worked up'],
  'się denerwuje': ['нервничает', 'is getting worked up'],
  'się nie znamy': ['мы не знакомы', 'we don’t know each other'],
  'się rozwodzi': ['разводится', 'is getting divorced'],
  'się zamienimy': ['поменяемся', 'we’ll swap'],
  'spełnić prośbę': ['выполнить просьбу', 'grant a request'],
  sprawiedliwy: ['справедливый', 'fair'],
  szefowej: ['начальнице', 'the boss'],
  ściany: ['стены', 'walls'],
  tato: ['папа (обращение)', 'Dad'],
  'trzymam kierownicę': ['держу руль', 'I’m holding the steering wheel'],
  'twoja kolej': ['твоя очередь', 'your turn'],
  'umówmy się tak': ['давайте так', 'here’s the deal'],
  'w domu autora': ['у автора дома', 'in the author’s home'],
  'w szkole': ['в школе', 'at school'],
  'widok na morze': ['вид на море', 'a sea view'],
  wstaje: ['встаёт', 'gets up'],
  'wstanie pierwszy': ['встанет первым', 'gets up first'],
  'z kimś': ['с кем-нибудь', 'with somebody'],
  'za niego': ['за него, вместо него', 'for him, in his place'],
  zabronił: ['запретил', 'forbade'],
  'zamienię się': ['поменяюсь', 'I’ll swap'],
  'zamienimy się': ['поменяемся', 'shall we swap'],
  'żadna z nas': ['ни одна из нас', 'neither of us'],
};
