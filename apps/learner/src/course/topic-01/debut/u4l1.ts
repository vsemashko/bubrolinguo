import type { Words } from '../../../concert/words.ts';
import { match, meaning, next, reply, tiles, write, type Debut } from '../../author.ts';

/** Dzejson is afraid of the dentist, and Szarlotka at the front desk helps too quickly. */
export const debut: Debut = {
  title: ['Зуб подождёт', 'The tooth can wait'],
  goal: [
    'Перенеси, отмени или подтверди визит так, чтобы все поняли одинаково.',
    'Move, cancel or confirm an appointment so that nobody gets it wrong.',
  ],
  listening: { first: [2, 4], again: [5, 10] },
  tasks: [
    meaning(
      'Co Dzejson chciał powiedzieć?',
      {
        lines: [
          [
            'narrator',
            'Dzejson dzwoni do dentysty. Telefon odbiera Szarlotka, która pracuje tam od wczoraj.',
          ],
          ['dzejson', 'Siema! Mam jutro wizytę, ale coś mi wypadło.'],
          ['szarlotka', 'Ojej! Plomba?'],
        ],
      },
      'coś mi wypadło',
      ['Wypadła mu plomba.', 'Jutro nie przyjdzie.', 'Zgubił adres.'],
      1,
      [
        'Так говорят, когда подробности лучше не уточнять.',
        'It’s what people say when they’d rather not go into detail.',
      ],
      [
        'Coś mi wypadło – «у меня кое-что случилось», поэтому не приду. Буквально – «что-то выпало», и у зубного это звучит тревожно.',
        'Coś mi wypadło: something’s come up. Literally it’s “something fell out”, and a dentist’s is the worst place to say it.',
      ]
    ),
    {
      ...meaning(
        'Co z wizytą Dzejsona u dentysty?',
        {
          lines: [
            ['dzejson', 'Chciałem tylko przełożyć wizytę na przyszły tydzień!'],
            ['szarlotka', 'Ojej! A ja już ją odwołałam!'],
          ],
        },
        'przełożyć',
        ['Został stary termin.', 'Jest już nowy termin.', 'Nie ma już terminu.'],
        2,
        [
          'Джейсон просил об одном, а Шарлотка сделала другое.',
          'Dzejson asked for one thing, and Szarlotka did another.',
        ],
        [
          'Przełożyć – перенести на другой день, odwołać – отменить совсем. Шарлотка, как всегда, помогла раньше, чем дослушала.',
          'Przełożyć is to move to another day, odwołać is to call off altogether. As usual, Szarlotka helped before she’d heard the end.',
        ]
      ),
      noGloss: ['przełożyć', 'odwołałam'],
    },
    tiles(
      ['Есть ли другое время на этой неделе?', 'Is there another slot this week?'],
      [
        'Czy jest inny termin w tym tygodniu?',
        'Czy jest w tym tygodniu inny termin?',
        'Czy w tym tygodniu jest inny termin?',
        'Czy inny termin jest w tym tygodniu?',
        'Jest inny termin w tym tygodniu?',
        'Jest w tym tygodniu inny termin?',
        'W tym tygodniu jest inny termin?',
      ],
      'na tej tydzień',
      [
        '«Время» у врача – это termin. И предлог здесь не такой, как в русском.',
        'A slot is a termin, and “this week” needs a preposition in Polish.',
      ],
      [
        'W tym tygodniu – «на этой неделе». Termin – назначенный день и час, а czas – время вообще.',
        'W tym tygodniu: this week. Termin is an agreed day and hour, while czas is time in general.',
      ]
    ),
    meaning(
      'Po co Dzejson ma zadzwonić za pięć minut?',
      {
        lines: [
          ['szarlotka', 'Następny wolny termin jest dopiero w marcu.'],
          ['dzejson', 'W marcu?! Przecież ząb boli mnie teraz!'],
          [
            'teodor',
            'Ja mam wizytę w piątek, ale muszę ją odwołać, bo tego dnia pracuję na budowie. Zadzwoń tam jeszcze raz za pięć minut.',
          ],
        ],
      },
      'odwołać',
      [
        'Żeby umówić się na piątek.',
        'Żeby odwołać wizytę Teodora.',
        'Żeby przełożyć wizytę na marzec.',
      ],
      0,
      [
        'Кто собирается отменить визит и когда освободится место?',
        'Who plans to cancel an appointment, and which day will that free up?',
      ],
      [
        'Muszę ją odwołać – «мне придётся её отменить», и пятница освободится. Теодор всё рассчитал: пяти минут хватит.',
        'Muszę ją odwołać: I have to cancel it, so his Friday will be free. Teodor has done the sums: five minutes is enough.',
      ]
    ),
    match(
      [
        ['przełożyć na jutro', 'перенести на завтра', 'to move to tomorrow'],
        ['przesunąć o godzinę', 'сдвинуть на час', 'to move by an hour'],
        ['odwołać', 'отменить', 'to cancel'],
        ['dalej aktualne', 'всё ещё в силе', 'still on'],
        ['coś mi wypadło', 'у меня кое-что случилось', 'something’s come up'],
      ],
      [
        'Na говорит, на когда, а o – на сколько.',
        'Na tells you when it will be, o tells you by how much it moves.',
      ],
      [
        'Przełożyć na jutro, но przesunąć o godzinę: по-русски оба раза «на», по-польски предлоги разные.',
        'Przełożyć na jutro: to a new day. Przesunąć o godzinę: by an hour, earlier or later.',
      ]
    ),
    tiles(
      [
        'Зубную боль не получится перенести на понедельник.',
        'There’s no way to move a toothache to Monday.',
      ],
      [
        'Bólu zęba nie da się przełożyć na poniedziałek.',
        'Nie da się przełożyć bólu zęba na poniedziałek.',
        'Nie da się bólu zęba przełożyć na poniedziałek.',
        'Nie da się przełożyć na poniedziałek bólu zęba.',
        'Bólu zęba nie da się na poniedziałek przełożyć.',
        'Bólu zęba na poniedziałek nie da się przełożyć.',
        'Bólu zęba przełożyć na poniedziałek nie da się.',
        'Bólu zęba przełożyć na poniedziałek się nie da.',
        'Na poniedziałek nie da się przełożyć bólu zęba.',
        'Na poniedziałek bólu zęba nie da się przełożyć.',
      ],
      'ból ząb wolno',
      [
        '«Не получится» – короткое выражение с глаголом dać. И чего не перенести?',
        '“There’s no way” is a short expression with dać. After nie, mind the case.',
      ],
      [
        'Nie da się – «не получится», nie wolno – «запрещено». После отрицания родительный: bólu zęba.',
        'Nie da się: it can’t be done. Nie wolno: it isn’t allowed. After nie the object goes into the genitive, bólu zęba.',
      ]
    ),
    meaning(
      'Dzejson chce przyjść w piątek. Co powinien zrobić?',
      {
        lines: [
          [
            'szarlotka',
            'Piszę w sprawie piątku! Jeśli termin jest nieaktualny, zadzwoń do czwartku. Ten, kto nie zadzwoni i nie przyjdzie, kupuje lody dla całej poczekalni!',
          ],
        ],
      },
      'nieaktualny',
      ['Zadzwonić do czwartku.', 'Kupić wszystkim lody.', 'Po prostu przyjść.'],
      2,
      [
        'Звонить нужно всем или только некоторым?',
        'Does everybody have to ring, or only some people?',
      ],
      [
        'Nieaktualny – «уже не в силе»: звонит только тот, кто не придёт. Ten, kto… – «тот, кто…».',
        'Nieaktualny means it’s off, so only those who aren’t coming have to ring. Ten, kto… is “anyone who…”.',
      ]
    ),
    reply(
      [
        'Джейсон боится звонить сам. Спроси за него, в силе ли ещё пятница.',
        'Dzejson is too scared to ring. Ask for him whether Friday is still on.',
      ],
      [['szarlotka', 'Gabinet dentystyczny, słucham!']],
      [
        'Czy piątek jest jeszcze aktualny?',
        'Czy piątek jest nadal aktualny?',
        'Czy piątek jest dalej aktualny?',
        'Czy piątek jest wciąż aktualny?',
        'Czy piątek jest aktualny?',
        'Czy piątek jeszcze jest aktualny?',
        'Czy piątek nadal jest aktualny?',
        'Czy piątek dalej jest aktualny?',
        'Czy piątek wciąż jest aktualny?',
        'Czy piątek jeszcze aktualny?',
        'Czy piątek nadal aktualny?',
        'Czy piątek dalej aktualny?',
        'Piątek jest jeszcze aktualny?',
        'Piątek jest nadal aktualny?',
        'Piątek jest dalej aktualny?',
        'Piątek jest aktualny?',
        'Piątek nadal aktualny?',
        'Piątek dalej aktualny?',
        'Piątek jeszcze aktualny?',
        'Piątek aktualny?',
        'Czy termin w piątek jest jeszcze aktualny?',
        'Czy termin w piątek jest nadal aktualny?',
        'Czy termin w piątek jest aktualny?',
        'Czy wizyta w piątek jest jeszcze aktualna?',
        'Czy wizyta w piątek jest nadal aktualna?',
        'Czy wizyta w piątek jest dalej aktualna?',
        'Czy wizyta w piątek jest aktualna?',
        'Czy wizyta Dzejsona w piątek jest jeszcze aktualna?',
        'Czy wizyta Dzejsona w piątek jest nadal aktualna?',
        'Czy wizyta Dzejsona w piątek jest aktualna?',
        'Czy piątkowa wizyta jest jeszcze aktualna?',
        'Czy piątkowa wizyta jest nadal aktualna?',
        'Czy piątkowa wizyta jest aktualna?',
      ],
      [
        'Начни с Czy piątek… «В силе» – одно прилагательное.',
        'Start with Czy piątek… “On” is one adjective, and piątek is masculine.',
      ],
      [
        'Czy piątek jest jeszcze aktualny? Один вопрос накануне, и никто не приедет зря. Вместо jeszcze подойдут nadal и dalej.',
        'Czy piątek jest jeszcze aktualny? One question the day before can save a trip. Nadal and dalej work as well as jeszcze.',
      ]
    ),
    next(
      [
        ['narrator', 'Piątek. W poczekalni ząb nagle przestaje boleć.'],
        ['dzejson', 'Szarlotko, da się tę wizytę trochę przesunąć?'],
        ['szarlotka', 'Jasne! Jak bardzo?'],
      ],
      'dzejson',
      ['Na rok!', 'O rok!', 'Za rok!'],
      1,
      [
        'Шарлотка спрашивает не «когда?», а «на сколько?».',
        'She isn’t asking when. She’s asking by how much.',
      ],
      [
        'Przesunąć o rok: сдвиг по времени всегда с o. Za rok – «через год», na rok – «сроком на год».',
        'Przesunąć o rok: to move something by a year. Za rok is in a year’s time, na rok is for a year.',
      ]
    ),
    write(
      [
        'Откажись: у тебя появились срочные дела. И попроси другое время.',
        'Say no because something’s come up, and ask for another slot.',
      ],
      'Niestety coś mi wypadło i dziś nie dam rady. Czy jest inny termin, na przykład w przyszłym tygodniu?',
      'Refuses the appointment politely, says that something has come up and asks for another date.',
      [
        'Причину можно не уточнять: Niestety coś mi… Потом спроси про inny termin.',
        'You needn’t explain: Niestety coś mi… Then ask for an inny termin.',
      ],
      [
        'Coś mi wypadło и сразу inny termin: ты отказываешься, но не исчезаешь.',
        'Coś mi wypadło, then inny termin at once: you’re saying no, but you aren’t running away.',
      ],
      [['szarlotka', 'Dzejson uciekł przez okno, więc mam wolny fotel! Może ty? Za pięć minut!']]
    ),
  ],
};

