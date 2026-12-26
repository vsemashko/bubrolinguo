import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, translate, write, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Moved from one date to another.
  [
    easier(
      tiles(
        ['Давай перенесём эту ссору на завтра.', 'Let’s put this argument off until tomorrow.'],
        [
          'Przełóżmy tę kłótnię na jutro.',
          'Tę kłótnię przełóżmy na jutro.',
          'Przełóżmy na jutro tę kłótnię.',
          'Na jutro przełóżmy tę kłótnię.',
          'Tę kłótnię na jutro przełóżmy.',
          'Na jutro tę kłótnię przełóżmy.',
        ],
        'tej kłótnia jutra',
        [
          'Полночь, а конца не видно. Перенести что? Нужен винительный падеж.',
          'It’s midnight, and there’s no end in sight. Put the argument in the accusative.',
        ],
        [
          'Kłótnia – женского рода, в винительном падеже tę kłótnię. А завтра о ней, глядишь, никто и не вспомнит.',
          'Kłótnia is feminine: tę kłótnię in the accusative. With any luck, nobody will remember it tomorrow.',
        ]
      )
    ),
    tiles(
      [
        'Бери отгул, полуфинал перенесли с воскресенья на среду!',
        'Take a day off, they’ve moved the semi-final from Sunday to Wednesday!',
      ],
      [
        'Bierz wolne, półfinał przełożyli z niedzieli na środę!',
        'Bierz wolne, przełożyli półfinał z niedzieli na środę!',
        'Bierz wolne, półfinał z niedzieli przełożyli na środę!',
        'Bierz wolne, półfinał z niedzieli na środę przełożyli!',
        'Bierz wolne, półfinał przełożyli na środę z niedzieli!',
        'Bierz wolne, przełożyli półfinał na środę z niedzieli!',
        'Bierz wolne, przełożyli z niedzieli na środę półfinał!',
        'Bierz wolne, przełożyli na środę półfinał z niedzieli!',
        'Bierz wolne, z niedzieli na środę przełożyli półfinał!',
        'Bierz wolne, z niedzieli przełożyli półfinał na środę!',
        'Bierz wolne na środę, przełożyli półfinał z niedzieli!',
        'Bierz wolne na środę, półfinał przełożyli z niedzieli!',
        'Wolne bierz, półfinał przełożyli z niedzieli na środę!',
        'Wolne bierz, przełożyli półfinał z niedzieli na środę!',
        'Półfinał przełożyli z niedzieli na środę, bierz wolne!',
        'Przełożyli półfinał z niedzieli na środę, bierz wolne!',
        'Półfinał z niedzieli przełożyli na środę, bierz wolne!',
        'Przełożyli z niedzieli na środę półfinał, bierz wolne!',
        'Z niedzieli na środę przełożyli półfinał, bierz wolne!',
      ],
      'niedzielę środzie wolny',
      ['Отгул по-польски – просто «свободное».', 'Time off is simply “free” in Polish.'],
      [
        'Brać wolne – брать отгул. Z niedzieli – родительный падеж, na środę – винительный. Начальник в среду, кстати, тоже «болеет».',
        'Brać wolne is to take time off. Z niedzieli is genitive, na środę is accusative. Don’t be surprised if your boss is off on Wednesday too.',
      ]
    ),
    harder(
      tiles(
        [
          'Встречу одноклассников перенесли с февраля на май, чтобы все успели похудеть.',
          'They’ve moved the school reunion from February to May so that everyone has time to lose weight.',
        ],
        [
          'Spotkanie klasowe przełożyli z lutego na maj, żeby wszyscy zdążyli schudnąć.',
          'Przełożyli spotkanie klasowe z lutego na maj, żeby wszyscy zdążyli schudnąć.',
          'Spotkanie klasowe z lutego przełożyli na maj, żeby wszyscy zdążyli schudnąć.',
          'Spotkanie klasowe z lutego na maj przełożyli, żeby wszyscy zdążyli schudnąć.',
          'Spotkanie klasowe przełożyli na maj z lutego, żeby wszyscy zdążyli schudnąć.',
          'Przełożyli spotkanie klasowe na maj z lutego, żeby wszyscy zdążyli schudnąć.',
          'Przełożyli z lutego na maj spotkanie klasowe, żeby wszyscy zdążyli schudnąć.',
          'Z lutego na maj przełożyli spotkanie klasowe, żeby wszyscy zdążyli schudnąć.',
          'Klasowe spotkanie przełożyli z lutego na maj, żeby wszyscy zdążyli schudnąć.',
          'Przełożyli klasowe spotkanie z lutego na maj, żeby wszyscy zdążyli schudnąć.',
          'Klasowe spotkanie z lutego przełożyli na maj, żeby wszyscy zdążyli schudnąć.',
          'Spotkanie klasowe przełożyli z lutego na maj, żeby zdążyli wszyscy schudnąć.',
          'Przełożyli spotkanie klasowe z lutego na maj, żeby zdążyli wszyscy schudnąć.',
          'Spotkanie klasowe z lutego przełożyli na maj, żeby zdążyli wszyscy schudnąć.',
          'Spotkanie klasowe przełożyli z lutego na maj, żeby zdążyli schudnąć wszyscy.',
          'Przełożyli spotkanie klasowe z lutego na maj, żeby zdążyli schudnąć wszyscy.',
          'Żeby wszyscy zdążyli schudnąć, spotkanie klasowe przełożyli z lutego na maj.',
          'Żeby wszyscy zdążyli schudnąć, przełożyli spotkanie klasowe z lutego na maj.',
          'Żeby wszyscy zdążyli schudnąć, spotkanie klasowe z lutego przełożyli na maj.',
          'Spotkanie klasowe przełożyli z lutego na maj, wszyscy zdążą schudnąć.',
          'Przełożyli spotkanie klasowe z lutego na maj, wszyscy zdążą schudnąć.',
        ],
        'luty zdążą wszystkie',
        [
          'Впереди три месяца салатов. После żeby глагол выглядит как прошедшее время.',
          'Three months of salad to go. After żeby, the verb looks like the past tense.',
        ],
        [
          'Чтобы успели – żeby zdążyli, а не zdążą. Luty склоняется как прилагательное: z lutego.',
          'Żeby takes a past form: żeby zdążyli, not zdążą. Luty declines like an adjective: z lutego.',
        ]
      )
    ),
  ],
  // 2. Still valid, or not any more.
  [
    easier(
      gap(
        'Drogi Mikołaju! Rower już mam, więc stara lista jest ___. Teraz chcę psa!',
        ['nieaktualny', 'nieaktualna', 'aktualna'],
        1,
        [
          'Ещё одно письмо Санте. Старый список пока действует?',
          'Another letter to Santa. Does the old list still count?',
        ],
        [
          'Lista – женского рода, и старая больше не действует: nieaktualna. С велосипедом вышло, почему бы не попробовать с собакой?',
          'Lista is feminine, and the old one no longer counts: nieaktualna. It worked with the bike, so why not a dog?',
        ]
      )
    ),
    gap(
      'Pan Rudek od lat opowiada te same dowcipy o kolejkach do lekarza. Niestety wszystkie są nadal ___.',
      ['aktualni', 'aktualnie', 'aktualne'],
      2,
      [
        'Шутки – не мужчины. Какое окончание у них во множественном числе?',
        'Jokes aren’t men. Which plural ending do they take?',
      ],
      [
        'Dowcipy są aktualne: увы, всё ещё на злобу дня. Aktualni – только о людях, среди которых есть мужчины, а aktualnie значит «в данный момент».',
        'Dowcipy są aktualne: still topical, sadly. Aktualni is only for groups with a man in them, and aktualnie means “currently”, not “actually”.',
      ]
    ),
    harder(
      gap(
        'Z dwudziestu adresów w notesie babci ___ jest już tylko jeden: cukierni za rogiem.',
        ['aktualny', 'aktualne', 'aktualna'],
        0,
        [
          'Сколько адресов ещё годится? С этим словом и согласуй.',
          'How many of them are still good? Make it agree with that word.',
        ],
        [
          'Aktualny согласуется с jeden (adres), а не с adresów: такой порядок слов выделяет jeden. Хорошо, что уцелел самый нужный адрес.',
          'Aktualny agrees with jeden (adres), not with adresów: this word order puts the stress on jeden. Luckily, it’s the address that matters most.',
        ]
      )
    ),
  ],
  // 3. Let somebody know.
  [
    easier(
      tiles(
        ['Дай мне знать, как доедешь!', 'Let me know when you get there!'],
        [
          'Daj mi znać, jak dojedziesz!',
          'Jak dojedziesz, daj mi znać!',
          'Daj znać, jak dojedziesz!',
          'Jak dojedziesz, daj znać!',
        ],
        'ci znasz dojedzie',
        [
          'Двери поезда уже закрываются. Кто едет, а кто ждёт вестей?',
          'The train doors are closing. Who’s travelling, and who’s waiting for news?',
        ],
        [
          'Jak здесь значит «когда». Так в Польше провожают любого, кто едет дальше соседней улицы.',
          'Jak means “when” here. Poles say this to anyone going further than the next street.',
        ]
      )
    ),
    tiles(
      [
        'Если передумаешь, дай знать, суп ещё тёплый.',
        'If you change your mind, let me know, the soup’s still warm.',
      ],
      [
        'Jeśli zmienisz zdanie, daj znać, zupa jest jeszcze ciepła.',
        'Jeśli zmienisz zdanie, daj znać, zupa jeszcze jest ciepła.',
        'Jeśli zmienisz zdanie, daj znać, zupa jeszcze ciepła.',
        'Jeśli zmienisz zdanie, daj znać, jest jeszcze ciepła zupa.',
        'Jeśli zmienisz zdanie, daj znać, jeszcze jest ciepła zupa.',
        'Jeśli zmienisz zdanie, daj znać, jeszcze zupa jest ciepła.',
        'Jeśli zdanie zmienisz, daj znać, zupa jest jeszcze ciepła.',
        'Jeśli zdanie zmienisz, daj znać, zupa jeszcze jest ciepła.',
        'Daj znać, jeśli zmienisz zdanie, zupa jest jeszcze ciepła.',
        'Daj znać, jeśli zmienisz zdanie, zupa jeszcze jest ciepła.',
        'Daj znać, jeśli zmienisz zdanie, zupa jeszcze ciepła.',
        'Daj znać, jeśli zmienisz zdanie, jest jeszcze ciepła zupa.',
        'Zupa jest jeszcze ciepła, daj znać, jeśli zmienisz zdanie.',
        'Zupa jeszcze jest ciepła, daj znać, jeśli zmienisz zdanie.',
        'Zupa jeszcze ciepła, daj znać, jeśli zmienisz zdanie.',
        'Zupa jest jeszcze ciepła, jeśli zmienisz zdanie, daj znać.',
        'Zupa jeszcze jest ciepła, jeśli zmienisz zdanie, daj znać.',
        'Zupa jeszcze ciepła, jeśli zmienisz zdanie, daj znać.',
        'Jeśli zmienisz zdanie, zupa jest jeszcze ciepła, daj znać.',
        'Jeśli zmienisz zdanie, zupa jeszcze jest ciepła, daj znać.',
      ],
      'zmienić zdaniem ciepły',
      [
        'Передумать по-польски – «изменить мнение».',
        'In Polish you change your opinion, not your mind.',
      ],
      [
        'Передумать – zmienić zdanie. Zupa – женского рода, поэтому ciepła. И первый отказ от супа в Польше не считается.',
        'To change your mind is zmienić zdanie. Zupa is feminine, so it’s ciepła. And in Poland, your first “no” to soup doesn’t count.',
      ]
    ),
    harder(
      tiles(
        [
          'На собеседовании сказали, что дадут знать, то есть эту работу я вряд ли получу.',
          'At the interview they said they’d let me know, so I probably won’t get the job.',
        ],
        [
          'Na rozmowie powiedzieli, że dadzą znać, czyli raczej nie dostanę tej pracy.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli tej pracy raczej nie dostanę.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli raczej tej pracy nie dostanę.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli nie dostanę raczej tej pracy.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli tej pracy nie dostanę raczej.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli raczej nie dostanę pracy.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli pracy raczej nie dostanę.',
          'Na rozmowie powiedzieli, że dadzą znać, czyli raczej pracy nie dostanę.',
          'Powiedzieli na rozmowie, że dadzą znać, czyli raczej nie dostanę tej pracy.',
          'Powiedzieli na rozmowie, że dadzą znać, czyli tej pracy raczej nie dostanę.',
          'Powiedzieli na rozmowie, że dadzą znać, czyli raczej tej pracy nie dostanę.',
          'Powiedzieli na rozmowie, że dadzą znać, czyli nie dostanę raczej tej pracy.',
          'Powiedzieli na rozmowie, że dadzą znać, czyli raczej nie dostanę pracy.',
          'Powiedzieli na rozmowie, że dadzą znać, czyli pracy raczej nie dostanę.',
        ],
        'pracę dostać rozmowa',
        [
          'Вспомни, как уточнить день встречи. С какого слова начнёшь вопрос «То есть во вторник?»',
          'Think back to checking the day of a meeting. What short word starts “So, on Tuesday?”',
        ],
        [
          'Raczej nie – «вряд ли», а после отрицания – родительный падеж: nie dostanę tej pracy. Damy znać после собеседования значит примерно то же самое.',
          'Raczej nie is “probably not”, and the negative takes the genitive: nie dostanę tej pracy. After an interview, damy znać means much the same.',
        ]
      )
    ),
  ],
  // 4. Read a message and work out what is still on, and where.
  [
    easier(
      scene(
        'Dokąd pójdą jutro dzieci?',
        {
          lines: [
            [
              'teodor',
              'Drodzy rodzice! Jutrzejsza wycieczka do zoo jest odwołana, bo małpy mają wolne. Zamiast tego idziemy do muzeum.',
            ],
            ['szarlotka', 'A ja już kupiłam małpom dwa kilo bananów!'],
          ],
        },
        ['Do ogrodu zoologicznego.', 'Do parku.', 'Do muzeum.'],
        2,
        ['Что значит zamiast tego?', 'What does zamiast tego mean?'],
        [
          'Odwołana – экскурсию отменили: обезьянам тоже нужен выходной. Но zamiast tego, «вместо этого», уже есть новый план.',
          'Odwołana: the trip’s been cancelled, because monkeys need a break too. But zamiast tego, “instead”, there’s already a new plan.',
        ]
      )
    ),
    scene(
      'Co planuje babcia?',
      {
        lines: [
          ['karolina', 'Babcia podobno odwołała niedzielny obiad. Przeczytasz mi jej wiadomość?'],
          [
            'bociana',
            'Kochani! W niedzielę skaczę ze spadochronem, ale obiadu nie odwołuję. Rosół wezmę w termosie, na lotnisku są ławki. Babcia',
          ],
        ],
      },
      ['Obiad na lotnisku.', 'Obiad dzień wcześniej.', 'Niedzielę bez obiadu.'],
      0,
      ['Обед отменяется или нет? И зачем термос?', 'Is lunch off or not? And why the flask?'],
      [
        'Obiadu nie odwołuję – обед не отменяю, просто накрывать будем на аэродроме. Rosół – куриный бульон, в Польше без него и воскресенье не воскресенье.',
        'Obiadu nie odwołuję: lunch isn’t cancelled, it’s just being served at the airfield. Rosół is chicken broth, and a Polish Sunday isn’t complete without it.',
      ]
    ),
    harder(
      scene(
        'Co wynika z ogłoszenia biblioteki?',
        {
          lines: [
            ['dzejson', 'Mam trzy książki do piątku. Co napisała biblioteka?'],
            [
              'teodor',
              'Drodzy Czytelnicy! Z powodu remontu termin zwrotu książek przesuwamy z piątku na poniedziałek. Nie dotyczy to pana, który od dwudziestu lat czyta „Pana Tadeusza”. Pozdrawiamy! Biblioteka',
            ],
          ],
        },
        [
          'Wszyscy dostali czas do poniedziałku.',
          'Jeden czytelnik nie dostał więcej czasu.',
          'W piątek trzeba oddać wszystkie książki.',
        ],
        1,
        ['Что значит nie dotyczy?', 'What does nie dotyczy mean?'],
        [
          'Nie dotyczy – «не относится»: кто двадцать лет читает «Пана Тадеуша», главную польскую поэму, тот отсрочки не получит. Termin zwrotu – срок возврата.',
          'Nie dotyczy means “doesn’t apply to”: after twenty years with Pan Tadeusz, the Polish national epic, there’s no extra time. Termin zwrotu is the return date.',
        ]
      )
    ),
  ],
  // 5. Move it, in your own words.
  [
    easier(
      translate(
        [
          'Перенесём поездку? Кот спит в чемодане.',
          'Shall we put off the trip? The cat’s asleep in the suitcase.',
        ],
        [
          'Przełożymy wyjazd? Kot śpi w walizce',
          'Może przełożymy wyjazd? Kot śpi w walizce',
          'Czy przełożymy wyjazd? Kot śpi w walizce',
          'Przełożymy wyjazd, bo kot śpi w walizce',
          'Przełożymy ten wyjazd? Kot śpi w walizce',
          'Przełożymy nasz wyjazd? Kot śpi w walizce',
          'Przełóżmy wyjazd, kot śpi w walizce',
          'Przełóżmy wyjazd, bo kot śpi w walizce',
          'Przekładamy wyjazd? Kot śpi w walizce',
          'Możemy przełożyć wyjazd? Kot śpi w walizce',
          'Czy możemy przełożyć wyjazd? Kot śpi w walizce',
          'Przełożymy podróż? Kot śpi w walizce',
          'Może przełożymy podróż? Kot śpi w walizce',
          'Czy przełożymy podróż? Kot śpi w walizce',
          'Przełóżmy podróż, kot śpi w walizce',
          'Przełożymy wycieczkę? Kot śpi w walizce',
          'Może przełożymy wycieczkę? Kot śpi w walizce',
          'Przełóżmy wycieczkę, kot śpi w walizce',
          'Czy przełożymy wycieczkę? Kot śpi w walizce',
          'Przełożymy wyjazd? W walizce śpi kot',
          'Może przełożymy wyjazd? W walizce śpi kot',
          'Przełożymy podróż? W walizce śpi kot',
          'Przełożymy wycieczkę? W walizce śpi kot',
          'Przesuniemy wyjazd? Kot śpi w walizce',
          'Może przesuniemy wyjazd? Kot śpi w walizce',
          'Przesuniemy podróż? Kot śpi w walizce',
          'Przesuniemy wycieczkę? Kot śpi w walizce',
          'Przesuniemy wyjazd? W walizce śpi kot',
          'Przesuńmy wyjazd, kot śpi w walizce',
          'Przeniesiemy wyjazd? Kot śpi w walizce',
          'Przeniesiemy podróż? Kot śpi w walizce',
          'Odłożymy wyjazd? Kot śpi w walizce',
          'Może odłożymy wyjazd? Kot śpi w walizce',
          'Odłożymy podróż? Kot śpi w walizce',
          'Odłożymy wycieczkę? Kot śpi w walizce',
          'Odłóżmy wyjazd, kot śpi w walizce',
          'Kot śpi w walizce, przełożymy wyjazd',
          'Kot śpi w walizce, może przełożymy wyjazd',
          'Kot śpi w walizce, przełóżmy wyjazd',
        ],
        [
          '«Перенесём» – одно слово, будущее время.',
          'There’s no “shall” in Polish: the future form for “we” does the job.',
        ],
        [
          'Przełożymy wyjazd? – «перенесём поездку?» А в чемодане – w walizce: местный падеж, с котом или без.',
          'Przełożymy wyjazd? is “shall we put off the trip?”. The locative of walizka is w walizce, with or without a cat.',
        ]
      )
    ),
    translate(
      [
        'Дедушка не хочет переносить приём, потому что ему нравится медсестра.',
        'Grandad doesn’t want to move his appointment because he likes the nurse.',
      ],
      [
        'Dziadek nie chce przełożyć wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przekładać wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przełożyć wizyty, bo pielęgniarka mu się podoba',
        'Dziadek nie chce przekładać wizyty, bo pielęgniarka mu się podoba',
        'Dziadek nie chce przełożyć wizyty, bo mu się podoba pielęgniarka',
        'Dziadek nie chce przekładać wizyty, bo mu się podoba pielęgniarka',
        'Dziadek nie chce przełożyć wizyty, bo podoba mu się ta pielęgniarka',
        'Dziadek nie chce przekładać wizyty, bo podoba mu się ta pielęgniarka',
        'Dziadek nie chce przełożyć wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce przekładać wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce przełożyć wizyty, bo lubi tę pielęgniarkę',
        'Dziadek nie chce przekładać wizyty, bo lubi tę pielęgniarkę',
        'Dziadek nie chce przełożyć swojej wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przekładać swojej wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przełożyć wizyty u lekarza, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przekładać wizyty u lekarza, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przełożyć wizyty u lekarza, bo lubi pielęgniarkę',
        'Dziadek nie chce przekładać wizyty u lekarza, bo lubi pielęgniarkę',
        'Dziadek nie chce przełożyć wizyty, ponieważ podoba mu się pielęgniarka',
        'Dziadek nie chce przekładać wizyty, ponieważ podoba mu się pielęgniarka',
        'Dziadek nie chce przełożyć wizyty, ponieważ pielęgniarka mu się podoba',
        'Dziadek nie chce przekładać wizyty, ponieważ pielęgniarka mu się podoba',
        'Dziadek nie chce przełożyć wizyty, ponieważ lubi pielęgniarkę',
        'Dziadek nie chce przekładać wizyty, ponieważ lubi pielęgniarkę',
        'Dziadek nie chce przełożyć wizyty, dlatego że podoba mu się pielęgniarka',
        'Dziadek nie chce przekładać wizyty, dlatego że podoba mu się pielęgniarka',
        'Dziadek nie chce przesunąć wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przesuwać wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przesunąć wizyty, bo pielęgniarka mu się podoba',
        'Dziadek nie chce przesunąć wizyty, ponieważ podoba mu się pielęgniarka',
        'Dziadek nie chce przesuwać wizyty, ponieważ podoba mu się pielęgniarka',
        'Dziadek nie chce przesunąć wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce przesuwać wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce przesunąć wizyty u lekarza, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przesuwać wizyty u lekarza, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przesunąć wizyty u lekarza, bo lubi pielęgniarkę',
        'Dziadek nie chce przesuwać wizyty u lekarza, bo lubi pielęgniarkę',
        'Dziadek nie chce przenieść wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przenosić wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przenieść wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce przenosić wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce przełożyć terminu wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przekładać terminu wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce przesunąć terminu wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce zmieniać terminu wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce zmienić terminu wizyty, bo podoba mu się pielęgniarka',
        'Dziadek nie chce zmieniać terminu wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce zmienić terminu wizyty, bo lubi pielęgniarkę',
        'Dziadek nie chce zmieniać terminu wizyty, ponieważ podoba mu się pielęgniarka',
        'Dziadek nie chce zmienić terminu wizyty, ponieważ podoba mu się pielęgniarka',
      ],
      ['После nie chce приём меняет падеж.', 'After nie chce, the appointment changes its case.'],
      [
        'После отрицания – родительный падеж: nie chce przełożyć wizyty. Нравится кому? – podoba mu się. Здоровье у дедушки, кстати, отличное.',
        'The negative takes the genitive: nie chce przełożyć wizyty. With podoba mu się, it’s the nurse who “pleases him”. There’s nothing wrong with Grandad, by the way.',
      ]
    ),
    harder(
      translate(
        [
          'Соседка спросила, можем ли мы перенести вечеринку на день, когда её не будет дома.',
          'Our neighbour asked if we could move the party to a day when she won’t be at home.',
        ],
        [
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, gdy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, gdy jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na taki dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, kiedy jej nie będzie',
          'Sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, w którym jej nie będzie',
          'Sąsiadka zapytała, czy możemy przenieść imprezę na dzień, kiedy jej nie będzie',
          'Sąsiadka zapytała, czy możemy przesunąć imprezę na dzień, kiedy jej nie będzie',
          'Sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, gdy nie będzie jej w domu',
          'Sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, gdy jej nie będzie w domu',
          'Sąsiadka zapytała, czy mogłybyśmy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy mogłybyśmy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy mogłybyśmy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka zapytała, czy mogłybyśmy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka spytała, czy możemy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka spytała, czy możemy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka spytała, czy możemy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka spytała, czy możemy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka spytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka spytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka spytała, czy moglibyśmy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka spytała, czy moglibyśmy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka pytała, czy możemy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka pytała, czy możemy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka pytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Nasza sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy możemy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Nasza sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy jej nie będzie w domu',
          'Nasza sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, w którym nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy moglibyśmy przełożyć imprezę na dzień, w którym jej nie będzie w domu',
          'Nasza sąsiadka spytała, czy możemy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Nasza sąsiadka spytała, czy moglibyśmy przełożyć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przenieść imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przenieść imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przenieść imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przenieść imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka zapytała, czy moglibyśmy przenieść imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy moglibyśmy przenieść imprezę na dzień, w którym nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy możemy przenieść imprezę na dzień, kiedy nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy możemy przenieść imprezę na dzień, gdy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przesunąć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przesunąć imprezę na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przesunąć imprezę na dzień, w którym nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przesunąć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka zapytała, czy moglibyśmy przesunąć imprezę na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy moglibyśmy przesunąć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka zapytała, czy mogłybyśmy przesunąć imprezę na dzień, w którym jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przełożyć przyjęcie na dzień, kiedy nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przełożyć przyjęcie na dzień, kiedy jej nie będzie w domu',
          'Sąsiadka zapytała, czy możemy przełożyć przyjęcie na dzień, w którym nie będzie jej w domu',
          'Sąsiadka zapytała, czy możemy przełożyć przyjęcie na dzień, w którym jej nie będzie w domu',
          'Nasza sąsiadka zapytała, czy możemy przełożyć przyjęcie na dzień, kiedy nie będzie jej w domu',
          'Nasza sąsiadka zapytała, czy możemy przełożyć przyjęcie na dzień, w którym jej nie będzie w domu',
        ],
        ['Косвенный вопрос начинается с czy.', 'A reported yes/no question starts with czy.'],
        [
          'Спросила, можем ли мы – zapytała, czy możemy. Кого не будет дома? – nie będzie jej: родительный падеж. На редкость вежливая жалоба на шум.',
          '“If” in a reported question is czy, not jeśli. Someone who’s away goes in the genitive: nie będzie jej w domu. As noise complaints go, it’s a polite one.',
        ]
      )
    ),
  ],
  // 6. Called off: summer, a strike, and words said in anger.
  [
    easier(
      tiles(
        ['Опять дождь, кто отменил лето?', 'It’s raining again, who cancelled summer?'],
        [
          'Znowu pada, kto odwołał lato?',
          'Pada znowu, kto odwołał lato?',
          'Znowu pada, kto lato odwołał?',
          'Kto odwołał lato? Znowu pada.',
          'Kto odwołał lato? Pada znowu.',
        ],
        'odwołali lata padać',
        [
          'После kto глагол в мужском роде, даже если виновата погода.',
          'Kto takes a masculine verb, even when the weather is to blame.',
        ],
        [
          'Kto odwołał? – мужской род, единственное число, кто бы это ни был. А может, лето не odwołali, а только przełożyli.',
          'Kto odwołał? is masculine singular, whoever did it. Then again, maybe summer isn’t odwołane, only przełożone.',
        ]
      )
    ),
    tiles(
      [
        'Забастовку отменили, так что придётся идти на работу.',
        'They’ve called off the strike, so we’ll have to go to work.',
      ],
      [
        'Odwołali strajk, więc musimy iść do pracy.',
        'Strajk odwołali, więc musimy iść do pracy.',
        'Odwołali strajk, więc do pracy musimy iść.',
        'Strajk odwołali, więc do pracy musimy iść.',
        'Odwołali strajk, więc musimy do pracy iść.',
        'Strajk odwołali, więc musimy do pracy iść.',
        'Odwołali strajk, musimy więc iść do pracy.',
        'Strajk odwołali, musimy więc iść do pracy.',
        'Odwołali strajk, musimy iść do pracy.',
        'Strajk odwołali, musimy iść do pracy.',
        'Musimy iść do pracy, odwołali strajk.',
        'Musimy iść do pracy, strajk odwołali.',
      ],
      'strajku praca odwołać',
      ['«Придётся» здесь – просто «мы должны».', '“We’ll have to” is a single verb here.'],
      [
        'Odwołali что? – strajk. Идти куда? – do pracy. Увы, одно следует из другого.',
        'Odwołali takes the accusative, strajk, and do takes the genitive, do pracy. Sadly, one leads to the other.',
      ]
    ),
    harder(
      tiles(
        [
          'Брат не хочет брать назад то, что сказал о моём бигосе, так что десерта он не получит.',
          'My brother won’t take back what he said about my bigos, so he’s not getting any dessert.',
        ],
        [
          'Brat nie chce odwołać tego, co powiedział o moim bigosie, więc nie dostanie deseru.',
          'Brat nie chce odwołać tego, co powiedział o moim bigosie, więc deseru nie dostanie.',
          'Brat nie chce odwołać tego, co o moim bigosie powiedział, więc nie dostanie deseru.',
          'Brat nie chce odwołać tego, co o moim bigosie powiedział, więc deseru nie dostanie.',
          'Brat nie chce tego odwołać, co powiedział o moim bigosie, więc nie dostanie deseru.',
          'Brat nie chce tego odwołać, co powiedział o moim bigosie, więc deseru nie dostanie.',
          'Brat nie chce odwołać tego, co powiedział o moim bigosie, nie dostanie więc deseru.',
          'Brat nie chce odwołać tego, co powiedział o moim bigosie, deseru więc nie dostanie.',
          'Brat nie chce odwołać tego, co powiedział o moim bigosie, to nie dostanie deseru.',
          'Brat nie chce odwołać tego, co powiedział o moim bigosie, to deseru nie dostanie.',
          'Tego, co powiedział o moim bigosie, brat nie chce odwołać, więc nie dostanie deseru.',
          'Tego, co powiedział o moim bigosie, brat nie chce odwołać, więc deseru nie dostanie.',
          'Tego, co powiedział o moim bigosie, brat odwołać nie chce, więc nie dostanie deseru.',
          'Brat tego, co powiedział o moim bigosie, nie chce odwołać, więc nie dostanie deseru.',
          'Brat tego, co powiedział o moim bigosie, nie chce odwołać, więc deseru nie dostanie.',
          'Brat nie chce tego, co powiedział o moim bigosie, odwołać, więc nie dostanie deseru.',
        ],
        'to bigos deserem',
        [
          'Слова тоже можно «отменить». И проверь падеж после отрицания.',
          'You can “cancel” your words too. And mind the case after a negative.',
        ],
        [
          'Odwołać – это и «взять слова обратно»: Odwołaj to! После nie chce – родительный падеж: tego, co powiedział. С бигосом не шутят.',
          'Odwołać also means to take back your words: Odwołaj to! After nie chce comes the genitive: tego, co powiedział. You don’t joke about bigos.',
        ]
      )
    ),
  ],
  // 7. By ear: what is behind the change.
  [
    easier(
      scene(
        'Dlaczego trzeba szybko zjeść lody?',
        {
          listen:
            'Hej, tu Karolina! Nie ma prądu, kino jest odwołane. Przyjdź do mnie, musimy szybko zjeść wszystkie lody!',
          actor: 'karolina',
        },
        ['Bo nie ma prądu.', 'Bo zaraz zaczyna się film.', 'Bo Karolina wyjeżdża.'],
        0,
        ['Где Каролина хранит мороженое?', 'Where does Karolina keep her ice cream?'],
        [
          'Nie ma prądu – нет электричества: ни кино, ни морозилки. Мороженое тает, поэтому przyjdź do mnie, «приходи ко мне», и лучше сразу с ложкой.',
          'Nie ma prądu: there’s no electricity, so no cinema and no freezer. The ice cream is melting, hence przyjdź do mnie, “come to my place”. Better bring a spoon.',
        ]
      )
    ),
    scene(
      'Dlaczego profesorowi potrzebna jest dodatkowa godzina?',
      {
        listen:
          'Dzień dobry, tu Żubrowski. Przesuńmy dzisiejszego brydża o godzinę. Wnuk schował mi okulary i sam już nie pamięta gdzie. A bez nich nie odróżniam króla od damy.',
        actor: 'professor',
      },
      [
        'Musi powtórzyć zasady brydża.',
        'Bez okularów myli karty.',
        'Ma się zająć wnukiem przez godzinę.',
      ],
      1,
      [
        'Кого профессор не может отличить от короля?',
        'Which card can’t the professor tell apart from the king?',
      ],
      [
        'Bez nich относится к пропавшим очкам. Без них профессор не отличит короля от дамы, поэтому и просит сдвинуть игру на час.',
        'Bez nich refers to the missing glasses. He can’t tell a king from a queen without them, so he asks to move the game by an hour.',
      ]
    ),
    harder(
      scene(
        'Jak Bociana pokaże, że nie podoba jej się nowa godzina?',
        {
          listen:
            'Kochani, podobno próbę przesunęli na siódmą rano i nikt mnie nie zapytał o zdanie. Dobrze, przyjdę. W szlafroku. To będzie mój jedyny głos w tej sprawie, innego o siódmej nie mam.',
          actor: 'bociana',
        },
        ['Swoim śpiewem.', 'Swoją nieobecnością.', 'Swoim strojem.'],
        2,
        ['Что здесь значит głos: голос или мнение?', 'Does głos mean “a voice” here, or “a say”?'],
        [
          'За неё всё скажет халат: mój jedyny głos w tej sprawie. Głos – и «голос», и «право высказаться», а петь в семь утра ей нечем.',
          'The dressing gown does the talking: mój jedyny głos w tej sprawie. Głos is both a voice and a say, and at seven she has no other.',
        ]
      )
    ),
  ],
  // 8. Out of date, or only in theory.
  [
    easier(
      tiles(
        ['Карта устарела, тут озеро!', 'The map’s out of date, there’s a lake here!'],
        [
          'Mapa jest nieaktualna, tu jest jezioro!',
          'Mapa jest nieaktualna, jest tu jezioro!',
          'Mapa jest nieaktualna, jezioro tu jest!',
          'Mapa jest nieaktualna, tu jezioro jest!',
          'Mapa jest nieaktualna, tu jezioro!',
          'Mapa nieaktualna, tu jest jezioro!',
          'Mapa nieaktualna, jest tu jezioro!',
          'Mapa nieaktualna, tu jezioro!',
          'Nieaktualna jest mapa, tu jest jezioro!',
          'Nieaktualna jest mapa, jest tu jezioro!',
          'Tu jest jezioro, mapa jest nieaktualna!',
          'Jest tu jezioro, mapa jest nieaktualna!',
          'Tu jest jezioro, mapa nieaktualna!',
          'Jest tu jezioro, mapa nieaktualna!',
          'Tu jezioro, mapa jest nieaktualna!',
          'Tu jezioro, mapa nieaktualna!',
        ],
        'mapę nieaktualny jeziora',
        [
          'Ботинки уже промокли. Согласуй прилагательное с картой, а не с озером.',
          'Your boots are already wet. Make the adjective agree with the map, not with the lake.',
        ],
        [
          'Mapa – женского рода: nieaktualna. «Тут озеро» начинается с места: tu jest jezioro.',
          'Mapa is feminine: nieaktualna. “There’s a lake here” starts with the place: tu jest jezioro.',
        ]
      )
    ),
    tiles(
      [
        'Меню неактуально: повар сбежал в Италию.',
        'The menu’s out of date: the chef has run off to Italy.',
      ],
      [
        'Karta dań jest nieaktualna, kucharz uciekł do Włoch.',
        'Karta dań nieaktualna, kucharz uciekł do Włoch.',
        'Karta dań jest nieaktualna, uciekł kucharz do Włoch.',
        'Karta dań jest nieaktualna, kucharz do Włoch uciekł.',
        'Karta dań jest nieaktualna, do Włoch uciekł kucharz.',
        'Nieaktualna jest karta dań, kucharz uciekł do Włoch.',
        'Kucharz uciekł do Włoch, karta dań jest nieaktualna.',
        'Kucharz uciekł do Włoch, karta dań nieaktualna.',
        'Karta jest nieaktualna, kucharz uciekł do Włoch.',
        'Karta nieaktualna, kucharz uciekł do Włoch.',
        'Kucharz uciekł do Włoch, karta jest nieaktualna.',
      ],
      'nieaktualny Włochy Włoszech',
      ['Италия по-польски – во множественном числе.', 'Italy is plural in Polish.'],
      [
        'Karta dań – меню, женский род: nieaktualna. Włochy – множественное число: do Włoch, we Włoszech. Сегодня, видимо, бутерброды.',
        'Karta dań, the menu, is feminine: nieaktualna. Włochy is plural: do Włoch, we Włoszech. Looks like sandwiches tonight.',
      ]
    ),
    harder(
      tiles(
        [
          'Фотография в паспорте вроде бы свежая, но пограничник смотрит на меня и вздыхает.',
          'My passport photo’s supposed to be recent, but the border guard looks at me and sighs.',
        ],
        [
          'Zdjęcie w paszporcie jest niby aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'Zdjęcie w paszporcie niby jest aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'Zdjęcie w paszporcie niby aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'Niby zdjęcie w paszporcie jest aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'Niby zdjęcie w paszporcie aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'W paszporcie zdjęcie jest niby aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'W paszporcie zdjęcie niby jest aktualne, ale pogranicznik patrzy na mnie i wzdycha.',
          'W paszporcie jest niby aktualne zdjęcie, ale pogranicznik patrzy na mnie i wzdycha.',
          'W paszporcie niby jest aktualne zdjęcie, ale pogranicznik patrzy na mnie i wzdycha.',
          'Niby w paszporcie jest aktualne zdjęcie, ale pogranicznik patrzy na mnie i wzdycha.',
          'Zdjęcie w paszporcie jest niby aktualne, ale pogranicznik na mnie patrzy i wzdycha.',
          'Zdjęcie w paszporcie niby jest aktualne, ale pogranicznik na mnie patrzy i wzdycha.',
          'Niby zdjęcie w paszporcie jest aktualne, ale pogranicznik na mnie patrzy i wzdycha.',
          'Zdjęcie w paszporcie jest niby aktualne, ale pogranicznik wzdycha i patrzy na mnie.',
          'Zdjęcie w paszporcie niby jest aktualne, ale pogranicznik wzdycha i patrzy na mnie.',
        ],
        'aktualny mną paszportem',
        [
          '«Вроде бы» – разговорное словечко из четырёх букв.',
          '“Supposed to be” is one casual little word here.',
        ],
        [
          'Niby aktualne – вроде бы свежее, хотя верится с трудом. Patrzeć na kogo? – na mnie, винительный падеж.',
          'Niby aktualne: supposedly recent, though it’s hard to believe. Patrzeć na takes the accusative: na mnie.',
        ]
      )
    ),
  ],
  // 9. An answer of your own.
  [
    easier(
      write(
        ['Ответь: всё в силе, только на час позже.', 'Say it’s still on, just an hour later.'],
        'Tak, aktualna! Tylko przesuńmy ją o godzinę.',
        'Tell Bociana that today’s coffee is still on but should be an hour later. One or two short sentences are enough.',
        [
          'Хватит двух слов раздела: одно про «в силе», другое про «сдвинем».',
          'Two words from the unit will do: one for “still on”, one for “let’s move it”.',
        ],
        [
          'Kawa – женского рода: aktualna, przesuńmy ją. Лишний час у шкафа Бочану только обрадует.',
          'Kawa is feminine: aktualna, przesuńmy ją. Bociana won’t mind another hour at the wardrobe.',
        ],
        [
          [
            'bociana',
            'Skarbie, nasza dzisiejsza kawa jest aktualna? Stoję przed szafą już drugą godzinę!',
          ],
        ]
      )
    ),
    write(
      [
        'Реши, на какой день перенести ужин, и объясни почему.',
        'Decide which day to move the dinner to, and explain why.',
      ],
      'Przełóżmy kolację na niedzielę, bo wtedy wszyscy mają wolne. A pan Rudek i tak nie przyjdzie.',
      'Help Karolina decide when to have the dinner: name a day, one of the three or any other, and give a reason. Leaving it on Saturday is fine too.',
      [
        'Начни с «давай перенесём», а причину дай после bo.',
        'Start with “let’s move” and give the reason after bo.',
      ],
      [
        'Przełóżmy kolację na niedzielę: и ужин, и новый день в винительном падеже. А Рудеку всё равно когда, лишь бы нескоро.',
        'Przełóżmy kolację na niedzielę: both the dinner and the new day are in the accusative. Rudek doesn’t mind when, as long as it isn’t soon.',
      ],
      [
        [
          'karolina',
          'Teodor chce przełożyć sobotnią kolację na piątek, Dzejson na niedzielę, a pan Rudek na przyszły rok. Ratunku!',
        ],
      ]
    ),
    harder(
      write(
        [
          'Сюрприз раскрыт! Предложи новый день и придумай, что сказать Каролине, чтобы она ничего не заподозрила.',
          'The surprise is out! Suggest a new day, and think up something to tell Karolina so that she doesn’t suspect a thing.',
        ],
        'Spokojnie! Przełóżmy przyjęcie z soboty na niedzielę. A Karolinie powiedzmy, że wszystko odwołane, bo coś nam wypadło. Wtedy naprawdę będzie niespodzianka!',
        'Karolina has found out about her surprise party on Saturday. Suggest another day to Szarlotka and a story to tell Karolina so that she suspects nothing. Any plan is fine, the funnier the better. Two to four sentences are enough.',
        [
          'Пригодятся два глагола: «перенести» для друзей и «отменить» для Каролины.',
          'Two verbs will help: “move” for your friends and “cancel” for Karolina.',
        ],
        [
          'Для друзей przyjęcie przełożone, а для Каролины – odwołane. И пусть Шарлотка больше ни о чём не спрашивает!',
          'For your friends the party is przełożone, but for Karolina it’s odwołane. And Szarlotka had better not ask any more questions!',
        ],
        [
          [
            'szarlotka',
            'Ojej! Karolina już wie, że w sobotę szykujemy dla niej niespodziankę! A ja tylko zapytałam, jaki lubi tort!',
          ],
        ]
      )
    ),
  ],
  // 10. Shift it: to a time, to a month, by half a metre.
  [
    easier(
      tiles(
        [
          'Сегодня воскресенье, давай сдвинем завтрак на одиннадцать.',
          'It’s Sunday, let’s move breakfast to eleven.',
        ],
        [
          'Jest niedziela, przesuńmy śniadanie na jedenastą.',
          'Jest niedziela, śniadanie przesuńmy na jedenastą.',
          'Jest niedziela, przesuńmy na jedenastą śniadanie.',
          'Jest niedziela, śniadanie na jedenastą przesuńmy.',
          'Jest niedziela, na jedenastą przesuńmy śniadanie.',
          'Niedziela jest, przesuńmy śniadanie na jedenastą.',
          'Niedziela jest, śniadanie przesuńmy na jedenastą.',
          'Niedziela, przesuńmy śniadanie na jedenastą.',
          'Przesuńmy śniadanie na jedenastą, jest niedziela.',
          'Przesuńmy śniadanie na jedenastą, niedziela jest.',
          'Śniadanie przesuńmy na jedenastą, jest niedziela.',
          'Przesuńmy na jedenastą śniadanie, jest niedziela.',
        ],
        'jedenaście śniadaniu niedzieli',
        [
          'Кровать не отпускает. Вспомни, как звучит «в девять»: o dziewiątej.',
          'The bed won’t let you go. Think of “at nine”: o dziewiątej.',
        ],
        [
          'Часы называют порядковыми числительными: jedenasta, отсюда na jedenastą. Jedenaście – просто число.',
          'Hours are ordinals: jedenasta, so na jedenastą. Jedenaście is just the number.',
        ]
      )
    ),
    tiles(
      [
        'Отпуск нам сдвинули на ноябрь, покупаю резиновые сапоги.',
        'They’ve moved our holiday to November, so I’m buying wellies.',
      ],
      [
        'Przesunęli nam urlop na listopad, kupuję kalosze.',
        'Urlop przesunęli nam na listopad, kupuję kalosze.',
        'Urlop nam przesunęli na listopad, kupuję kalosze.',
        'Urlop nam na listopad przesunęli, kupuję kalosze.',
        'Przesunęli nam na listopad urlop, kupuję kalosze.',
        'Na listopad przesunęli nam urlop, kupuję kalosze.',
        'Na listopad nam przesunęli urlop, kupuję kalosze.',
        'Nam przesunęli urlop na listopad, kupuję kalosze.',
        'Nam urlop przesunęli na listopad, kupuję kalosze.',
        'Przesunęli nam urlop na listopad, kalosze kupuję.',
        'Urlop przesunęli nam na listopad, kalosze kupuję.',
        'Kupuję kalosze, przesunęli nam urlop na listopad.',
        'Kupuję kalosze, urlop przesunęli nam na listopad.',
        'Kupuję kalosze, urlop nam przesunęli na listopad.',
      ],
      'listopada nas kaloszy',
      [
        'Кому сдвинули – дательный падеж, на какой месяц – винительный.',
        'Who it happened to is in the dative, the new month in the accusative.',
      ],
      [
        'Przesunęli nam urlop: nam показывает, кого это коснулось. Kalosze сегодня – резиновые сапоги, а не калоши. Для польского ноября – в самый раз.',
        'Nam shows who it happened to: przesunęli nam urlop. Kalosze are wellies, just the thing for a Polish November.',
      ]
    ),
    harder(
      tiles(
        [
          'Достаточно сдвинуть шкаф на полметра, и никто не заметит пятно на стене.',
          'Just move the wardrobe half a metre and nobody will notice the stain on the wall.',
        ],
        [
          'Wystarczy przesunąć szafę o pół metra i nikt nie zauważy plamy na ścianie.',
          'Wystarczy szafę przesunąć o pół metra i nikt nie zauważy plamy na ścianie.',
          'Wystarczy przesunąć o pół metra szafę i nikt nie zauważy plamy na ścianie.',
          'Wystarczy o pół metra przesunąć szafę i nikt nie zauważy plamy na ścianie.',
          'Wystarczy szafę o pół metra przesunąć i nikt nie zauważy plamy na ścianie.',
          'Szafę wystarczy przesunąć o pół metra i nikt nie zauważy plamy na ścianie.',
          'Wystarczy przesunąć szafę o pół metra i plamy na ścianie nikt nie zauważy.',
          'Wystarczy szafę przesunąć o pół metra i plamy na ścianie nikt nie zauważy.',
          'Szafę wystarczy przesunąć o pół metra i plamy na ścianie nikt nie zauważy.',
          'Wystarczy przesunąć szafę o pół metra i nikt plamy na ścianie nie zauważy.',
          'Szafę wystarczy przesunąć o pół metra i nikt plamy na ścianie nie zauważy.',
          'Wystarczy przesunąć szafę o pół metra i nikt na ścianie nie zauważy plamy.',
          'Wystarczy przesunąć szafę o pół metra i nikt nie zauważy na ścianie plamy.',
          'Wystarczy przesunąć szafę o pół metra i na ścianie nikt nie zauważy plamy.',
          'Wystarczy przesunąć szafę o pół metra i nikt na ścianie plamy nie zauważy.',
          'Nikt nie zauważy plamy na ścianie, wystarczy przesunąć szafę o pół metra.',
        ],
        'plamę ścianę metry',
        [
          'Проверь предлог перед «полметра» и падеж пятна.',
          'Mind the preposition before “half a metre” and the case of the stain.',
        ],
        [
          'O pół metra – на полметра: przesunąć o годится и для мебели. После отрицания – родительный падеж: plamy.',
          'O pół metra: przesunąć o works for furniture too. The negative takes the genitive: plamy.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  adresów: ['адресов', 'addresses'],
  babcia: ['бабушка', 'Grandma'],
  bananów: ['бананов', 'bananas'],
  'bez nich': ['без них', 'without them'],
  biblioteka: ['библиотека', 'the library'],
  biblioteki: ['библиотеку, библиотеки', 'library'],
  czytelnicy: ['читатели', 'readers'],
  'dla niej': ['для неё', 'for her'],
  'do lekarza': ['к врачу', 'to see a doctor'],
  'dodatkowa godzina': ['лишний час', 'an extra hour'],
  dowcipy: ['анекдоты', 'jokes'],
  drodzy: ['дорогие', 'dear'],
  drogi: ['дорогой', 'dear'],
  dwudziestu: ['двадцати', 'twenty'],
  dzieci: ['дети', 'the children'],
  'dzisiejszego brydża': ['сегодняшний бридж', 'today’s bridge game'],
  hej: ['привет', 'hey'],
  'idziemy do muzeum': ['идём в музей', 'we’re going to the museum'],
  innego: ['другого', 'another'],
  jutrzejsza: ['завтрашняя', 'tomorrow’s'],
  'już drugą godzinę': ['уже второй час', 'for over an hour now'],
  kino: ['кино', 'the cinema'],
  kolejkach: ['очередях', 'queues'],
  króla: ['короля', 'a king'],
  książek: ['книг', 'of books'],
  książki: ['книги', 'the books'],
  lista: ['список', 'list'],
  lotnisku: ['аэродроме', 'the airfield'],
  ławki: ['скамейки', 'benches'],
  'mają wolne': ['отдыхают, у них выходной', 'have the day off'],
  małpom: ['обезьянам', 'for the monkeys'],
  małpy: ['обезьяны', 'the monkeys'],
  mikołaju: ['Санта (обращение)', 'Santa (addressing him)'],
  'mój jedyny głos': [
    'мой единственный голос, моё единственное слово',
    'my only voice, my only say',
  ],
  'nasza dzisiejsza kawa': ['наш сегодняшний кофе', 'our coffee today'],
  'nie dotyczy to pana': [
    'это не относится к тому господину',
    'this doesn’t apply to the gentleman',
  ],
  'nie odróżniam': ['не отличаю', 'I can’t tell'],
  'nie podoba jej się': ['ей не нравится', 'she doesn’t like'],
  niedzielny: ['воскресный', 'Sunday'],
  niespodziankę: ['сюрприз', 'a surprise'],
  'notesie babci': ['записной книжке бабушки', 'Grandma’s address book'],
  'nowa godzina': ['новое время', 'the new time'],
  'o godzinę': ['на час', 'by an hour'],
  obiadu: ['обед', 'lunch'],
  'od damy': ['от дамы', 'from a queen'],
  'od dwudziestu lat czyta': ['уже двадцать лет читает', 'has been reading for twenty years'],
  'od lat opowiada': ['уже много лет рассказывает', 'has been telling for years'],
  odwołała: ['отменила', 'cancelled'],
  odwołana: ['отменена', 'cancelled'],
  odwołuję: ['отменяю', 'I’m cancelling'],
  ogłoszenia: ['объявления', 'the notice'],
  ojej: ['ой', 'oh dear'],
  'pana tadeusza': ['«Пана Тадеуша», поэму Мицкевича', 'Pan Tadeusz, an epic poem'],
  piątku: ['пятницы', 'Friday'],
  planuje: ['планирует', 'is planning'],
  'po co': ['зачем', 'what for'],
  podobno: ['говорят', 'apparently'],
  pokaże: ['покажет', 'will show'],
  potrzebna: ['нужна', 'needed'],
  pozdrawiamy: ['всего доброго', 'best wishes'],
  pójdą: ['пойдут', 'will go'],
  prądu: ['электричества', 'electricity'],
  profesorowi: ['профессору', 'the professor'],
  przeczytasz: ['прочтёшь', 'will you read'],
  przesuńmy: ['давай сдвинем', 'let’s move'],
  'przyjdź do mnie': ['приходи ко мне', 'come to my place'],
  'przyszły rok': ['следующий год', 'next year'],
  ratunku: ['помогите', 'help'],
  remontu: ['ремонта', 'renovation work'],
  rodzice: ['родители', 'parents'],
  rosół: ['куриный бульон', 'chicken broth'],
  rower: ['велосипед', 'a bike'],
  'sam już nie pamięta': ['сам уже не помнит', 'can’t remember himself'],
  'są nadal': ['по-прежнему', 'are still'],
  'schował mi okulary': ['спрятал мои очки', 'has hidden my glasses'],
  'skaczę ze spadochronem': ['прыгаю с парашютом', 'I’m doing a parachute jump'],
  'sobotnią kolację': ['субботний ужин', 'Saturday’s dinner'],
  stara: ['старый', 'the old'],
  szafą: ['шкафом', 'the wardrobe'],
  szlafroku: ['халате', 'my dressing gown'],
  szybko: ['быстро', 'quickly'],
  szykujemy: ['готовим', 'we’re preparing'],
  'te same': ['одни и те же', 'the same'],
  termosie: ['термосе', 'a flask'],
  'w tej sprawie': ['в этом вопросе', 'in this matter'],
  wycieczka: ['экскурсия', 'trip'],
  'wynika z': ['следует из', 'follows from'],
  'za rogiem': ['за углом', 'round the corner'],
  'zapytał o zdanie': ['спросил о мнении', 'asked for an opinion'],
  zapytałam: ['я спросила', 'I asked'],
  'zjeść lody': ['съесть мороженое', 'eat the ice cream'],
  'zjeść wszystkie lody': ['съесть всё мороженое', 'eat all the ice cream'],
  zoo: ['зоопарк', 'the zoo'],
  zwrotu: ['возврата', 'return'],
};
