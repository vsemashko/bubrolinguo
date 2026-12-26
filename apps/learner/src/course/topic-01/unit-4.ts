import { bi } from '../../concert/schema.ts';
import {
  fact,
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  tiles,
  tuneIn,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';
import { threePosters } from './stories.ts';

const id = 't01u4';

const words = lesson(
  id + 'l1',
  'words',
  'teodor',
  ['Перенести или отменить?', 'Move it or cancel it?'],
  ['Скажи, что стало с планом.', 'Say what has happened to the plan.'],
  [
    meaning(
      'Co wiemy o spotkaniu?',
      { context: 'Przełożyli spotkanie z wtorku na czwartek.' },
      'przełożyli',
      ['Odbędzie się w czwartek.', 'W ogóle się nie odbędzie.', 'Odbędzie się dwa razy.'],
      0,
      ['Встреча была во вторник. А теперь?', 'It was on Tuesday. And now?'],
      [
        'Przełożyć z… na… – перенести с одного дня на другой.',
        'Przełożyć z… na… is to move something from one day to another.',
      ]
    ),
    tiles(
      [
        'Перенесём встречу со среды на пятницу?',
        'Shall we move the meeting from Wednesday to Friday?',
      ],
      [
        'Przełożymy spotkanie ze środy na piątek?',
        'Spotkanie przełożymy ze środy na piątek?',
        'Przełożymy ze środy na piątek spotkanie?',
      ],
      'środę piątku spotkaniu',
      ['Z + родительный, na + винительный.', 'Z takes the genitive, na the accusative.'],
      [
        'Говорим ze środy na piątek. Перед środy форма ze облегчает произношение.',
        'Say ze środy na piątek. The form ze makes the consonants easier to pronounce.',
      ]
    ),
    meaning(
      'Co wiemy o koncercie?',
      { context: 'Bociana straciła głos, więc musieli odwołać koncert.' },
      'odwołać',
      ['Zaczął się za wcześnie.', 'Nie odbędzie się.', 'Odbędzie się bez publiczności.'],
      1,
      ['Может ли Бочана петь?', 'Can Bociana sing?'],
      [
        'Odwołać – отменить. Если концерт просто в другой день, говорят przełożyć.',
        'Odwołać is to cancel. If it’s just on another day, it’s przełożyć.',
      ]
    ),
    tiles(
      ['Можем сдвинуть встречу на час?', 'Can we move the meeting by an hour?'],
      [
        'Możemy przesunąć spotkanie o godzinę?',
        'Możemy spotkanie przesunąć o godzinę?',
        'Możemy o godzinę przesunąć spotkanie?',
        'Spotkanie możemy przesunąć o godzinę?',
        'O godzinę możemy przesunąć spotkanie?',
      ],
      'na godziny przesunęli',
      ['Сдвинуть на сколько? Здесь другой предлог.', 'By how much? Mind the preposition.'],
      [
        'O godzinę – на час, это разница. Na godzinę значило бы «на один час», как срок.',
        'O godzinę is the difference: by an hour. Na godzinę would mean “for an hour”.',
      ]
    ),
    meaning(
      'Dlaczego Dzejson nie przyjdzie?',
      {
        lines: [
          ['szarlotka', 'Nakryć też dla ciebie? Dziś twoje ulubione pierogi!'],
          ['dzejson', 'Nie przyjdę na kolację. Coś mi wypadło.'],
        ],
      },
      'coś mi wypadło',
      [
        'Zgubił coś w drodze na kolację.',
        'Ma już inne plany od tygodnia.',
        'Nagle ma pilną sprawę.',
      ],
      2,
      [
        'Его планы изменились заранее или в последний момент?',
        'Did his plans change in advance or at the last minute?',
      ],
      [
        'Coś mi wypadło – у меня кое-что случилось, возникло срочное дело. Подробностей никто не ждёт.',
        'Coś mi wypadło: something’s come up. Nobody expects any details.',
      ]
    ),
    tiles(
      ['У меня кое-что случилось, я не смогу прийти.', 'Something’s come up, so I can’t make it.'],
      ['Coś mi wypadło, nie dam rady przyjść.', 'Coś mi wypadło, przyjść nie dam rady.'],
      'mnie radę wypadł',
      ['Что-то случилось у кого? Краткая форма.', 'Came up for whom? Use the short form.'],
      [
        'Coś – среднего рода, поэтому wypadło. Кому? – mi.',
        'Coś is neuter, hence wypadło. The person is in the dative: mi.',
      ]
    ),
    gap(
      'Ta oferta jest już ___. Skończyła się wczoraj.',
      ['aktualna', 'nieaktualne', 'nieaktualna'],
      2,
      ['Предложение ещё действует?', 'Is the offer still on?'],
      [
        'Oferta – женского рода: nieaktualna. О плане или встрече часто спрашивают: to aktualne?',
        'Oferta is feminine: nieaktualna. About a plan people ask: to aktualne?',
      ]
    ),
    meaning(
      'O co pyta Karolina?',
      { lines: [['karolina', 'Umawialiśmy się na sobotę. To dalej aktualne?']] },
      'aktualne',
      ['Czy sobota już minęła.', 'Czy plan się nie zmienił.', 'Czy wszyscy już przyszli.'],
      1,
      ['О субботе договорились раньше.', 'They agreed on Saturday earlier.'],
      [
        'To dalej aktualne? – всё в силе? Удобный короткий вопрос накануне встречи.',
        'To dalej aktualne? is “Is it still on?”, a handy question the day before.',
      ]
    ),
    tiles(
      [
        'Этот день мне не подходит. Давай найдём другой.',
        'That day doesn’t work for me. Let’s find another.',
      ],
      ['Ten termin mi nie pasuje, znajdźmy inny.', 'Nie pasuje mi ten termin, znajdźmy inny.'],
      'terminu innego znaleźć',
      ['«Давай найдём» – одно слово.', '“Let’s find” is one word.'],
      [
        'Termin – назначенный день или час. Znajdźmy – давай найдём.',
        'Termin is an agreed day or time. Znajdźmy is “let’s find”.',
      ]
    ),
    scene(
      'O której będzie wizyta?',
      {
        lines: [
          ['teodor', 'Mam wizytę o dziesiątej, ale muszę ją przesunąć o dwie godziny.'],
          ['szarlotka', 'Wcześniej czy później?'],
          ['teodor', 'Później. Rano jestem na budowie.'],
        ],
      },
      ['O ósmej.', 'O dziesiątej.', 'O dwunastej.'],
      2,
      ['O dwie godziny: в какую сторону?', 'O dwie godziny, but which way?'],
      [
        'Przesunąć o dwie godziny – сдвинуть на два часа. Później – значит, на двенадцать.',
        'Przesunąć o dwie godziny: by two hours. Później makes it twelve.',
      ]
    ),
  ]
);

const practice = lesson(
  id + 'l3',
  'mixed',
  'karolina',
  ['Когда же?', 'So when is it?'],
  ['Договорись заново.', 'Make new arrangements.'],
  [
    tiles(
      ['Врач отменил сегодняшние приёмы.', 'The doctor has cancelled today’s appointments.'],
      [
        'Lekarz odwołał dzisiejsze wizyty.',
        'Dzisiejsze wizyty lekarz odwołał.',
        'Lekarz dzisiejsze wizyty odwołał.',
      ],
      'odwołała dzisiejszą wizyta',
      ['Какое прилагательное согласуется с wizyty?', 'Which adjective agrees with wizyty?'],
      [
        'Dzisiejsze wizyty – сегодняшние приёмы. Так же: jutrzejsze, wczorajsze.',
        'Dzisiejsze wizyty: today’s appointments. Likewise jutrzejsze, wczorajsze.',
      ]
    ),
    gap(
      'Zebranie przełożyli z czwartku ___ poniedziałek.',
      ['do', 'na', 'w'],
      1,
      ['Перенести с чего на что?', 'Move from what to what?'],
      [
        'Przełożyć z czwartku na poniedziałek: na + винительный падеж.',
        'Przełożyć z czwartku na poniedziałek: na plus the accusative.',
      ]
    ),
    tiles(
      ['Давай сдвинем ужин на полчаса.', 'Let’s move dinner by half an hour.'],
      [
        'Przesuńmy kolację o pół godziny.',
        'Kolację przesuńmy o pół godziny.',
        'Przesuńmy o pół godziny kolację.',
      ],
      'kolacja na godzinę',
      ['После pół – родительный падеж.', 'Pół takes the genitive.'],
      [
        'O pół godziny – на полчаса. Przesuńmy – давай сдвинем.',
        'O pół godziny: by half an hour. Przesuńmy: let’s move it.',
      ]
    ),
    scene(
      'Na kiedy Karolina zaprasza Teodora?',
      {
        lines: [
          ['teodor', 'Niedziela jest dalej aktualna?'],
          ['karolina', 'Jak najbardziej! Tylko zamiast o drugiej przyjdź o trzeciej.'],
        ],
      },
      ['Na poniedziałek o drugiej.', 'Na niedzielę o drugiej.', 'Na niedzielę o trzeciej.'],
      2,
      [
        'Что Каролина подтверждает, а что меняет после zamiast?',
        'What does Karolina confirm, and what does she change after zamiast?',
      ],
      [
        'Jak najbardziej подтверждает воскресенье. Zamiast o drugiej przyjdź o trzeciej значит «вместо двух приходи к трём».',
        'Jak najbardziej confirms Sunday. Zamiast o drugiej przyjdź o trzeciej means “come at three instead of two”.',
      ]
    ),
    tiles(
      ['Поезд отменили, поедем автобусом.', 'They’ve cancelled the train, so we’ll take the bus.'],
      [
        'Odwołali pociąg, pojedziemy autobusem.',
        'Pociąg odwołali, pojedziemy autobusem.',
        'Odwołali pociąg, autobusem pojedziemy.',
        'Pociąg odwołali, autobusem pojedziemy.',
      ],
      'pociągu autobus pojechać',
      ['Поедем чем? Творительный падеж.', 'By what? Use the instrumental.'],
      [
        'Odwołali без подлежащего – «отменили», неважно кто. Jechać czym? – autobusem.',
        'Odwołali with no subject: “they” cancelled it, whoever they are. Jechać takes the instrumental: autobusem.',
      ]
    ),
    gap(
      'Przykro mi, coś mi ___. Spotkajmy się kiedy indziej.',
      ['wypadło', 'wypadł', 'wypadła'],
      0,
      ['Какого рода слово coś?', 'What gender is coś?'],
      [
        'Coś – среднего рода: coś wypadło, coś się stało.',
        'Coś is neuter: coś wypadło, coś się stało.',
      ]
    ),
    tiles(
      ['У вас есть другое свободное время?', 'Do you have another slot free?'],
      [
        'Czy ma pani inny wolny termin?',
        'Czy pani ma inny wolny termin?',
        'Ma pani inny wolny termin?',
        'Pani ma inny wolny termin?',
      ],
      'innego terminu masz',
      ['Вежливо, женщине в регистратуре.', 'Politely, to the woman at the front desk.'],
      [
        'Ma pani – у вас есть, вежливо. Masz сказали бы другу.',
        'Ma pani is the polite form. Masz is for a friend.',
      ]
    ),
    gap(
      'Wizytę przesunęli ___ godzinę: zamiast o drugiej jest o trzeciej.',
      ['o', 'w', 'przez'],
      0,
      ['Это разница между двумя и тремя.', 'It’s the difference between two and three.'],
      [
        'O godzinę – на час позже или раньше. Na trzecią – на три часа.',
        'O godzinę: by an hour. Na trzecią: to three o’clock.',
      ]
    ),
    scene(
      'Jaki termin proponuje Dzejson?',
      {
        listen:
          'Dzień dobry, tu salon Dzejsona. Pani wizyta w piątek jest nieaktualna, bo mam turniej. Mogę panią przyjąć dzień wcześniej, o tej samej porze.',
        actor: 'dzejson',
      },
      [
        'Sobotę o tej samej porze.',
        'Czwartek o tej samej porze.',
        'Piątek o późniejszej godzinie.',
      ],
      1,
      ['Dzień wcześniej – это когда?', 'When is dzień wcześniej?'],
      [
        'На день раньше пятницы – четверг. Время то же: o tej samej porze.',
        'A day before Friday is Thursday. The time stays the same: o tej samej porze.',
      ]
    ),
    tiles(
      ['План не изменился, всё в силе.', 'The plan hasn’t changed, everything still stands.'],
      [
        'Plan się nie zmienił, wszystko jest aktualne.',
        'Plan nie zmienił się, wszystko jest aktualne.',
        'Plan się nie zmienił, wszystko aktualne.',
        'Plan nie zmienił się, wszystko aktualne.',
      ],
      'aktualny wszystkie zmieniła',
      ['Wszystko – средний род.', 'Wszystko is neuter.'],
      [
        'Wszystko jest aktualne – всё в силе. О плане: plan jest aktualny.',
        'Wszystko jest aktualne: it all still stands. About a plan: plan jest aktualny.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Курс пунктуальности', 'The punctuality course'],
  [
    'Преподаватель опаздывает, и расписание рассыпается прямо в эфире.',
    'The teacher is running late, and the whole timetable falls apart on air.',
  ],
  [
    tuneIn(
      ['przesunąć', 'сдвинуть, отложить', 'to put back, to delay'],
      ['odwołany', 'отменён', 'cancelled'],
      ['inny termin', 'другое время', 'another time'],
      ['zegarek', 'наручные часы', 'a watch']
    ),
    scene(
      'Kto ma kłopot z punktualnością?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i „Co się zmieniło”, czyli plan domu kultury na dziś. Radzę zapisywać go ołówkiem, ponieważ wczoraj zmieniły się nawet zmiany. Za pół godziny, o osiemnastej, zaczyna się kurs punktualności. Kto się spóźni, nie dostanie certyfikatu! Natomiast spotkanie klubu samotnych jest odwołane, bo zapisała się tylko jedna osoba.',
          ],
          [
            'professor',
            'Halo, pani Karolino? Tu profesor Żubrowski. To ja prowadzę ten kurs. Obawiam się, że się spóźnię.',
          ],
          ['karolina', 'Pan? Na własny kurs?'],
        ],
      },
      [
        'Osoba zapisana do klubu samotnych.',
        'Osoba, która uczy innych.',
        'Osoba, która czyta plan.',
      ],
      1,
      ['Кем профессор будет на этом курсе?', 'What is the professor’s part in the course?'],
      [
        'To ja prowadzę ten kurs: он сам ведёт занятия. Ученики без сертификата ещё не остались, а учитель уже опаздывает.',
        'To ja prowadzę ten kurs: he teaches it himself. Not one student is late yet, but the teacher is.',
      ]
    ),
    scene(
      'Co się zmieni w planie po tej rozmowie?',
      {
        lines: [
          ['karolina', 'Jak to, panie profesorze? Coś panu wypadło?'],
          [
            'professor',
            'Niestety tak. Wyszedłem z domu bardzo wcześnie, żeby na pewno zdążyć. Po drodze trafiłem jednak na księgarnię, w której jeszcze nigdy nie byłem. A teraz patrzę na zegarek i widzę, że powinienem już zaczynać! Czy dałoby się przesunąć początek o kwadrans?',
          ],
          [
            'karolina',
            'O kwadrans? Jasne, da się! Uwaga, słuchacze: początek kursu punktualności zostaje przesunięty. Reszta planu jest aktualna!',
          ],
        ],
      },
      [
        'Kurs zacznie się później.',
        'Kurs odbędzie się innego dnia.',
        'Kurs odbędzie się w innej sali.',
      ],
      0,
      [
        'Что профессор просит сделать с началом?',
        'What does the professor want done with the start?',
      ],
      [
        'Przesunąć o kwadrans – сдвинуть на четверть часа: день тот же, длина та же, только начало позже. А задержал профессора книжный.',
        'Przesunąć o kwadrans: to put back by a quarter of an hour. Same day, same length, just a later start. It was a bookshop that held him up.',
      ]
    ),
    scene(
      'Na czym polega nowy problem?',
      {
        lines: [
          [
            'dzejson',
            'Siema, Karolina, tu Dzejson! Jak to przesunięty? Przecież miał trwać tylko do dziewiętnastej, bo potem prowadzę w tej samej sali jogę!',
          ],
          [
            'karolina',
            'W tej samej sali? Ojej, nie zauważyłam. To przekładamy jogę z dzisiaj na jutro.',
          ],
          ['dzejson', 'Jutro jest tam ceramika. Mam kłaść ludzi w glinie?'],
          ['karolina', 'W takim razie ceramikę przekładamy z jutra na dziś.'],
          [
            'dzejson',
            'Spokojna głowa, mnie pasuje! Tylko powiedz mi jedno. Skoro ceramika będzie dziś i o tej samej godzinie co joga, to gdzie się podzieje kurs punktualności?',
          ],
        ],
      },
      [
        'Dzejson nie chce prowadzić jogi jutro.',
        'Jutro joga i ceramika odbędą się razem.',
        'Dwie grupy znowu mają jedną salę.',
      ],
      2,
      [
        'Следи за z… na…: что на какой день перенесли?',
        'Follow z… na…: what has moved to which day?',
      ],
      [
        'Йогу перенесли z dzisiaj na jutro, зато керамику z jutra na dziś. Зал снова один, а занятий в нём снова два.',
        'Yoga moves z dzisiaj na jutro, but pottery moves z jutra na dziś. Once again there’s one room and two classes in it.',
      ]
    ),
    scene(
      'Co powinni teraz zrobić uczestnicy kursu?',
      {
        lines: [
          [
            'professor',
            'Pani Karolino, to znowu ja, Żubrowski. Siedziałem już w tramwaju, ale na przystanku wysiadłem na chwilę, żeby przepuścić panią z wózkiem. Tramwaj odjechał beze mnie. Idę pieszo, więc kwadrans nie wystarczy. Czy ma pani inny termin?',
          ],
          [
            'karolina',
            'W tym tygodniu ani jednego! Przykro mi, panie profesorze, ale kurs punktualności jest odwołany z powodu spóźnienia nauczyciela. Nie wierzę, że to mówię.',
          ],
          ['dzejson', 'Karolina, to co w tym planie jest jeszcze aktualne?'],
          ['karolina', 'Chyba tylko data.'],
        ],
      },
      ['Przyjść kwadrans później.', 'Zostać w domu.', 'Poczekać pod salą na profesora.'],
      1,
      ['Что Каролина объявляет о курсе?', 'What does Karolina announce about the course?'],
      [
        'Kurs jest odwołany: не перенесён, а отменён совсем. Идти никуда не нужно.',
        'Kurs jest odwołany: it isn’t moved, it’s cancelled. There’s nowhere to go.',
      ]
    ),
    fact(
      'Profesor zapomniał, że sam przestawił zegarek.',
      [
        [
          'professor',
          'Pani Karolino, doszedłem! Stoję przed salą, a zegar na ścianie pokazuje za dziesięć osiemnastą. Bardzo dziwne.',
        ],
        ['karolina', 'Za dziesięć? To pan się wcale nie spóźnił! A my odwołaliśmy pół planu!'],
        [
          'professor',
          'Najmocniej przepraszam. Miesiąc temu przestawiłem zegarek o pół godziny do przodu, żeby nigdzie się nie spóźniać. Metoda działa doskonale, pod warunkiem że się o niej pamięta.',
        ],
        ['dzejson', 'Czyli przełożyłem jogę, bo pan profesor przyszedł za wcześnie?'],
      ],
      true,
      ['При каком условии работает его метод?', 'On what condition does his method work?'],
      [
        'Pod warunkiem że się o niej pamięta – «при условии, что о нём помнишь». А он забыл и решил, что опаздывает.',
        'Pod warunkiem że się o niej pamięta: provided you remember it. He forgot, so he thought he was late.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek dostaje certyfikat?',
      {
        lines: [
          [
            'karolina',
            'Trudno, bierzemy ołówek i gumkę do ścierania! Plan, który podałam na początku, jest znowu aktualny. Panie profesorze, czy ktoś w ogóle przyszedł na kurs?',
          ],
          ['professor', 'Jedna osoba. Pan Rudek!'],
          ['rudek', 'Dzień dobry. Siedzę tu od szesnastej. Na spotkaniu klubu samotnych.'],
          ['karolina', 'Panie Rudku, przecież je odwołaliśmy! Zapisał się pan jako jedyny!'],
          ['rudek', 'Dlatego przyszedłem.'],
          [
            'professor',
            'Dwie godziny przed czasem! Panie Rudku, certyfikat punktualności należy się panu!',
          ],
          ['rudek', 'Dziękuję. Tylko że jak na klub samotnych zrobiło się tu trochę tłoczno.'],
        ],
      },
      [
        'Ukończył kurs u profesora.',
        'Był na miejscu dużo wcześniej.',
        'Założył w domu kultury własny klub.',
      ],
      1,
      ['Во сколько он пришёл и во сколько начало?', 'When did he come, and when does it start?'],
      [
        'Siedzę tu od szesnastej, а начало в восемнадцать: dwie godziny przed czasem. Только пришёл он не на курс, а в клуб одиноких, где никого больше не ждал.',
        'Siedzę tu od szesnastej, and it starts at six: dwie godziny przed czasem. Only he didn’t come for the course, but for the club for lonely people, where he expected nobody else.',
      ]
    ),
  ],
  { once: true }
);

const review = lesson(
  id + 'l5',
  'review',
  'dzejson',
  ['Вспоминаем', 'Looking back'],
  ['То, что пора повторить, и твои ошибки.', 'What’s due today, and your mistakes.'],
  []
);

const final = lesson(
  id + 'l6',
  'review',
  'karolina',
  ['Планы меняются', 'Plans change'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      ['Экзамен перенесли с июня на сентябрь.', 'They’ve moved the exam from June to September.'],
      [
        'Egzamin przełożyli z czerwca na wrzesień.',
        'Przełożyli egzamin z czerwca na wrzesień.',
        'Egzamin z czerwca przełożyli na wrzesień.',
      ],
      'czerwiec września egzaminu',
      ['С какого месяца на какой?', 'From which month to which?'],
      [
        'Z czerwca – родительный, na wrzesień – винительный.',
        'Z czerwca is genitive, na wrzesień is accusative.',
      ]
    ),
    gap(
      'Automat mówi, że taki numer już nie istnieje. Ten numer jest ___.',
      ['nieaktualna', 'nieaktualny', 'aktualny'],
      1,
      [
        'Номер ещё действует? И какого рода numer?',
        'Is the number still in use? And what gender is numer?',
      ],
      [
        'Numer – мужского рода: nieaktualny. Так говорят об устаревшем адресе, номере, объявлении.',
        'Numer is masculine: nieaktualny. It’s used for addresses, numbers and ads that are out of date.',
      ]
    ),
    tiles(
      ['Если что-то изменится, я дам тебе знать.', 'If anything changes, I’ll let you know.'],
      [
        'Jeśli coś się zmieni, dam ci znać.',
        'Jeśli się coś zmieni, dam ci znać.',
        'Dam ci znać, jeśli coś się zmieni.',
        'Dam ci znać, jeśli się coś zmieni.',
      ],
      'zmienić cię dać',
      ['«Дам знать» – почти как в русском.', '“Let know” is literally “give to know”.'],
      [
        'Dać znać komu? – ci. Речь о возможном изменении в будущем, поэтому jeśli coś się zmieni.',
        'Dać znać takes ci, “to you”. The possible change is in the future, hence jeśli coś się zmieni.',
      ]
    ),
    scene(
      'Gdzie i kiedy jest teraz spotkanie?',
      {
        lines: [
          ['szarlotka', 'Cześć, tu Szarlotka! W sobotę o czwartej u ciebie, tak?'],
          [
            'karolina',
            'Cześć! Przekładamy sobotę na niedzielę. Godzina się nie zmienia, dalej szesnasta. Ale nie u mnie, tylko u Teodora, bo u mnie jest remont.',
          ],
        ],
      },
      [
        'W sobotę o szesnastej u Teodora.',
        'W niedzielę o szesnastej u Karoliny.',
        'W niedzielę o szesnastej u Teodora.',
      ],
      2,
      ['Изменились две вещи из трёх.', 'Two things out of three have changed.'],
      [
        'День: niedziela. Место: у Теодора. Время прежнее: szesnasta.',
        'The day is niedziela, and the place is Teodor’s. The time is still szesnasta.',
      ]
    ),
    translate(
      ['Можем перенести встречу на завтра?', 'Can we move the meeting to tomorrow?'],
      [
        'Możemy przełożyć spotkanie na jutro',
        'Czy możemy przełożyć spotkanie na jutro',
        'Możemy przenieść spotkanie na jutro',
        'Czy możemy przenieść spotkanie na jutro',
        'Możemy przesunąć spotkanie na jutro',
        'Czy możemy przesunąć spotkanie na jutro',
        'Możemy to spotkanie przełożyć na jutro',
        'Możemy spotkanie przełożyć na jutro',
        'Czy możemy spotkanie przełożyć na jutro',
        'Da się przełożyć spotkanie na jutro',
        'Czy da się przełożyć spotkanie na jutro',
        'Przełożymy spotkanie na jutro',
      ],
      ['На какой день переносим встречу?', 'What day are we moving the meeting to?'],
      [
        'Перенести на завтра – przełożyć na jutro. Jutro здесь без окончания.',
        'To move something to tomorrow: przełożyć na jutro. Jutro takes no ending here.',
      ]
    ),
    tiles(
      [
        'Концерт отменили за час до начала.',
        'They cancelled the concert an hour before the start.',
      ],
      [
        'Koncert odwołali godzinę przed rozpoczęciem.',
        'Odwołali koncert godzinę przed rozpoczęciem.',
        'Godzinę przed rozpoczęciem odwołali koncert.',
      ],
      'rozpoczęcie koncertu odwołać',
      ['Przed + творительный падеж.', 'Przed takes the instrumental.'],
      [
        'Godzinę przed rozpoczęciem – за час до начала. Отдельного слова для «за» не нужно.',
        'Godzinę przed rozpoczęciem: an hour before the start.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek odwołuje wizytę?',
      {
        listen:
          'Tu Rudek. Panie doktorze, nie przyjdę dziś o trzeciej. Nie, nic mi nie wypadło. Po prostu ząb już nie boli.',
        actor: 'rudek',
      },
      ['Nie czuje już bólu.', 'Coś mu nagle wypadło.', 'Nie pasuje mu godzina.'],
      0,
      ['Причину он называет в самом конце.', 'He gives the reason at the very end.'],
      [
        'Nic mi nie wypadło – ничего не случилось. Зуб просто перестал болеть.',
        'Nic mi nie wypadło: nothing has come up. His tooth has simply stopped hurting.',
      ]
    ),
    tiles(
      ['К сожалению, эта дата уже не подходит.', 'Unfortunately, that date no longer works.'],
      [
        'Niestety ten termin jest już nieaktualny.',
        'Niestety ten termin już jest nieaktualny.',
        'Ten termin jest już niestety nieaktualny.',
        'Ten termin niestety jest już nieaktualny.',
        'Ten termin już niestety jest nieaktualny.',
        'Niestety ten termin już nieaktualny.',
      ],
      'terminu nieaktualna jeszcze',
      ['Termin – мужского рода.', 'Termin is masculine.'],
      [
        'Już nieaktualny – уже не в силе. Если срок в силе: termin jest dalej aktualny.',
        'Już nieaktualny: no longer valid. If it still stands: termin jest dalej aktualny.',
      ]
    ),
    write(
      [
        'Отмени встречу, извинись и предложи другой день.',
        'Cancel the meeting, apologise and suggest another day.',
      ],
      'Przepraszam, coś mi wypadło i jutro nie dam rady. Możemy przełożyć spotkanie na czwartek?',
      'Cancel tomorrow’s ten o’clock meeting with Teodor, apologise and suggest another day.',
      [
        'Причину можно не объяснять: для этого есть удобная фраза.',
        'You don’t have to explain: there’s a handy phrase for it.',
      ],
      [
        'Coś mi wypadło избавляет от объяснений, а przełożyć показывает, что встреча всё ещё нужна.',
        'Coś mi wypadło spares you the details, and przełożyć shows you still want to meet.',
      ],
      [['teodor', 'To jutro o dziesiątej na budowie, tak?']]
    ),
    tiles(
      ['Может, сдвинем начало на восемь?', 'Maybe we could move the start to eight?'],
      [
        'Może przesuniemy początek na ósmą?',
        'Może początek przesuniemy na ósmą?',
        'Może przesuniemy na ósmą początek?',
      ],
      'początku ósmej o',
      ['На восемь часов или на восемь часов раньше?', 'To eight o’clock, or by eight hours?'],
      [
        'Na ósmą – на восемь часов. O osiem godzin – на восемь часов раньше или позже.',
        'Na ósmą: to eight o’clock. O osiem godzin: by eight hours.',
      ]
    ),
  ]
);

export const unit4: Unit = unit({
  id,
  title: bi('Давай перенесём', 'Let’s move it'),
  goal: bi('Перенеси встречу и предложи другое время.', 'Move a meeting and suggest another time.'),
  expressions: {
    'przełożyć z… na…': [
      'przełożyć',
      'przełożyli',
      'przełożymy',
      'przełóżmy',
      'przełożona',
      'przekładamy',
    ],
    odwołać: ['odwołać', 'odwołał', 'odwołali', 'odwołane'],
    'przesunąć o': ['przesunąć', 'przesuniemy', 'przesuńmy', 'przesunęli'],
    'coś mi wypadło': ['wypadło'],
    'inny termin': ['inny termin', 'inny wolny termin', 'termin mi nie pasuje'],
    aktualne: ['aktualne', 'aktualna', 'aktualny', 'nieaktualna', 'nieaktualny'],
  },
  lessons: [words, threePosters, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      ['Матч перенесли на воскресенье.', 'They’ve moved the match to Sunday.'],
      ['Mecz przełożyli na niedzielę.', 'Przełożyli mecz na niedzielę.'],
      'niedziela meczu w',
      ['На какой день? Винительный падеж.', 'To which day? Use the accusative.'],
      [
        'Przełożyć na niedzielę, na środę, na piątek.',
        'Przełożyć na niedzielę, na środę, na piątek.',
      ]
    ),
    gap(
      'Mieliśmy lecieć o czwartej, ale ___ lot. Polecimy dopiero jutro.',
      ['odwołać', 'odwołane', 'odwołali'],
      2,
      [
        'Кто-то отменил рейс. Прошедшее время.',
        'Somebody cancelled the flight. Use the past tense.',
      ],
      [
        'Odwołali lot – рейс отменили. Можно и так: lot jest odwołany.',
        'Odwołali lot: they cancelled the flight. You could also say lot jest odwołany.',
      ]
    ),
    tiles(
      [
        'У Каролины появились срочные дела, она придёт позже.',
        'Something’s come up for Karolina, so she’ll come later.',
      ],
      [
        'Karolinie coś wypadło, przyjdzie później.',
        'Coś wypadło Karolinie, przyjdzie później.',
        'Karolinie coś wypadło, później przyjdzie.',
        'Coś Karolinie wypadło, przyjdzie później.',
      ],
      'Karolina wypadł przyjść',
      ['Случилось у кого? Дательный падеж.', 'Came up for whom? Use the dative.'],
      [
        'Wypadło komu? – Karolinie, Teodorowi, mi.',
        'Wypadło takes the dative: Karolinie, Teodorowi, mi.',
      ]
    ),
    translate(
      ['Это ещё в силе?', 'Is it still on?'],
      [
        'To jest jeszcze aktualne',
        'Czy to jest jeszcze aktualne',
        'To jeszcze aktualne',
        'Czy to jeszcze aktualne',
        'To dalej aktualne',
        'Czy to dalej aktualne',
        'Czy to jest dalej aktualne',
        'To nadal aktualne',
        'Czy to nadal aktualne',
        'Czy to jest nadal aktualne',
        'To jest nadal aktualne',
        'To nadal jest aktualne',
        'To jest dalej aktualne',
        'To dalej jest aktualne',
        'To wciąż aktualne',
        'Czy to wciąż aktualne',
        'Czy to nadal jest aktualne',
        'Czy to jeszcze jest aktualne',
        'To jeszcze jest aktualne',
      ],
      ['Одно прилагательное среднего рода.', 'One adjective in the neuter.'],
      [
        'To dalej aktualne? Dalej, nadal и jeszcze здесь значат одно и то же.',
        'To dalej aktualne? Dalej, nadal and jeszcze all work here.',
      ]
    ),
    translate(
      ['Я предлагаю другой срок.', 'I suggest another date.'],
      [
        'Proponuję inny termin',
        'Proponuję inny dzień',
        'Ja proponuję inny termin',
        'Ja proponuję inny dzień',
        'Sugeruję inny dzień',
        'Proponuję spotkać się w inny dzień',
        'Sugeruję inny termin',
        'Proponuję inną datę',
        'Ja proponuję inną datę',
        'Sugeruję inną datę',
      ],
      ['Как называется назначенный день или час?', 'What’s the word for an agreed day or time?'],
      [
        'Proponuję inny termin звучит чуть официальнее, чем inny dzień.',
        'Proponuję inny termin sounds a little more formal than inny dzień.',
      ]
    ),
    tiles(
      ['Урок сдвинули на пятнадцать минут.', 'They moved the lesson by fifteen minutes.'],
      [
        'Lekcję przesunęli o piętnaście minut.',
        'Przesunęli lekcję o piętnaście minut.',
        'Przesunęli o piętnaście minut lekcję.',
      ],
      'lekcja minuty na',
      ['Разница во времени: какой предлог?', 'It’s a difference in time: which preposition?'],
      [
        'После piętnaście – родительный падеж множественного числа: piętnaście minut. Сравни: dwie minuty.',
        'Piętnaście takes the genitive plural: piętnaście minut. Compare dwie minuty.',
      ]
    ),
    translate(
      ['Встречу отменили.', 'The meeting has been cancelled.'],
      [
        'Spotkanie jest odwołane',
        'Spotkanie zostało odwołane',
        'Odwołali spotkanie',
        'Spotkanie odwołali',
        'Odwołano spotkanie',
        'Spotkanie odwołano',
        'Spotkanie odwołane',
      ],
      ['Встречи не будет совсем.', 'There won’t be a meeting at all.'],
      [
        'Spotkanie jest odwołane или odwołali spotkanie. На табло и в письмах пишут odwołano.',
        'Spotkanie jest odwołane or odwołali spotkanie. Signs and letters say odwołano.',
      ]
    ),
    gap(
      'Przełóżmy to ___ kwietnia na maj.',
      ['z', 'od', 'w'],
      0,
      ['С апреля на май.', 'From April to May.'],
      ['Przełożyć z kwietnia na maj.', 'Przełożyć z kwietnia na maj.']
    ),
    translate(
      ['Сегодня у меня кое-что случилось.', 'Something’s come up today.'],
      [
        'Dziś coś mi wypadło',
        'Dzisiaj coś mi wypadło',
        'Coś mi dziś wypadło',
        'Coś mi dzisiaj wypadło',
        'Coś mi wypadło dziś',
        'Coś mi wypadło dzisiaj',
      ],
      ['Фраза, которая спасает от объяснений.', 'The phrase that saves you from explaining.'],
      ['Coś mi dziś wypadło.', 'Coś mi dziś wypadło.']
    ),
    sort(
      [
        'Na kiedy możemy to przełożyć?',
        'Na kiedy to możemy przełożyć?',
        'Na kiedy możemy przełożyć to?',
      ],
      [
        'Вопрос о новом дне начинается с предлога.',
        'The question about the new day starts with a preposition.',
      ],
      [
        'Na kiedy? – на какой день? Так же: na którą? – на какой час?',
        'Na kiedy? asks for the new day. Na którą? asks for the new hour.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'writing',
    'bociana',
    ['Два письма', 'Two letters'],
    ['Перенеси встречу письменно.', 'Move an appointment in writing.'],
    [
      write(
        [
          'Утром не получится. Перенеси репетицию: предложи день и время.',
          'The morning won’t work. Move the rehearsal: suggest a day and a time.',
        ],
        'Cześć, Bociano! Jutro rano nie dam rady, coś mi wypadło. Możemy przełożyć próbę na czwartek? Pasuje mi każda godzina po siedemnastej.',
        'Tell Bociana that tomorrow morning does not work and suggest another day and time for the rehearsal.',
        ['Причина, просьба, новое время.', 'A reason, a request, a new time.'],
        [
          'Обращение – звательный падеж: Bociano, Karolino, Teodorze.',
          'Use the vocative to address someone: Bociano, Karolino, Teodorze.',
        ],
        [['bociana', 'Kochani, jutro o ósmej rano ćwiczymy mój duet!']]
      ),
      write(
        [
          'Напиши в поликлинику: перенеси завтрашний приём на следующую неделю.',
          'Write to the clinic: move tomorrow’s appointment to next week.',
        ],
        'Dzień dobry. Mam wizytę jutro o dziewiątej, ale muszę ją przełożyć. Czy jest wolny termin w przyszłym tygodniu, najlepiej po południu? Dziękuję i pozdrawiam.',
        'Politely ask the clinic to move tomorrow’s appointment to next week.',
        [
          'Поздоровайся, назови приём и попроси новый срок.',
          'Say hello, name the appointment and ask for a new date.',
        ],
        [
          'В обычном сообщении в поликлинику подойдёт pozdrawiam. В официальном письме лучше z poważaniem.',
          'Pozdrawiam works in an everyday message to a clinic. In a formal letter, use z poważaniem.',
        ]
      ),
    ]
  ),
});
