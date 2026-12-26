import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, scene, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Okienko: a free slot
  [
    easier(
      meaning(
        'Co znaczy „mam okienko”?',
        { lines: [['bociana', 'W drugim akcie nie śpiewam. Mam okienko, dzwoń!']] },
        'okienko',
        ['Zmieniam wtedy kostium.', 'Mam wtedy przerwę.', 'Sprzedaję wtedy bilety.'],
        1,
        ['Нужна ли она на сцене во втором акте?', 'Is she needed on stage in Act Two?'],
        [
          'Здесь okienko – свободное время посреди дел, а не окошко кассы. Во втором акте Бочана не поёт, зато может поболтать.',
          'Here okienko is a bit of free time in the middle of things, not the box-office window. Bociana isn’t on in Act Two, so she can chat.',
        ]
      )
    ),
    meaning(
      'Co mówi recepcjonistka?',
      { context: 'Jutro o ósmej pani doktor ma okienko, bo ktoś odwołał wizytę.' },
      'okienko',
      [
        'Można się zapisać na ósmą.',
        'Gabinet jest jutro zamknięty.',
        'Zapisy są w okienku numer osiem.',
      ],
      0,
      ['Кто-то не придёт. Что это меняет?', 'Someone isn’t coming. What does that change?'],
      [
        'Кто-то отменил запись, и у врача освободилось время. Окошко в регистратуре тоже okienko, но здесь речь о расписании.',
        'Someone cancelled, so the doctor has a free slot. A service counter is an okienko too, but this one is about time.',
      ]
    ),
    harder(
      meaning(
        'Na co narzeka student?',
        {
          context:
            'W poniedziałek mam dwa okienka, w czwartek trzy. Menu w bufecie znam już na pamięć.',
        },
        'okienka',
        ['Na brak czasu na obiad.', 'Na sale z małymi oknami.', 'Na przerwy między zajęciami.'],
        2,
        ['Откуда он так хорошо знает меню?', 'How come he knows the menu so well?'],
        [
          'Okienka в расписании – «окна» между парами. Их столько, что меню в буфете выучено наизусть.',
          'Okienka in a timetable are gaps between classes. He has so many that he knows the canteen menu by heart.',
        ]
      )
    ),
  ],
  // 2. Pasuje mi: the one it suits is in the dative
  [
    easier(
      tiles(
        [
          'Кому подходит суббота, а кому воскресенье?',
          'Who does Saturday work for, and who does Sunday work for?',
        ],
        [
          'Komu pasuje sobota, a komu niedziela?',
          'Komu pasuje niedziela, a komu sobota?',
          'Komu sobota pasuje, a komu niedziela?',
          'Komu niedziela pasuje, a komu sobota?',
          'Komu sobota, a komu niedziela pasuje?',
          'Komu niedziela, a komu sobota pasuje?',
          'Komu pasuje sobota, a niedziela komu?',
          'Komu pasuje niedziela, a sobota komu?',
          'Sobota komu pasuje, a niedziela komu?',
          'Sobota komu pasuje, a komu niedziela?',
          'Komu pasuje sobota, komu niedziela?',
        ],
        'kto kogo sobotę',
        ['Поставь kto в дательный падеж.', 'Put kto in the dative.'],
        [
          'Подходит кому? – komu, mi, nam, Ani. А дни стоят в именительном падеже: sobota, niedziela.',
          'The people are in the dative: komu, mi, nam, Ani. The days are the subject: sobota, niedziela.',
        ]
      )
    ),
    tiles(
      ['Вечером мне удобнее, чем утром.', 'Evenings suit me better than mornings.'],
      [
        'Wieczorem bardziej mi pasuje niż rano.',
        'Wieczorem pasuje mi bardziej niż rano.',
        'Wieczorem bardziej pasuje mi niż rano.',
        'Wieczorem mi bardziej pasuje niż rano.',
        'Wieczorem mi pasuje bardziej niż rano.',
        'Bardziej mi pasuje wieczorem niż rano.',
        'Bardziej pasuje mi wieczorem niż rano.',
        'Bardziej mi wieczorem pasuje niż rano.',
        'Bardziej wieczorem mi pasuje niż rano.',
        'Bardziej wieczorem pasuje mi niż rano.',
        'Pasuje mi bardziej wieczorem niż rano.',
        'Pasuje mi wieczorem bardziej niż rano.',
        'Bardziej niż rano pasuje mi wieczorem.',
      ],
      'bardzo mną wieczoru',
      ['Дословно: «больше подходит».', 'Literally, “suits me more”.'],
      [
        'Bardzo – bardziej – najbardziej. «Удобнее, чем» здесь – bardziej pasuje niż.',
        'Bardzo, bardziej, najbardziej. “Suits me better than” is bardziej mi pasuje niż.',
      ]
    ),
    harder(
      tiles(
        [
          'Трудно найти время, которое подходит и начальнику, и собаке.',
          'It’s hard to find a time that works for both my boss and my dog.',
        ],
        [
          'Trudno znaleźć godzinę, która pasuje i szefowi, i psu.',
          'Trudno znaleźć godzinę, która pasuje i psu, i szefowi.',
          'Trudno znaleźć godzinę, która i szefowi, i psu pasuje.',
          'Trudno znaleźć godzinę, która i psu, i szefowi pasuje.',
          'Trudno znaleźć godzinę, która i szefowi pasuje, i psu.',
          'Trudno znaleźć godzinę, która i psu pasuje, i szefowi.',
          'Trudno znaleźć godzinę, która pasuje szefowi i psu.',
          'Trudno znaleźć godzinę, która pasuje psu i szefowi.',
          'Trudno znaleźć godzinę, która szefowi i psu pasuje.',
          'Trudno znaleźć godzinę, która psu i szefowi pasuje.',
          'Trudno znaleźć godzinę, która szefowi pasuje i psu.',
          'Trudno znaleźć godzinę, która psu pasuje i szefowi.',
          'Godzinę, która pasuje i szefowi, i psu, trudno znaleźć.',
          'Godzinę, która pasuje i psu, i szefowi, trudno znaleźć.',
          'Godzinę, która pasuje szefowi i psu, trudno znaleźć.',
          'Godzinę, która pasuje psu i szefowi, trudno znaleźć.',
        ],
        'którą szefa psa',
        [
          'Подходит кому? У слова pies форма необычная.',
          'Works for whom? The dative of pies is irregular.',
        ],
        [
          'Кому? – szefowi, но psu, а не psowi. Подходит что? – godzina, поэтому która, а не którą.',
          'Both are in the dative: szefowi, but psu, not psowi. Godzina is what suits them, so it’s która, not którą.',
        ]
      )
    ),
  ],
  // 3. Dać radę: to manage
  [
    easier(
      meaning(
        'Co myśli Dzejson?',
        { lines: [['dzejson', 'Jeszcze raz! Wierzę, że dasz radę! Sztanga też!']] },
        'dasz radę',
        ['Że czas odpocząć.', 'Że na pewno ci się uda.', 'Że dostanie dobrą radę.'],
        1,
        ['Штанга тяжёлая. Зачем он это кричит?', 'The barbell is heavy. Why is he shouting this?'],
        [
          'Dasz radę! – «У тебя получится!» Так подбадривают человека под штангой, а совет, rada, тут ни при чём.',
          'Dasz radę! is “You can do it!”, just the thing to shout at someone under a barbell. It has nothing to do with advice, rada.',
        ]
      )
    ),
    meaning(
      'Co zamierza pracownik?',
      { context: 'Zebranie potrwa pięć godzin? Ja dam radę, mam poduszkę.' },
      'dam radę',
      ['Doradzić szefowi.', 'Wyjść przed końcem.', 'Przespać zebranie.'],
      2,
      ['Зачем на собрании подушка?', 'Why bring a pillow to a meeting?'],
      [
        'Dam radę – «справлюсь», «выдержу». С подушкой и пять часов пролетят незаметно.',
        'Dam radę is “I’ll manage” or “I’ll survive it”. With a pillow, five hours just fly by.',
      ]
    ),
    harder(
      meaning(
        'Jaki jest plan?',
        {
          context:
            'Goście już w windzie, a w zlewie góra naczyń! Damy radę, wystarczy zamknąć drzwi do kuchni.',
        },
        'damy radę',
        ['Ukryć bałagan.', 'Szybko pozmywać.', 'Nie wpuścić gości.'],
        0,
        ['Что можно успеть, пока едет лифт?', 'What can you do while the lift is on its way up?'],
        [
          'Damy radę – «справимся», но мыть посуду никто не будет. Wystarczy zamknąć drzwi – «достаточно закрыть дверь», и гости ничего не увидят.',
          'Damy radę is “we’ll manage”, but nobody’s doing the dishes. Wystarczy zamknąć drzwi: “we only have to shut the door”, and the guests won’t see a thing.',
        ]
      )
    ),
  ],
  // 4. Radę or rady
  [
    easier(
      tiles(
        ['Сможешь починить этот принтер?', 'Do you think you can fix this printer?'],
        [
          'Dasz radę naprawić tę drukarkę?',
          'Dasz radę tę drukarkę naprawić?',
          'Tę drukarkę dasz radę naprawić?',
          'Naprawić tę drukarkę dasz radę?',
          'Tę drukarkę naprawić dasz radę?',
        ],
        'rady tej drukarki',
        ['Отрицания нет. Какой нужен падеж?', 'There’s no nie. Which case do you need?'],
        [
          'Без nie – винительный падеж: radę, tę drukarkę. О принтерах, правда, чаще говорят: nie dam rady naprawić tej drukarki, а это уже родительный.',
          'Without nie it’s the accusative: radę, tę drukarkę. With printers, though, you mostly hear nie dam rady naprawić tej drukarki, and that’s the genitive.',
        ]
      )
    ),
    tiles(
      ['Дольше не выдержу, иду спать.', 'I can’t keep going any longer, I’m off to bed.'],
      [
        'Dłużej nie dam rady, idę spać.',
        'Nie dam rady dłużej, idę spać.',
        'Nie dam dłużej rady, idę spać.',
        'Dłużej rady nie dam, idę spać.',
        'Idę spać, dłużej nie dam rady.',
        'Idę spać, nie dam rady dłużej.',
        'Idę spać, nie dam dłużej rady.',
        'Idę spać, dłużej rady nie dam.',
      ],
      'radę dłuższy śpię',
      ['Dam radę, а с отрицанием?', 'It’s dam radę. And with nie?'],
      [
        'Nie dam rady – не только «не смогу прийти», но и «сил больше нет». Dłużej – «дольше», от слова długo.',
        'Nie dam rady isn’t only “I can’t make it”. With dłużej, “longer”, it means you’ve run out of steam.',
      ]
    ),
    harder(
      tiles(
        [
          'Не плачь, мы успеем это склеить, пока мама не вернулась с работы.',
          'Don’t cry, we’ll manage to glue it back together before Mum gets home from work.',
        ],
        [
          'Nie płacz, damy radę to skleić, zanim mama wróci z pracy.',
          'Nie płacz, damy radę skleić to, zanim mama wróci z pracy.',
          'Nie płacz, to damy radę skleić, zanim mama wróci z pracy.',
          'Nie płacz, skleić to damy radę, zanim mama wróci z pracy.',
          'Nie płacz, damy radę to skleić, zanim wróci mama z pracy.',
          'Nie płacz, damy radę to skleić, zanim mama z pracy wróci.',
          'Nie płacz, damy radę to skleić, zanim wróci z pracy mama.',
          'Nie płacz, damy radę to skleić, zanim z pracy wróci mama.',
          'Nie płacz, damy radę to skleić, zanim z pracy mama wróci.',
          'Nie płacz, zanim mama wróci z pracy, damy radę to skleić.',
          'Nie płacz, zanim wróci mama z pracy, damy radę to skleić.',
          'Nie płacz, zanim mama z pracy wróci, damy radę to skleić.',
          'Nie płacz, zanim mama wróci z pracy, damy radę skleić to.',
          'Nie płacz, zanim mama wróci z pracy, to damy radę skleić.',
          'Damy radę to skleić, zanim mama wróci z pracy, nie płacz.',
        ],
        'rady praca wrócić',
        [
          'Мама ещё не дома. Какое нужно время глагола?',
          'Mum isn’t home yet. Which tense do you need?',
        ],
        [
          'По-русски «пока мама не вернулась», а по-польски без «не» и в будущем времени: zanim mama wróci.',
          'Zanim is “before”. Unlike English, Polish uses the future after it: zanim mama wróci.',
        ]
      )
    ),
  ],
  // 5. Mieć okienko in sentences
  [
    easier(
      tiles(
        ['Когда у тебя ближайшее окно?', 'When’s your next free slot?'],
        [
          'Kiedy masz najbliższe okienko?',
          'Najbliższe okienko kiedy masz?',
          'Najbliższe okienko masz kiedy?',
          'Kiedy najbliższe okienko masz?',
        ],
        'najbliższy najbliższa okienku',
        ['Okienko – средний род.', 'Okienko is neuter.'],
        [
          'Okienko среднего рода, поэтому najbliższe. Сравни: najbliższy termin, najbliższa środa.',
          'Okienko is neuter, so it’s najbliższe. Compare najbliższy termin and najbliższa środa.',
        ]
      )
    ),
    tiles(
      ['Позвоните, пожалуйста, если найдётся окошко.', 'Please call if a slot turns up.'],
      [
        'Proszę zadzwonić, jeśli znajdzie się okienko.',
        'Proszę zadzwonić, jeśli się znajdzie okienko.',
        'Proszę zadzwonić, jeśli okienko się znajdzie.',
        'Proszę zadzwonić, jeśli się okienko znajdzie.',
        'Jeśli znajdzie się okienko, proszę zadzwonić.',
        'Jeśli się znajdzie okienko, proszę zadzwonić.',
        'Jeśli okienko się znajdzie, proszę zadzwonić.',
        'Jeśli się okienko znajdzie, proszę zadzwonić.',
      ],
      'okienka znaleźć zadzwoni',
      ['Вежливая просьба: proszę + инфинитив.', 'A polite request: proszę plus an infinitive.'],
      [
        'Znajdzie się – «найдётся», только się пишется отдельно и может стоять и перед глаголом: jeśli się znajdzie.',
        'Znajdzie się is “turns up”. Się isn’t glued to its verb, so jeśli się znajdzie works too.',
      ]
    ),
    harder(
      tiles(
        [
          'У меня ни одного окна, даже коту приходится записываться за неделю.',
          'I haven’t got a single free slot. Even the cat has to book a week ahead.',
        ],
        [
          'Nie mam ani jednego okienka, nawet kot musi się umawiać tydzień wcześniej.',
          'Nie mam ani jednego okienka, nawet kot musi umawiać się tydzień wcześniej.',
          'Nie mam ani jednego okienka, nawet kot się musi umawiać tydzień wcześniej.',
          'Nie mam ani jednego okienka, nawet kot się musi tydzień wcześniej umawiać.',
          'Nie mam ani jednego okienka, nawet kot musi się tydzień wcześniej umawiać.',
          'Nie mam ani jednego okienka, nawet kot musi tydzień wcześniej się umawiać.',
          'Nie mam ani jednego okienka, nawet kot tydzień wcześniej musi się umawiać.',
          'Nie mam ani jednego okienka, tydzień wcześniej musi się umawiać nawet kot.',
          'Ani jednego okienka nie mam, nawet kot musi się umawiać tydzień wcześniej.',
          'Ani jednego okienka nie mam, nawet kot musi umawiać się tydzień wcześniej.',
          'Ani jednego okienka nie mam, nawet kot musi się tydzień wcześniej umawiać.',
          'Nawet kot musi się umawiać tydzień wcześniej, nie mam ani jednego okienka.',
          'Nawet kot musi umawiać się tydzień wcześniej, nie mam ani jednego okienka.',
          'Nawet kot musi się tydzień wcześniej umawiać, nie mam ani jednego okienka.',
        ],
        'okienko jedno kotu',
        [
          'Nie mam чего? А кот по-польски здесь не в дательном падеже.',
          'Nie mam takes the genitive, and the cat is the subject.',
        ],
        [
          'Nie mam чего? – ani jednego okienka. По-русски «коту приходится», а по-польски kot musi.',
          'After nie mam it’s the genitive: ani jednego okienka. Umawiać się is to make an appointment: with a doctor, a hairdresser or your own humans.',
        ]
      )
    ),
  ],
  // 6. Making sense of who is free and when
  [
    easier(
      scene(
        'O ile wcześniej Szarlotka chce przyjść?',
        {
          lines: [
            ['karolina', 'O piątej zaczynamy, ale pomożesz mi wcześniej?'],
            ['szarlotka', 'Piąta mi pasuje! Będę już o trzeciej!'],
          ],
        },
        ['O godzinę.', 'O dwie godziny.', 'O trzy godziny.'],
        1,
        ['Сравни два времени.', 'Compare the two times.'],
        [
          'Встреча в пять, а она будет już o trzeciej – на два часа раньше. На то она и Шарлотка.',
          'They’re meeting at five, and she’ll be there już o trzeciej, two hours early. That’s Szarlotka for you.',
        ]
      )
    ),
    scene(
      'Która godzina odbioru paczki wchodzi w grę?',
      {
        lines: [
          ['karolina', 'Chcę wpaść po paczkę o piątej. Co napisał sąsiad?'],
          [
            'teodor',
            'Paczka jest u mnie. Wracam najwcześniej o szóstej, a o dziewiątej już śpię. Sąsiad',
          ],
        ],
      },
      ['Siódma wieczorem.', 'Piąta po południu.', 'Dziesiąta wieczorem.'],
      0,
      [
        'Исключи и слишком раннее, и слишком позднее время.',
        'Rule out both the early and the late visit.',
      ],
      [
        'Najwcześniej o szóstej исключает пять, а o dziewiątej już śpię исключает десять. Из предложенных вариантов остаётся попробовать в семь.',
        'Najwcześniej o szóstej rules out five. O dziewiątej już śpię rules out ten, leaving seven as the only time worth trying.',
      ]
    ),
    harder(
      scene(
        'Czy pan Rudek przyjdzie we wtorek?',
        {
          lines: [
            ['teodor', 'Panie Rudku, a może we wtorek zamiast w poniedziałek?'],
            [
              'rudek',
              'Wtorek pasowałby mi idealnie, gdyby nie to, że we wtorki odpoczywam po poniedziałku.',
            ],
          ],
        },
        ['Tak, ma wtedy mnóstwo czasu.', 'Nie, woli poniedziałek.', 'Nie, chce wtedy odpocząć.'],
        2,
        ['Gdyby nie всё меняет.', 'Gdyby nie changes everything.'],
        [
          'Pasowałby idealnie, gdyby nie to, że… – «идеально подошёл бы, если бы не…». Это вежливый отказ: по вторникам Рудек отдыхает от понедельника.',
          'Pasowałby idealnie, gdyby nie to, że… is “it would be perfect if it weren’t for…”. A polite no: Rudek spends Tuesdays recovering from Monday.',
        ]
      )
    ),
  ],
  // 7. Najwcześniej: at the earliest
  [
    easier(
      meaning(
        'Kiedy będzie obiad?',
        {
          lines: [['teodor', 'Obiad będzie najwcześniej wieczorem. Jeszcze mierzę marchewki!']],
        },
        'najwcześniej',
        ['Nie przed wieczorem.', 'Jeszcze przed wieczorem.', 'Już za kilka minut.'],
        0,
        [
          'Он ещё измеряет морковь. Скоро ли обед?',
          'He’s still measuring carrots. Will lunch be soon?',
        ],
        [
          'Najwcześniej wieczorem – вечером или ещё позже. С такой любовью к точности – скорее позже.',
          'Najwcześniej wieczorem: in the evening or even later. With a cook this precise, probably later.',
        ]
      )
    ),
    meaning(
      'Co to znaczy dla pacjenta?',
      { context: 'Wyniki badań będą najwcześniej w piątek.' },
      'najwcześniej',
      [
        'Musi przyjść w piątek rano.',
        'Po piątku będzie za późno.',
        'W czwartek nie warto dzwonić.',
      ],
      2,
      ['Могут ли анализы быть готовы в среду?', 'Could the results be ready on Wednesday?'],
      [
        'Раньше пятницы ничего не будет, а позже – возможно. Последний срок назвали бы словом najpóźniej.',
        'Nothing will be ready before Friday, and it may take longer. A deadline would be najpóźniej.',
      ]
    ),
    harder(
      meaning(
        'Kiedy kierowcy pojadą nowym mostem?',
        {
          listen:
            'Nowy most otworzą najwcześniej jesienią. Obiecali, że pojedziemy nim na wakacje. Nie sprecyzowali tylko, na które.',
          actor: 'professor',
        },
        'najwcześniej',
        ['Jeszcze przed wakacjami.', 'Na pewno nie tego lata.', 'Najpóźniej jesienią.'],
        1,
        ['Сравни обещание с новым сроком.', 'Compare the promise with the new date.'],
        [
          'Najwcześniej jesienią – не раньше осени, так что лето пройдёт без моста. А к какому отпуску его обещали, никто не уточнил.',
          'Najwcześniej jesienią: not before autumn, so no bridge this summer. Nobody said which holidays they had in mind.',
        ]
      )
    ),
  ],
  // 8. Najwcześniej in sentences
  [
    easier(
      tiles(
        ['Клубника будет не раньше мая.', 'There won’t be any strawberries before May.'],
        [
          'Truskawki będą najwcześniej w maju.',
          'Truskawki najwcześniej będą w maju.',
          'Truskawki będą w maju najwcześniej.',
          'Truskawki najwcześniej w maju będą.',
          'Truskawki w maju najwcześniej będą.',
          'Najwcześniej truskawki będą w maju.',
          'Najwcześniej w maju będą truskawki.',
          'Najwcześniej w maju truskawki będą.',
          'W maju najwcześniej będą truskawki.',
          'W maju najwcześniej truskawki będą.',
          'Najwcześniej będą truskawki w maju.',
          'Będą truskawki najwcześniej w maju.',
        ],
        'będzie maj wcześnie',
        ['Truskawki – множественное число.', 'Truskawki is plural.'],
        [
          'Клубника – она, а truskawki – они, поэтому będą. Najwcześniej w maju: в мае или позже.',
          'Truskawki is plural, hence będą. Najwcześniej w maju: in May or later.',
        ]
      )
    ),
    tiles(
      [
        'Сантехник будет самое раннее послезавтра, купи второе ведро!',
        'The plumber will be here the day after tomorrow at the earliest. Buy a second bucket!',
      ],
      [
        'Hydraulik będzie najwcześniej pojutrze, kup drugie wiadro!',
        'Hydraulik najwcześniej będzie pojutrze, kup drugie wiadro!',
        'Hydraulik będzie pojutrze najwcześniej, kup drugie wiadro!',
        'Hydraulik najwcześniej pojutrze będzie, kup drugie wiadro!',
        'Hydraulik pojutrze najwcześniej będzie, kup drugie wiadro!',
        'Najwcześniej pojutrze będzie hydraulik, kup drugie wiadro!',
        'Najwcześniej pojutrze hydraulik będzie, kup drugie wiadro!',
        'Najwcześniej hydraulik będzie pojutrze, kup drugie wiadro!',
        'Pojutrze najwcześniej będzie hydraulik, kup drugie wiadro!',
        'Pojutrze najwcześniej hydraulik będzie, kup drugie wiadro!',
        'Kup drugie wiadro, hydraulik będzie najwcześniej pojutrze!',
        'Kup drugie wiadro, hydraulik najwcześniej będzie pojutrze!',
        'Kup drugie wiadro, hydraulik będzie pojutrze najwcześniej!',
        'Kup drugie wiadro, hydraulik najwcześniej pojutrze będzie!',
        'Kup drugie wiadro, najwcześniej pojutrze będzie hydraulik!',
        'Kup drugie wiadro, najwcześniej hydraulik będzie pojutrze!',
      ],
      'jutro wcześnie wiadra',
      ['Jutro – завтра. А послезавтра?', 'Jutro is tomorrow. And the day after?'],
      [
        'Jutro – завтра, pojutrze – послезавтра. А с najwcześniej может выйти и позже, так что пригодится и третье ведро.',
        'Jutro is tomorrow, pojutrze the day after. With najwcześniej it could be later still, so a third bucket won’t hurt.',
      ]
    ),
    harder(
      tiles(
        [
          'С таким кредитом мы отдохнём не раньше пенсии, да и то только по выходным.',
          'With a loan like this, we won’t get a rest before retirement, and even then only at weekends.',
        ],
        [
          'Z takim kredytem odpoczniemy najwcześniej na emeryturze, i to tylko w weekendy.',
          'Z takim kredytem najwcześniej odpoczniemy na emeryturze, i to tylko w weekendy.',
          'Z takim kredytem najwcześniej na emeryturze odpoczniemy, i to tylko w weekendy.',
          'Z takim kredytem odpoczniemy na emeryturze najwcześniej, i to tylko w weekendy.',
          'Z takim kredytem na emeryturze najwcześniej odpoczniemy, i to tylko w weekendy.',
          'Odpoczniemy z takim kredytem najwcześniej na emeryturze, i to tylko w weekendy.',
          'Odpoczniemy z takim kredytem na emeryturze najwcześniej, i to tylko w weekendy.',
          'Odpoczniemy najwcześniej na emeryturze z takim kredytem, i to tylko w weekendy.',
          'Najwcześniej odpoczniemy z takim kredytem na emeryturze, i to tylko w weekendy.',
          'Najwcześniej z takim kredytem odpoczniemy na emeryturze, i to tylko w weekendy.',
          'Najwcześniej na emeryturze odpoczniemy z takim kredytem, i to tylko w weekendy.',
          'Z takim kredytem odpoczniemy najwcześniej na emeryturze, i tylko w weekendy.',
          'Z takim kredytem najwcześniej odpoczniemy na emeryturze, i tylko w weekendy.',
        ],
        'taki emeryturę weekendów',
        ['На пенсии: какой падеж после na?', 'In retirement: which case comes after na?'],
        [
          'Где? – na emeryturze, местный падеж. I to tylko – «да и то только»: так добавляют горькую подробность.',
          'Where? Na emeryturze, in the locative. I to tylko is “and even then only”, and it adds a bitter detail.',
        ]
      )
    ),
  ],
  // 9. Who it suits: the dative of pronouns
  [
    easier(
      gap(
        'Sobota ___ pasuje. Przyjdziemy całą rodziną!',
        ['nas', 'my', 'nam'],
        2,
        [
          'Придёт вся семья. А подходит кому?',
          'The whole family is coming. So who does it work for?',
        ],
        [
          'Pasuje кому? – nam, дательный падеж. Nas отвечает на вопрос «кого?»: zaprosili nas.',
          'Pasuje takes the dative: nam. Nas is a direct object: zaprosili nas, “they’ve invited us”.',
        ]
      )
    ),
    gap(
      'Panie prezesie, czy podwyżka od stycznia ___ pasuje?',
      ['pan', 'panu', 'pana'],
      1,
      ['Вежливо к мужчине: подходит кому?', 'Polite, to a man: works for whom?'],
      [
        'Pasuje кому? – panu. К женщине было бы pani: czy podwyżka pani pasuje? Спросить всегда можно.',
        'Pasuje takes the dative: panu. To a woman it would be pani: czy podwyżka pani pasuje? No harm in asking.',
      ]
    ),
    harder(
      gap(
        'Szukamy piekarza, ___ pasuje praca w nocy i który nie zje wszystkich pączków.',
        ['któremu', 'który', 'którego'],
        0,
        ['Смотри на глагол сразу после пропуска.', 'Look at the verb right after the gap.'],
        [
          'Работа подходит кому? – któremu. А во второй части пекарь – подлежащее: который не съест, który nie zje.',
          'The work suits him, and pasuje needs the dative: któremu. In the second part he’s the subject: który nie zje, “who won’t eat”.',
        ]
      )
    ),
  ],
  // 10. Wcisnąć: to squeeze in
  [
    easier(
      meaning(
        'Co chce zrobić kierowca?',
        { context: 'Ciasny parking, ale się wcisnę!' },
        'wcisnę',
        ['Pojechać dalej.', 'Zaparkować tutaj.', 'Nacisnąć klakson.'],
        1,
        ['Места мало. Что меняет слово ale?', 'It’s a tight spot. What does ale change?'],
        [
          'Wcisnę się – «втиснусь»: на парковку, в трамвай, в чужое расписание. А вот wcisnę guzik – «нажму на кнопку».',
          'Wcisnę się is “I’ll squeeze in”: into a parking space, a tram or someone’s diary. Wcisnę guzik, though, is “I’ll press the button”.',
        ]
      )
    ),
    meaning(
      'Co planuje przewodnik?',
      { context: 'Przewodnik chce wcisnąć w jeden dzień zamek, katedrę i trzy muzea.' },
      'wcisnąć',
      [
        'Zwiedzić wszystko w pośpiechu.',
        'Podzielić program na kilka dni.',
        'Usunąć muzea z programu.',
      ],
      0,
      ['Сколько всего и за какое время?', 'How much is there to see, and in how much time?'],
      [
        'Wcisnąć w jeden dzień – втиснуть в один день то, на что нужно три. Обувь лучше взять удобную.',
        'Wcisnąć w jeden dzień: to squeeze into one day what really takes three. Wear comfortable shoes.',
      ]
    ),
    harder(
      meaning(
        'Co Karolina proponuje słuchaczowi?',
        {
          listen:
            'Między wiadomościami a pogodą mam trzydzieści sekund. Jeśli się pan streści, wcisnę pana na antenę.',
          actor: 'karolina',
        },
        'wcisnę',
        ['Rozmowę zaraz po pogodzie.', 'Czytanie prognozy pogody.', 'Krótką rozmowę na żywo.'],
        2,
        ['Сколько у неё времени?', 'How much time has she got?'],
        [
          'Wcisnę pana na antenę – «втисну вас в эфир», но всего на полминуты. Streścić się – сказать коротко.',
          'Wcisnę pana na antenę: “I’ll squeeze you in on air”, for just half a minute. Streścić się is to keep it short.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  akcie: ['акте', 'act'],
  badań: ['анализов', 'tests'],
  będą: ['будут', 'will be'],
  bufecie: ['буфете', 'canteen'],
  'całą rodziną': ['всей семьёй', 'with the whole family'],
  ciasny: ['тесная', 'cramped'],
  'damy radę': ['справимся', 'we’ll manage'],
  drugim: ['втором', 'second'],
  'gdyby nie to': ['если бы не то', 'if it weren’t for the fact'],
  goście: ['гости', 'the guests'],
  góra: ['гора', 'a mountain'],
  'ja dam radę': ['я справлюсь', 'I’ll manage'],
  jesienią: ['осенью', 'in autumn'],
  jeśli: ['если', 'if'],
  katedrę: ['собор', 'a cathedral'],
  kierowca: ['водитель', 'the driver'],
  kierowcy: ['водители', 'drivers'],
  klienta: ['клиента', 'a customer'],
  które: ['какие, которые', 'which'],
  kuchni: ['кухню', 'the kitchen'],
  marchewki: ['морковки', 'the carrots'],
  menu: ['меню', 'the menu'],
  'mi idealnie': ['мне идеально', 'me perfectly'],
  mierzę: ['измеряю', 'I’m measuring'],
  most: ['мост', 'bridge'],
  muzea: ['музея', 'museums'],
  'na antenę': ['в эфир', 'on air'],
  'na co': ['на что', 'about what'],
  'na pamięć': ['наизусть', 'by heart'],
  naczyń: ['посуды', 'dishes'],
  narzeka: ['жалуется', 'is complaining'],
  'nowym mostem': ['по новому мосту', 'over the new bridge'],
  obiecali: ['обещали', 'they promised'],
  odbioru: ['получения', 'collection'],
  odebrać: ['забрать', 'to collect'],
  odpoczywam: ['отдыхаю', 'I rest'],
  odwołał: ['отменил', 'cancelled'],
  okienka: ['окошки, свободное время', 'free slots'],
  ostatniego: ['последнего', 'last'],
  pacjenta: ['пациента', 'the patient'],
  paczka: ['посылка', 'the parcel'],
  paczkę: ['посылку', 'the parcel'],
  'pani doktor': ['врач', 'the doctor'],
  'panie prezesie': ['господин директор', 'sir'],
  parking: ['парковка', 'car park'],
  pasowałby: ['подошёл бы', 'would suit'],
  pączków: ['пончиков', 'doughnuts'],
  piąta: ['пять (часов)', 'five (o’clock)'],
  piekarza: ['пекаря', 'a baker'],
  pięć: ['пять', 'five'],
  plan: ['план', 'plan'],
  planuje: ['планирует', 'is planning'],
  poduszkę: ['подушка', 'a pillow'],
  podwyżka: ['повышение зарплаты', 'a pay rise'],
  pogodą: ['погодой', 'the weather'],
  pojadą: ['поедут', 'will drive'],
  'pojedziemy nim': ['поедем по нему', 'we’ll drive over it'],
  poniedziałku: ['понедельника', 'Monday'],
  potrwa: ['продлится', 'will last'],
  praca: ['работа', 'work'],
  pracownik: ['сотрудник', 'the employee'],
  przewodnik: ['экскурсовод', 'the guide'],
  przyjdziemy: ['придём', 'we’ll come'],
  recepcjonistka: ['администратор', 'the receptionist'],
  sekund: ['секунд', 'seconds'],
  'się pan streści': ['вы скажете коротко', 'you keep it short'],
  'się wcisnę': ['втиснусь', 'I’ll squeeze in'],
  słuchaczowi: ['слушателю', 'the listener'],
  sprecyzowali: ['уточнили', 'they specified'],
  student: ['студент', 'the student'],
  stycznia: ['января', 'January'],
  sztanga: ['штанга', 'the barbell'],
  szukamy: ['ищем', 'we’re looking for'],
  trzydzieści: ['тридцать', 'thirty'],
  'u mnie': ['у меня', 'at my place'],
  wakacje: ['каникулы, отпуск', 'holidays'],
  'wchodzi w grę': ['подходит, возможно', 'is an option'],
  'we wtorki': ['по вторникам', 'on Tuesdays'],
  wiadomościami: ['новостями', 'the news'],
  wierzę: ['верю', 'I believe'],
  windzie: ['лифте', 'the lift'],
  wszystkich: ['всех', 'all'],
  wyniki: ['результаты', 'the results'],
  wystarczy: ['достаточно', 'it’s enough to'],
  zamierza: ['собирается сделать', 'is planning to do'],
  zamknąć: ['закрыть', 'to close'],
  zje: ['съест', 'will eat'],
  zlewie: ['раковине', 'the sink'],
  znam: ['знаю', 'I know'],
  zrobi: ['сделает', 'will do'],
  'że dasz radę': ['что у тебя получится', 'that you can do it'],
};
