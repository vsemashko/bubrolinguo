import { bi } from '../../concert/schema.ts';
import {
  fact,
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  talk,
  tiles,
  tuneIn,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';
import { riverAtFive } from './stories.ts';

const id = 't01u5';

const would = lesson(
  id + 'l1',
  'grammar',
  'karolina',
  ['Я бы с радостью, но…', 'I’d love to, but…'],
  ['Откажись с помощью chętnie bym…, ale.', 'Say no with chętnie bym…, ale.'],
  [
    meaning(
      'Co mówi Teodor?',
      {
        lines: [
          ['karolina', 'To jak, kupić ci bilet na dzisiejszy seans?'],
          ['teodor', 'Chętnie bym poszedł na ten film, ale mam zebranie.'],
        ],
      },
      'chętnie bym poszedł',
      ['Idzie na film po zebraniu.', 'Chce iść, ale nie może.', 'Nie interesuje go ten film.'],
      1,
      ['Что меняет слово ale?', 'What does ale change?'],
      [
        'Chętnie bym poszedł, ale… – я бы с радостью пошёл, но… Так можно вежливо отказаться.',
        'Chętnie bym poszedł, ale… is “I’d love to go, but…”, a polite way to say no.',
      ]
    ),
    tiles(
      ['Мы бы с радостью пришли, но работаем.', 'We’d love to come, but we’re working.'],
      ['Chętnie byśmy przyszli, ale pracujemy.', 'Chętnie byśmy przyszły, ale pracujemy.'],
      'przyjdziemy by pracować przyszły',
      ['Окончание «мы» присоединяется к by.', 'The ending for “we” joins by.'],
      [
        'By + śmy – мы бы. Если в компании есть мужчина, говорят przyszli, если только женщины – przyszły.',
        'By + śmy is “we would”. Przyszli is for a group with a man in it, przyszły for women only.',
      ]
    ),
    gap(
      'Ja chętnie ___ ci pomogła, ale nie mam samochodu.',
      ['by', 'byś', 'bym'],
      2,
      ['Окончание согласуется с ja.', 'The ending goes with ja.'],
      [
        'Ja: chętnie bym pomógł или pomogła. Ty: byś. Он, она: by.',
        'Ja: chętnie bym pomógł or pomogła. Ty: byś. He or she: by.',
      ]
    ),
    meaning(
      'Co znaczy „może innym razem”?',
      { context: 'Dziś jestem zajęta. Może innym razem?' },
      'innym razem',
      ['Chodźmy gdzie indziej.', 'Powtórz to jeszcze raz.', 'Spotkajmy się kiedy indziej.'],
      2,
      ['Raz здесь о времени, а не о счёте.', 'Raz is about time here, not about counting.'],
      [
        'Innym razem – в другой раз. Отказ мягче, если добавить może innym razem.',
        'Innym razem is “another time”. Adding może innym razem softens a refusal.',
      ]
    ),
    tiles(
      ['Ребята, спасибо, что подумали обо мне!', 'Thanks for thinking of me, everyone!'],
      ['Dzięki, że o mnie pomyśleliście!', 'Dzięki, że pomyśleliście o mnie!'],
      'mną myśli pomyślała',
      ['Подумали несколько человек.', 'More than one person did the thinking.'],
      [
        'Dzięki, że… – спасибо, что… С этого хорошо начинать отказ: сначала спасибо, потом причина.',
        'Dzięki, że… is “thanks for…”. It’s a good way to start a refusal: thanks first, then the reason.',
      ]
    ),
    gap(
      'Dzięki, że ___ o mnie, Karolino!',
      ['pomyślałeś', 'pomyślałaś', 'pomyślała'],
      1,
      ['Обращаемся к Каролине.', 'We’re talking to Karolina.'],
      [
        'К женщине: pomyślałaś. К мужчине: pomyślałeś. Pomyślała – она подумала.',
        'To a woman: pomyślałaś. To a man: pomyślałeś. Pomyślała: she thought.',
      ]
    ),
    meaning(
      'Co mówi Dzejson?',
      { lines: [['dzejson', 'Jestem chory. Ominie mnie cały turniej!']] },
      'ominie mnie',
      ['Turniej jest odwołany.', 'Wygra turniej mimo choroby.', 'Nie będzie go na turnieju.'],
      2,
      ['Omijać – обходить стороной.', 'Omijać is to go around something.'],
      [
        'Ominie mnie turniej – турнир пройдёт без меня, я его пропущу. Обычно об этом жалеют.',
        'Ominie mnie turniej: I’ll miss the tournament. You’d usually say it with regret.',
      ]
    ),
    tiles(
      [
        'К сожалению, у меня уже есть планы на субботу.',
        'Unfortunately I already have plans for Saturday.',
      ],
      [
        'Niestety mam już plany na sobotę.',
        'Niestety już mam plany na sobotę.',
        'Niestety na sobotę mam już plany.',
        'Na sobotę mam już niestety plany.',
        'Mam już niestety plany na sobotę.',
        'Niestety na sobotę już mam plany.',
        'Na sobotę niestety mam już plany.',
        'Na sobotę mam niestety już plany.',
        'Mam niestety już plany na sobotę.',
      ],
      'planów soboty planuję',
      ['Планы на какой день?', 'Plans for which day?'],
      [
        'Plany na + винительный: na sobotę, na wieczór, na weekend.',
        'Plany na takes the accusative: na sobotę, na wieczór, na weekend.',
      ]
    ),
    gap(
      'Teodor chętnie ___ został dłużej, ale ucieka mu autobus.',
      ['by', 'bym', 'byśmy'],
      0,
      ['Речь о Теодоре, а не обо мне.', 'It’s about Teodor, not me.'],
      [
        'On chętnie by został. Bym – я, byśmy – мы, а он и она – просто by.',
        'On chętnie by został. Bym is for “I”, byśmy for “we”, and he or she takes plain by.',
      ]
    ),
    tiles(
      ['Теодор с радостью бы помог, но болеет.', 'Teodor would gladly help, but he’s ill.'],
      [
        'Teodor chętnie by pomógł, ale jest chory.',
        'Chętnie by Teodor pomógł, ale jest chory.',
        'Teodor by chętnie pomógł, ale jest chory.',
      ],
      'pomoże bym chora',
      ['Какая форма подходит к подлежащему Teodor?', 'Which form agrees with Teodor?'],
      [
        'Pomóc – pomógł, pomogła. Chętnie by pomógł – с радостью бы помог.',
        'Pomóc: pomógł, pomogła. Chętnie by pomógł: he’d gladly help.',
      ]
    ),
  ]
);

const practice = lesson(
  id + 'l3',
  'mixed',
  'teodor',
  ['Спасибо, но нет', 'Thanks, but no'],
  ['Откажись мягко и с причиной.', 'Say no gently and give a reason.'],
  [
    tiles(
      [
        'Спасибо за приглашение, но в этот раз не получится.',
        'Thanks for the invitation, but I can’t make it this time.',
      ],
      [
        'Dzięki za zaproszenie, ale tym razem nie dam rady.',
        'Dzięki za zaproszenie, ale nie dam rady tym razem.',
      ],
      'zaproszenia ten radę',
      [
        '«В этот раз» – творительный падеж без предлога.',
        '“This time” is in the instrumental, without a preposition.',
      ],
      [
        'Tym razem – в этот раз, innym razem – в другой раз, następnym razem – в следующий.',
        'Tym razem: this time. Innym razem: another time. Następnym razem: next time.',
      ]
    ),
    gap(
      'Chętnie byśmy ___, ale ostatni autobus odjeżdża o jedenastej.',
      ['zostali', 'zostaniemy', 'zostać'],
      0,
      ['Какая форма идёт после by?', 'Which form goes with by?'],
      [
        'После by – форма прошедшего времени: chętnie byśmy zostali.',
        'By goes with the past form: chętnie byśmy zostali.',
      ]
    ),
    scene(
      'Jak Karolina odpowiada na propozycję Szarlotki?',
      {
        lines: [
          ['szarlotka', 'Upiekłam tort z cebulą! Chcesz kawałek?'],
          ['karolina', 'Dziękuję, właśnie zjadłam obiad. Mogę wziąć kawałek dla brata?'],
        ],
      },
      [
        'Prosi o kawałek dla siebie na później.',
        'Chce spróbować tortu przed obiadem.',
        'Prosi o kawałek dla brata.',
      ],
      2,
      [
        'Различи предложение попробовать торт и просьбу взять кусочек с собой.',
        'Distinguish the offer to try the cake from the request to take a slice away.',
      ],
      [
        'Dziękuję, właśnie zjadłam obiad значит «спасибо, я только что пообедала». Дальше Каролина просит кусочек для брата, dla brata.',
        'Dziękuję, właśnie zjadłam obiad means “thanks, I’ve just had lunch”. Karolina then asks for a piece dla brata, for her brother.',
      ]
    ),
    tiles(
      ['Жаль, что я пропущу твой концерт.', 'It’s a pity I’ll miss your concert.'],
      [
        'Szkoda, że ominie mnie twój koncert.',
        'Szkoda, że twój koncert mnie ominie.',
        'Szkoda, że mnie ominie twój koncert.',
        'Szkoda, że twój koncert ominie mnie.',
      ],
      'twojego koncertu ja',
      ['Подлежащее здесь – концерт.', 'The concert is the subject here.'],
      [
        'Дословно «концерт минует меня»: twój koncert – именительный, mnie – винительный.',
        'Literally, “the concert will pass me by”: twój koncert is nominative, mnie accusative.',
      ]
    ),
    gap(
      'W tym tygodniu naprawdę nie mam siły. Może innym ___?',
      ['raz', 'razem', 'razu'],
      1,
      ['Согласуй с innym.', 'Make it agree with innym.'],
      [
        'Innym razem – творительный падеж. Отдельно слово razem значит «вместе».',
        'Innym razem is in the instrumental. On its own, razem means “together”.',
      ]
    ),
    tiles(
      [
        'Каролина с радостью бы поехала, но у неё нет отпуска.',
        'Karolina would love to go, but she can’t get time off work.',
      ],
      [
        'Karolina chętnie by pojechała, ale nie ma urlopu.',
        'Karolina by chętnie pojechała, ale nie ma urlopu.',
        'Chętnie by Karolina pojechała, ale nie ma urlopu.',
      ],
      'pojedzie urlop bym',
      ['Нет чего? Родительный падеж.', 'Nie ma takes the genitive.'],
      [
        'Nie ma urlopu. Urlop – отпуск на работе, wakacje – каникулы или летний отдых.',
        'Nie ma urlopu. Urlop is time off work, while wakacje is a holiday.',
      ]
    ),
    sort(
      [
        'Dzięki, że mi o tym powiedziałeś.',
        'Dzięki, że powiedziałeś mi o tym.',
        'Dzięki, że mi powiedziałeś o tym.',
        'Dzięki, że o tym mi powiedziałeś.',
      ],
      [
        'Подумай, где естественно звучит безударное mi.',
        'Think about where the unstressed mi sounds natural.',
      ],
      [
        'Краткое mi обычно стоит ближе к началу: że mi o tym powiedziałeś.',
        'The short mi usually stands near the start: że mi o tym powiedziałeś.',
      ]
    ),
    tiles(
      ['К сожалению, у Рудека уже другие планы.', 'Unfortunately, Rudek already has other plans.'],
      [
        'Niestety Rudek ma już inne plany.',
        'Rudek niestety ma już inne plany.',
        'Rudek ma już niestety inne plany.',
        'Niestety Rudek już ma inne plany.',
        'Rudek ma niestety już inne plany.',
        'Rudek niestety już ma inne plany.',
      ],
      'innych planów Rudka',
      ['Кто имеет? Именительный падеж.', 'Who has them? Use the nominative.'],
      [
        'По-русски «у Рудека», а по-польски он подлежащее: Rudek ma plany.',
        'Rudek is the subject: Rudek ma plany.',
      ]
    ),
    scene(
      'Na który dzień Bocianie pasowałyby bilety?',
      {
        listen:
          'Kochany, dziękuję za bilety! Chętnie bym poszła, ale w piątek śpiewam. Za to w sobotę jestem wolna jak ptak!',
        actor: 'bociana',
      },
      ['Na sobotę.', 'Na piątek wieczorem.', 'Dopiero na niedzielę.'],
      0,
      ['Что она говорит после za to?', 'What does she say after za to?'],
      [
        'Za to – зато. В пятницу Бочана занята, зато в субботу свободна.',
        'Za to introduces a contrast: Bociana is busy on Friday but free on Saturday.',
      ]
    ),
    tiles(
      ['Сегодня мы устали, может, в другой раз?', 'We’re tired today, maybe another time?'],
      [
        'Dziś jesteśmy zmęczeni, może innym razem?',
        'Jesteśmy dziś zmęczeni, może innym razem?',
        'Dziś jesteśmy zmęczone, może innym razem?',
        'Jesteśmy dziś zmęczone, może innym razem?',
      ],
      'inny raz zmęczony zmęczone',
      ['Мы: прилагательное во множественном числе.', 'The adjective is plural.'],
      [
        'Jesteśmy zmęczeni, если есть хотя бы один мужчина. О женщинах: zmęczone.',
        'Zmęczeni if there’s at least one man, zmęczone for women only.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Лучшая отговорка', 'The best excuse'],
  [
    'Теодор рассказывает в эфире, как увильнул от концерта. И тут звонит певица.',
    'Teodor tells the listeners how he got out of a concert. Then the singer rings in.',
  ],
  [
    tuneIn(
      ['wymówka', 'отговорка', 'an excuse'],
      ['nagroda', 'приз, награда', 'a prize'],
      ['mam już plany', 'у меня уже есть планы', 'I’ve already got plans'],
      ['innym razem', 'в другой раз', 'some other time']
    ),
    scene(
      'Dlaczego Teodor wolałby ukryć swoje imię?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i konkurs na najlepszą wymówkę. Opowiedzcie, jak odmówiliście komuś tak, żeby się nie obraził. Nagroda czeka w kopercie, a co to jest, nie wiem nawet ja. Halo, kto dzwoni?',
          ],
          [
            'teodor',
            'Dzień dobry, tu Teodor. Mam doskonałą wymówkę. Chciałbym jednak pozostać anonimowy, ponieważ osoba, której odmówiłem, czasem słucha radia.',
          ],
          ['karolina', 'Teodorze, właśnie się przedstawiłeś.'],
          ['teodor', 'Rzeczywiście. To mów do mnie „słuchaczu numer jeden”.'],
        ],
      },
      [
        'Nie lubi występować w radiu.',
        'Ktoś mógłby odkryć prawdę.',
        'Nagroda jest tylko dla anonimowych.',
      ],
      1,
      ['Кто ещё может слушать эту передачу?', 'Who else might be listening?'],
      [
        'Osoba, której odmówiłem, czasem słucha radia: тот, кому он отказал, может услышать, что это была отговорка.',
        'Osoba, której odmówiłem, czasem słucha radia: the person he turned down might hear that it was only an excuse.',
      ]
    ),
    scene(
      'Jaki jest prawdziwy powód odmowy?',
      {
        lines: [
          ['karolina', 'Dobrze, słuchaczu numer jeden. Komu odmówiłeś?'],
          [
            'teodor',
            'Pewna śpiewaczka zaprosiła mnie dziś na koncert, który trwa pięć godzin bez przerwy. Odpowiedziałem: chętnie bym przyszedł, ale niestety zachorował mi fikus i muszę przy nim siedzieć.',
          ],
          ['karolina', 'Fikus?'],
          [
            'teodor',
            'Gdybym miał chwilę do namysłu, wymyśliłbym coś lepszego. Ale ona uwierzyła! Powiedziała nawet, że mam dobre serce, i teraz trochę mi głupio.',
          ],
          ['karolina', 'A co mu dolega?'],
          ['teodor', 'Nic. Nie mam fikusa.'],
        ],
      },
      [
        'Musi zająć się chorą rośliną.',
        'Musi dłużej zostać w pracy.',
        'Nie wytrzymałby tak długo.',
      ],
      2,
      [
        'Сколько длится концерт? И есть ли фикус?',
        'How long is the concert? And is there a rubber plant?',
      ],
      [
        'Pięć godzin bez przerwy – вот настоящая причина. Nie mam fikusa: больной фикус – чистая отговорка.',
        'Pięć godzin bez przerwy is the real reason. Nie mam fikusa: the sick rubber plant is just an excuse.',
      ]
    ),
    scene(
      'Skąd wiadomo, że ten znajomy słucha audycji?',
      {
        lines: [
          [
            'bociana',
            'Halo, kochani, tu Bociana! Włączyłam radio dopiero przed chwilą, ale już wiem, że wygram!',
          ],
          ['karolina', 'Bociana?! Ojej. To znaczy… słuchamy, słuchaczko numer dwa!'],
          [
            'bociana',
            'Pewien znajomy zaprosił mnie na dzisiejszy wieczór, żeby pokazać mi zdjęcia z wakacji. A na nich same mosty! Trzy tysiące mostów! Bardzo go lubię, jednak nawet przyjaźń ma swoje granice.',
          ],
          ['teodor', 'Trzy tysiące dwanaście.'],
          ['bociana', 'Kto to powiedział?'],
          ['karolina', 'Nikt, kochana! Coś trzeszczy na linii!'],
        ],
      },
      [
        'Sam podaje dokładną liczbę zdjęć.',
        'Bociana wita się z nim na antenie.',
        'Karolina podaje jego imię.',
      ],
      0,
      ['Кто поправляет Бочану?', 'Who corrects Bociana?'],
      [
        'Trzy tysiące dwanaście: точное число мостов знает только тот, кто их снимал. Он не выдержал и поправил.',
        'Trzy tysiące dwanaście: only the man who took the photos knows the exact number. He couldn’t help correcting her.',
      ]
    ),
    scene(
      'Po co Bociana zaprosiła znajomego na koncert?',
      {
        lines: [
          ['karolina', 'Mów dalej, Bociano. Jak mu odmówiłaś?'],
          [
            'bociana',
            'Powiedziałam, że chętnie bym przyszła, ale niestety mam już plany, bo śpiewam. A żeby brzmiało to prawdziwie, sama zaprosiłam go na ten koncert. Pięć godzin bez przerwy! Wiedziałam, że nikt normalny się na to nie zgodzi.',
          ],
          ['karolina', 'Czyli dziś wieczorem nie ma żadnego koncertu?'],
          [
            'bociana',
            'Oczywiście, że nie! Siedzę w kapciach i jem zupę. Tylko trochę mi go szkoda, bo został sam z chorym fikusem.',
          ],
          ['teodor', 'Bociano, nie ma żadnego fikusa!'],
        ],
      },
      [
        'Chciała mu poprawić humor.',
        'Chciała, żeby jej uwierzył.',
        'Chciała zaśpiewać dla przyjaciela.',
      ],
      1,
      ['Что стоит после слов a żeby?', 'What comes after a żeby?'],
      [
        'Żeby brzmiało to prawdziwie – чтобы звучало правдоподобно. Концерта нет, это тоже отговорка.',
        'Żeby brzmiało to prawdziwie: to make it sound true. There is no concert, that was an excuse as well.',
      ]
    ),
    fact(
      'Zdaniem pana Rudka można odmówić bez tłumaczenia.',
      [
        ['bociana', 'Teodor?! To ty? Jak to nie ma fikusa? Cały dzień się o niego martwiłam!'],
        ['teodor', 'A ja cały dzień żałowałem, że ominie mnie twój koncert. No, prawie cały.'],
        [
          'karolina',
          'Kochani, spokojnie! Dwie wymówki, obie znakomite. Kto powinien wygrać? Zapytajmy słuchacza. Halo?',
        ],
        ['rudek', 'Tu Rudek. Obie są za długie. Moja wymówka ma trzy litery: „nie”.'],
        ['karolina', 'I nikt się na pana nie obraża, panie Rudku?'],
        ['rudek', 'Nikt już nie pyta.'],
      ],
      true,
      ['Что ему не нравится в обеих отговорках?', 'What does he dislike about both excuses?'],
      [
        'Moja wymówka ma trzy litery: „nie”. Ни фикуса, ни концерта, ни объяснений. Правда, и не приглашает его больше никто.',
        'Moja wymówka ma trzy litery: „nie”. No rubber plant, no concert, no explanation. And no more invitations either.',
      ]
    ),
    scene(
      'Dlaczego tym razem wymówki nie pomogą?',
      {
        lines: [
          [
            'karolina',
            'W takim razie mamy remis i nagroda jest dla was obojga. Otwieram kopertę… Kolacja dla dwojga, dziś o dziewiętnastej!',
          ],
          ['teodor', 'Razem? Chętnie bym poszedł, ale niestety…'],
          ['bociana', 'Dzięki, że o nas pomyślałaś, kochana, ale może innym razem, bo ja akurat…'],
          ['karolina', 'Co akurat? Koncertu nie ma, fikusa też nie, a słyszało to całe miasto!'],
          [
            'teodor',
            'Rzeczywiście. No dobrze, przyjdę. Przyniosę zdjęcia, żebyśmy mieli o czym rozmawiać.',
          ],
          ['bociana', 'Cudownie, kochany! A ja między zupą a deserem zaśpiewam!'],
        ],
      },
      [
        'Wszyscy wiedzą, że mają czas.',
        'Nagrody nie można już oddać.',
        'Kolacja jest dopiero wieczorem.',
      ],
      0,
      ['Что уже услышал весь город?', 'What has the whole town heard?'],
      [
        'Koncertu nie ma, fikusa też nie: обе отговорки разоблачены в эфире. Теперь его ждут пять арий, а её – три тысячи мостов.',
        'Koncertu nie ma, fikusa też nie: both excuses were exposed on air. Now he’ll get his arias and she’ll get her bridges.',
      ]
    ),
  ],
  { once: true }
);

