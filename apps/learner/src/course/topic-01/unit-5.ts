import { bi } from '../../concert/schema.ts';
import {
  gap,
  group,
  lesson,
  meaning,
  scene,
  sort,
  talk,
  tiles,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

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
      { lines: [['teodor', 'Chętnie bym poszedł na ten film, ale mam zebranie.']] },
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

const story = lesson(
  id + 'l2',
  'story',
  'dzejson',
  ['Река в пять утра', 'The river at five a.m.'],
  ['Джейсон зовёт всех купаться. В декабре.', 'Dzejson invites everyone for a swim. In December.'],
  [
    scene(
      'Jakie plany ma Karolina na piątą rano?',
      {
        lines: [
          ['dzejson', 'Słuchajcie! W sobotę kąpiemy się w rzece. O piątej rano!'],
          ['karolina', 'W grudniu?!'],
          ['dzejson', 'Woda ma cztery stopnie. Ciało pracuje, głowa odpoczywa!'],
          ['karolina', 'Dzięki, że o mnie pomyślałeś. Chętnie bym poszła, ale mam już plany.'],
          ['dzejson', 'Na piątą rano?'],
          ['karolina', 'Tak. Śpię.'],
        ],
      },
      ['Zostaje w łóżku.', 'Idzie do pracy.', 'Jedzie nad rzekę.'],
      0,
      ['Это правда планы или отговорка?', 'Are these real plans or an excuse?'],
      [
        'Mam już plany подходит всегда. Объяснять, какие именно, не обязательно.',
        'Mam już plany always works. You don’t have to say what the plans are.',
      ]
    ),
    scene(
      'Co naprawdę myśli Teodor o kąpieli?',
      {
        lines: [
          ['teodor', 'Ja też bym chętnie poszedł, ale mam problem z uchem.'],
          ['dzejson', 'Z uchem? Wczoraj słyszałeś przez ścianę, co jem.'],
          ['teodor', 'No właśnie. Słyszę za dużo. Muszę odpocząć.'],
          ['dzejson', 'Pod wodą jest bardzo cicho, Teodorze.'],
          ['teodor', 'Może innym razem. Na przykład w lipcu.'],
        ],
      },
      [
        'Cieszy się na sobotę.',
        'Nie chce iść, ale nie mówi tego wprost.',
        'Pójdzie, jeśli lekarz pozwoli.',
      ],
      1,
      ['Почему он предлагает июль?', 'Why does he suggest July?'],
      [
        'Wprost – прямо. Ухо – отговорка, а июль значит «когда вода будет тёплой».',
        'Wprost is “directly”. The ear is an excuse, and July means “when the water is warm”.',
      ]
    ),
    scene(
      'Dlaczego profesor odmawia?',
      {
        lines: [
          ['dzejson', 'Panie profesorze, a pan?'],
          ['professor', 'Chętnie bym się wykąpał. Niestety moje futro schnie trzy dni.'],
          ['dzejson', 'Mam suszarkę!'],
          ['professor', 'Ja też miałem. Nie przeżyła.'],
          ['dzejson', 'To kto pójdzie ze mną?'],
        ],
      },
      ['Nie umie pływać.', 'Boi się ryb.', 'Jego futro bardzo długo schnie.'],
      2,
      ['Что происходит с его шерстью после воды?', 'What happens to his fur after a swim?'],
      [
        'Schnąć – сохнуть. Три дня мокрым ходить не хочется, а фен его шерсть не пережил.',
        'Schnąć is to dry. He’d be wet for three days, and his fur was too much for the hairdryer.',
      ]
    ),
    scene(
      'Czego boi się profesor?',
      {
        lines: [
          ['karolina', 'Sobota, dziesiąta, kawa, cisza. O! Teodor? A twoje ucho?'],
          ['teodor', 'Karolina?! A twoje plany?'],
          ['karolina', 'Skończyły się o dziewiątej. O, jest i profesor! Suchy!'],
          ['professor', 'Dzień dobry państwu. Proszę nikomu nie mówić, że mnie tu widzieliście.'],
          ['teodor', 'Nikomu. Zwłaszcza Dzejsonowi.'],
        ],
      },
      ['Że Dzejson dowie się prawdy.', 'Że zabraknie dla niego kawy.', 'Że spóźni się na wykład.'],
      0,
      ['Кому нельзя рассказывать и почему?', 'Who mustn’t find out, and why?'],
      [
        'Все трое отказались под разными предлогами и встретились в одном кафе.',
        'All three made different excuses and ended up in the same café.',
      ]
    ),
    scene(
      'Kto w końcu kąpał się w rzece?',
      {
        lines: [
          ['dzejson', 'Dzień dobry! Gorącą czekoladę, proszę. Bardzo gorącą.'],
          ['karolina', 'Dzejson? A rzeka?'],
          ['dzejson', 'Chętnie bym się wykąpał, ale miejsce było zajęte.'],
          ['teodor', 'Jak to zajęte? Rzeka?'],
          [
            'dzejson',
            'Pływał tam pan Rudek. Powiedział, że lubi ciszę. I żebym przyszedł innym razem.',
          ],
        ],
      },
      ['Nikt.', 'Pan Rudek.', 'Dzejson i pan Rudek.'],
      1,
      ['Что Джейсону ответили у реки?', 'What was Dzejson told at the river?'],
      [
        'Рудек купался один и предложил Джейсону прийти в другой раз. Тем же innym razem недавно отговорился Теодор.',
        'Rudek was swimming alone and told Dzejson to come another time. Teodor had used the same innym razem as an excuse.',
      ]
    ),
  ],
  { once: true }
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
      'Która odpowiedź jest najbardziej uprzejma?',
      { lines: [['szarlotka', 'Upiekłam tort z cebulą! Chcesz kawałek?']] },
      [
        'Tort z cebulą? To brzmi okropnie.',
        'Nie chcę, daj go Rudkowi.',
        'Dziękuję, że o mnie pomyślałaś, ale jestem już po obiedzie.',
      ],
      2,
      [
        'Как отказаться и не критиковать торт?',
        'How can you decline without criticising the cake?',
      ],
      [
        'Рецепт вежливого отказа: спасибо, ale и нейтральная причина. О торте лучше промолчать.',
        'The recipe for a polite refusal: thanks, ale and a neutral reason. Say nothing about the cake.',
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
      'Co proponuje Bociana?',
      {
        listen:
          'Kochany, dziękuję za bilety! Chętnie bym poszła, ale w piątek śpiewam. Za to w sobotę jestem wolna jak ptak!',
        actor: 'bociana',
      },
      ['Żeby pójść w sobotę.', 'Żeby oddać bilety do kasy.', 'Żeby przyjść na jej koncert.'],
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
  ['Худшие отговорки', 'The worst excuses'],
  [
    'Слушатели присылают отговорки, а Каролина читает.',
    'Listeners send in excuses and Karolina reads them out.',
  ],
  [
    scene(
      'Co to jest „wymówka”?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina. Dziś czytam najgorsze wymówki naszych słuchaczy.',
          ],
          [
            'karolina',
            'Na przykład: chętnie bym przyszedł na kolację, ale mój kot ma wtedy urodziny.',
          ],
        ],
      },
      [
        'Zaproszenie na przyjęcie.',
        'Powód, który ktoś podaje, żeby czegoś nie robić.',
        'Życzenia na urodziny.',
      ],
      1,
      ['Суди по примеру с котом.', 'Judge by the example with the cat.'],
      [
        'Wymówka – отговорка, предлог, чтобы чего-то не делать.',
        'A wymówka is an excuse people give to get out of something.',
      ]
    ),
    scene(
      'Co jest dziwne w tej wymówce?',
      {
        lines: [
          [
            'karolina',
            'Następna. Niestety nie dam rady przyjść na ślub. Mam już plany na ten rok.',
          ],
          ['karolina', 'Dobrze, że nie na całe życie.'],
        ],
      },
      ['Ślub jest w nocy.', 'Autor nie zna pary młodej.', 'Ślub trwa jeden dzień, a nie rok.'],
      2,
      ['Сравни два срока: свадьбы и планов.', 'Compare how long the wedding and the plans last.'],
      [
        'Свадьба в один конкретный день, а человек ссылается на планы на весь год.',
        'The wedding is on one particular day, but the excuse covers the whole year.',
      ]
    ),
    scene(
      'Dlaczego Dzejson jest spokojny?',
      {
        lines: [
          [
            'dzejson',
            'Tu Dzejson. Mój klient powiedział: chętnie bym się ostrzygł, ale włosy jeszcze mi się przydadzą.',
          ],
          ['karolina', 'I co mu odpowiedziałeś?'],
          ['dzejson', 'Że może innym razem. Zostawił u mnie czapkę. Wróci.'],
        ],
      },
      ['Klient wróci po czapkę.', 'Klient już zapłacił.', 'Klient obiecał zadzwonić.'],
      0,
      ['Что клиент забыл в салоне?', 'What did the client leave behind?'],
      [
        'Zostawił czapkę – оставил шапку. За ней он точно вернётся.',
        'Zostawił czapkę: he left his hat. He’ll be back for it.',
      ]
    ),
    scene(
      'Na co Szarlotka nie miała czasu?',
      {
        lines: [
          ['szarlotka', 'Halo! Ja nigdy nie odmawiam! W sobotę byłam na trzech urodzinach naraz!'],
          ['karolina', 'Naraz? Jak ci się to udało?'],
          ['szarlotka', 'Biegałam! Ominęły mnie tylko torty.'],
        ],
      },
      ['Na bieganie.', 'Na jedzenie tortu.', 'Na spotkanie z gośćmi.'],
      1,
      ['Что значит ominęły mnie?', 'What does ominęły mnie mean?'],
      [
        'Ominęły mnie torty – торты прошли мимо меня, я их пропустила. Naraz – одновременно.',
        'Ominęły mnie torty: I missed the cakes. Naraz means “at the same time”.',
      ]
    ),
    scene(
      'Jaki jest skutek metody pana Rudka?',
      {
        lines: [
          ['rudek', 'Rudek. Moja metoda jest prosta. Mówię „nie”.'],
          ['karolina', 'I nikt się nie obraża?'],
          ['rudek', 'Nikt już nie pyta.'],
        ],
      },
      [
        'Wszyscy go przepraszają.',
        'Musi się długo tłumaczyć.',
        'Nikt go już nigdzie nie zaprasza.',
      ],
      2,
      ['Почему его больше не спрашивают?', 'Why don’t people ask him any more?'],
      [
        'Nikt już nie pyta – никто больше не спрашивает. Самого Рудека это устраивает.',
        'Nikt już nie pyta: nobody asks any more. That suits Rudek fine.',
      ]
    ),
    scene(
      'Co się właśnie stało?',
      {
        lines: [
          [
            'karolina',
            'Pozdrawiam moją mamę, która nas teraz słucha. Mamo, chętnie bym przyjechała w niedzielę na obiad, ale mam audycję.',
          ],
          ['szarlotka', 'Karolino, przecież w niedzielę nie ma audycji!'],
          ['karolina', 'Szarlotko… Jesteśmy na żywo.'],
        ],
      },
      [
        'Mama przyszła do studia.',
        'Mama usłyszała, że to była wymówka.',
        'Audycję przełożyli na niedzielę.',
      ],
      1,
      ['Кто слушает прямой эфир?', 'Who is listening live?'],
      [
        'Na żywo – в прямом эфире. Мама всё слышала, и отговорка Каролины не удалась.',
        'Na żywo is “live”. Her mum heard everything, and the excuse has failed.',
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
        context:
          'Cześć! Dzięki, że o mnie pomyślałeś. Chętnie bym pojechała nad morze, ale w ten weekend pracuję. A może przełożymy wyjazd o tydzień? Wtedy mam wolne już od piątku. Karolina',
      },
      [
        'Nie ma na niego ochoty.',
        'Chce jechać tydzień później.',
        'Może jechać tylko w ten weekend.',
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
      ['O piątej.', 'O wpół do siódmej.', 'O ósmej.'],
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
  lessons: [would, story, practice, radio, review, final],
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
