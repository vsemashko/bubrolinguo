import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, scene, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Przełożyć: it will happen, but at another time
  [
    easier(
      meaning(
        'Co proponuje Karolina?',
        { lines: [['karolina', 'Pada! Przełóżmy piknik na niedzielę.']] },
        'przełóżmy',
        ['Zjeść pod parasolem.', 'Spotkać się w inny dzień.', 'Zrezygnować z pikniku.'],
        1,
        [
          'Каролина смотрит на небо, а потом в календарь.',
          'Karolina looks at the sky, and then at her calendar.',
        ],
        [
          'Przełóżmy na niedzielę – «давай перенесём на воскресенье»: пикник будет, просто позже. Отменить совсем – odwołać.',
          'Przełóżmy na niedzielę: “let’s move it to Sunday”. The picnic is still on, just later. To call it off altogether would be odwołać.',
        ]
      )
    ),
    meaning(
      'Co czeka ucznia w weekend?',
      { context: 'Sprawdzian przełożyli z piątku na poniedziałek. I po weekendzie!' },
      'przełożyli',
      ['Nauka do sprawdzianu.', 'Pisanie sprawdzianu.', 'Odpoczynek po sprawdzianie.'],
      0,
      [
        'I po weekendzie! – это вздох, а не крик радости.',
        'I po weekendzie! is a sigh, not a cheer.',
      ],
      [
        'Контрольную перенесли с пятницы на понедельник, значит, готовиться придётся в выходные. I po weekendzie! – «плакали мои выходные».',
        'The test has moved from Friday to Monday, so the weekend will be spent revising. I po weekendzie! is “there goes the weekend”.',
      ]
    ),
    harder(
      meaning(
        'Jaki jest problem?',
        {
          context:
            'Cukiernicy już przełożyli tort kremem, a narzeczeni właśnie przełożyli wesele na wiosnę.',
        },
        'przełożyli',
        [
          'Tort będzie gotowy dopiero wiosną.',
          'Wesele odbyło się bez tortu.',
          'Tort nie doczeka wesela.',
        ],
        2,
        [
          'На другое время перенесли только одно из двух.',
          'Only one of the two things has been moved to another time.',
        ],
        [
          'Przełożyć tort kremem – прослоить торт кремом, а przełożyć wesele na wiosnę – перенести свадьбу на весну. Торт столько не проживёт.',
          'Przełożyć tort kremem is to fill a cake with cream, and przełożyć wesele na wiosnę is to move a wedding to spring. The cake won’t last that long.',
        ]
      )
    ),
  ],
  // 2. Przełożyć z… na… in sentences
  [
    easier(
      tiles(
        ['Рождество перенесли на октябрь?', 'Have they moved Christmas to October?'],
        [
          'Czy święta przełożyli na październik?',
          'Czy przełożyli święta na październik?',
          'Czy święta na październik przełożyli?',
          'Czy przełożyli na październik święta?',
          'Czy na październik przełożyli święta?',
          'Czy na październik święta przełożyli?',
          'Święta przełożyli na październik?',
          'Przełożyli święta na październik?',
          'Święta na październik przełożyli?',
          'Przełożyli na październik święta?',
          'Na październik przełożyli święta?',
          'Na październik święta przełożyli?',
        ],
        'świąt października',
        [
          'В магазинах уже ёлки и Санты. Рождество по-польски – слово во множественном числе.',
          'The shops are full of Santas already. The Polish word for Christmas is plural.',
        ],
        [
          'Przełożyć na październik: после na – винительный падеж. Święta без уточнений – обычно Рождество, и в магазинах оно начинается осенью.',
          'Przełożyć na październik: na takes the accusative. Święta on its own usually means Christmas, which starts in autumn if you ask the shops.',
        ]
      )
    ),
    tiles(
      [
        'Товарищ сержант, можно перенести подъём с пяти на шесть?',
        'Sergeant, can the wake-up call be moved from five to six?',
      ],
      [
        'Panie sierżancie, da się przełożyć pobudkę z piątej na szóstą?',
        'Panie sierżancie, da się pobudkę przełożyć z piątej na szóstą?',
        'Panie sierżancie, pobudkę da się przełożyć z piątej na szóstą?',
        'Panie sierżancie, da się przełożyć z piątej na szóstą pobudkę?',
        'Panie sierżancie, da się pobudkę z piątej przełożyć na szóstą?',
        'Panie sierżancie, da się pobudkę z piątej na szóstą przełożyć?',
        'Panie sierżancie, da się z piątej na szóstą przełożyć pobudkę?',
        'Panie sierżancie, pobudkę z piątej da się przełożyć na szóstą?',
        'Panie sierżancie, pobudkę z piątej na szóstą da się przełożyć?',
        'Panie sierżancie, da się przełożyć pobudkę na szóstą z piątej?',
        'Panie sierżancie, pobudkę da się z piątej przełożyć na szóstą?',
        'Panie sierżancie, z piątej na szóstą da się przełożyć pobudkę?',
        'Da się przełożyć pobudkę z piątej na szóstą, panie sierżancie?',
        'Da się pobudkę przełożyć z piątej na szóstą, panie sierżancie?',
        'Da się przełożyć z piątej na szóstą pobudkę, panie sierżancie?',
        'Da się pobudkę z piątej przełożyć na szóstą, panie sierżancie?',
        'Da się pobudkę z piątej na szóstą przełożyć, panie sierżancie?',
        'Pobudkę da się przełożyć z piątej na szóstą, panie sierżancie?',
        'Pobudkę z piątej da się przełożyć na szóstą, panie sierżancie?',
        'Pobudkę z piątej na szóstą da się przełożyć, panie sierżancie?',
        'Da się, panie sierżancie, przełożyć pobudkę z piątej na szóstą?',
        'Pobudkę, panie sierżancie, da się przełożyć z piątej na szóstą?',
        'Panie sierżancie, pobudkę się da przełożyć z piątej na szóstą?',
        'Pobudkę się da przełożyć z piątej na szóstą, panie sierżancie?',
        'Sierżancie, da się przełożyć pobudkę z piątej na szóstą?',
        'Da się przełożyć pobudkę z piątej na szóstą, sierżancie?',
      ],
      'pobudka szóstej sierżant',
      [
        'Часы – порядковые числительные: с «пятой» на «шестую».',
        'Polish hours are ordinals: from the fifth to the sixth.',
      ],
      [
        'Z piątej – родительный падеж, na szóstą – винительный. Ответ сержанта в учебник не вошёл.',
        'Z piątej is genitive, na szóstą is accusative. The sergeant’s reply isn’t fit to print.',
      ]
    ),
    harder(
      tiles(
        [
          'Учения пожарных перенесли с субботы на воскресенье, потому что вечеринка затянулась.',
          'The firefighters’ drill has been moved from Saturday to Sunday because the party ran over.',
        ],
        [
          'Ćwiczenia strażaków przełożyli z soboty na niedzielę, bo zabawa się przedłużyła.',
          'Ćwiczenia strażaków przełożyli z soboty na niedzielę, bo zabawa przedłużyła się.',
          'Ćwiczenia strażaków przełożyli z soboty na niedzielę, bo przedłużyła się zabawa.',
          'Ćwiczenia strażaków przełożyli z soboty na niedzielę, bo się zabawa przedłużyła.',
          'Ćwiczenia strażaków przełożyli z soboty na niedzielę, bo się przedłużyła zabawa.',
          'Przełożyli ćwiczenia strażaków z soboty na niedzielę, bo zabawa się przedłużyła.',
          'Przełożyli ćwiczenia strażaków z soboty na niedzielę, bo zabawa przedłużyła się.',
          'Przełożyli ćwiczenia strażaków z soboty na niedzielę, bo przedłużyła się zabawa.',
          'Przełożyli ćwiczenia strażaków z soboty na niedzielę, bo się zabawa przedłużyła.',
          'Przełożyli ćwiczenia strażaków z soboty na niedzielę, bo się przedłużyła zabawa.',
          'Ćwiczenia strażaków z soboty przełożyli na niedzielę, bo zabawa się przedłużyła.',
          'Ćwiczenia strażaków z soboty przełożyli na niedzielę, bo zabawa przedłużyła się.',
          'Ćwiczenia strażaków z soboty przełożyli na niedzielę, bo przedłużyła się zabawa.',
          'Ćwiczenia strażaków z soboty przełożyli na niedzielę, bo się zabawa przedłużyła.',
          'Ćwiczenia strażaków z soboty na niedzielę przełożyli, bo zabawa się przedłużyła.',
          'Ćwiczenia strażaków z soboty na niedzielę przełożyli, bo przedłużyła się zabawa.',
          'Ćwiczenia strażaków przełożyli na niedzielę z soboty, bo zabawa się przedłużyła.',
          'Przełożyli ćwiczenia strażaków na niedzielę z soboty, bo zabawa się przedłużyła.',
          'Przełożyli z soboty na niedzielę ćwiczenia strażaków, bo zabawa się przedłużyła.',
          'Przełożyli z soboty na niedzielę ćwiczenia strażaków, bo zabawa przedłużyła się.',
          'Przełożyli z soboty na niedzielę ćwiczenia strażaków, bo przedłużyła się zabawa.',
          'Z soboty na niedzielę przełożyli ćwiczenia strażaków, bo zabawa się przedłużyła.',
          'Z soboty na niedzielę przełożyli ćwiczenia strażaków, bo zabawa przedłużyła się.',
          'Z soboty na niedzielę przełożyli ćwiczenia strażaków, bo przedłużyła się zabawa.',
          'Z soboty przełożyli ćwiczenia strażaków na niedzielę, bo zabawa się przedłużyła.',
          'Z soboty przełożyli ćwiczenia strażaków na niedzielę, bo przedłużyła się zabawa.',
          'Z soboty ćwiczenia strażaków przełożyli na niedzielę, bo zabawa się przedłużyła.',
          'Przełożyli z soboty ćwiczenia strażaków na niedzielę, bo zabawa się przedłużyła.',
        ],
        'przedłużyli sobotę niedziela',
        [
          'Перенести или продлить? Przełożyć и przedłużyć легко спутать.',
          'To move or to extend? Przełożyć and przedłużyć are easy to mix up.',
        ],
        [
          'Przełożyli – перенесли, przedłużyła się – затянулась. Zabawa в пожарной части – классика польской деревни.',
          'Przełożyli is “they moved it”, and przedłużyła się is “it ran over”. In a Polish village, people go dancing at the fire station.',
        ]
      )
    ),
  ],
  // 3. Odwołać: it will not happen at all
  [
    easier(
      meaning(
        'Co będzie z treningiem?',
        { lines: [['dzejson', 'Trener odwołał trening. Hurra! To znaczy… jaka szkoda!']] },
        'odwołał',
        ['Będzie bez trenera.', 'Będzie dzień później.', 'Nie będzie go wcale.'],
        2,
        [
          'Джейсон одновременно рад и огорчён. А новый день тренер назвал?',
          'Dzejson is thrilled and heartbroken at the same time. But did the coach name another day?',
        ],
        [
          'Odwołał – отменил, тренировки не будет. Если бы тренер назвал другой день, было бы przełożył. Джейсон, конечно, безутешен.',
          'Odwołał: he called it off. If he’d picked another day, it would be przełożył. Dzejson is devastated, of course.',
        ]
      )
    ),
    meaning(
      'Co poszło nie tak?',
      {
        context: 'Imprezę integracyjną trzeba było odwołać, bo wszyscy pokłócili się o menu.',
      },
      'odwołać',
      [
        'Zespół pokłócił się jeszcze przed imprezą.',
        'Zespół pokłócił się dopiero na imprezie.',
        'Na imprezie nie było nic do jedzenia.',
      ],
      0,
      ['А корпоратив вообще состоялся?', 'Did the party take place at all?'],
      [
        'Odwołać – отменить: корпоратива не было вовсе. Поссориться коллектив успел ещё на стадии меню.',
        'Odwołać is to call off, so there was no party at all. The team never got past the menu.',
      ]
    ),
    harder(
      meaning(
        'Co w tym zabawnego?',
        {
          context:
            'Organizatorzy odwołali dzisiejszy pokaz słynnego jasnowidza z powodu nieprzewidzianych okoliczności.',
        },
        'odwołali',
        [
          'Jasnowidz wystąpi dopiero jutro.',
          'Jasnowidz się tego nie spodziewał.',
          'Jasnowidz pomylił się na scenie.',
        ],
        1,
        ['Чем ясновидящий зарабатывает на жизнь?', 'What does a clairvoyant do for a living?'],
        [
          'Odwołali – отменили: выступления не будет ни сегодня, ни завтра. А непредвиденные обстоятельства ясновидящему вообще-то полагается предвидеть.',
          'Odwołali: they called it off, so there’s no show today or tomorrow. And a clairvoyant really ought to foresee the unforeseen.',
        ]
      )
    ),
  ],
  // 4. Przesunąć o: by how much
  [
    easier(
      tiles(
        [
          'Обед сдвинули на два часа, я умираю!',
          'They’ve pushed lunch back by two hours. I’m dying here!',
        ],
        [
          'Obiad przesunęli o dwie godziny, umieram!',
          'Przesunęli obiad o dwie godziny, umieram!',
          'Przesunęli o dwie godziny obiad, umieram!',
          'O dwie godziny przesunęli obiad, umieram!',
          'Obiad o dwie godziny przesunęli, umieram!',
          'O dwie godziny obiad przesunęli, umieram!',
          'Umieram, obiad przesunęli o dwie godziny!',
          'Umieram, przesunęli obiad o dwie godziny!',
          'Umieram, przesunęli o dwie godziny obiad!',
          'Umieram, o dwie godziny przesunęli obiad!',
          'Umieram, obiad o dwie godziny przesunęli!',
          'Umieram, o dwie godziny obiad przesunęli!',
        ],
        'na dwa godzin',
        ['Godzina – женского рода: dwa или dwie?', 'Godzina is feminine: dwa or dwie?'],
        [
          'Сдвинуть на два часа – przesunąć o dwie godziny, без na. Голодному это кажется вечностью.',
          'By two hours is o dwie godziny, without na. On an empty stomach, that’s an eternity.',
        ]
      )
    ),
    tiles(
      [
        'Рассвет нельзя сдвинуть даже на минуту!',
        'You can’t move the sunrise, not even by a minute!',
      ],
      [
        'Wschodu słońca nie da się przesunąć nawet o minutę!',
        'Nie da się przesunąć wschodu słońca nawet o minutę!',
        'Nie da się wschodu słońca przesunąć nawet o minutę!',
        'Wschodu słońca nawet o minutę nie da się przesunąć!',
        'Nawet o minutę nie da się przesunąć wschodu słońca!',
        'Nawet o minutę wschodu słońca nie da się przesunąć!',
        'Nawet o minutę nie da się wschodu słońca przesunąć!',
        'Nie da się nawet o minutę przesunąć wschodu słońca!',
        'Nie da się nawet o minutę wschodu słońca przesunąć!',
        'Nie da się przesunąć nawet o minutę wschodu słońca!',
        'Nie da się wschodu słońca nawet o minutę przesunąć!',
        'Wschodu słońca nie da się nawet o minutę przesunąć!',
        'Wschodu słońca się nie da przesunąć nawet o minutę!',
        'Wschodu słońca się nie da nawet o minutę przesunąć!',
        'Wschodu słońca nawet o minutę się nie da przesunąć!',
        'Nawet o minutę się nie da przesunąć wschodu słońca!',
        'Wschodu słońca przesunąć nie da się nawet o minutę!',
        'Wschodu słońca przesunąć się nie da nawet o minutę!',
        'Przesunąć wschodu słońca nie da się nawet o minutę!',
        'Przesunąć wschodu słońca się nie da nawet o minutę!',
        'Nawet o minutę wschodu słońca się nie da przesunąć!',
        'Wschodu słońca nawet o minutę przesunąć się nie da!',
        'Wschodu słońca nawet o minutę przesunąć nie da się!',
        'Wschodu słońca przesunąć nawet o minutę się nie da!',
        'Nawet o minutę wschodu słońca przesunąć się nie da!',
        'Wschodu słońca przesunąć nawet o minutę nie da się!',
        'Nawet o minutę wschodu słońca przesunąć nie da się!',
      ],
      'wschodem słońcu minucie',
      [
        'Nie da się сдвинуть чего? Нужен родительный падеж.',
        'After nie, the sunrise goes into the genitive.',
      ],
      [
        'При отрицании нужен родительный: wschodu słońca nie da się przesunąć. Nawet o minutę – «даже на минуту»: солнце засонь не ждёт.',
        'A negative puts the object in the genitive: wschodu słońca nie da się przesunąć. Nawet o minutę adds “not even by a minute”: the sun waits for nobody.',
      ]
    ),
    harder(
      tiles(
        [
          'Отправление сдвинули ещё на час, а бутерброды в дорогу уже съедены.',
          'They’ve pushed the departure back by another hour, and the sandwiches for the journey have already been eaten.',
        ],
        [
          'Odjazd przesunęli o kolejną godzinę, a kanapki na drogę już zjedzone.',
          'Odjazd przesunęli o kolejną godzinę, a kanapki na drogę zjedzone już.',
          'Przesunęli odjazd o kolejną godzinę, a kanapki na drogę już zjedzone.',
          'Przesunęli odjazd o kolejną godzinę, a kanapki na drogę zjedzone już.',
          'Przesunęli o kolejną godzinę odjazd, a kanapki na drogę już zjedzone.',
          'O kolejną godzinę przesunęli odjazd, a kanapki na drogę już zjedzone.',
          'Odjazd o kolejną godzinę przesunęli, a kanapki na drogę już zjedzone.',
          'O kolejną godzinę odjazd przesunęli, a kanapki na drogę już zjedzone.',
          'Kanapki na drogę już zjedzone, a odjazd przesunęli o kolejną godzinę.',
          'Kanapki na drogę już zjedzone, a przesunęli odjazd o kolejną godzinę.',
        ],
        'kolejna godziny zjedzeni',
        [
          '«Ещё на час» – дословно «на очередной час».',
          '“Another” is an adjective here, so it has to agree with “hour”.',
        ],
        [
          'O kolejną godzinę – ещё на час, и уже не в первый раз. Бутерброды – zjedzone, а zjedzeni сказали бы о съеденных мужчинах.',
          'O kolejną godzinę: by yet another hour. Sandwiches are zjedzone, while zjedzeni would mean that some men had been eaten.',
        ]
      )
    ),
  ],
  // 5. Coś mi wypadło: something has come up
  [
    easier(
      meaning(
        'Dlaczego Karolina prosi o pomoc?',
        {
          lines: [
            ['karolina', 'Coś mi wypadło. Nakarmisz mojego kota?'],
            ['dzejson', 'Jasne, tylko o której zwykle dostaje kolację?'],
          ],
        },
        'coś mi wypadło',
        [
          'Zabrakło jej karmy dla kota.',
          'Nagle ma coś do załatwienia.',
          'Nie wie, o której kot zwykle je.',
        ],
        1,
        [
          'Отдели просьбу Каролины от вопроса Джейсона.',
          'Separate Karolina’s request from Dzejson’s question.',
        ],
        [
          'Coś mi wypadło значит «возникло срочное дело». А о времени ужина спрашивает Джейсон, который согласился покормить кота.',
          'Coś mi wypadło means “something came up”. Dzejson asks about dinner time after agreeing to feed the cat.',
        ]
      )
    ),
    meaning(
      'Dlaczego dyrygenta nie ma na scenie?',
      {
        lines: [
          ['dzejson', 'Jak tam koncert? Wszystko idzie zgodnie z planem?'],
          [
            'karolina',
            'Dyrygentowi coś wypadło, więc orkiestra gra dziś bez niego. Nikt nie zauważył.',
          ],
        ],
      },
      'coś wypadło',
      ['Ma pilną sprawę.', 'Zgubił gdzieś batutę.', 'Gra z inną orkiestrą.'],
      0,
      [
        'Что-то случилось с вещами дирижёра или с его планами?',
        'Did something happen to the conductor’s things, or to his plans?',
      ],
      [
        'Dyrygentowi coś wypadło значит «у дирижёра возникло срочное дело». Чьи планы изменились, показывает дательный падеж в словах dyrygentowi, mi, nam.',
        'Dyrygentowi coś wypadło means “something came up for the conductor”. The dative shows whose plans changed, as in dyrygentowi, mi or nam.',
      ]
    ),
    harder(
      meaning(
        'Co się stało u Teodora?',
        {
          lines: [
            ['karolina', 'Teodorze, znowu masz jakieś pilne spotkanie?'],
            [
              'teodor',
              'Nie przyjdę. Coś mi wypadło, i to dosłownie: szyba z okna. A mierzyłem trzy razy!',
            ],
          ],
        },
        'coś mi wypadło',
        ['Wypadło mu pilne spotkanie.', 'Sam wypadł przez okno.', 'Wypadła mu szyba.'],
        2,
        [
          'Dosłownie – «буквально». Это меняет дело.',
          'Dosłownie means “literally”. That changes things.',
        ],
        [
          'Обычно coś mi wypadło – срочное дело. Но здесь i to dosłownie, «причём буквально»: у Теодора и правда выпало стекло.',
          'Coś mi wypadło usually means something’s come up. But i to dosłownie is “and quite literally”: the pane has fallen out.',
        ]
      )
    ),
  ],
  // 6. Coś mi wypadło: the person is in the dative
  [
    easier(
      tiles(
        [
          'У них появились срочные дела, съедим их пиццу!',
          'Something’s come up for them. We’ll eat their pizza!',
        ],
        [
          'Coś im wypadło, zjemy ich pizzę!',
          'Coś im wypadło, ich pizzę zjemy!',
          'Im coś wypadło, zjemy ich pizzę!',
          'Im coś wypadło, ich pizzę zjemy!',
          'Wypadło im coś, zjemy ich pizzę!',
          'Coś wypadło im, zjemy ich pizzę!',
          'Zjemy ich pizzę, coś im wypadło!',
          'Zjemy ich pizzę, im coś wypadło!',
          'Ich pizzę zjemy, coś im wypadło!',
          'Ich pizzę zjemy, im coś wypadło!',
          'Im wypadło coś, zjemy ich pizzę!',
          'Wypadło im coś, ich pizzę zjemy!',
          'Zjemy ich pizzę, wypadło im coś!',
        ],
        'oni wypadł pizza',
        [
          'Дела у кого и пицца чья? Это два разных местоимения.',
          '“For them” and “their” are two different words here.',
        ],
        [
          'Wypadło кому? – im, дательный падеж, а пицца чья? – ich. Им дела, нам пицца, всё честно.',
          'Im is the dative of oni, and ich is “their”. They get the errand, we get the pizza: fair’s fair.',
        ]
      )
    ),
    tiles(
      [
        'У няни вдруг появились дела, так что я беру детей в офис.',
        'Something’s come up for the nanny, so I’m taking the kids to the office.',
      ],
      [
        'Niani coś wypadło, więc biorę dzieci do biura.',
        'Coś niani wypadło, więc biorę dzieci do biura.',
        'Coś wypadło niani, więc biorę dzieci do biura.',
        'Niani wypadło coś, więc biorę dzieci do biura.',
        'Niani coś wypadło, więc dzieci biorę do biura.',
        'Coś niani wypadło, więc dzieci biorę do biura.',
        'Coś wypadło niani, więc dzieci biorę do biura.',
        'Niani wypadło coś, więc dzieci biorę do biura.',
        'Niani coś wypadło, więc biorę do biura dzieci.',
        'Coś niani wypadło, więc biorę do biura dzieci.',
        'Coś wypadło niani, więc biorę do biura dzieci.',
        'Niani coś wypadło, więc do biura biorę dzieci.',
        'Coś niani wypadło, więc do biura biorę dzieci.',
        'Coś wypadło niani, więc do biura biorę dzieci.',
        'Niani coś wypadło, biorę więc dzieci do biura.',
        'Coś niani wypadło, biorę więc dzieci do biura.',
        'Coś wypadło niani, biorę więc dzieci do biura.',
        'Niani coś wypadło, dzieci więc biorę do biura.',
        'Wypadło coś niani, więc biorę dzieci do biura.',
        'Wypadło niani coś, więc biorę dzieci do biura.',
      ],
      'niania wypadł biurze',
      [
        'Няня – в дательном падеже и без предлога.',
        'Put the nanny in the dative, with no preposition.',
      ],
      [
        'Wypadło кому? – niani: это niania в дательном падеже. На совещании сегодня рисуют фломастерами.',
        'Wypadło takes the dative: niania, niani. Today’s minutes will be taken in crayon.',
      ]
    ),
    harder(
      tiles(
        [
          'Опять скажешь, что у тебя появились срочные дела, или придумаешь что-нибудь получше?',
          'Are you going to tell me something’s come up again, or will you come up with something better?',
        ],
        [
          'Znowu powiesz, że coś ci wypadło, czy wymyślisz coś lepszego?',
          'Znowu powiesz, że coś ci wypadło, czy coś lepszego wymyślisz?',
          'Znowu powiesz, że ci coś wypadło, czy wymyślisz coś lepszego?',
          'Znowu powiesz, że ci coś wypadło, czy coś lepszego wymyślisz?',
          'Znowu powiesz, że wypadło ci coś, czy wymyślisz coś lepszego?',
          'Znowu powiesz, że wypadło ci coś, czy coś lepszego wymyślisz?',
          'Powiesz znowu, że coś ci wypadło, czy wymyślisz coś lepszego?',
          'Powiesz znowu, że coś ci wypadło, czy coś lepszego wymyślisz?',
          'Powiesz znowu, że ci coś wypadło, czy wymyślisz coś lepszego?',
          'Powiesz znowu, że ci coś wypadło, czy coś lepszego wymyślisz?',
          'Powiesz, że znowu coś ci wypadło, czy wymyślisz coś lepszego?',
          'Powiesz, że znowu coś ci wypadło, czy coś lepszego wymyślisz?',
          'Powiesz, że znowu ci coś wypadło, czy wymyślisz coś lepszego?',
          'Powiesz, że coś ci znowu wypadło, czy wymyślisz coś lepszego?',
          'Powiesz, że coś ci znowu wypadło, czy coś lepszego wymyślisz?',
          'Powiesz, że coś znowu ci wypadło, czy wymyślisz coś lepszego?',
          'Powiesz, że znowu wypadło ci coś, czy wymyślisz coś lepszego?',
          'Wymyślisz coś lepszego czy znowu powiesz, że coś ci wypadło?',
          'Wymyślisz coś lepszego czy znowu powiesz, że ci coś wypadło?',
          'Wymyślisz coś lepszego czy znowu powiesz, że wypadło ci coś?',
          'Wymyślisz coś lepszego czy powiesz znowu, że coś ci wypadło?',
          'Wymyślisz coś lepszego czy powiesz, że znowu coś ci wypadło?',
          'Wymyślisz coś lepszego czy powiesz, że coś ci znowu wypadło?',
          'Coś lepszego wymyślisz czy znowu powiesz, że coś ci wypadło?',
          'Znowu powiesz, że coś wypadło, czy wymyślisz coś lepszego?',
          'Znowu powiesz, że coś wypadło, czy coś lepszego wymyślisz?',
          'Wymyślisz coś lepszego czy znowu powiesz, że coś wypadło?',
        ],
        'lepsze ciebie wymyślić',
        [
          'После coś прилагательное стоит в родительном падеже.',
          'After coś, the adjective goes into the genitive.',
        ],
        [
          'Coś lepszego – «что-то получше», как coś nowego и coś dobrego. А отговорка и правда поистрепалась.',
          'Coś lepszego, like coś nowego and coś dobrego: after coś the adjective is genitive. And yes, that excuse is wearing thin.',
        ]
      )
    ),
  ],
  // 7. Aktualny, nieaktualny: agreement and meaning
  [
    easier(
      gap(
        'Wyrzuć ten grafik sprzątania, jest ___. Na nowym jesteś tylko ty!',
        ['aktualny', 'nieaktualny', 'nieaktualna'],
        1,
        [
          'Почему график летит в корзину? И какого он рода?',
          'Why is the rota going in the bin? And what gender is grafik?',
        ],
        [
          'Grafik – мужского рода: nieaktualny, «уже не действует». Новый график обжалованию не подлежит.',
          'Grafik is masculine: nieaktualny, no longer valid. As for the new rota, there’s no right of appeal.',
        ]
      )
    ),
    gap(
      'Zmieniłem zdanie! Jeśli twoja propozycja małżeństwa jest jeszcze ___, to się zgadzam.',
      ['aktualnie', 'aktualne', 'aktualna'],
      2,
      [
        'Кто-то долго думал. А какого рода propozycja?',
        'Somebody took his time. And what gender is propozycja?',
      ],
      [
        'Propozycja – женского рода: aktualna, «в силе». Małżeństwa на форму не влияет, а aktualnie – это «в настоящее время».',
        'Propozycja is feminine: aktualna, still on. Małżeństwa doesn’t change that, and aktualnie is an adverb: “at present”.',
      ]
    ),
    harder(
      gap(
        'Hasło do Wi-Fi, które babcia wyhaftowała na poduszce, jest nadal ___, bo nie mamy serca go zmienić.',
        ['aktualne', 'aktualna', 'aktualny'],
        0,
        [
          'Что всё ещё действует: бабушка, подушка или что-то другое?',
          'What is it that still works: Grandma, the cushion or something else?',
        ],
        [
          'Hasło – среднего рода, хотя «пароль» и мужского: aktualne. Babcia и poduszka просто оказались ближе. А вышитый пароль – это навсегда.',
          'Hasło is neuter: aktualne. Babcia and poduszka just happen to stand closer. And an embroidered password is for life.',
        ]
      )
    ),
  ],
  // 8. Aktualne: is it still on?
  [
    easier(
      meaning(
        'O co pyta Szarlotka?',
        { lines: [['szarlotka', 'Narty aktualne? Siedzę już w kasku!']] },
        'aktualne',
        ['Czy na stoku jest śnieg.', 'Czy nadal jedziemy na narty.', 'Czy to najnowsze narty.'],
        1,
        [
          'Шарлотка уже в шлеме. Что ей важно узнать?',
          'Szarlotka’s got her helmet on already. What does she need to know?',
        ],
        [
          'Narty aktualne? – «Лыжи в силе?» Так коротко проверяют планы. Шарлотка, как всегда, готова раньше всех.',
          'Narty aktualne? is a quick “Are we still on for skiing?”. Aktualny never means “actual”. And Szarlotka, as ever, is ready before everyone else.',
        ]
      )
    ),
    meaning(
      'Co usłyszeli pracownicy?',
      {
        context:
          'Zapomnijcie o podwyżkach, temat jest już nieaktualny. Za to mamy owocowe czwartki!',
      },
      'nieaktualny',
      ['Że podwyżek nie będzie.', 'Że podwyżki będą w czwartek.', 'Że podwyżki już były.'],
      0,
      ['К этому разговору ещё вернутся?', 'Will they be coming back to the subject?'],
      [
        'Temat jest nieaktualny – вопрос закрыт, прибавки не будет. Owocowe czwartki, бесплатные фрукты по четвергам, – вечная шутка польских офисов.',
        'Temat jest nieaktualny: it’s off the table. Owocowe czwartki, free fruit on Thursdays, is a running joke in Polish offices.',
      ]
    ),
    harder(
      meaning(
        'Co kartka mówi o sobie?',
        {
          listen:
            'Na drzwiach dziekanatu wisi kartka: „Ta kartka jest nieaktualna”. Myślę nad nią od godziny.',
          actor: 'professor',
        },
        'nieaktualna',
        ['Że jest najnowsza.', 'Że wisi od godziny.', 'Że już nie obowiązuje.'],
        2,
        [
          'Одна маленькая приставка меняет всё.',
          'There’s a tiny prefix there that changes everything.',
        ],
        [
          'Nieaktualna – «уже не действует». Но если записка не действует, можно ли ей верить? Вот профессор и застрял.',
          'Nieaktualna: no longer valid. But if the note isn’t valid, can you believe what it says? No wonder he’s stuck.',
        ]
      )
    ),
  ],
  // 9. Inny termin: another date
  [
    easier(
      tiles(
        [
          'Есть другая дата, но в канун Нового года.',
          'There is another slot, but it’s on New Year’s Eve.',
        ],
        ['Jest inny termin, ale w sylwestra.', 'Inny termin jest, ale w sylwestra.'],
        'innego terminu sylwestrem',
        [
          'Канун Нового года поляки называют по имени святого.',
          'The Polish name for New Year’s Eve comes from a saint.',
        ],
        [
          'Sylwester – 31 декабря, день святого Сильвестра. Склоняется он как имя: w sylwestra.',
          'Sylwester, 31 December, is St Sylvester’s day, and it declines like a man’s name: w sylwestra. Do bring a party hat.',
        ]
      )
    ),
    tiles(
      [
        'Переезд в пятницу тринадцатого отпадает. Другую дату, пожалуйста!',
        'Moving house on Friday the thirteenth is out of the question. Another date, please!',
      ],
      [
        'Przeprowadzka w piątek trzynastego odpada, poproszę inny termin!',
        'Przeprowadzka w piątek trzynastego odpada, inny termin poproszę!',
        'W piątek trzynastego przeprowadzka odpada, poproszę inny termin!',
        'W piątek trzynastego przeprowadzka odpada, inny termin poproszę!',
        'W piątek trzynastego odpada przeprowadzka, poproszę inny termin!',
        'W piątek trzynastego odpada przeprowadzka, inny termin poproszę!',
        'Odpada przeprowadzka w piątek trzynastego, poproszę inny termin!',
        'Odpada przeprowadzka w piątek trzynastego, inny termin poproszę!',
        'Przeprowadzka odpada w piątek trzynastego, poproszę inny termin!',
        'Przeprowadzka odpada w piątek trzynastego, inny termin poproszę!',
        'Przeprowadzka trzynastego w piątek odpada, poproszę inny termin!',
        'Przeprowadzka trzynastego w piątek odpada, inny termin poproszę!',
        'Poproszę inny termin, przeprowadzka w piątek trzynastego odpada!',
        'Poproszę inny termin, w piątek trzynastego przeprowadzka odpada!',
        'Poproszę inny termin, odpada przeprowadzka w piątek trzynastego!',
        'Inny termin poproszę, przeprowadzka w piątek trzynastego odpada!',
        'Inny termin poproszę, w piątek trzynastego przeprowadzka odpada!',
      ],
      'innego piątku trzynasty',
      ['Число стоит в том же падеже, что и в русском.', 'Think “Friday of the thirteenth”.'],
      [
        'Число в дате – в родительном падеже: piątek trzynastego. Odpada – «отпадает», коротко и без споров.',
        'The number in a date is genitive: piątek trzynastego. Odpada is a short, firm “that’s out”.',
      ]
    ),
    harder(
      tiles(
        [
          'Могу предложить другую дату, но к тому времени колено само перестанет болеть.',
          'I can offer you another date, but by then your knee will have stopped hurting by itself.',
        ],
        [
          'Mogę zaproponować inny termin, ale do tego czasu kolano samo przestanie boleć.',
          'Mogę zaproponować inny termin, ale kolano do tego czasu samo przestanie boleć.',
          'Mogę zaproponować inny termin, ale kolano samo do tego czasu przestanie boleć.',
          'Mogę zaproponować inny termin, ale kolano samo przestanie boleć do tego czasu.',
          'Mogę zaproponować inny termin, ale kolano samo przestanie do tego czasu boleć.',
          'Mogę zaproponować inny termin, ale do tego czasu kolano przestanie boleć samo.',
          'Mogę zaproponować inny termin, ale do tego czasu kolano przestanie samo boleć.',
          'Mogę zaproponować inny termin, ale kolano do tego czasu przestanie boleć samo.',
          'Mogę zaproponować inny termin, ale kolano do tego czasu przestanie samo boleć.',
          'Mogę zaproponować inny termin, ale kolano przestanie boleć samo do tego czasu.',
          'Mogę zaproponować inny termin, ale kolano przestanie do tego czasu samo boleć.',
          'Mogę zaproponować inny termin, ale kolano przestanie do tego czasu boleć samo.',
          'Inny termin mogę zaproponować, ale do tego czasu kolano samo przestanie boleć.',
          'Inny termin mogę zaproponować, ale do tego czasu kolano przestanie boleć samo.',
          'Inny termin mogę zaproponować, ale kolano do tego czasu samo przestanie boleć.',
          'Inny termin mogę zaproponować, ale kolano samo do tego czasu przestanie boleć.',
          'Inny termin mogę zaproponować, ale kolano samo przestanie boleć do tego czasu.',
          'Mogę inny termin zaproponować, ale do tego czasu kolano samo przestanie boleć.',
          'Mogę inny termin zaproponować, ale do tego czasu kolano przestanie boleć samo.',
          'Mogę inny termin zaproponować, ale kolano do tego czasu samo przestanie boleć.',
          'Mogę inny termin zaproponować, ale kolano samo przestanie boleć do tego czasu.',
          'Zaproponować inny termin mogę, ale do tego czasu kolano samo przestanie boleć.',
          'Zaproponować inny termin mogę, ale kolano do tego czasu samo przestanie boleć.',
          'Zaproponować mogę inny termin, ale do tego czasu kolano samo przestanie boleć.',
        ],
        'czas sami przestać',
        ['«К тому времени» – do и родительный падеж.', '“By then” is do plus the genitive.'],
        [
          'Do tego czasu – к тому времени, а samo среднего рода, как kolano. Очередь к врачу иногда лечит не хуже врача.',
          'Do tego czasu is “by then”, and samo is neuter, like kolano. Never underestimate the healing power of a waiting list.',
        ]
      )
    ),
  ],
  // 10. What is left of the plan
  [
    easier(
      scene(
        'Kiedy pan Rudek nie chce przyjść?',
        { lines: [['rudek', 'We wtorek nie mogę, w środę nie chcę. Zostaje czwartek.']] },
        ['We wtorek.', 'W czwartek.', 'W środę.'],
        2,
        ['Различи nie mogę и nie chcę.', 'Distinguish nie mogę from nie chcę.'],
        [
          'We wtorek nie mogę значит «во вторник не могу», а w środę nie chcę значит «в среду не хочу». Для встречи остаётся четверг.',
          'We wtorek nie mogę means “I can’t on Tuesday”. W środę nie chcę means “I don’t want to on Wednesday”. That leaves Thursday for the meeting.',
        ]
      )
    ),
    scene(
      'Co z ciepłą wodą?',
      {
        context:
          'Ciepła woda miała wrócić w poniedziałek, potem w środę. Teraz administracja pisze krótko: „Wkrótce”.',
      },
      [
        'Nie podano nowej daty.',
        'Wróciła zgodnie z planem w środę.',
        'Wróci w najbliższy poniedziałek.',
      ],
      0,
      [
        'Miała wrócić – «должна была вернуться». И как, вернулась?',
        'Miała wrócić is “was supposed to be back”. And is it?',
      ],
      [
        'Оба срока прошли, а wkrótce – «скоро», и даты в этом слове нет. Полотенце пока можно убрать.',
        'Both dates have come and gone, and wkrótce, “soon”, isn’t a date. You can put your towel away for now.',
      ]
    ),
    harder(
      scene(
        'Ile lat naprawdę ma Bociana?',
        {
          listen:
            'Zapraszam na moje trzydzieste urodziny! Zaproszenie jest aktualne już od dwunastu lat.',
          actor: 'bociana',
        },
        ['Dokładnie trzydzieści.', 'Ponad czterdzieści.', 'Jeszcze nie trzydzieści.'],
        1,
        ['А сколько лет самому приглашению?', 'And how old is the invitation itself?'],
        [
          'Aktualne już od dwunastu lat – «в силе уже двенадцать лет»: тридцать ей исполнилось давно. Но кто же считает.',
          'Aktualne już od dwunastu lat: valid for twelve years now, so she turned thirty long ago. Not that anyone’s counting.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  administracja: ['управляющая компания', 'the building management'],
  'bez niego': ['без него', 'without him'],
  'ciepła woda': ['горячая вода', 'hot water'],
  'ciepłą wodą': ['горячей водой', 'the hot water'],
  'co w tym zabawnego': ['что в этом смешного', 'what’s funny about it'],
  cukiernicy: ['кондитеры', 'the cake makers'],
  dostaje: ['получает', 'get'],
  drzwiach: ['дверях', 'the door'],
  dyrygenta: ['дирижёра', 'the conductor'],
  dyrygentowi: ['дирижёру', 'for the conductor'],
  dziekanatu: ['деканата', 'the dean’s office'],
  dzisiejszy: ['сегодняшний', 'today’s'],
  grafik: ['график', 'the rota'],
  'hasło do wi-fi': ['пароль от вайфая', 'the Wi-Fi password'],
  hurra: ['ура', 'hooray'],
  'i po weekendzie': ['вот тебе и выходные', 'there goes the weekend'],
  'i to dosłownie': ['причём буквально', 'and quite literally'],
  'ile lat': ['сколько лет', 'how old'],
  'imprezę integracyjną': ['корпоратив', 'the team-building party'],
  jakieś: ['примерно, какие-то', 'about, some'],
  jasnowidza: ['ясновидящего', 'clairvoyant’s'],
  jeśli: ['если', 'if'],
  'kartka jest nieaktualna': ['записка уже не действует', 'the note is no longer valid'],
  kasku: ['шлеме', 'my helmet'],
  kota: ['кота', 'cat'],
  kremem: ['кремом', 'with cream'],
  'które babcia wyhaftowała': ['который бабушка вышила', 'that Grandma embroidered'],
  'miała wrócić': ['должна была вернуться', 'was supposed to be back'],
  mierzyłem: ['я мерил', 'I measured'],
  mojego: ['моего', 'my'],
  'mówi o sobie': ['говорит о себе', 'says about itself'],
  myślę: ['думаю', 'I’ve been thinking'],
  'nad nią': ['над ней', 'about it'],
  nadal: ['по-прежнему', 'still'],
  nakarmisz: ['покормишь', 'will you feed'],
  nakryć: ['накрыть на стол', 'to lay the table'],
  narty: ['лыжи', 'skiing'],
  narzeczeni: ['жених и невеста', 'the engaged couple'],
  'nie mamy serca': ['у нас рука не поднимается', 'we haven’t the heart'],
  nieprzewidzianych: ['непредвиденных', 'unforeseen'],
  nowym: ['новом', 'the new one'],
  'o menu': ['из-за меню', 'over the menu'],
  'o pomoc': ['о помощи', 'for help'],
  'od dwunastu lat': ['двенадцать лет', 'for twelve years'],
  odwołał: ['отменил', 'cancelled'],
  okna: ['окна', 'the window'],
  okoliczności: ['обстоятельств', 'circumstances'],
  organizatorzy: ['организаторы', 'the organisers'],
  orkiestra: ['оркестр', 'the orchestra'],
  'owocowe czwartki': ['фруктовые четверги', 'free-fruit Thursdays'],
  piątku: ['пятницы', 'Friday'],
  piknik: ['пикник', 'the picnic'],
  pilne: ['срочно, срочное', 'urgent'],
  'pisze krótko': ['пишет коротко', 'just writes'],
  poduszce: ['подушке', 'a cushion'],
  podwyżkach: ['повышении зарплаты', 'pay rises'],
  pokaz: ['выступление', 'show'],
  'pokłócili się': ['поссорились', 'fell out'],
  pracownicy: ['сотрудники', 'the staff'],
  'propozycja małżeństwa': ['предложение руки и сердца', 'marriage proposal'],
  'przełożyli tort kremem': ['прослоили торт кремом', 'filled the cake with cream'],
  razy: ['раза', 'times'],
  sąsiadka: ['соседка', 'the neighbour'],
  scenie: ['сцене', 'stage'],
  'się zgadzam': ['я согласен', 'I accept'],
  słynnego: ['знаменитого', 'famous'],
  sprawdzian: ['контрольная', 'the test at school'],
  sprzątania: ['уборки', 'cleaning'],
  szyba: ['стекло', 'the pane'],
  'temat jest już nieaktualny': ['вопрос закрыт', 'it’s off the table'],
  'to znaczy… jaka szkoda': ['то есть… как жаль', 'I mean… what a pity'],
  trener: ['тренер', 'the coach'],
  treningiem: ['тренировкой', 'the training session'],
  'trzeba było': ['пришлось', 'we had to'],
  trzydzieste: ['тридцатый', 'thirtieth'],
  twoja: ['твоё, твоя', 'your'],
  ucznia: ['ученика', 'the pupil'],
  'ulubione pierogi': ['любимые вареники', 'favourite dumplings'],
  usłyszeli: ['услышали', 'heard'],
  wesele: ['свадьбу', 'the wedding'],
  wiosnę: ['весну', 'spring'],
  wisi: ['висит', 'is hanging'],
  wkrótce: ['скоро', 'soon'],
  wyrzuć: ['выбрось', 'throw away'],
  zapomnijcie: ['забудьте', 'forget'],
  zauważył: ['заметил', 'noticed'],
  'zgodnie z planem': ['по плану', 'according to plan'],
  'zmieniłem zdanie': ['я передумал', 'I’ve changed my mind'],
  zostaje: ['остаётся', 'that leaves'],
};