const review = lesson(
  id + 'l5',
  'review',
  'bociana',
  ['Вспоминаем', 'Looking back'],
  ['То, что пора повторить, и твои ошибки.', 'What’s due today, and your mistakes.'],
  []
);

const final = lesson(
  id + 'l6',
  'review',
  'dzejson',
  ['Итог темы', 'The whole topic'],
  ['Выражения всех пяти разделов вместе.', 'Expressions from all five units together.'],
  [
    tiles(
      ['В пятницу у меня окно только после двух.', 'On Friday I don’t have a gap until after two.'],
      [
        'W piątek mam okienko dopiero po drugiej.',
        'Okienko mam w piątek dopiero po drugiej.',
        'Mam okienko w piątek dopiero po drugiej.',
        'W piątek okienko mam dopiero po drugiej.',
        'W piątek dopiero po drugiej mam okienko.',
        'W piątek mam dopiero po drugiej okienko.',
        'Mam w piątek okienko dopiero po drugiej.',
      ],
      'piątku druga jeszcze',
      ['Раньше двух не получится.', 'It won’t work before two.'],
      [
        'Dopiero po drugiej – не раньше. Po + местный падеж: po drugiej.',
        'Dopiero po drugiej: not before then. Po takes the locative: po drugiej.',
      ]
    ),
    gap(
      'Masz na myśli ten piątek ___ następny?',
      ['więc', 'że', 'czy'],
      2,
      ['Нужно выбрать одно из двух.', 'It’s a choice between two.'],
      [
        'В вопросе с выбором – czy. А ответ можно проверить через czyli: czyli następny?',
        'A choice in a question takes czy. Then you can check with czyli: czyli następny?',
      ]
    ),
    tiles(
      [
        'Мы бы с радостью перенесли ужин, но ресторан занят до конца недели.',
        'We’d gladly move the dinner, but the restaurant is booked until the end of the week.',
      ],
      [
        'Chętnie byśmy przełożyli kolację, ale restauracja jest zajęta do końca tygodnia.',
        'Chętnie byśmy kolację przełożyli, ale restauracja jest zajęta do końca tygodnia.',
        'Chętnie byśmy przełożyli kolację, ale restauracja do końca tygodnia jest zajęta.',
        'Chętnie byśmy przełożyli kolację, ale do końca tygodnia restauracja jest zajęta.',
        'Chętnie byśmy przełożyły kolację, ale restauracja jest zajęta do końca tygodnia.',
        'Chętnie byśmy przełożyły kolację, ale restauracja do końca tygodnia jest zajęta.',
      ],
      'przełożymy koniec zajęty przełożyły',
      ['До чего? Do + родительный.', 'Until when? Do takes the genitive.'],
      [
        'Chętnie byśmy przełożyli или przełożyły – мы бы с радостью перенесли. Do końca tygodnia – до конца недели.',
        'Chętnie byśmy przełożyli or przełożyły: we’d gladly move it. Do końca tygodnia: until the end of the week.',
      ]
    ),
    scene(
      'Co Karolina myśli o wyjeździe?',
      {
        lines: [
          [
            'karolina',
            'Cześć! Dzięki, że o mnie pomyślałeś. Chętnie bym pojechała nad morze, ale w ten weekend pracuję. A może przełożymy wyjazd o tydzień? Wtedy mam wolne już od piątku.',
          ],
          ['dzejson', 'A ja w przyszły piątek pracuję do szóstej. Co powiesz na sobotę?'],
        ],
      },
      [
        'Chce wyjechać w ten piątek po pracy.',
        'Woli wyjechać tydzień później.',
        'Proponuje wyjazd za dwa tygodnie.',
      ],
      1,
      ['Это отказ или встречное предложение?', 'Is this a refusal or a counter-offer?'],
      [
        'Она не отказывается, а предлагает przełożyć o tydzień – перенести на неделю.',
        'She isn’t turning it down. She suggests przełożyć o tydzień, moving it by a week.',
      ]
    ),
    translate(
      ['К сожалению, у меня уже есть планы.', 'Unfortunately I already have plans.'],
      [
        'Niestety mam już plany',
        'Niestety już mam plany',
        'Mam już niestety plany',
        'Mam już plany, niestety',
        'Niestety mam już inne plany',
        'Mam niestety już plany',
        'Niestety już mam inne plany',
        'Mam już niestety inne plany',
        'Mam już inne plany, niestety',
      ],
      ['Начни с сожаления.', 'Start with the regret.'],
      [
        'Niestety mam już plany. Подробности не нужны, фраза вежливая и так.',
        'Niestety mam już plany. It’s polite as it is, with no details.',
      ]
    ),
    tiles(
      [
        'То есть концерт не отменили, а только сдвинули на час?',
        'So the concert hasn’t been cancelled, only moved by an hour?',
      ],
      [
        'Czyli nie odwołali koncertu, tylko przesunęli go o godzinę?',
        'Czyli koncertu nie odwołali, tylko przesunęli go o godzinę?',
        'Czyli nie odwołali koncertu, tylko go przesunęli o godzinę?',
        'Czyli koncertu nie odwołali, tylko go przesunęli o godzinę?',
        'Czyli nie odwołali koncertu, tylko przesunęli o godzinę?',
        'Czyli koncertu nie odwołali, tylko przesunęli o godzinę?',
      ],
      'koncert na godziny',
      [
        'Что при отрицании происходит с винительным падежом?',
        'What happens to an accusative object when the verb is negated?',
      ],
      [
        'Odwołali koncert, но nie odwołali koncertu. Go заменяет слово koncert.',
        'Odwołali koncert, but nie odwołali koncertu. Go stands for koncert.',
      ]
    ),
    scene(
      'O której Teodor może wpaść?',
      {
        listen:
          'Cześć, tu Teodor. W czwartek jestem zajęty do szóstej, a o ósmej mam już pociąg. Dam radę wpaść, ale najwyżej na godzinę.',
        actor: 'teodor',
      },
      ['O wpół do szóstej.', 'O wpół do siódmej.', 'O ósmej wieczorem.'],
      1,
      ['Найди промежуток между делом и поездом.', 'Find the gap between work and the train.'],
      [
        'До шести занят, в восемь поезд. Wpaść – заскочить. Najwyżej na godzinę – максимум на час.',
        'He’s busy until six and his train is at eight. Wpaść is to drop in, najwyżej na godzinę: for an hour at most.',
      ]
    ),
    tiles(
      [
        'Профессор ослышался: речь была о среде, а не о пятнице.',
        'The professor misheard: it was about Wednesday, not Friday.',
      ],
      [
        'Profesor się przesłyszał: chodziło o środę, a nie o piątek.',
        'Profesor przesłyszał się: chodziło o środę, a nie o piątek.',
      ],
      'środzie piątku chodziła',
      ['Безличная форма в прошедшем времени.', 'It’s impersonal and in the past.'],
      [
        'Chodziło o środę: средний род и винительный падеж.',
        'Chodziło o środę: the neuter past form and the accusative.',
      ]
    ),
    write(
      [
        'Вежливо откажись и предложи что-нибудь другое.',
        'Say no politely and suggest something else.',
      ],
      'Dzięki, że o mnie pomyślałeś, ale nie dam rady. Może innym razem pójdziemy na kawę?',
      'Politely decline Dzejson’s invitation and suggest something else or another time.',
      ['Спасибо, отказ, замена.', 'Thanks, refusal, alternative.'],
      [
        'Подойдёт и chętnie bym pobiegł или pobiegła, ale…, и niestety mam już plany.',
        'Chętnie bym pobiegł or pobiegła, ale… works, and so does niestety mam już plany.',
      ],
      [['dzejson', 'W niedzielę o szóstej rano biegniemy maraton. Idziesz ze mną?']]
    ),
    tiles(
      [
        'Если у тебя что-то случится, сразу дай мне знать.',
        'If something comes up, let me know straight away.',
      ],
      [
        'Jeśli coś ci wypadnie, od razu daj mi znać.',
        'Jeśli coś ci wypadnie, daj mi od razu znać.',
        'Jeśli coś ci wypadnie, daj mi znać od razu.',
        'Od razu daj mi znać, jeśli coś ci wypadnie.',
        'Daj mi znać od razu, jeśli coś ci wypadnie.',
        'Jeśli ci coś wypadnie, od razu daj mi znać.',
        'Jeśli ci coś wypadnie, daj mi znać od razu.',
        'Jeśli ci coś wypadnie, daj mi od razu znać.',
        'Daj mi od razu znać, jeśli coś ci wypadnie.',
        'Daj mi znać od razu, jeśli ci coś wypadnie.',
      ],
      'cię znam dasz',
      ['Случится у кого? Ci или cię?', 'Ci or cię?'],
      [
        'Coś ci wypadnie – будущее от coś ci wypadło. Daj znać – дай знать.',
        'Coś ci wypadnie is the future of coś ci wypadło. Daj znać: let me know.',
      ]
    ),
  ]
);