export const words: Words = {
  boleć: ['болеть', 'hurting'],
  całej: ['всего', 'the whole'],
  chciał: ['хотел', 'wanted'],
  dentystyczny: ['стоматологический', 'dental'],
  'do czwartku': ['до четверга', 'by Thursday'],
  gabinet: ['кабинет', 'surgery'],
  idzie: ['идёт', 'is going'],
  jasne: ['конечно', 'sure'],
  kupuje: ['покупает', 'buys'],
  'ma zadzwonić': ['должен позвонить', 'is supposed to ring'],
  marcu: ['марте', 'March'],
  odwołałam: ['я отменила', 'I’ve cancelled'],
  plomba: ['пломба', 'a filling'],
  poczekalni: ['приёмной', 'the waiting room'],
  przestaje: ['перестаёт', 'stops'],
  'przez okno': ['через окно', 'through the window'],
  słucham: ['слушаю', 'yes, hello'],
  'tego dnia': ['в этот день', 'that day'],
  'ten, kto': ['тот, кто', 'whoever'],
  tydzień: ['неделю', 'week'],
  uciekł: ['сбежал', 'has run away'],
  'w sprawie': ['насчёт', 'about'],
  wizytą: ['визитом', 'visit'],
  'wolny fotel': ['свободное кресло', 'a free chair'],
  zadzwoni: ['позвонит', 'will call'],
};
