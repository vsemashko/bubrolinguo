import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  [
    easier(
      tiles(
        ['Это пока только суп, не ешь столько!', 'This is only the soup, don’t eat so much!'],
        [
          'To dopiero zupa, nie jedz tyle!',
          'Nie jedz tyle, to dopiero zupa!',
          'To dopiero zupa, tyle nie jedz!',
          'Tyle nie jedz, to dopiero zupa!',
          'To zupa dopiero, nie jedz tyle!',
          'Nie jedz tyle, to zupa dopiero!',
          'To dopiero zupa, nie jedz już tyle!',
          'Nie jedz już tyle, to dopiero zupa!',
        ],
        'już zupę je',
        ['Обед у бабушки только начинается.', 'Lunch at Grandma’s has only just begun.'],
        [
          'Dopiero значит, что это лишь начало: второе и десерт ещё впереди. To tylko zupa – это «всего-навсего суп».',
          'Dopiero says this is just the start: the main course and dessert are still to come. To tylko zupa would mean “it’s just a bowl of soup”.',
        ]
      )
    ),
    tiles(
      ['Не спрашивай, мы только на полпути.', 'Don’t ask, we’re only halfway there.'],
      [
        'Nie pytaj, jesteśmy dopiero w połowie drogi.',
        'Nie pytaj, dopiero jesteśmy w połowie drogi.',
        'Nie pytaj, dopiero w połowie drogi jesteśmy.',
        'Nie pytaj, jesteśmy w połowie drogi dopiero.',
        'Nie pytaj, w połowie drogi dopiero jesteśmy.',
        'Nie pytaj, w połowie drogi jesteśmy dopiero.',
        'Jesteśmy dopiero w połowie drogi, nie pytaj.',
        'Dopiero jesteśmy w połowie drogi, nie pytaj.',
        'Nie pytaj, jesteśmy dopiero w połowie.',
        'Nie pytaj, dopiero jesteśmy w połowie.',
        'Nie pytaj już, jesteśmy dopiero w połowie drogi.',
        'Nie pytaj już, dopiero jesteśmy w połowie drogi.',
      ],
      'już połową drogę',
      [
        'Дословно это «в половине дороги». Следи за обоими окончаниями.',
        'It’s literally “in half of the road”. Watch both endings.',
      ],
      [
        'Dopiero w połowie drogi – только на полпути, ехать ещё долго. Оптимист сказал бы już w połowie drogi.',
        'Dopiero w połowie drogi: there’s still a long way to go. An optimist would say już w połowie drogi.',
      ]
    ),
    harder(
      tiles(
        [
          'Мы только познакомились, так что пока говорим только о погоде.',
          'We’ve only just met, so for now we only talk about the weather.',
        ],
        [
          'Dopiero się poznaliśmy, więc na razie rozmawiamy tylko o pogodzie.',
          'Dopiero się poznaliśmy, więc rozmawiamy na razie tylko o pogodzie.',
          'Dopiero się poznaliśmy, więc na razie tylko rozmawiamy o pogodzie.',
          'Dopiero się poznaliśmy, więc na razie tylko o pogodzie rozmawiamy.',
          'Dopiero się poznaliśmy, więc tylko o pogodzie na razie rozmawiamy.',
          'Dopiero się poznaliśmy, więc rozmawiamy tylko o pogodzie na razie.',
          'Dopiero się poznaliśmy, na razie więc rozmawiamy tylko o pogodzie.',
          'Dopiero się poznaliśmy, na razie rozmawiamy więc tylko o pogodzie.',
          'Dopiero poznaliśmy się, więc na razie rozmawiamy tylko o pogodzie.',
          'Dopiero poznaliśmy się, więc rozmawiamy na razie tylko o pogodzie.',
          'Dopiero się poznaliśmy, na razie rozmawiamy tylko o pogodzie.',
        ],
        'pogoda poznali rozmawiać',
        [
          'Одно «только» говорит о времени, другое ограничивает тему.',
          'One “only” is about time, and the other limits the topic.',
        ],
        [
          'По-русски оба раза «только». Dopiero się poznaliśmy – совсем недавно, tylko o pogodzie – ни о чём другом.',
          '“Only” is two different words here. Dopiero się poznaliśmy is about time, and tylko o pogodzie means nothing but the weather.',
        ]
      )
    ),
  ],
  [
    easier(
      gap(
        'Drzewo ci wybaczy, przecież prowadzisz ___ drugi raz w życiu.',
        ['jeszcze', 'już', 'dopiero'],
        2,
        [
          'Новичка за рулём утешают. Два раза – это много?',
          'A new driver is being comforted. Is twice a lot?',
        ],
        [
          'Dopiero drugi raz – всего второй раз, опыт ещё придёт. Już drugi raz значило бы, что это немало, и дерево могло бы передумать.',
          'Dopiero drugi raz: only the second time, so accidents will happen. Już drugi raz would make it sound like a lot, and the tree might change its mind.',
        ]
      )
    ),
    gap(
      'Klucze jak zawsze znalazły się ___ w ostatniej kieszeni.',
      ['jeszcze', 'dopiero', 'już'],
      1,
      ['Сколько карманов пришлось проверить?', 'How many pockets did it take?'],
      [
        'Dopiero w ostatniej – только в последнем, после всех остальных. Już говорят, когда повезло: już w pierwszej – в первом же.',
        'Dopiero w ostatniej: not until the last one. Już is for good luck: już w pierwszej, “in the very first”.',
      ]
    ),
    harder(
      gap(
        'Syn gra na perkusji ___ od tygodnia, więc sąsiedzi jeszcze się do nas uśmiechają.',
        ['dopiero', 'jeszcze', 'już'],
        0,
        ['Почему соседи пока не сердятся?', 'Why aren’t the neighbours angry yet?'],
        [
          'Dopiero od tygodnia – всего неделю, терпение пока есть. Już od tygodnia подчеркнуло бы, что это долго, и улыбок бы не было.',
          'Dopiero od tygodnia: only for a week, so they’re still patient. Już od tygodnia would stress how long it’s been, and the smiles would be gone.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Посылка ещё не пришла.', 'The parcel hasn’t arrived yet.'],
        [
          'Paczka jeszcze nie przyszła.',
          'Paczka nie przyszła jeszcze.',
          'Jeszcze nie przyszła paczka.',
          'Nie przyszła jeszcze paczka.',
          'Jeszcze paczka nie przyszła.',
        ],
        'już paczkę przyszedł',
        [
          'Курьер «в двух минутах» уже третий час.',
          'The courier has been “two minutes away” for hours.',
        ],
        [
          'Jeszcze nie przyszła – пока не пришла, но придёт. Paczka женского рода, поэтому przyszła.',
          'Jeszcze nie przyszła: not yet, but it’s coming. Paczka is feminine, hence przyszła.',
        ]
      )
    ),
    tiles(
      [
        'Шарлотка ещё не заметила, что звонит с пульта.',
        'Szarlotka hasn’t noticed yet that she’s calling from the TV remote.',
      ],
      [
        'Szarlotka jeszcze nie zauważyła, że dzwoni z pilota.',
        'Szarlotka nie zauważyła jeszcze, że dzwoni z pilota.',
        'Jeszcze Szarlotka nie zauważyła, że dzwoni z pilota.',
        'Jeszcze nie zauważyła Szarlotka, że dzwoni z pilota.',
        'Nie zauważyła jeszcze Szarlotka, że dzwoni z pilota.',
        'Szarlotka jeszcze nie zauważyła, że z pilota dzwoni.',
        'Szarlotka nie zauważyła jeszcze, że z pilota dzwoni.',
        'Że dzwoni z pilota, Szarlotka jeszcze nie zauważyła.',
        'Że dzwoni z pilota, Szarlotka nie zauważyła jeszcze.',
      ],
      'już pilot zauważył',
      ['Кнопок много, а гудков нет.', 'Plenty of buttons, but no dialling tone.'],
      [
        'Jeszcze nie zauważyła – ещё не заметила. Pilot – это и лётчик, и пульт от телевизора.',
        'Jeszcze nie zauważyła: she hasn’t noticed yet. A pilot flies a plane, but it’s also a TV remote.',
      ]
    ),
    harder(
      tiles(
        [
          'Мне ещё никто не объяснил, зачем нам совещание по поводу совещаний.',
          'Nobody has explained to me yet why we need a meeting about meetings.',
        ],
        [
          'Nikt mi jeszcze nie wyjaśnił, po co nam zebranie w sprawie zebrań.',
          'Nikt jeszcze mi nie wyjaśnił, po co nam zebranie w sprawie zebrań.',
          'Nikt jeszcze nie wyjaśnił mi, po co nam zebranie w sprawie zebrań.',
          'Nikt mi nie wyjaśnił jeszcze, po co nam zebranie w sprawie zebrań.',
          'Nikt nie wyjaśnił mi jeszcze, po co nam zebranie w sprawie zebrań.',
          'Jeszcze nikt mi nie wyjaśnił, po co nam zebranie w sprawie zebrań.',
          'Jeszcze nikt nie wyjaśnił mi, po co nam zebranie w sprawie zebrań.',
          'Jeszcze mi nikt nie wyjaśnił, po co nam zebranie w sprawie zebrań.',
          'Nie wyjaśnił mi jeszcze nikt, po co nam zebranie w sprawie zebrań.',
          'Po co nam zebranie w sprawie zebrań, nikt mi jeszcze nie wyjaśnił.',
          'Po co nam zebranie w sprawie zebrań, jeszcze nikt mi nie wyjaśnił.',
        ],
        'zebraniach ktoś dlaczego',
        [
          '«Зачем» по-польски – два слова, «по поводу» – тоже.',
          'In Polish, “why” is two words here, and so is “about”.',
        ],
        [
          'Nikt jeszcze nie – никто ещё не: отрицаний два, как по-русски. W sprawie чего? – zebrań, родительный падеж.',
          'Nikt jeszcze nie: Polish keeps both negatives, “nobody” and “not”. W sprawie, “about”, takes the genitive: zebrań.',
        ]
      )
    ),
  ],
  [
    easier(
      scene(
        'Co robili o szóstej, kiedy zadzwoniła ciocia?',
        {
          lines: [
            ['szarlotka', 'Ciocia dzwoni o szóstej rano: „Obudziłam was?”'],
            ['teodor', 'A my już od piątej lepimy pierogi!'],
          ],
        },
        ['Lepili już pierogi.', 'Jeszcze spali.', 'Dopiero wstawali z łóżka.'],
        0,
        [
          'Сравни час звонка со временем после od.',
          'Compare the call time with the time after od.',
        ],
        [
          'Już od piątej lepimy pierogi значит «мы с пяти уже лепим вареники». Звонок в шесть их не разбудил.',
          'Już od piątej lepimy pierogi means “we’ve been making dumplings since five”. The call at six didn’t wake them.',
        ]
      )
    ),
    scene(
      'O co Karolina prosi fryzjera?',
      {
        lines: [
          ['dzejson', 'Spójrz w lustro. Skracamy jeszcze trochę?'],
          ['karolina', 'Ani milimetra! Już mi zimno w uszy.'],
        ],
      },
      [
        'Żeby skrócił włosy przy uszach.',
        'Żeby ściął jeszcze centymetr.',
        'Żeby już nie skracał włosów.',
      ],
      2,
      [
        'Обрати внимание, с какого слова начинается ответ Каролины.',
        'Listen to the first word of Karolina’s reply.',
      ],
      [
        'Ani milimetra значит «ни миллиметра». Ушам и так уже холодно, так что стричь дальше не надо.',
        'Ani milimetra means “not even a millimetre”. Her ears are cold already, so she wants him to stop cutting.',
      ]
    ),
    harder(
      scene(
        'Co odpowiesz sąsiadowi?',
        {
          lines: [
            ['karolina', 'W piątek rano mam czas. Co napisał sąsiad?'],
            [
              'szarlotka',
              'Sąsiad pisze: „Wyjeżdżam w piątek po południu i wracam dopiero we wtorek. Podlejesz mi kwiaty? W piątek rano zrobię to jeszcze sam”.',
            ],
          ],
        },
        [
          'Wpadnę w piątek przed południem.',
          'Wpadnę w niedzielę po obiedzie.',
          'Wpadnę w środę po południu.',
        ],
        1,
        ['В какие дни цветы останутся одни?', 'On which days will the plants be on their own?'],
        [
          'В пятницу утром он ещё польёт цветы сам, а в среду уже будет дома. Помощь нужна между этими днями.',
          'He’ll still water them himself on Friday morning, and by Wednesday he’ll be back. He needs help in between.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Свежий хлеб уже есть?', 'Is there any fresh bread yet?'],
        [
          'Jest już świeży chleb?',
          'Już jest świeży chleb?',
          'Świeży chleb już jest?',
          'Świeży chleb jest już?',
          'Jest świeży chleb już?',
          'Już świeży chleb jest?',
          'Jest już chleb świeży?',
          'Chleb świeży już jest?',
        ],
        'jeszcze chleba świeże',
        [
          'Раннее утро в булочной, полки пустые.',
          'It’s early at the bakery, and the shelves are empty.',
        ],
        [
          'Утром спрашивают jest już chleb? (уже есть?), а вечером – jest jeszcze chleb? (ещё остался?).',
          'In the morning you ask jest już chleb? (is it in yet?), and in the evening jest jeszcze chleb? (is there any left?).',
        ]
      )
    ),
    tiles(
      ['Мне уже можно открыть глаза?', 'Can I open my eyes yet?'],
      [
        'Czy mogę już otworzyć oczy?',
        'Czy już mogę otworzyć oczy?',
        'Czy mogę otworzyć już oczy?',
        'Czy mogę otworzyć oczy już?',
        'Czy mogę już oczy otworzyć?',
        'Czy już mogę oczy otworzyć?',
        'Czy mogę oczy już otworzyć?',
        'Czy oczy mogę już otworzyć?',
        'Czy oczy już mogę otworzyć?',
        'Mogę już otworzyć oczy?',
        'Już mogę otworzyć oczy?',
        'Mogę otworzyć już oczy?',
        'Mogę otworzyć oczy już?',
        'Mogę już oczy otworzyć?',
        'Już mogę oczy otworzyć?',
        'Mogę oczy już otworzyć?',
        'Oczy mogę już otworzyć?',
        'Oczy już mogę otworzyć?',
      ],
      'jeszcze oczu otworzę',
      [
        'Кто-то готовит сюрприз и просит не подглядывать.',
        'Someone’s preparing a surprise, and there’s no peeking.',
      ],
      [
        'После mogę стоит инфинитив: otworzyć, а не otworzę. Пока сюрприз не готов, ответ один: jeszcze nie.',
        '“Yet” in a question is już, and mogę takes the infinitive: otworzyć. Until the surprise is ready, the only answer is jeszcze nie.',
      ]
    ),
    harder(
      tiles(
        [
          'Уже известно, кто съел мой йогурт из офисного холодильника?',
          'Do we know yet who ate my yoghurt from the office fridge?',
        ],
        [
          'Czy już wiadomo, kto zjadł mój jogurt z firmowej lodówki?',
          'Czy wiadomo już, kto zjadł mój jogurt z firmowej lodówki?',
          'Już wiadomo, kto zjadł mój jogurt z firmowej lodówki?',
          'Wiadomo już, kto zjadł mój jogurt z firmowej lodówki?',
          'Czy już wiadomo, kto zjadł z firmowej lodówki mój jogurt?',
          'Czy wiadomo już, kto zjadł z firmowej lodówki mój jogurt?',
          'Już wiadomo, kto zjadł z firmowej lodówki mój jogurt?',
          'Czy już wiadomo, kto z firmowej lodówki zjadł mój jogurt?',
          'Czy wiadomo już, kto z firmowej lodówki zjadł mój jogurt?',
          'Czy już wiadomo, kto mój jogurt zjadł z firmowej lodówki?',
          'Czy już wiadomo, kto mój jogurt z firmowej lodówki zjadł?',
          'Czy już wiadomo, kto zjadł mój jogurt z lodówki firmowej?',
          'Czy wiadomo już, kto zjadł mój jogurt z lodówki firmowej?',
          'Już wiadomo, kto zjadł mój jogurt z lodówki firmowej?',
          'Wiadomo już, kto zjadł mój jogurt z lodówki firmowej?',
          'Kto zjadł mój jogurt z firmowej lodówki, już wiadomo?',
        ],
        'jeszcze zjadła lodówce',
        [
          '«Известно» – это одно слово, без подлежащего.',
          '“Do we know” is one word here, with no subject.',
        ],
        [
          'Wiadomo – известно. После kto глагол стоит в мужском роде: kto zjadł, даже если это была Анна.',
          'Wiadomo means “it’s known”. After kto the verb is masculine: kto zjadł, even if it was Anna.',
        ]
      )
    ),
  ],
  [
    easier(
      gap(
        'Nie znam tu ___ nikogo. Mieszkam w tym mieście od wczoraj.',
        ['już', 'jeszcze', 'dopiero'],
        1,
        ['Давно ли был переезд?', 'How long ago was the move?'],
        [
          'Jeszcze nikogo – пока никого, знакомства впереди. Nie znam tu już nikogo скажет тот, кто вернулся спустя много лет.',
          'Jeszcze nikogo: nobody yet. Nie znam tu już nikogo is what you’d say on coming back after many years.',
        ]
      )
    ),
    gap(
      'Mam wizytę na dziewiątą. Jest jedenasta, a ___ nikt mnie nie zawołał.',
      ['dopiero', 'już', 'jeszcze'],
      2,
      ['Очередь идёт медленно, но идёт.', 'The queue is slow, but it’s moving.'],
      [
        'Jeszcze nikt mnie nie zawołał – меня пока не вызвали, но надежда есть. Когда её больше нет, говорят: już nikt mnie nie zawoła.',
        'Jeszcze nikt mnie nie zawołał: nobody has called me in yet, but there’s hope. Once the hope is gone, it’s już nikt mnie nie zawoła.',
      ]
    ),
    harder(
      gap(
        'Napisy już lecą, ale to ___ nie koniec: najlepszą scenę reżyser zostawił na deser.',
        ['jeszcze', 'dopiero', 'już'],
        0,
        ['Терпеливых ждёт награда.', 'Patience will be rewarded.'],
        [
          'To jeszcze nie koniec – это ещё не конец. Napisy lecą – идут титры, а самое интересное будет после них.',
          'To jeszcze nie koniec: it isn’t over yet. Napisy lecą means the credits are rolling, and the best part comes after them.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Соль добавляем только в конце.', 'We don’t add the salt until the end.'],
        [
          'Sól dodajemy dopiero na końcu.',
          'Sól dodajemy na końcu dopiero.',
          'Sól dopiero na końcu dodajemy.',
          'Dodajemy sól dopiero na końcu.',
          'Dopiero na końcu dodajemy sól.',
          'Dopiero na końcu sól dodajemy.',
          'Na końcu dopiero dodajemy sól.',
        ],
        'jeszcze końca solą',
        ['Повар просит потерпеть.', 'The cook wants you to wait.'],
        [
          'Dopiero na końcu – в конце, и не раньше. Пересолить всегда успеешь.',
          'Dopiero na końcu: at the end and no sooner. There’s always time to put in too much.',
        ]
      )
    ),
    tiles(
      [
        'Зарплата только в пятницу, так что сегодня едим у мамы.',
        'Payday isn’t until Friday, so we’re eating at Mum’s today.',
      ],
      [
        'Wypłata jest dopiero w piątek, więc dziś jemy u mamy.',
        'Wypłata jest dopiero w piątek, więc jemy dziś u mamy.',
        'Wypłata jest dopiero w piątek, więc dziś u mamy jemy.',
        'Wypłata jest dopiero w piątek, więc jemy u mamy dziś.',
        'Wypłata jest w piątek dopiero, więc dziś jemy u mamy.',
        'Wypłata dopiero w piątek jest, więc dziś jemy u mamy.',
        'Wypłata dopiero w piątek, więc dziś jemy u mamy.',
        'Wypłata dopiero w piątek, więc jemy dziś u mamy.',
        'Wypłata dopiero w piątek, więc jemy u mamy dziś.',
        'Dopiero w piątek jest wypłata, więc dziś jemy u mamy.',
        'Dopiero w piątek jest wypłata, więc jemy dziś u mamy.',
        'Wypłata jest dopiero w piątek, dziś jemy u mamy.',
        'Wypłata dopiero w piątek, dziś jemy u mamy.',
        'Dziś jemy u mamy, wypłata jest dopiero w piątek.',
        'Dziś jemy u mamy, wypłata dopiero w piątek.',
      ],
      'tylko piątku mama',
      ['Деньги закончились раньше, чем неделя.', 'The money has run out before the week has.'],
      [
        'Dopiero w piątek – раньше пятницы денег не будет. Tylko w piątek значило бы «в пятницу и ни в какой другой день».',
        'Dopiero w piątek: no money before Friday. Tylko w piątek would mean “on Friday and on no other day”.',
      ]
    ),
    harder(
      tiles(
        [
          'Он заснул в поезде домой, а проснулся только на море. С лыжами.',
          'He fell asleep on the train home and didn’t wake up until the seaside. With his skis.',
        ],
        [
          'Zasnął w pociągu do domu, a obudził się dopiero nad morzem. Z nartami.',
          'Zasnął w pociągu do domu, a obudził się nad morzem dopiero. Z nartami.',
          'Zasnął w pociągu do domu, a dopiero nad morzem się obudził. Z nartami.',
          'Zasnął w pociągu do domu, a dopiero nad morzem obudził się. Z nartami.',
          'Zasnął w pociągu do domu, a nad morzem dopiero się obudził. Z nartami.',
          'W pociągu do domu zasnął, a obudził się dopiero nad morzem. Z nartami.',
          'W pociągu do domu zasnął, a dopiero nad morzem się obudził. Z nartami.',
          'Zasnął w pociągu do domu, obudził się dopiero nad morzem. Z nartami.',
        ],
        'tylko morze narty',
        [
          'Свою станцию он проспал. И где оказался?',
          'He slept through his stop. Where did he end up?',
        ],
        [
          'Dopiero nad morzem – не раньше, чем показалось море. Быть – nad morzem, а ехать – nad morze.',
          'Dopiero nad morzem: not until he got to the sea. You are nad morzem, but you go nad morze.',
        ]
      )
    ),
  ],
  [
    easier(
      sort(
        [
          'Naprawdę masz dopiero pięćdziesiąt lat?',
          'Masz naprawdę dopiero pięćdziesiąt lat?',
          'Naprawdę dopiero pięćdziesiąt lat masz?',
          'Naprawdę dopiero masz pięćdziesiąt lat?',
          'Naprawdę masz pięćdziesiąt lat dopiero?',
          'Masz dopiero pięćdziesiąt lat, naprawdę?',
          'Dopiero masz pięćdziesiąt lat, naprawdę?',
          'Masz pięćdziesiąt lat dopiero, naprawdę?',
        ],
        [
          'Сомнительный комплимент. Начни с удивления.',
          'A dubious compliment. Start with the surprise.',
        ],
        [
          'Dopiero стоит прямо перед числом, которое кажется маленьким: dopiero pięćdziesiąt. Вслух такое лучше не спрашивать.',
          'Dopiero goes right before the number that seems small: dopiero pięćdziesiąt. It’s a question best not asked aloud.',
        ]
      )
    ),
    sort(
      [
        'Goście wyszli dopiero nad ranem.',
        'Goście dopiero nad ranem wyszli.',
        'Goście wyszli nad ranem dopiero.',
        'Goście nad ranem dopiero wyszli.',
        'Dopiero nad ranem goście wyszli.',
        'Dopiero nad ranem wyszli goście.',
        'Nad ranem dopiero goście wyszli.',
        'Nad ranem dopiero wyszli goście.',
        'Nad ranem goście dopiero wyszli.',
      ],
      ['Вечеринка удалась, хозяева не выспались.', 'A great party, and very little sleep.'],
      [
        'Nad ranem – под утро. Dopiero показывает, что это поздно, особенно если утром на работу.',
        'Nad ranem means “in the small hours”. Dopiero shows how late that is, especially with work in the morning.',
      ]
    ),
    harder(
      gap(
        'No nie, ___ co umyliśmy podłogę, a pies już wrócił z ogrodu!',
        ['już', 'dopiero', 'jeszcze'],
        1,
        ['Пол уже высох или ещё мокрый?', 'Is the floor dry or still wet?'],
        [
          'Dopiero co – только что: пол ещё мокрый. Już и jeszcze с co так не сочетаются.',
          'Dopiero co means “only just”: the floor is still wet. Już and jeszcze don’t go with co like this.',
        ]
      )
    ),
  ],
  [
    easier(
      tiles(
        ['Ты меня ещё любишь или уже нет?', 'Do you still love me, or not any more?'],
        [
          'Kochasz mnie jeszcze czy już nie?',
          'Jeszcze mnie kochasz czy już nie?',
          'Kochasz jeszcze mnie czy już nie?',
          'Jeszcze kochasz mnie czy już nie?',
        ],
        'mi kocha nic',
        ['Любить кого? Mnie или mi?', 'Love whom? Mnie or mi?'],
        [
          'Kochać kogo? – mnie. После już nie глагол не повторяют, а вот с ответом лучше не тянуть.',
          'Kochać takes the accusative: mnie. You don’t repeat the verb after już nie, but do hurry up with the answer.',
        ]
      )
    ),
    tiles(
      [
        'Уже заказываем или ещё ждём Бочану?',
        'Shall we order now, or are we still waiting for Bociana?',
      ],
      [
        'Zamawiamy już czy jeszcze czekamy na Bocianę?',
        'Zamawiamy już czy czekamy jeszcze na Bocianę?',
        'Zamawiamy już czy jeszcze na Bocianę czekamy?',
        'Zamawiamy już czy na Bocianę jeszcze czekamy?',
        'Już zamawiamy czy jeszcze czekamy na Bocianę?',
        'Już zamawiamy czy czekamy jeszcze na Bocianę?',
        'Już zamawiamy czy jeszcze na Bocianę czekamy?',
        'Już zamawiamy czy na Bocianę jeszcze czekamy?',
        'Zamawiamy czy jeszcze czekamy na Bocianę?',
        'Zamawiamy czy czekamy jeszcze na Bocianę?',
        'Jeszcze czekamy na Bocianę czy już zamawiamy?',
        'Jeszcze czekamy na Bocianę czy zamawiamy już?',
        'Czekamy jeszcze na Bocianę czy już zamawiamy?',
        'Czekamy jeszcze na Bocianę czy zamawiamy już?',
      ],
      'Bociana Bocianą czekać',
      ['Czekać na… Какая форма имени дальше?', 'Czekać na… Which form of her name comes next?'],
      [
        'Czekać na + винительный: na Bocianę. Осторожно: czekamy na bociana, «ждём аиста», говорят, когда ждут ребёнка.',
        'Czekać na takes the accusative: na Bocianę. Careful: czekamy na bociana, “we’re waiting for the stork”, means a baby is on the way.',
      ]
    ),
    harder(
      tiles(
        [
          'Вы ещё ссоритесь или уже помирились и мне можно выйти из кухни?',
          'Are you still arguing, or have you made up, and can I come out of the kitchen?',
        ],
        [
          'Jeszcze się kłócicie czy już się pogodziliście i mogę wyjść z kuchni?',
          'Jeszcze się kłócicie czy się już pogodziliście i mogę wyjść z kuchni?',
          'Jeszcze się kłócicie czy pogodziliście się już i mogę wyjść z kuchni?',
          'Jeszcze się kłócicie czy już pogodziliście się i mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy już się pogodziliście i mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy się już pogodziliście i mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy pogodziliście się już i mogę wyjść z kuchni?',
          'Jeszcze kłócicie się czy już się pogodziliście i mogę wyjść z kuchni?',
          'Jeszcze kłócicie się czy już pogodziliście się i mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy już pogodziliście się i mogę wyjść z kuchni?',
          'Jeszcze się kłócicie czy już się pogodziliście i mogę z kuchni wyjść?',
          'Kłócicie się jeszcze czy już się pogodziliście i mogę z kuchni wyjść?',
          'Jeszcze się kłócicie czy się pogodziliście i mogę już wyjść z kuchni?',
          'Jeszcze się kłócicie czy pogodziliście się i mogę już wyjść z kuchni?',
          'Jeszcze się kłócicie czy się pogodziliście i już mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy się pogodziliście i mogę już wyjść z kuchni?',
          'Kłócicie się jeszcze czy pogodziliście się i mogę już wyjść z kuchni?',
          'Jeszcze się kłócicie czy się pogodziliście i mogę wyjść z kuchni?',
          'Jeszcze się kłócicie czy pogodziliście się i mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy się pogodziliście i mogę wyjść z kuchni?',
          'Kłócicie się jeszcze czy pogodziliście się i mogę wyjść z kuchni?',
        ],
        'mi kuchnię pogodzić',
        [
          'Кто-то прячется на кухне. Się понадобится дважды.',
          'Someone is hiding in the kitchen. You’ll need się twice.',
        ],
        [
          'Jeszcze się kłócicie – ссора идёт, już się pogodziliście – мир. У обоих глаголов есть się.',
          'Jeszcze się kłócicie: it’s still going on. Już się pogodziliście: peace at last. Both verbs need się.',
        ]
      )
    ),
  ],
  [
    easier(
      scene(
        'Dlaczego drzwi teatru są zamknięte?',
        {
          listen:
            'Stoję już przed teatrem. Drzwi są jeszcze zamknięte, bo spektakl jest dopiero jutro!',
          actor: 'szarlotka',
        },
        [
          'Spektakl już się skończył.',
          'Szarlotka przyszła dzień za wcześnie.',
          'Szarlotka przyszła godzinę przed spektaklem.',
        ],
        1,
        ['Когда играют спектакль?', 'When is the play?'],
        [
          'Dopiero jutro – не раньше завтрашнего дня. Шарлотка опять поторопилась, на этот раз на сутки.',
          'Dopiero jutro: not until tomorrow. Szarlotka is early again, this time by a whole day.',
        ]
      )
    ),
    scene(
      'Dlaczego pan Rudek nie odda dziś krzesła?',
      {
        listen:
          'Krzesło oddam dopiero w niedzielę. Przyniosłem je wczoraj i jeszcze na nim odpoczywam.',
        actor: 'rudek',
      },
      ['Nadal na nim siedzi.', 'Już je komuś pożyczył.', 'Wraca dopiero w niedzielę.'],
      0,
      ['Что он делает со вчерашнего дня?', 'What has he been doing since yesterday?'],
      [
        'Jeszcze na nim odpoczywam – до сих пор на нём отдыхает: нести стул домой было так тяжело.',
        'Jeszcze na nim odpoczywam: he’s still resting on it. Carrying a chair home is hard work.',
      ]
    ),
    harder(
      scene(
        'Co robi Bociana, kiedy krawcowa kończy suknię?',
        {
          listen:
            'Premiera jest w sobotę, a ja jeszcze nie mam sukni! Krawcowa skończy ją dopiero w piątek wieczorem, a ja mam wtedy próbę.',
          actor: 'bociana',
        },
        ['Śpiewa na premierze.', 'Jest u krawcowej.', 'Jest na próbie.'],
        2,
        [
          'Что в двух частях предложения происходит в один и тот же вечер?',
          'What happens on the same evening in the two parts of the sentence?',
        ],
        [
          'Dopiero w piątek wieczorem значит «только в пятницу вечером». Mam wtedy próbę относит репетицию к этому же времени, а премьера будет в субботу.',
          'Dopiero w piątek wieczorem means “not until Friday evening”. Mam wtedy próbę puts rehearsal at the same time. The première is on Saturday.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  drzewo: ['дерево', 'the tree'],
  fryzjera: ['парикмахера', 'hairdresser’s'],
  kończy: ['кончается, заканчивает', 'ends, finishes'],
  krawcowa: ['портниха', 'the dressmaker'],
  milimetra: ['миллиметра', 'a millimetre'],
  robili: ['делали', 'were doing'],
  wybaczy: ['простит', 'will forgive'],
  prowadzisz: ['ты за рулём', 'you’re driving'],
  'drugi raz': ['второй раз', 'for the second time'],
  'w życiu': ['в жизни', 'in your life'],
  klucze: ['ключи', 'the keys'],
  'jak zawsze': ['как всегда', 'as always'],
  zadzwoniła: ['позвонила', 'called'],
  'znalazły się': ['нашлись', 'turned up'],
  'ostatniej kieszeni': ['последнем кармане', 'the last pocket'],
  syn: ['сын', 'son'],
  'na perkusji': ['на барабанах', 'the drums'],
  'od tygodnia': ['неделю', 'for a week'],
  sąsiedzi: ['соседи', 'neighbours'],
  'się do nas uśmiechają': ['улыбаются нам', 'smile at us'],
  ciocia: ['тётя', 'auntie'],
  dzwoni: ['звонит', 'is calling'],
  obudziłam: ['я разбудила', 'did I wake'],
  was: ['вас', 'you'],
  spójrz: ['посмотри', 'look'],
  'skracamy jeszcze trochę': ['ещё немного укоротим', 'shall we take a bit more off'],
  odpowiesz: ['ответишь', 'will you answer'],
  sąsiadowi: ['соседу', 'the neighbour'],
  'sąsiad pisze': ['сосед пишет', 'a neighbour writes'],
  wyjeżdżam: ['уезжаю', 'I’m going away'],
  'podlejesz mi kwiaty': ['польёшь мне цветы', 'will you water my plants'],
  'zrobię to jeszcze sam': ['ещё сделаю это сам', 'I’ll still do it myself'],
  znam: ['знаю', 'I know'],
  'w tym mieście': ['в этом городе', 'in this town'],
  'od wczoraj': ['со вчерашнего дня', 'since yesterday'],
  'na dziewiątą': ['на девять', 'for nine'],
  jedenasta: ['одиннадцать (часов)', 'eleven (o’clock)'],
  zawołał: ['позвал, вызвал', 'called in'],
  'napisy już lecą': ['титры уже идут', 'the credits are already rolling'],
  koniec: ['конец', 'the end'],
  najlepszą: ['лучшую', 'the best'],
  scenę: ['сцену', 'scene'],
  reżyser: ['режиссёр', 'the director'],
  'zostawił na deser': ['оставил на десерт', 'has saved for last'],
  'no nie': ['ну вот', 'oh no'],
  'co umyliśmy': ['что вымыли', 'we’ve washed'],
  podłogę: ['пол', 'the floor'],
  'pies już wrócił': ['собака уже вернулась', 'the dog is already back'],
  ogrodu: ['сада', 'the garden'],
  'drzwi teatru': ['двери театра', 'the theatre doors'],
  'są zamknięte': ['закрыты', 'are closed'],
  teatrem: ['театром', 'the theatre'],
  'drzwi są jeszcze zamknięte': ['двери ещё закрыты', 'the doors are still closed'],
  spektakl: ['спектакль', 'the play'],
  odda: ['вернёт', 'will give back'],
  oddam: ['верну', 'I’ll give back'],
  krzesła: ['стул', 'the chair'],
  krzesło: ['стул', 'the chair'],
  'przyniosłem je wczoraj': ['я принёс его вчера', 'I brought it yesterday'],
  'na nim odpoczywam': ['отдыхаю на нём', 'I’m resting on it'],
  premiera: ['премьера', 'the opening night'],
  suknię: ['платье', 'the dress'],
  sukni: ['платья', 'a dress'],
  'krawcowa skończy ją': ['портниха закончит его', 'the dressmaker will finish it'],
  odebrać: ['забрать', 'to collect'],
};