export const unit5: Unit = unit({
  id,
  title: bi('Вежливо отказаться', 'Saying no nicely'),
  goal: bi('Откажись так, чтобы никто не обиделся.', 'Turn something down without hurting anyone.'),
  expressions: {
    'chętnie bym…, ale': ['chętnie bym', 'chętnie by', 'chętnie byśmy'],
    niestety: ['niestety'],
    'może innym razem': ['innym razem'],
    'mam już plany': ['plany'],
    'dzięki, że': ['dzięki że'],
    'ominie mnie': ['ominie', 'ominęły', 'ominęło'],
  },
  lessons: [would, riverAtFive, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      ['Мы бы с радостью остались, но уже поздно.', 'We’d love to stay, but it’s already late.'],
      [
        'Chętnie byśmy zostali, ale jest już późno.',
        'Chętnie byśmy zostali, ale już jest późno.',
        'Chętnie byśmy zostali, ale już późno.',
        'Chętnie byśmy zostały, ale jest już późno.',
        'Chętnie byśmy zostały, ale już jest późno.',
        'Chętnie byśmy zostały, ale już późno.',
      ],
      'zostaniemy by później zostały',
      ['Остались бы: форма прошедшего времени.', 'Would stay: use the past form.'],
      [
        'Chętnie byśmy zostali. Już późno – уже поздно, później – позже.',
        'Chętnie byśmy zostali. Już późno: it’s late. Później: later.',
      ]
    ),
    gap(
      'Pan Rudek chętnie ___ odpoczął, ale sąsiad gra na trąbce.',
      ['byśmy', 'by', 'bym'],
      1,
      ['Он отдохнул бы.', 'It’s about him.'],
      [
        'On chętnie by odpoczął. Bym – только о себе.',
        'On chętnie by odpoczął. Bym is only for “I”.',
      ]
    ),
    tiles(
      ['Ребята, спасибо, что сказали нам заранее.', 'Thanks for telling us in advance, everyone.'],
      [
        'Dzięki, że powiedzieliście nam wcześniej.',
        'Dzięki, że nam wcześniej powiedzieliście.',
        'Dzięki, że nam powiedzieliście wcześniej.',
        'Dzięki, że wcześniej nam powiedzieliście.',
        'Dzięki, że wcześniej powiedzieliście nam.',
      ],
      'nas powiedzieli wcześnie',
      ['Сказали кому? И кто сказал: вы или они?', 'Told whom? And who did: you or they?'],
      [
        'Powiedzieliście – вы сказали, powiedzieli – они сказали. Кому? – nam.',
        'Powiedzieliście: you (plural) said. Powiedzieli: they said. To us: nam.',
      ]
    ),
    translate(
      ['Может, в другой раз.', 'Maybe another time.'],
      [
        'Może innym razem',
        'To może innym razem',
        'Może kiedy indziej',
        'Może następnym razem',
        'Może w innym terminie',
      ],
      ['Творительный падеж без предлога.', 'The instrumental without a preposition.'],
      [
        'Może innym razem. Похоже: może kiedy indziej.',
        'Może innym razem. Może kiedy indziej is similar.',
      ]
    ),
    translate(
      ['С удовольствием, но сегодня не могу.', 'I’d love to, but I can’t today.'],
      [
        'Chętnie, ale dziś nie mogę',
        'Chętnie, ale dzisiaj nie mogę',
        'Chętnie, ale nie mogę dziś',
        'Chętnie, ale nie mogę dzisiaj',
        'Chętnie, ale dziś nie dam rady',
        'Chętnie, ale dzisiaj nie dam rady',
        'Z przyjemnością, ale dziś nie mogę',
        'Z przyjemnością, ale dzisiaj nie mogę',
        'Chętnie bym poszedł, ale dziś nie mogę',
        'Chętnie bym poszła, ale dziś nie mogę',
        'Bardzo chętnie, ale dziś nie mogę',
        'Bardzo chętnie, ale dzisiaj nie mogę',
        'Z przyjemnością, ale dziś nie dam rady',
        'Z przyjemnością, ale dzisiaj nie dam rady',
        'Chętnie bym poszedł, ale dzisiaj nie mogę',
        'Chętnie bym poszła, ale dzisiaj nie mogę',
        'Chętnie bym przyszedł, ale dziś nie mogę',
        'Chętnie bym przyszła, ale dziś nie mogę',
      ],
      ['«С удовольствием» – одно наречие.', '“Gladly” is one adverb.'],
      [
        'Chętnie, ale dziś nie mogę – короткий вариант фразы chętnie bym…, ale.',
        'Chętnie, ale dziś nie mogę is the short version of chętnie bym…, ale.',
      ]
    ),
    tiles(
      ['Бочана болеет и пропустит премьеру.', 'Bociana is ill and will miss the premiere.'],
      [
        'Bociana jest chora i ominie ją premiera.',
        'Bociana jest chora i premiera ją ominie.',
        'Bociana jest chora i ją ominie premiera.',
      ],
      'jej premiery chory',
      ['Премьера минует кого?', 'The premiere will pass whom by?'],
      [
        'Ominie kogo? – ją. Подлежащее – premiera, именительный падеж.',
        'Ominie takes the accusative: ją. Premiera is the subject, in the nominative.',
      ]
    ),
    translate(
      ['У меня уже есть планы на выходные.', 'I already have plans for the weekend.'],
      [
        'Mam już plany na weekend',
        'Już mam plany na weekend',
        'Na weekend mam już plany',
        'Na weekend już mam plany',
        'Mam już na weekend plany',
      ],
      ['Планы на что?', 'Plans for what?'],
      ['Mam już plany na weekend.', 'Mam już plany na weekend.']
    ),
    gap(
      'Dzięki, że ___ po mnie na lotnisko, Teodorze!',
      ['przyjechała', 'przyjechałaś', 'przyjechałeś'],
      2,
      ['Обращаемся к Теодору.', 'We’re talking to Teodor.'],
      [
        'К мужчине: przyjechałeś. К женщине: przyjechałaś.',
        'To a man: przyjechałeś. To a woman: przyjechałaś.',
      ]
    ),
    translate(
      ['Спасибо за приглашение.', 'Thank you for the invitation.'],
      [
        'Dzięki za zaproszenie',
        'Dziękuję za zaproszenie',
        'Dziękujemy za zaproszenie',
        'Bardzo dziękuję za zaproszenie',
        'Serdecznie dziękuję za zaproszenie',
        'Dziękuję bardzo za zaproszenie',
        'Dziękuję serdecznie za zaproszenie',
        'Wielkie dzięki za zaproszenie',
        'Dzięki wielkie za zaproszenie',
      ],
      ['Za + винительный падеж.', 'Za takes the accusative.'],
      [
        'Dziękuję za zaproszenie. Dzięki – то же самое, но по-дружески.',
        'Dziękuję za zaproszenie. Dzięki is the friendly version.',
      ]
    ),
    sort(
      ['Chętnie bym ci pomogła, ale nie umiem.', 'Chętnie bym pomogła ci, ale nie umiem.'],
      [
        'By и его окончание стоят сразу после chętnie.',
        'By and its ending come right after chętnie.',
      ],
      [
        'Chętnie bym ci pomogła: краткие слова bym и ci держатся в начале фразы.',
        'Chętnie bym ci pomogła: the short words bym and ci stay near the start.',
      ]
    ),
    translate(
      ['К сожалению, музей сегодня закрыт.', 'Unfortunately the museum is closed today.'],
      [
        'Niestety muzeum jest dziś zamknięte',
        'Niestety muzeum jest dzisiaj zamknięte',
        'Niestety dziś muzeum jest zamknięte',
        'Niestety dzisiaj muzeum jest zamknięte',
        'Niestety muzeum dziś jest zamknięte',
        'Muzeum jest dziś niestety zamknięte',
        'Muzeum jest niestety dziś zamknięte',
        'Niestety muzeum jest dziś nieczynne',
        'Niestety muzeum jest dzisiaj nieczynne',
      ],
      ['Muzeum – среднего рода.', 'Muzeum is neuter.'],
      [
        'Muzeum jest zamknięte. В единственном числе это слово не склоняется: w muzeum.',
        'Muzeum jest zamknięte. The word doesn’t decline in the singular: w muzeum.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'roleplay',
    'dzejson',
    ['Переписка с Джейсоном', 'Texting with Dzejson'],
    ['Он не сдаётся. Откажись и останься другом.', 'He won’t give up. Say no and stay friends.'],
    [
      talk(
        ['Вежливо откажись и поблагодари.', 'Say no politely and thank him.'],
        'Dzięki, że o mnie pomyślałeś, ale nie dam rady. O piątej jeszcze śpię.',
        'Politely decline the five a.m. snow training and thank Dzejson for the invitation.',
        ['Спасибо, ale, причина.', 'Thanks, ale, a reason.'],
        ['Dzięki, że… ale… помогает смягчить отказ.', 'Dzięki, że… ale… helps soften a refusal.'],
        [['dzejson', 'Cześć! W sobotę o piątej rano robimy trening na śniegu. Idziesz?']]
      ),
      talk(
        ['Откажись ещё раз и назови причину.', 'Say no again and give a reason.'],
        'Chętnie, ale w niedzielę mam już plany. Może innym razem?',
        'Decline again, this time for Sunday, and give any believable reason.',
        ['Планы могут быть любыми.', 'Any plans will do.'],
        [
          'Niestety mam już plany работает и во второй раз.',
          'Niestety mam już plany works the second time too.',
        ],
        [['dzejson', 'Szkoda, ominie cię najlepsza część zimy! A niedziela? Też o piątej!']]
      ),
      talk(
        ['Предложи что-нибудь поспокойнее.', 'Suggest something calmer.'],
        'Może pójdziemy na kawę albo na spacer? Ale po południu!',
        'Suggest a calmer activity to do together.',
        ['Może pójdziemy na… или może obejrzymy…', 'Może pójdziemy na… or może obejrzymy…'],
        [
          'Pójść na kawę, na spacer, do kina: предлог зависит от места или занятия.',
          'Pójść na kawę, na spacer, do kina: the preposition depends on the place or activity.',
        ],
        [['dzejson', 'Dobrze, rozumiem, nie lubisz zimna. To co wolisz robić?']]
      ),
      talk(
        ['Назови день, время и место.', 'Give a day, a time and a place.'],
        'W środę o szóstej wieczorem w kawiarni przy parku. Pasuje ci?',
        'Name a day, a time and a place for the meeting. If one of the three is missing, ask for it.',
        ['Три детали и вопрос, удобно ли ему.', 'Three details, and ask whether it works for him.'],
        [
          'В конце удобно спросить: pasuje ci? С этого тема и начиналась.',
          'End with pasuje ci?, the phrase this topic started with.',
        ],
        [['dzejson', 'Super, wchodzę w to! To kiedy i gdzie?']]
      ),
    ]
  ),
});
