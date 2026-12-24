import { bi } from '../../concert/schema.ts';
import {
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  tiles,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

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
      { lines: [['dzejson', 'Nie przyjdę na kolację. Coś mi wypadło.']] },
      'coś mi wypadło',
      ['Zgubił coś po drodze.', 'Nie lubi takich kolacji.', 'Nagle ma coś innego do załatwienia.'],
      2,
      [
        'Буквально «что-то выпало», но не из рук.',
        'Literally, “something fell out”, but nothing fell out of his hands.',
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

const story = lesson(
  id + 'l2',
  'story',
  'bociana',
  ['Три афиши', 'Three posters'],
  ['Бочана переносит концерт. Опять.', 'Bociana is moving her concert. Again.'],
  [
    scene(
      'Dlaczego Bociana nie chce śpiewać w sobotę?',
      {
        lines: [
          ['bociana', 'Kochani, sobota jest nieaktualna! Musimy przełożyć mój koncert.'],
          ['karolina', 'Dlaczego? Plakaty już wiszą.'],
          ['bociana', 'W sobotę jest mecz. Kto wtedy przyjdzie do opery?'],
          ['karolina', 'No dobrze. Na kiedy chcesz go przełożyć?'],
          ['bociana', 'Na niedzielę. Teodorze, nowe plakaty!'],
        ],
      },
      ['Boi się pustej sali.', 'Nie ma jeszcze plakatów.', 'Sama chce obejrzeć mecz.'],
      0,
      [
        'Kto wtedy przyjdzie? Что она имеет в виду?',
        'Kto wtedy przyjdzie? What is she getting at?',
      ],
      [
        'Она думает, что все выберут матч и в оперу никто не придёт.',
        'She thinks everyone will choose the match and nobody will come to the opera.',
      ]
    ),
    scene(
      'Co wypadło Bocianie w niedzielę?',
      {
        lines: [
          ['teodor', 'Gotowe! Pięćdziesiąt plakatów: niedziela, dziewiętnasta.'],
          ['bociana', 'Piękne! Ale niedziela jest już nieaktualna.'],
          ['teodor', 'Od kiedy?!'],
          ['bociana', 'Od rana. Coś mi wypadło. Mam sesję zdjęciową.'],
          ['teodor', 'Jaką sesję?'],
          ['bociana', 'Do plakatu.'],
        ],
      },
      ['Drugi koncert.', 'Rodzinny obiad.', 'Zdjęcia do plakatu.'],
      2,
      ['Что такое sesja zdjęciowa?', 'What is a sesja zdjęciowa?'],
      [
        'Sesja zdjęciowa – фотосессия. Из-за фото для афиши афиши снова устарели.',
        'Sesja zdjęciowa is a photo shoot. A photo for the poster has made the posters out of date.',
      ]
    ),
    scene(
      'Co poszło nie tak z godziną?',
      {
        lines: [
          ['karolina', 'To może poniedziałek? W poniedziałek nikt nic nie ma.'],
          ['bociana', 'Idealnie! Poniedziałek o dwudziestej!'],
          ['dzejson', 'O dwudziestej nie dam rady. Da się to przesunąć o godzinę?'],
          ['bociana', 'Dla ciebie, kochany, nawet o dwie! Zaczynamy o osiemnastej.'],
          ['dzejson', 'Ale ja miałem na myśli później…'],
        ],
      },
      [
        'Bociana przesunęła koncert w złą stronę.',
        'Dzejson przesłyszał się i zapisał dziewiętnastą.',
        'Karolina nie może w poniedziałek.',
      ],
      0,
      ['Джейсону нужно раньше или позже?', 'Does Dzejson need it earlier or later?'],
      [
        'O godzinę не говорит, в какую сторону. Джейсон хотел позже, а Бочана сделала раньше.',
        'O godzinę doesn’t say which way. Dzejson wanted later, and Bociana made it earlier.',
      ]
    ),
    scene(
      'Dlaczego poniedziałek też jest nieaktualny?',
      {
        lines: [
          [
            'teodor',
            'Trzecia seria plakatów gotowa. Poniedziałek, osiemnasta. Nic już nie zmieniamy, prawda?',
          ],
          ['bociana', 'Oczywiście, że nie. Tylko jedna mała rzecz.'],
          ['teodor', 'Nie…'],
          ['bociana', 'W poniedziałki opera jest zamknięta.'],
          ['teodor', 'Czyli mam sto pięćdziesiąt plakatów i ani jednego koncertu.'],
        ],
      },
      ['Zabrakło plakatów.', 'Bociana jest chora.', 'Opera wtedy nie działa.'],
      2,
      ['Что с оперой по понедельникам?', 'What about the opera on Mondays?'],
      [
        'Ani jednego koncertu – ни одного концерта. Три раза по пятьдесят афиш, и все мимо.',
        'Ani jednego koncertu: not a single concert. Three times fifty posters, all useless.',
      ]
    ),
    scene(
      'Co teraz musi zrobić Teodor?',
      {
        lines: [
          ['bociana', 'Mam! Przełożymy koncert na sobotę!'],
          ['karolina', 'Na sobotę? Przecież od soboty zaczęliśmy! A mecz?'],
          ['bociana', 'Mecz odwołali. Pada.'],
          ['teodor', 'Całe szczęście, że nie wyrzuciłem pierwszych plakatów.'],
          ['rudek', 'Ja wyrzuciłem. Wszystkie. Zasłaniały mi okno.'],
          ['bociana', 'Teodorze, kochany…'],
        ],
      },
      ['Odwołać mecz.', 'Znowu zrobić plakaty.', 'Umyć okno pana Rudka.'],
      1,
      ['Зачем Бочана зовёт Теодора в конце?', 'Why does Bociana turn to Teodor at the end?'],
      [
        'Концерт снова в субботу, но первые афиши Рудек выбросил. Придётся печатать их в четвёртый раз.',
        'The concert is back on Saturday, but Rudek threw away the first posters. They’ll have to be printed for the fourth time.',
      ]
    ),
  ],
  { once: true }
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
      'Która odpowiedź ma sens?',
      { lines: [['teodor', 'Niedziela jest dalej aktualna?']] },
      [
        'Tak, przełóżmy ją na poniedziałek.',
        'Nie, przyjdę punktualnie o drugiej.',
        'Tak, widzimy się o drugiej.',
      ],
      2,
      [
        'Проверь, согласуется ли начало с продолжением.',
        'Check that the two halves of the answer agree.',
      ],
      [
        'Если всё в силе, переносить нечего. Tak, widzimy się o drugiej подтверждает план.',
        'If it’s still on, there’s nothing to move. Tak, widzimy się o drugiej confirms the plan.',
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
      'Jaki jest nowy termin?',
      {
        listen:
          'Dzień dobry, tu salon Dzejsona. Pani wizyta w piątek jest nieaktualna, bo mam turniej. Mogę panią przyjąć dzień wcześniej, o tej samej porze.',
        actor: 'dzejson',
      },
      ['W sobotę.', 'W czwartek.', 'W piątek wieczorem.'],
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
  ['Изменения на неделю', 'This week’s changes'],
  [
    'Дом культуры объявляет, что куда перенесли.',
    'The community centre explains what has moved where.',
  ],
  [
    scene(
      'Dlaczego trzeba zapisywać ołówkiem?',
      {
        lines: [
          ['karolina', 'Dzień dobry, tu dom kultury. Podajemy zmiany na ten tydzień.'],
          ['karolina', 'Prosimy zapisywać ołówkiem.'],
        ],
      },
      [
        'Plan może się jeszcze zmienić.',
        'To konkurs rysunku.',
        'W domu kultury nie ma długopisów.',
      ],
      0,
      ['Чем карандаш удобнее ручки?', 'What can you do with a pencil but not with a pen?'],
      [
        'Карандаш можно стереть, если расписание снова изменится.',
        'You can rub out pencil if the timetable changes again.',
      ]
    ),
    scene(
      'Co jest teraz we wtorek?',
      {
        lines: [
          ['karolina', 'Joga z wtorku jest przełożona na środę, a ceramika ze środy na wtorek.'],
          ['karolina', 'Kto nie zauważy zmiany, będzie ćwiczył w glinie.'],
        ],
      },
      ['Joga.', 'Nic, zajęcia są odwołane.', 'Ceramika.'],
      2,
      ['Занятия поменялись местами.', 'The two classes have swapped places.'],
      [
        'Йогу перенесли со вторника на среду, а керамику – со среды на вторник. Glina – глина.',
        'Yoga has moved from Tuesday to Wednesday, and ceramics from Wednesday to Tuesday. Glina is clay.',
      ]
    ),
    scene(
      'Dlaczego kurs zaczyna się później?',
      {
        lines: [
          ['karolina', 'Kurs punktualności przesuwamy o kwadrans.'],
          ['karolina', 'Prowadzący nie zdąży.'],
        ],
      },
      ['Sala jest zajęta.', 'Nauczyciel się spóźni.', 'Zapisało się za mało osób.'],
      1,
      ['Кто такой prowadzący?', 'Who is a prowadzący?'],
      [
        'Prowadzący – тот, кто ведёт занятие. На курс пунктуальности он не успевает вовремя.',
        'Prowadzący is the person running the class. He can’t get to his punctuality course on time.',
      ]
    ),
    scene(
      'Co myśli o tym pan Rudek?',
      {
        lines: [
          ['karolina', 'Spotkanie klubu samotnych jest odwołane. Zapisała się tylko jedna osoba.'],
          ['rudek', 'To ja. I bardzo dobrze. Właśnie o to mi chodziło.'],
        ],
      },
      ['Jest mu smutno.', 'Chce się wypisać.', 'Jest zadowolony.'],
      2,
      ['Что значит o to mi chodziło?', 'What does o to mi chodziło mean?'],
      [
        'Właśnie o to mi chodziło – именно этого я и хотел. Кроме Рудека, никто не записался, и он доволен.',
        'Właśnie o to mi chodziło: that’s exactly what I wanted. Nobody else signed up, and Rudek is happy.',
      ]
    ),
    scene(
      'Jaki problem ma Szarlotka?',
      {
        lines: [
          [
            'szarlotka',
            'Halo, tu Szarlotka! Zapisałam się na wszystko! Co mam w czwartek o szóstej?',
          ],
          ['karolina', 'Taniec, szachy i pływanie.'],
          ['szarlotka', 'A da się przesunąć szachy o pięć minut? Bo muszę wyschnąć.'],
        ],
      },
      [
        'Nie umie grać w szachy.',
        'Ma kilka zajęć w tym samym czasie.',
        'Nie wie, gdzie jest basen.',
      ],
      1,
      ['Сколько занятий у неё в шесть?', 'How many classes does she have at six?'],
      [
        'Танцы, шахматы и плавание – всё в шесть. Пяти минут ей хватит только высохнуть.',
        'Dancing, chess and swimming are all at six. Five minutes is only enough to dry off.',
      ]
    ),
    scene(
      'Co będzie jutro?',
      {
        lines: [
          ['karolina', 'Jutro nie będzie audycji o zmianach. Coś mi wypadło.'],
          ['professor', 'Pani Karolino, czyli jutro nic się nie zmieni?'],
          ['karolina', 'Zmieni się. Tylko nikt się o tym nie dowie.'],
        ],
      },
      [
        'Zmiany będą, ale nikt o nich nie powie.',
        'Nie będzie żadnych zmian.',
        'Audycja będzie o innej porze.',
      ],
      0,
      ['Что отменили: изменения или передачу?', 'What’s off: the changes or the programme?'],
      [
        'Не будет только передачи. Изменения останутся, просто о них никто не узнает.',
        'Only the programme is off. The changes will still happen, and nobody will hear about them.',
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
        context:
          'Cześć! Przekładamy sobotę na niedzielę. Godzina się nie zmienia, dalej szesnasta. Ale nie u mnie, tylko u Teodora, bo u mnie jest remont. Karolina',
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
  lessons: [words, story, practice, radio, review, final],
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
