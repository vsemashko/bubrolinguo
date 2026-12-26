import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, sort, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Odwołać: what gets cancelled, and who does it
  [
    easier(
      tiles(
        ['Отмените тревогу, это всего лишь тосты!', 'Please cancel the alarm, it’s only toast!'],
        [
          'Proszę odwołać alarm, to tylko tosty!',
          'Proszę alarm odwołać, to tylko tosty!',
          'Alarm proszę odwołać, to tylko tosty!',
          'To tylko tosty, proszę odwołać alarm!',
          'To tylko tosty, proszę alarm odwołać!',
          'To tylko tosty, alarm proszę odwołać!',
          'Odwołać alarm, to tylko tosty!',
          'To tylko tosty, odwołać alarm!',
        ],
        'odwołał alarmu tostów',
        [
          'Кухня в дыму, пожарные в пути. После proszę нужен инфинитив.',
          'The kitchen’s full of smoke, and the fire brigade’s on its way. Proszę takes an infinitive.',
        ],
        [
          'Odwołać можно не только встречу: odwołać alarm – «дать отбой».',
          'You can odwołać more than meetings: odwołać alarm is to give the all-clear.',
        ]
      )
    ),
    tiles(
      [
        'Мэр отменил завтрашний фейерверк, собаки говорят спасибо.',
        'The mayor has cancelled tomorrow’s fireworks. The dogs say thank you.',
      ],
      [
        'Burmistrz odwołał jutrzejsze fajerwerki, psy dziękują.',
        'Burmistrz jutrzejsze fajerwerki odwołał, psy dziękują.',
        'Jutrzejsze fajerwerki burmistrz odwołał, psy dziękują.',
        'Jutrzejsze fajerwerki odwołał burmistrz, psy dziękują.',
        'Odwołał burmistrz jutrzejsze fajerwerki, psy dziękują.',
        'Burmistrz odwołał jutrzejsze fajerwerki, dziękują psy.',
        'Jutrzejsze fajerwerki burmistrz odwołał, dziękują psy.',
        'Psy dziękują, burmistrz odwołał jutrzejsze fajerwerki.',
      ],
      'jutrzejszy fajerwerków odwołany',
      [
        'Кто-то под диваном вздохнул с облегчением. Фейерверк по-польски – во множественном числе.',
        'Somebody under the sofa is very relieved. Fireworks are plural in Polish too.',
      ],
      [
        'Fajerwerki – это «они», поэтому jutrzejsze. А jutrzejszy подошло бы концерту: jutrzejszy koncert.',
        'Fajerwerki is plural, so it’s jutrzejsze. Jutrzejszy is for one masculine thing: jutrzejszy koncert.',
      ]
    ),
    harder(
      tiles(
        [
          'Все паромы отменили, так что мы всю ночь играли в карты с капитаном.',
          'All the ferries were cancelled, so we played cards with the captain all night.',
        ],
        [
          'Wszystkie promy zostały odwołane, więc całą noc graliśmy w karty z kapitanem.',
          'Wszystkie promy zostały odwołane, więc całą noc graliśmy z kapitanem w karty.',
          'Wszystkie promy zostały odwołane, więc całą noc z kapitanem graliśmy w karty.',
          'Wszystkie promy zostały odwołane, więc graliśmy całą noc w karty z kapitanem.',
          'Wszystkie promy zostały odwołane, więc graliśmy całą noc z kapitanem w karty.',
          'Wszystkie promy zostały odwołane, więc graliśmy w karty z kapitanem całą noc.',
          'Wszystkie promy zostały odwołane, więc graliśmy w karty całą noc z kapitanem.',
          'Wszystkie promy zostały odwołane, więc graliśmy z kapitanem w karty całą noc.',
          'Wszystkie promy zostały odwołane, więc graliśmy z kapitanem całą noc w karty.',
          'Wszystkie promy zostały odwołane, więc z kapitanem całą noc graliśmy w karty.',
          'Wszystkie promy zostały odwołane, więc z kapitanem graliśmy całą noc w karty.',
          'Wszystkie promy zostały odwołane, więc z kapitanem graliśmy w karty całą noc.',
          'Wszystkie promy zostały odwołane, więc całą noc w karty graliśmy z kapitanem.',
          'Wszystkie promy zostały odwołane, graliśmy więc całą noc w karty z kapitanem.',
          'Wszystkie promy zostały odwołane, graliśmy więc w karty z kapitanem całą noc.',
          'Wszystkie promy zostały odwołane, graliśmy więc z kapitanem w karty całą noc.',
          'Wszystkie promy zostały odwołane, całą noc graliśmy więc w karty z kapitanem.',
          'Zostały odwołane wszystkie promy, więc całą noc graliśmy w karty z kapitanem.',
          'Zostały odwołane wszystkie promy, więc całą noc graliśmy z kapitanem w karty.',
          'Zostały odwołane wszystkie promy, więc graliśmy całą noc w karty z kapitanem.',
          'Odwołane zostały wszystkie promy, więc całą noc graliśmy w karty z kapitanem.',
          'Wszystkie promy odwołane, więc całą noc graliśmy w karty z kapitanem.',
          'Wszystkie promy odwołane, więc całą noc graliśmy z kapitanem w karty.',
          'Wszystkie promy odwołane, więc graliśmy całą noc w karty z kapitanem.',
          'Wszystkie promy odwołane, więc graliśmy w karty z kapitanem całą noc.',
        ],
        'odwołani całej kapitana',
        [
          'На море шторм. Паромов много, но они не мужчины: какая тогда форма?',
          'There’s a storm at sea. The ferries are plural, but they aren’t men. So which form is it?',
        ],
        [
          'Zostały odwołane – страдательная форма, а odwołani – это об уволенных министрах. «Всю ночь» – całą noc, без предлога.',
          'Zostały odwołane is the passive, while odwołani is for sacked ministers. “All night” is całą noc, with no preposition.',
        ]
      )
    ),
  ],
  // 2. Przełożyć z… na…: from when to when
  [
    easier(
      gap(
        'Jadłem czosnek. Przełóżmy randkę z piątku na ___.',
        ['niedziela', 'niedzielą', 'niedzielę'],
        2,
        [
          'За два дня чеснок точно выветрится. Na требует здесь винительного падежа.',
          'Two days should be enough for the garlic. Na takes the accusative here.',
        ],
        [
          'Z piątku – родительный падеж, na niedzielę – винительный. Форма та же, что во фразе w niedzielę.',
          'Z piątku is genitive and na niedzielę is accusative, the same form as in w niedzielę.',
        ]
      )
    ),
    gap(
      'Konkurs jedzenia pierogów ___ z poniedziałku na środę. Mistrz nie był głodny.',
      ['założyli', 'przełożyli', 'odwołali'],
      1,
      ['Будут ли в среду вареники?', 'Will there be any pierogi on Wednesday?'],
      [
        'Z poniedziałku na środę: новый день есть, значит, конкурс перенесли. Odwołali значило бы, что его не будет совсем.',
        'Z poniedziałku na środę gives a new day, so the contest has moved. Odwołali would mean no contest at all.',
      ]
    ),
    harder(
      gap(
        'Rozmowę z przełożonym ___ z wtorku na piątek, więc będę się denerwować o trzy dni dłużej.',
        ['przełożono', 'przełożona', 'przełożony'],
        0,
        [
          'Rozmowę – винительный падеж: с разговором что-то сделали, а кто, не сказано.',
          'Rozmowę is in the accusative: something’s been done to it, but we aren’t told who by.',
        ],
        [
          'Przełożono – «перенесли»: форма на -no не говорит, кто это сделал, и требует винительного падежа. А przełożony – «начальник», и переносить его бывает труднее.',
          'Przełożono is “they’ve moved it”: a form in -no doesn’t say who did it, and it takes the accusative. Przełożony is your boss, who isn’t so easily moved.',
        ]
      )
    ),
  ],
  // 3. Przesunąć o: by how much
  [
    easier(
      tiles(
        [
          'Теодор хочет сдвинуть ванную комнату на сантиметр.',
          'Teodor wants to move the bathroom by a centimetre.',
        ],
        [
          'Teodor chce przesunąć łazienkę o centymetr.',
          'Teodor chce łazienkę przesunąć o centymetr.',
          'Teodor łazienkę chce przesunąć o centymetr.',
          'Teodor chce przesunąć o centymetr łazienkę.',
          'Teodor chce o centymetr przesunąć łazienkę.',
          'Teodor chce łazienkę o centymetr przesunąć.',
          'Teodor o centymetr chce przesunąć łazienkę.',
          'Łazienkę Teodor chce przesunąć o centymetr.',
          'Łazienkę chce Teodor przesunąć o centymetr.',
          'O centymetr chce Teodor przesunąć łazienkę.',
          'O centymetr Teodor chce przesunąć łazienkę.',
        ],
        'łazienka na centymetra',
        [
          'Дом, между прочим, уже построен. Сдвинуть на сколько?',
          'The house is already built, by the way. Move it by how much?',
        ],
        [
          'Ванную и встречу по-польски двигают одинаково: przesunąć o centymetr, przesunąć o godzinę.',
          'Bathrooms and meetings move in the same way: przesunąć o centymetr, przesunąć o godzinę.',
        ]
      )
    ),
    tiles(
      [
        'Родители сдвинули полночь на три часа, и дети уже спят.',
        'The parents have moved midnight by three hours, and the kids are already asleep.',
      ],
      [
        'Rodzice przesunęli północ o trzy godziny i dzieci już śpią.',
        'Rodzice przesunęli północ o trzy godziny i dzieci śpią już.',
        'Rodzice przesunęli północ o trzy godziny i już dzieci śpią.',
        'Rodzice przesunęli o trzy godziny północ i dzieci już śpią.',
        'Rodzice o trzy godziny przesunęli północ i dzieci już śpią.',
        'Rodzice północ przesunęli o trzy godziny i dzieci już śpią.',
        'Północ rodzice przesunęli o trzy godziny i dzieci już śpią.',
        'Północ przesunęli rodzice o trzy godziny i dzieci już śpią.',
        'Przesunęli rodzice północ o trzy godziny i dzieci już śpią.',
      ],
      'na północy godzin',
      [
        'Тридцать первое декабря, девять вечера. Сдвинули на сколько?',
        'It’s nine o’clock on New Year’s Eve. Moved by how much?',
      ],
      [
        'O trzy godziny – на три часа, это разница. А o północy – «в полночь»: предлог тот же, падеж другой.',
        'O trzy godziny is “by three hours”. O północy would be “at midnight”: the same preposition, a different case.',
      ]
    ),
    harder(
      tiles(
        [
          'Надо перевести часы на час, только кто объяснит коровам, что завтрак будет позже?',
          'We need to change the clocks by an hour, but who’s going to explain to the cows that breakfast will be later?',
        ],
        [
          'Trzeba przesunąć zegarki o godzinę, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Trzeba przesunąć zegarki o godzinę, tylko kto krowom wytłumaczy, że śniadanie będzie później?',
          'Trzeba przesunąć zegarki o godzinę, tylko kto wytłumaczy krowom, że śniadanie później będzie?',
          'Trzeba przesunąć zegarki o godzinę, tylko kto wytłumaczy krowom, że później będzie śniadanie?',
          'Trzeba przesunąć zegarki o godzinę, tylko kto wytłumaczy krowom, że będzie później śniadanie?',
          'Trzeba przesunąć zegarki o godzinę, tylko kto krowom wytłumaczy, że później będzie śniadanie?',
          'Trzeba zegarki przesunąć o godzinę, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Trzeba zegarki przesunąć o godzinę, tylko kto krowom wytłumaczy, że śniadanie będzie później?',
          'Trzeba zegarki przesunąć o godzinę, tylko kto wytłumaczy krowom, że później będzie śniadanie?',
          'Trzeba przesunąć o godzinę zegarki, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Trzeba przesunąć o godzinę zegarki, tylko kto krowom wytłumaczy, że śniadanie będzie później?',
          'Trzeba przesunąć o godzinę zegarki, tylko kto wytłumaczy krowom, że później będzie śniadanie?',
          'Trzeba o godzinę przesunąć zegarki, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Trzeba o godzinę przesunąć zegarki, tylko kto krowom wytłumaczy, że śniadanie będzie później?',
          'Trzeba o godzinę przesunąć zegarki, tylko kto wytłumaczy krowom, że później będzie śniadanie?',
          'Zegarki trzeba przesunąć o godzinę, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Zegarki trzeba przesunąć o godzinę, tylko kto krowom wytłumaczy, że śniadanie będzie później?',
          'Zegarki trzeba przesunąć o godzinę, tylko kto wytłumaczy krowom, że później będzie śniadanie?',
          'Trzeba zegarki o godzinę przesunąć, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Zegarki trzeba o godzinę przesunąć, tylko kto wytłumaczy krowom, że śniadanie będzie później?',
          'Trzeba przesunąć zegarki o godzinę, tylko krowom kto wytłumaczy, że śniadanie będzie później?',
        ],
        'na krowami zegarków',
        [
          'Последнее воскресенье октября, фермеры ворчат. Объяснит кому?',
          'It’s the last Sunday in October, and the farmers are grumbling. Explain to whom?',
        ],
        [
          'У существительных дательный падеж множественного числа почти всегда на -om: krowom, dzieciom. Перевести часы – przesunąć или przestawić zegarki.',
          'In the dative plural, nouns almost always end in -om: krowom, dzieciom. To change the clocks is przesunąć or przestawić zegarki.',
        ]
      )
    ),
  ],
  // 4. Aktualny or not: read the message to the end
  [
    easier(
      scene(
        'Ile szczeniaków czeka jeszcze na nowy dom?',
        {
          lines: [
            ['rudek', 'Dzień dobry, czy ogłoszenie o szczeniakach jest aktualne?'],
            ['karolina', 'Z pięciu cztery mają już nowy dom. Kiedy może pan przyjechać?'],
          ],
        },
        ['Cała piątka.', 'Cztery z pięciu.', 'Tylko jeden.'],
        2,
        [
          'Сколько всего щенков и у скольких уже есть новый дом?',
          'How many puppies were there, and how many have homes?',
        ],
        [
          'Z pięciu cztery значит «из пяти четверо». Один щенок ещё ищет дом, поэтому объявление в силе, ogłoszenie jest aktualne.',
          'Z pięciu cztery means “four out of five”. One puppy still needs a home, so the advert is still current, ogłoszenie jest aktualne.',
        ]
      )
    ),
    scene(
      'Kto powinien odpisać?',
      {
        lines: [
          ['teodor', 'Mam jutro wolne. Czy muszę potwierdzić wizytę?'],
          [
            'rudek',
            'SMS od okulisty: „Przypominamy o jutrzejszej wizycie. Jeśli termin jest nieaktualny, prosimy odpisać. Dużymi literami”.',
          ],
        ],
      },
      [
        'Ten, kto przyjdzie na wizytę.',
        'Ten, kto nie może jutro przyjść.',
        'Ten, kto nie widzi małych liter.',
      ],
      1,
      ['О чём окулисту надо знать заранее?', 'What would the eye doctor need to know in advance?'],
      [
        'Termin nieaktualny – значит, приём не состоится. Кто придёт, может не отвечать, а крупные буквы – шутка окулиста.',
        'Nieaktualny means the appointment’s off, so you only reply if you can’t come. The big letters are the eye doctor’s little joke.',
      ]
    ),
    harder(
      scene(
        'Kiedy jest spotkanie?',
        {
          lines: [
            ['teodor', 'Na sobotę zapowiadają deszcz. Mam zmienić plany?'],
            [
              'rudek',
              'Wiadomość na grupie: „Jeśli do środy nikt się nie odezwie, piątek jest aktualny. Jeśli komuś nie pasuje, przekładamy na sobotę, chyba że będzie padać. Wtedy widzimy się za tydzień. Schemat w załączniku”. Jest czwartek. Nikt się nie odezwał.',
            ],
          ],
        },
        ['W piątek.', 'W sobotę.', 'Za tydzień.'],
        0,
        ['Сначала проверь, ответил ли кто-нибудь.', 'First check whether anybody replied.'],
        [
          'Odezwać się – дать о себе знать. Все промолчали, значит, piątek jest aktualny, а суббота и дождь ни при чём.',
          'Odezwać się is to get in touch. Nobody did, so piątek jest aktualny, and Saturday and the rain don’t matter.',
        ]
      )
    ),
  ],
  // 5. Odwołali: "they" cancelled it, whoever they are
  [
    easier(
      tiles(
        ['Ура, уроки отменили из-за снега!', 'Hooray, lessons are cancelled because of the snow!'],
        [
          'Hurra, odwołali lekcje przez śnieg!',
          'Hurra, przez śnieg odwołali lekcje!',
          'Hurra, lekcje odwołali przez śnieg!',
          'Hurra, odwołali przez śnieg lekcje!',
          'Hurra, przez śnieg lekcje odwołali!',
          'Hurra, lekcje przez śnieg odwołali!',
          'Odwołali lekcje przez śnieg, hurra!',
          'Przez śnieg odwołali lekcje, hurra!',
          'Lekcje odwołali przez śnieg, hurra!',
          'Odwołali przez śnieg lekcje, hurra!',
          'Przez śnieg lekcje odwołali, hurra!',
          'Lekcje przez śnieg odwołali, hurra!',
        ],
        'śniegu lekcji odwołać',
        [
          '«Из-за» и «через» по-польски – один и тот же предлог.',
          '“Because of” and “through” are the same preposition in Polish.',
        ],
        [
          'Przez требует винительного падежа, поэтому przez śnieg, а не śniegu. Осталось найти санки.',
          'Przez takes the accusative: przez śnieg. All you need now is a sledge.',
        ]
      )
    ),
    tiles(
      [
        'Экскурсию отменили или все проспали?',
        'Has the trip been cancelled, or has everyone overslept?',
      ],
      [
        'Odwołali wycieczkę czy wszyscy zaspali?',
        'Wycieczkę odwołali czy wszyscy zaspali?',
        'Odwołali wycieczkę czy zaspali wszyscy?',
        'Wycieczkę odwołali czy zaspali wszyscy?',
        'Wszyscy zaspali czy odwołali wycieczkę?',
        'Wszyscy zaspali czy wycieczkę odwołali?',
        'Zaspali wszyscy czy odwołali wycieczkę?',
        'Zaspali wszyscy czy wycieczkę odwołali?',
      ],
      'wycieczka zaspał odwołany',
      [
        'Шесть утра, автобус стоит, а рядом ни души.',
        'It’s six in the morning. The coach is here, and there isn’t a soul around.',
      ],
      [
        'В вопросе «или» – это czy: kawa czy herbata? Zaspać – проспать, не услышать будильник.',
        'In a question “or” is czy: kawa czy herbata? Zaspać is to sleep through your alarm.',
      ]
    ),
    harder(
      tiles(
        [
          'Маскарад отменили, когда я уже ехал в трамвае в костюме пингвина.',
          'They called off the fancy-dress party when I was already on the tram in a penguin costume.',
        ],
        [
          'Bal przebierańców odwołali, kiedy jechałem już tramwajem w stroju pingwina.',
          'Bal przebierańców odwołali, kiedy już jechałem tramwajem w stroju pingwina.',
          'Bal przebierańców odwołali, kiedy jechałem tramwajem już w stroju pingwina.',
          'Bal przebierańców odwołali, kiedy jechałem już w stroju pingwina tramwajem.',
          'Bal przebierańców odwołali, kiedy już jechałem w stroju pingwina tramwajem.',
          'Bal przebierańców odwołali, kiedy w stroju pingwina jechałem już tramwajem.',
          'Bal przebierańców odwołali, kiedy w stroju pingwina już jechałem tramwajem.',
          'Bal przebierańców odwołali, kiedy już w stroju pingwina jechałem tramwajem.',
          'Bal przebierańców odwołali, kiedy już tramwajem jechałem w stroju pingwina.',
          'Bal przebierańców odwołali, kiedy tramwajem jechałem już w stroju pingwina.',
          'Odwołali bal przebierańców, kiedy jechałem już tramwajem w stroju pingwina.',
          'Odwołali bal przebierańców, kiedy już jechałem tramwajem w stroju pingwina.',
          'Odwołali bal przebierańców, kiedy jechałem tramwajem już w stroju pingwina.',
          'Odwołali bal przebierańców, kiedy jechałem już w stroju pingwina tramwajem.',
          'Odwołali bal przebierańców, kiedy już jechałem w stroju pingwina tramwajem.',
          'Odwołali bal przebierańców, kiedy w stroju pingwina jechałem już tramwajem.',
          'Odwołali bal przebierańców, kiedy w stroju pingwina już jechałem tramwajem.',
          'Odwołali bal przebierańców, kiedy już w stroju pingwina jechałem tramwajem.',
          'Odwołali bal przebierańców, kiedy już tramwajem jechałem w stroju pingwina.',
          'Odwołali bal przebierańców, kiedy tramwajem jechałem już w stroju pingwina.',
          'Kiedy jechałem już tramwajem w stroju pingwina, odwołali bal przebierańców.',
          'Kiedy już jechałem tramwajem w stroju pingwina, odwołali bal przebierańców.',
          'Kiedy jechałem tramwajem już w stroju pingwina, odwołali bal przebierańców.',
          'Kiedy w stroju pingwina jechałem już tramwajem, odwołali bal przebierańców.',
          'Kiedy w stroju pingwina już jechałem tramwajem, odwołali bal przebierańców.',
          'Kiedy już w stroju pingwina jechałem tramwajem, odwołali bal przebierańców.',
        ],
        'pingwinem tramwaju strój',
        [
          'Пассажиры вежливо смотрели в окно. Ехать чем?',
          'The other passengers politely looked out of the window. Travel by what?',
        ],
        [
          'Jechać czym? – tramwajem, без предлога. W stroju kogo? – pingwina, родительный падеж.',
          'Jechać takes the instrumental, with no preposition: tramwajem. A penguin costume is strój pingwina, in the genitive.',
        ]
      )
    ),
  ],
  // 6. Coś mi wypadło: whom it happened to, and what it was
  [
    easier(
      gap(
        'Coś ___ wypadło? Wszystkim jedenastu?',
        ['wam', 'was', 'wami'],
        0,
        [
          'Тренер стоит на поле один. Случилось у кого?',
          'The coach is standing on the pitch all alone. Something came up for whom?',
        ],
        [
          'Wypadło komu? – wam, дательный падеж, как и wszystkim jedenastu. Was отвечает на вопрос «кого?»: widzę was.',
          'Wam is dative, just like wszystkim jedenastu. Was is the accusative: widzę was, “I can see you”.',
        ]
      )
    ),
    gap(
      'Piątek po południu. Połowie ___ coś wypadło, a druga połowa udaje, że pracuje.',
      ['firmie', 'firma', 'firmy'],
      2,
      [
        'Половина чего? Дательный падеж уже есть в слове połowie.',
        'Half of what? Połowie has already taken the dative.',
      ],
      [
        'Wypadło komu? – połowie, а дальше, как и по-русски, родительный: połowie firmy. Udawać – делать вид, и некоторые в этом профессионалы.',
        'Połowie is dative, and “of the company” is genitive: połowie firmy. Udawać is to pretend, and some people are real professionals.',
      ]
    ),
    harder(
      gap(
        'Nie przyszłam na jogę, bo w ostatniej chwili ___ mi ważne spotkanie z poduszką.',
        ['wypadła', 'wypadło', 'wypadł'],
        1,
        [
          'Что именно «выпало»? С этим словом глагол и согласуется.',
          'What was it that came up? The verb agrees with that.',
        ],
        [
          'Вместо coś можно назвать само дело: wypadło mi spotkanie, но wypadł mi wyjazd и wypadła mi wizyta.',
          'You can name the thing instead of saying coś: wypadło mi spotkanie, but wypadł mi wyjazd and wypadła mi wizyta.',
        ]
      )
    ),
  ],
  // 7. Inny termin: another date, please
  [
    easier(
      tiles(
        ['Предпочитаю другой день, желательно никогда.', 'I’d prefer another date, ideally never.'],
        ['Wolę inny termin, najlepiej nigdy.', 'Inny termin wolę, najlepiej nigdy.'],
        'innego terminu dobrze',
        [
          'Стоматолог предложил понедельник. «Желательно» – превосходная степень от dobrze.',
          'The dentist has offered you Monday. “Ideally” is the superlative of dobrze.',
        ],
        [
          'Woleć co? – inny termin, винительный падеж. Najlepiej – и «лучше всего», и «желательно»: najlepiej rano.',
          'Woleć takes the accusative: inny termin. Najlepiej is “best of all”, but also “preferably”: najlepiej rano.',
        ]
      )
    ),
    tiles(
      [
        'Мы нашли другую дату, но потеряли шефа.',
        'We’ve found another date, but we’ve lost the boss.',
      ],
      [
        'Znaleźliśmy inny termin, ale zgubiliśmy szefa.',
        'Znaleźliśmy inny termin, ale szefa zgubiliśmy.',
        'Inny termin znaleźliśmy, ale zgubiliśmy szefa.',
        'Inny termin znaleźliśmy, ale szefa zgubiliśmy.',
      ],
      'innego terminu szef',
      [
        'Дата неживая, шеф пока живой. Для винительного падежа это важно.',
        'A date isn’t alive, but the boss is. In the accusative, that matters.',
      ],
      [
        'Винительный падеж: inny termin – как именительный, szefa – как родительный. Zgubić – «потерять», а не «погубить», так что шеф ещё найдётся.',
        'In the accusative, a masculine thing stays as it was: inny termin. A person gets an ending: szefa. Zgubić is to mislay, so he may still turn up.',
      ]
    ),
    harder(
      tiles(
        [
          'Я спросила, есть ли другая дата, а женщина в окошке посмотрела на меня как на инопланетянку.',
          'I asked if there was another date, and the woman at the counter looked at me as if I were an alien.',
        ],
        [
          'Zapytałam, czy jest inny termin, a pani w okienku spojrzała na mnie jak na kosmitkę.',
          'Zapytałam, czy jest inny termin, a pani w okienku na mnie spojrzała jak na kosmitkę.',
          'Zapytałam, czy jest inny termin, a pani w okienku jak na kosmitkę na mnie spojrzała.',
          'Zapytałam, czy jest inny termin, a pani w okienku na mnie jak na kosmitkę spojrzała.',
          'Zapytałam, czy jest inny termin, a w okienku pani spojrzała na mnie jak na kosmitkę.',
          'Zapytałam, czy inny termin jest, a pani w okienku spojrzała na mnie jak na kosmitkę.',
        ],
        'innego kosmitce okienkiem',
        [
          'Посмотреть на кого, как на кого? Падеж один и тот же.',
          'Word for word: “looked at me as at an alien”. Both times it’s the same case.',
        ],
        [
          'Spojrzeć na kogo? – na mnie, jak na kosmitkę: дважды винительный падеж. А okienko на этот раз не перерыв, а окошко с живым человеком.',
          'Spojrzeć na takes the accusative, and so does jak na: kosmitkę. This okienko isn’t a free slot, it’s a real window with a person behind it.',
        ]
      )
    ),
  ],
  // 8. Przesunąć o: the number, the question, the ending
  [
    easier(
      gap(
        'Trening przesuńmy o ___ minut. Kończę pączka.',
        ['piątą', 'pięć', 'piątej'],
        1,
        [
          'Сколько минут? Это количество, а не время на часах.',
          'How many minutes? It’s an amount, not a time on the clock.',
        ],
        [
          'O pięć minut – на пять минут. O piątej – уже «в пять часов»: столько один пончик не едят.',
          'O pięć minut: by five minutes. O piątej is “at five o’clock”, and nobody takes that long over one doughnut.',
        ]
      )
    ),
    sort(
      [
        'O ile dni przesunęli koniec świata?',
        'O ile dni koniec świata przesunęli?',
        'Koniec świata przesunęli o ile dni?',
        'Koniec świata o ile dni przesunęli?',
        'Przesunęli koniec świata o ile dni?',
      ],
      [
        'Обещали во вторник, а мы всё ещё здесь. Спроси, на сколько отложили.',
        'It was due on Tuesday, and we’re all still here. Ask how long the delay is.',
      ],
      [
        'O ile? – на сколько? В ответе тот же предлог: o trzy dni, o tydzień. Планы на лето можно не отменять.',
        'O ile? is “by how much?”, and the answer keeps the preposition: o trzy dni, o tydzień. No need to cancel your summer plans.',
      ]
    ),
    harder(
      gap(
        'Mama prosi, żebyśmy ___ Wigilię o godzinę, bo karp dalej pływa w wannie.',
        ['przesuniemy', 'przesunęliśmy', 'przesunęli'],
        2,
        ['Где в этой фразе уже спряталось «мы»?', 'Where is “we” already hiding in this sentence?'],
        [
          'Окончание -śmy уже ушло к żeby: żebyśmy przesunęli. А карп в ванне перед сочельником – старая польская традиция.',
          'The ending -śmy has already moved to żeby: żebyśmy przesunęli. And yes, a Christmas Eve carp in the bath is an old Polish tradition.',
        ]
      )
    ),
  ],
  // 9. By ear: what is left of the plan
  [
    easier(
      scene(
        'Co zrobił pan Rudek?',
        {
          listen:
            'Środa jest aktualna, szachy też. Tylko sernik jest już nieaktualny. Byłem głodny.',
          actor: 'rudek',
        },
        ['Zjadł sernik.', 'Odwołał szachy.', 'Upiekł sernik.'],
        0,
        [
          'Среда в силе, шахматы в силе. А что уже нет?',
          'Wednesday’s still on, and so is the chess. What isn’t?',
        ],
        [
          'Byłem głodny – «я был голоден». Nieaktualny говорят о планах и ценах, а теперь и о чизкейках.',
          'Byłem głodny: “I was hungry”. Nieaktualny is for plans and prices, and now for cheesecakes too.',
        ]
      )
    ),
    scene(
      'O ile Teodor przesuwa spotkanie?',
      {
        listen:
          'Dzień dobry, tu Teodor. Przesuwam nasze spotkanie z dziesiątej na dziewiątą pięćdziesiąt siedem. Idę szybciej, niż obliczyłem.',
        actor: 'teodor',
      },
      ['O godzinę.', 'O siedem minut.', 'O trzy minuty.'],
      2,
      [
        'Сравни старое и новое время с точностью до минуты.',
        'Compare the old time with the new one, down to the minute.',
      ],
      [
        'С 10:00 на 9:57 – это o trzy minuty. Теодор рассчитал всё, кроме собственной скорости.',
        'From 10.00 to 9.57 is o trzy minuty. Teodor had worked out everything except his own speed.',
      ]
    ),
    harder(
      scene(
        'Ile wykładów będzie w poniedziałek?',
        {
          listen:
            'Drodzy państwo, wykład, który miał się odbyć w piątek, przekładam na poniedziałek. Poniedziałkowy zaś odwołuję, bo nie umiem mówić o dwóch rzeczach naraz.',
          actor: 'professor',
        },
        ['Ani jednego.', 'Jeden.', 'Dwa.'],
        1,
        ['Лекций было две. Что стало с каждой?', 'There were two lectures. What happens to each?'],
        [
          'Пятничная лекция переезжает на понедельник, а понедельничная отменяется: остаётся одна. Zaś – книжное «же»: профессор и говорит как пишет.',
          'Friday’s lecture moves to Monday, and Monday’s own is off, which leaves one. Zaś is a bookish “however”: the professor talks the way he writes.',
        ]
      )
    ),
  ],
  // 10. Aktualny, aktualna: still on and up to date
  [
    easier(
      tiles(
        ['Уговор в силе, готовишь ты!', 'The deal still stands, you’re cooking!'],
        [
          'Umowa jest aktualna, ty gotujesz!',
          'Umowa jest aktualna, gotujesz ty!',
          'Umowa jest aktualna, gotujesz!',
          'Umowa aktualna, ty gotujesz!',
          'Umowa aktualna, gotujesz ty!',
          'Umowa aktualna, gotujesz!',
          'Ty gotujesz, umowa jest aktualna!',
          'Ty gotujesz, umowa aktualna!',
          'Gotujesz ty, umowa jest aktualna!',
          'Gotujesz ty, umowa aktualna!',
        ],
        'aktualny umowę gotować',
        [
          'Кто-то проиграл спор. Какого рода umowa?',
          'Somebody’s lost a bet. What gender is umowa?',
        ],
        [
          'Umowa – женского рода, поэтому aktualna. Это и договор с печатью, и уговор на кухне.',
          'Umowa is feminine, so it’s aktualna. It can be a signed contract or a deal you made in the kitchen.',
        ]
      )
    ),
    tiles(
      [
        'Расписание на остановке актуальное, только автобус об этом не знает.',
        'The timetable at the bus stop is up to date, it’s just that the bus doesn’t know about it.',
      ],
      [
        'Rozkład na przystanku jest aktualny, tylko autobus o tym nie wie.',
        'Rozkład na przystanku jest aktualny, tylko autobus nie wie o tym.',
        'Rozkład na przystanku jest aktualny, tylko o tym autobus nie wie.',
        'Rozkład na przystanku jest aktualny, tylko o tym nie wie autobus.',
        'Rozkład na przystanku jest aktualny, tylko nie wie o tym autobus.',
        'Rozkład na przystanku jest aktualny, autobus tylko o tym nie wie.',
        'Rozkład na przystanku jest aktualny, autobus tylko nie wie o tym.',
        'Rozkład na przystanku aktualny, tylko autobus o tym nie wie.',
        'Rozkład na przystanku aktualny, tylko autobus nie wie o tym.',
        'Rozkład na przystanku aktualny jest, tylko autobus o tym nie wie.',
        'Na przystanku jest aktualny rozkład, tylko autobus o tym nie wie.',
        'Na przystanku jest aktualny rozkład, tylko autobus nie wie o tym.',
        'Na przystanku rozkład jest aktualny, tylko autobus o tym nie wie.',
        'Na przystanku rozkład jest aktualny, tylko autobus nie wie o tym.',
        'Aktualny jest rozkład na przystanku, tylko autobus o tym nie wie.',
      ],
      'aktualna przystanek wiem',
      [
        'Автобуса нет уже двадцать минут. О чём он не знает?',
        'The bus is twenty minutes late. What doesn’t it know about?',
      ],
      [
        'Rozkład – мужского рода, поэтому aktualny. Wiedzieć o czym? – o tym, местный падеж.',
        'Rozkład is masculine, so it’s aktualny. Wiedzieć o takes the locative: o tym.',
      ]
    ),
    harder(
      tiles(
        [
          'Прогноз погоды был актуален пять минут, то есть на четыре дольше, чем обычно.',
          'The weather forecast was up to date for five minutes, which is four longer than usual.',
        ],
        [
          'Prognoza pogody była aktualna przez pięć minut, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody była aktualna pięć minut, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody przez pięć minut była aktualna, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody pięć minut była aktualna, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody była przez pięć minut aktualna, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody była pięć minut aktualna, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody aktualna była przez pięć minut, czyli o cztery dłużej niż zwykle.',
          'Przez pięć minut prognoza pogody była aktualna, czyli o cztery dłużej niż zwykle.',
          'Pięć minut prognoza pogody była aktualna, czyli o cztery dłużej niż zwykle.',
          'Prognoza pogody była aktualna przez pięć minut, czyli dłużej o cztery niż zwykle.',
          'Prognoza pogody była aktualna przez pięć minut, czyli dłużej niż zwykle o cztery.',
        ],
        'aktualny długo pogoda',
        [
          'Четыре – это разница. С каким предлогом сдвигают встречу на час?',
          'Four is the difference. Which preposition do you use to move a meeting by an hour?',
        ],
        [
          'O cztery dłużej – «на четыре минуты дольше»: предлог o показывает разницу. То есть обычно прогноза хватает на минуту.',
          'O cztery dłużej is “four minutes longer”: o shows the difference. In other words, it’s usually good for a minute.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  aktualny: ['в силе, актуален', 'still on, valid'],
  'będę się denerwować': ['буду нервничать', 'I’ll be nervous'],
  'będzie padać': ['пойдёт дождь', 'it rains'],
  'chyba że': ['разве что, если только не', 'unless'],
  'co zrobił': ['что сделал', 'what did … do'],
  'coś wypadło': ['появились срочные дела', 'something’s come up'],
  czosnek: ['чеснок', 'garlic'],
  dom: ['дом', 'house'],
  'drodzy państwo': ['уважаемые дамы и господа', 'ladies and gentlemen'],
  'druga połowa': ['вторая половина', 'the other half'],
  'dużymi literami': ['крупными буквами', 'in big letters'],
  dwóch: ['двух', 'two'],
  głodny: ['голоден', 'hungry'],
  'ile wykładów': ['сколько лекций', 'how many lectures'],
  jadłem: ['я ел', 'I’ve eaten'],
  'jak najbardziej': ['ещё как, конечно', 'absolutely'],
  jeśli: ['если', 'if'],
  jogę: ['йогу', 'yoga'],
  jutrzejszej: ['завтрашнем', 'tomorrow’s'],
  karp: ['карп', 'the carp'],
  komuś: ['кому-то', 'somebody'],
  'konkurs jedzenia pierogów': ['конкурс по поеданию вареников', 'the pierogi-eating contest'],
  'kończę pączka': ['доедаю пончик', 'I’m finishing my doughnut'],
  mają: ['есть (у них)', 'have'],
  mama: ['мама', 'Mum'],
  'miał się odbyć': ['должна была состояться', 'was due to take place'],
  mistrz: ['чемпион', 'the champion'],
  'na dziewiątą pięćdziesiąt siedem': ['на девять пятьдесят семь', 'to nine fifty-seven'],
  'na grupie': ['в групповом чате', 'in the group chat'],
  nasze: ['наше, нашу', 'our'],
  'nie był': ['не был', 'wasn’t'],
  'nie przyszłam': ['я не пришла', 'I didn’t come'],
  'nie umiem mówić': ['не умею говорить', 'I can’t talk'],
  niż: ['чем', 'than'],
  'o godzinę': ['на час', 'by an hour'],
  'o ile': ['на сколько', 'by how much'],
  'o trzy dni dłużej': ['на три дня дольше', 'for three days longer'],
  obliczyłem: ['я рассчитал', 'I calculated'],
  odpisać: ['ответить на сообщение', 'to write back'],
  odwołuję: ['отменяю', 'I’m cancelling'],
  ogłoszenie: ['объявление', 'the ad'],
  okulisty: ['окулиста', 'the eye doctor'],
  piątku: ['пятницы', 'Friday'],
  pięciu: ['пять', 'five'],
  pływa: ['плавает', 'is swimming'],
  poduszką: ['подушкой', 'my pillow'],
  połowie: ['половине', 'half'],
  poniedziałku: ['понедельника', 'Monday'],
  poniedziałkowy: ['лекцию в понедельник', 'Monday’s'],
  potwierdzić: ['подтвердить', 'to confirm'],
  powinien: ['должен', 'should'],
  przekładam: ['переношу', 'I’m moving'],
  przełożonym: ['начальником', 'my boss'],
  'przesuńmy o': ['давай сдвинем на', 'let’s move by'],
  przesuwa: ['сдвигает', 'is moving'],
  przesuwam: ['сдвигаю', 'I’m moving'],
  przyjdź: ['приходи', 'come'],
  przyjechać: ['приехать', 'to come'],
  przypominamy: ['напоминаем', 'this is a reminder'],
  randkę: ['свидание', 'a date'],
  rozmowę: ['разговор', 'my talk'],
  rzeczach: ['вещах', 'things'],
  schemat: ['схема', 'the diagram'],
  sernik: ['чизкейк', 'the cheesecake'],
  'się nie odezwał': ['не отозвался', 'got in touch'],
  'się nie odezwie': ['не отзовётся', 'gets in touch'],
  sms: ['СМС', 'a text'],
  szczeniakach: ['щенках', 'the puppies'],
  szczeniaków: ['щенков', 'puppies'],
  szybciej: ['быстрее', 'faster'],
  środy: ['среды', 'Wednesday'],
  udaje: ['делает вид', 'is pretending'],
  'w ostatniej chwili': ['в последний момент', 'at the last minute'],
  'w wannie': ['в ванне', 'in the bath'],
  'w załączniku': ['во вложении', 'attached'],
  ważne: ['важная', 'important'],
  wigilię: ['ужин в сочельник', 'Christmas Eve supper'],
  wizycie: ['приёме', 'the appointment'],
  'wszystkim jedenastu': ['у всех одиннадцати', 'for all eleven of you'],
  zapowiadają: ['обещают (о погоде)', 'they’re forecasting'],
  zaś: ['же, а', 'however'],
  żebyśmy: ['чтобы мы', 'us to'],
};
