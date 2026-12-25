import { bi } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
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

const id = 't02u3';

const polite = lesson(
  id + 'l1',
  'words',
  'professor',
  ['Вежливо, но твёрдо', 'Polite but firm'],
  ['Попроси так, чтобы тебя послушали.', 'Ask in a way that works.'],
  [
    meaning(
      'Skąd wiemy, że sąsiad jest zadowolony?',
      { context: 'Sąsiad kupił wiertarkę. Słychać, że jest zadowolony.' },
      'słychać',
      ['Widzimy, jak się uśmiecha.', 'Słucha wesołej muzyki.', 'Słyszymy, jak wierci.'],
      2,
      ['Чем он занят с тех пор, как купил её?', 'What has he been up to since he bought it?'],
      [
        'Słychać – слышно: дрель не умолкает. И знакомое co słychać? дословно спрашивает «что слышно?».',
        'Słychać means “you can hear”, and the drill never stops. The familiar co słychać? literally asks “what can you hear?”.',
      ]
    ),
    tiles(
      [
        'Слышно даже, как сосед чистит зубы.',
        'You can even hear the neighbour brushing his teeth.',
      ],
      [
        'Słychać nawet, jak sąsiad myje zęby.',
        'Nawet słychać, jak sąsiad myje zęby.',
        'Słychać nawet, jak sąsiad zęby myje.',
        'Nawet słychać, jak sąsiad zęby myje.',
      ],
      'słuchać myć zębów',
      ['Слышно или слушать? Разница в одной букве.', 'Hear or listen? One letter decides.'],
      [
        'Słychać – слышно, а słuchać – слушать нарочно. И зубы поляки не чистят, а моют: myć zęby.',
        'Słychać: you can hear it. Słuchać: you listen on purpose. And Poles “wash” their teeth: myć zęby.',
      ]
    ),
    meaning(
      'Do kogo tak mówimy w pociągu?',
      { context: 'Przepraszam, że przeszkadzam, ale to jest strefa ciszy.' },
      'przepraszam, że przeszkadzam',
      [
        'Do osoby, która głośno rozmawia.',
        'Do osoby, która smacznie śpi.',
        'Do osoby, która sprawdza bilety.',
      ],
      0,
      ['Кому нужно напомнить о тишине?', 'Who needs reminding about the quiet?'],
      [
        'Przepraszam, że… – извините, что… С этого начинают вежливую жалобу, даже если мешает другой.',
        'Przepraszam, że… is “sorry for …ing”. A polite complaint starts with it, even when the other person is the noisy one.',
      ]
    ),
    tiles(
      [
        'Извините, что звоню так поздно. Вы уже спите?',
        'I’m sorry for calling so late. Are you asleep yet?',
      ],
      [
        'Przepraszam, że dzwonię tak późno. Śpi pan już?',
        'Przepraszam, że dzwonię tak późno. Pan już śpi?',
        'Przepraszam, że dzwonię tak późno. Już pan śpi?',
        'Przepraszam, że dzwonię tak późno. Śpi już pan?',
        'Przepraszam, że tak późno dzwonię. Śpi pan już?',
        'Przepraszam, że tak późno dzwonię. Pan już śpi?',
        'Przepraszam, że tak późno dzwonię. Już pan śpi?',
        'Przepraszam, że tak późno dzwonię. Śpi już pan?',
      ],
      'dzwonić późny śpię',
      ['Кто звонит? Это должен показать глагол.', 'Who’s calling? The verb has to show it.'],
      [
        'После przepraszam, że глагол стоит в личной форме: że dzwonię. А честный ответ на śpi pan już? – już nie.',
        'English is sorry “for calling”, Polish “that I’m calling”: że dzwonię. The honest answer to śpi pan już? is już nie, “not any more”.',
      ]
    ),
    meaning(
      'Co zrobiliśmy z muzyką?',
      {
        context:
          'Od dwudziestej drugiej jest cisza nocna, więc ściszyliśmy muzykę i tańczymy w skarpetkach.',
      },
      'ściszyliśmy',
      ['Wyłączyliśmy ją.', 'Zrobiliśmy ciszej.', 'Zmieniliśmy ją na inną.'],
      1,
      ['Под что-то же мы танцуем.', 'We must be dancing to something.'],
      [
        'Ściszyć – сделать потише, а выключить совсем – wyłączyć. Cisza nocna – ночная тишина, обычно с 22 до 6.',
        'Ściszyć is to turn down; to turn off is wyłączyć. Cisza nocna means quiet hours, usually from ten at night till six.',
      ]
    ),
    tiles(
      [
        'Не могли бы вы сделать радио потише? Я не слышу собственных мыслей.',
        'Could you turn the radio down, please? I can’t hear myself think.',
      ],
      [
        'Czy mógłby pan ściszyć radio? Nie słyszę własnych myśli.',
        'Czy pan mógłby ściszyć radio? Nie słyszę własnych myśli.',
        'Mógłby pan ściszyć radio? Nie słyszę własnych myśli.',
        'Pan mógłby ściszyć radio? Nie słyszę własnych myśli.',
        'Czy mógłby pan radio ściszyć? Nie słyszę własnych myśli.',
        'Czy pan mógłby radio ściszyć? Nie słyszę własnych myśli.',
        'Mógłby pan radio ściszyć? Nie słyszę własnych myśli.',
        'Czy mógłby pan ściszyć radio? Własnych myśli nie słyszę.',
        'Czy pan mógłby ściszyć radio? Własnych myśli nie słyszę.',
        'Mógłby pan ściszyć radio? Własnych myśli nie słyszę.',
        'Pan mógłby ściszyć radio? Własnych myśli nie słyszę.',
        'Czy mógłby pan radio ściszyć? Własnych myśli nie słyszę.',
        'Czy pan mógłby radio ściszyć? Własnych myśli nie słyszę.',
        'Mógłby pan radio ściszyć? Własnych myśli nie słyszę.',
      ],
      'mogliby mogłaby własne',
      ['За рулём такси мужчина.', 'The taxi driver is a man.'],
      [
        'С pan глагол стоит в форме «он»: mógłby pan. А после nie słyszę нужен родительный падеж: własnych myśli.',
        'Pan takes the “he” form: mógłby pan. And nie słyszę takes the genitive: własnych myśli.',
      ]
    ),
    gap(
      'Czy mogłaby ___ ściszyć telefon? Cała poczekalnia zna już tę bajkę na pamięć.',
      ['pan', 'państwo', 'pani'],
      2,
      ['Посмотри на окончание глагола.', 'Look at the ending of the verb.'],
      [
        'Mogłaby – женская форма, поэтому pani. Мужчине говорят mógłby pan, нескольким людям – mogliby państwo.',
        'Mogłaby is feminine, so it’s pani. To a man it’s mógłby pan, to several people mogliby państwo.',
      ]
    ),
    meaning(
      'Jak ma mówić kurier?',
      {
        context:
          'Zosia szepcze do kuriera: „Czy mógłby pan mówić ciszej? Dziecko właśnie zasnęło”.',
      },
      'ciszej',
      ['Nie tak szybko.', 'Nie tak głośno.', 'Nie tak długo.'],
      1,
      ['Почему Зося шепчет?', 'Why is Zosia whispering?'],
      [
        'Ciszej – тише, от cicho. Взрослых просят именно так, а bądź cicho говорят расшумевшемуся ребёнку.',
        'Ciszej is “more quietly”, from cicho. That’s how you ask an adult; bądź cicho is for a noisy child.',
      ]
    ),
    tiles(
      ['Не могли бы вы ругаться чуть потише?', 'Could you argue a bit more quietly, please?'],
      [
        'Czy mogliby państwo kłócić się trochę ciszej?',
        'Czy mogliby się państwo kłócić trochę ciszej?',
        'Czy mogliby państwo się kłócić trochę ciszej?',
        'Czy mogliby państwo trochę ciszej się kłócić?',
        'Czy mogliby się państwo trochę ciszej kłócić?',
        'Czy mogliby państwo się trochę ciszej kłócić?',
        'Czy państwo mogliby kłócić się trochę ciszej?',
        'Czy państwo mogliby się kłócić trochę ciszej?',
        'Czy państwo mogliby trochę ciszej się kłócić?',
        'Czy państwo mogliby się trochę ciszej kłócić?',
        'Mogliby państwo kłócić się trochę ciszej?',
        'Mogliby się państwo kłócić trochę ciszej?',
        'Mogliby państwo się kłócić trochę ciszej?',
        'Mogliby państwo trochę ciszej się kłócić?',
        'Mogliby się państwo trochę ciszej kłócić?',
        'Mogliby państwo się trochę ciszej kłócić?',
        'Państwo mogliby kłócić się trochę ciszej?',
        'Państwo mogliby się kłócić trochę ciszej?',
        'Państwo mogliby trochę ciszej się kłócić?',
        'Państwo mogliby się trochę ciszej kłócić?',
      ],
      'mógłby kłótnia cichy',
      ['За стеной муж и жена.', 'It’s the husband and wife next door.'],
      [
        'Państwo – «вы» к нескольким людям, в том числе к супругам. Trochę смягчает просьбу: чуть потише – trochę ciszej.',
        'Państwo is “you” to several people, a married couple included. Trochę, “a bit”, softens the request: trochę ciszej.',
      ]
    ),
    scene(
      'Czego zabrakło w skardze Teodora?',
      {
        lines: [
          [
            'teodor',
            'Bociano, przepraszam, że przeszkadzam. U nas słychać, jak śpiewasz. Siedemdziesiąt dwa i pół decybela.',
          ],
          ['bociana', 'Dziękuję, kochany! Jutro będzie osiemdziesiąt!'],
        ],
      },
      ['Słowa „przepraszam”.', 'Prośby o ciszę.', 'Informacji, co słychać.'],
      1,
      ['Почему Бочана благодарит?', 'Why does Bociana say thank you?'],
      [
        'Вежливая жалоба – это три шага: извинись, скажи, что слышно у тебя, и попроси. Без третьего шага Бочана слышит похвалу.',
        'A polite complaint takes three steps: say sorry, say what you can hear, and ask. Without the third one, Bociana hears a compliment.',
      ]
    ),
  ]
);

const story = lesson(
  id + 'l2',
  'story',
  'rudek',
  ['Два часа ночи', 'Two in the morning'],
  [
    'Глубокая ночь, а соседи не спят. Кто начал?',
    'It’s the middle of the night, and the neighbours are wide awake. Who started it?',
  ],
  [
    scene(
      'Po co pan Rudek przyszedł do Karoliny?',
      {
        lines: [
          ['karolina', 'Pan Rudek? O drugiej w nocy? Co u pana słychać?'],
          ['rudek', 'Przepraszam, że przeszkadzam. U mnie słychać pani muzykę. Całą.'],
          ['karolina', 'Ojej! Dlaczego pan wcześniej nie zapukał?'],
          ['rudek', 'Pukałem. Łyżką w kaloryfer. Trzy razy.'],
          ['karolina', 'Nic nie słyszałam, muzyka była za głośna!'],
          ['rudek', 'No właśnie. Czy mogłaby pani trochę ściszyć muzykę?'],
        ],
      },
      ['Żeby pożyczyć łyżkę.', 'Żeby poprosić o ciszę.', 'Żeby posłuchać muzyki.'],
      1,
      ['О чём он просит в самом конце?', 'What does he ask for at the very end?'],
      [
        'На co słychać? Рудек отвечает дословно: слышно музыку. А жалуется по всем правилам: извинение, факт, просьба.',
        'Rudek takes co słychać? word for word: he can hear her music. And he complains by the book: sorry, fact, request.',
      ]
    ),
    scene(
      'Co się stanie, kiedy Karolina ściszy muzykę?',
      {
        lines: [
          ['karolina', 'Chętnie bym ściszyła, ale wtedy słychać Bocianę. Proszę posłuchać.'],
          ['rudek', 'Rzeczywiście. Myślałem, że to kot.'],
          ['karolina', 'Bociano! Mogłabyś śpiewać trochę ciszej?'],
          ['bociana', 'Kochana, ja po dziewiątej nigdy nie śpiewam! Ja protestuję!'],
          ['karolina', 'Protestujesz? Dlaczego?'],
          ['bociana', 'Bo nade mną ktoś chodzi! W butach! Od pierwszej w nocy!'],
        ],
      },
      [
        'Bociana będzie słyszeć Karolinę.',
        'Pan Rudek od razu zaśnie.',
        'Karolina będzie słyszeć Bocianę.',
      ],
      2,
      ['Каролина включила музыку не просто так.', 'Karolina has a reason for playing music.'],
      [
        'Słychać Bocianę – слышно Бочану. Тот, кого слышно, стоит в винительном падеже.',
        'Słychać Bocianę: you can hear Bociana. The one who is heard stands in the accusative.',
      ]
    ),
    scene(
      'Kto budzi profesora?',
      {
        lines: [
          [
            'karolina',
            'Panie profesorze, przepraszam, że tak późno. Czy mógłby pan chodzić trochę ciszej?',
          ],
          [
            'professor',
            'Najmocniej państwa przepraszam! Od soboty co noc ktoś do mnie puka. Zawsze trzy razy.',
          ],
          ['karolina', 'I dlatego chodzi pan w butach?'],
          [
            'professor',
            'Nie mogę przecież przyjąć gościa w kapciach! Ale zanim założę buty, już nikogo nie ma.',
          ],
          ['karolina', 'Dziwny gość.'],
          ['professor', 'Bardzo dziwny. Moim zdaniem puka łyżką.'],
        ],
      },
      ['Pan Rudek.', 'Karolina.', 'Bociana.'],
      0,
      ['Кто сегодня уже говорил про ложку?', 'Who has already mentioned a spoon tonight?'],
      [
        'Три раза и ложкой: так стучал Рудек, только не в дверь, а по батарее. Трубы разносят звук по всему дому.',
        'Three times, with a spoon: that was Rudek, only on a radiator and not on a door. The pipes carry it through the whole house.',
      ]
    ),
    scene(
      'Dlaczego sąsiedzi nie śpią?',
      {
        lines: [
          ['bociana', 'Łyżką? A ja myślałam, że to brawa!'],
          ['karolina', 'Panie Rudku, dlaczego pan patrzy w sufit?'],
          ['rudek', 'Ładny sufit.'],
          [
            'karolina',
            'Czyli pan puka, profesor chodzi, Bociana protestuje, a ja puszczam muzykę…',
          ],
          ['rudek', '…a ja pukam. Rozumiem.'],
        ],
      },
      [
        'Karolina zaprosiła sąsiadów na imprezę.',
        'Każdy hałasuje, bo słyszy kogoś innego.',
        'Kaloryfery same zaczęły stukać.',
      ],
      1,
      ['Каролина перечисляет всех по порядку.', 'Karolina goes through everybody in order.'],
      [
        'Это круг: Рудека будит музыка Каролины, профессора – стук Рудека, Бочану – шаги профессора, а Каролину – Бочана.',
        'It’s a circle: Karolina’s music wakes Rudek, his knocking wakes the professor, the professor’s footsteps wake Bociana, and Bociana wakes Karolina.',
      ]
    ),
    scene(
      'Dlaczego prośba pana Rudka jest zabawna?',
      {
        lines: [
          ['professor', 'Proponuję tak: na trzy wszyscy przestajemy. Raz, dwa, trzy!'],
          ['szarlotka', 'Ale cisza! Właśnie wstałam! To szybko opowiem o pralce…'],
          ['karolina', 'Nie teraz, Szarlotko!'],
          ['bociana', 'Kochani, teraz jest za cicho. W ogóle nie zasnę.'],
          ['rudek', 'Pani Bociano… Czy mogłaby pani zaśpiewać kołysankę? Tylko cicho.'],
        ],
      },
      [
        'Myśli, że Bociana jest kotem.',
        'Nie zna żadnej kołysanki.',
        'Przyszedł po ciszę, a prosi o śpiew.',
      ],
      2,
      ['Зачем он сегодня поднялся по лестнице?', 'Why did he climb the stairs tonight?'],
      [
        'Kołysanka – колыбельная. Рудек терпеть не может шум, но в полной тишине не спится даже ему.',
        'A kołysanka is a lullaby. Rudek can’t stand noise, but not even he can sleep in total silence.',
      ]
    ),
  ],
  { once: true, glossary: { raz: bi('раз', 'one') } }
);

const practice = lesson(
  id + 'l3',
  'mixed',
  'karolina',
  ['Всё слышно', 'I can hear everything'],
  [
    'Скажи, что тебе мешает, и попроси шуметь поменьше.',
    'Say what’s bothering you and ask for less noise.',
  ],
  [
    tiles(
      [
        'Бабушка, не могла бы ты сделать телевизор чуть потише? Его слышно на улице.',
        'Gran, could you turn the TV down a bit? You can hear it in the street.',
      ],
      [
        'Babciu, mogłabyś trochę ściszyć telewizor? Słychać go na ulicy.',
        'Babciu, mogłabyś ściszyć trochę telewizor? Słychać go na ulicy.',
        'Babciu, mogłabyś telewizor trochę ściszyć? Słychać go na ulicy.',
        'Babciu, mogłabyś trochę ściszyć telewizor? Na ulicy go słychać.',
        'Babciu, mogłabyś ściszyć trochę telewizor? Na ulicy go słychać.',
        'Babciu, mogłabyś telewizor trochę ściszyć? Na ulicy go słychać.',
        'Mogłabyś trochę ściszyć telewizor, babciu? Słychać go na ulicy.',
        'Mogłabyś ściszyć trochę telewizor, babciu? Słychać go na ulicy.',
        'Mogłabyś, babciu, trochę ściszyć telewizor? Słychać go na ulicy.',
        'Mogłabyś, babciu, ściszyć trochę telewizor? Słychać go na ulicy.',
        'Mogłabyś trochę ściszyć telewizor, babciu? Na ulicy go słychać.',
        'Mogłabyś ściszyć trochę telewizor, babciu? Na ulicy go słychać.',
        'Mogłabyś, babciu, trochę ściszyć telewizor? Na ulicy go słychać.',
        'Mogłabyś, babciu, ściszyć trochę telewizor? Na ulicy go słychać.',
      ],
      'telewizora mogłaby ulicą',
      ['«Не могла бы ты» – одно слово.', '“Could you” is a single word here.'],
      [
        'Mogłabyś – «не могла бы ты», мужчине – mógłbyś. Go – это телевизор: слышно его, винительный падеж.',
        'Mogłabyś is “could you” to a woman you call ty; to a man it’s mógłbyś. Go stands for the telly.',
      ]
    ),
    gap(
      'Wczoraj o północy było słychać ___ sąsiadów. Poszło o ciszę nocną.',
      ['kłótnia', 'kłótnię', 'kłótni'],
      1,
      [
        'Слышно кого? что? И никакого nie рядом.',
        'Whom or what could you hear? And there’s no nie around.',
      ],
      [
        'Słychać co? – винительный падеж: kłótnię, muzykę. Прошедшее время – było słychać. Poszło o… – ссора вышла из-за…',
        'Słychać takes the accusative: kłótnię, muzykę. In the past it’s było słychać. Poszło o… says what a quarrel was about.',
      ]
    ),
    tiles(
      [
        'Не могли бы вы ходить в тапочках, а не в лыжах?',
        'Could you walk around in slippers, not on skis, please?',
      ],
      [
        'Czy mógłby pan chodzić w kapciach, a nie w nartach?',
        'Czy pan mógłby chodzić w kapciach, a nie w nartach?',
        'Mógłby pan chodzić w kapciach, a nie w nartach?',
        'Pan mógłby chodzić w kapciach, a nie w nartach?',
        'Czy mógłby pan chodzić nie w nartach, a w kapciach?',
        'Czy pan mógłby chodzić nie w nartach, a w kapciach?',
        'Mógłby pan chodzić nie w nartach, a w kapciach?',
        'Pan mógłby chodzić nie w nartach, a w kapciach?',
        'Czy mógłby pan w kapciach chodzić, a nie w nartach?',
        'Czy pan mógłby w kapciach chodzić, a nie w nartach?',
        'Mógłby pan w kapciach chodzić, a nie w nartach?',
        'Pan mógłby w kapciach chodzić, a nie w nartach?',
      ],
      'kapcie narty chodzę',
      ['Сосед сверху опять топает.', 'The man upstairs is stomping about again.'],
      [
        'Просьба о привычке, поэтому chodzić. Всё, что на тебе надето, – с предлогом w: w kapciach, w piżamie, w nartach.',
        'You’re asking for a habit, hence chodzić. Whatever you’re wearing takes w: w kapciach, w piżamie, w nartach.',
      ]
    ),
    scene(
      'Co zrobili inni pasażerowie?',
      {
        context:
          'W autobusie ktoś całą drogę głośno rozmawiał przez telefon i nikt nie zwrócił mu uwagi. Kierowca nawet ściszył radio.',
      },
      ['Nie zauważyli go.', 'Poprosili go o ciszę.', 'Słuchali i milczeli.'],
      2,
      ['Uwaga здесь – не внимание, а замечание.', 'Uwaga is a remark here, not attention.'],
      [
        'Zwrócić komuś uwagę – сделать замечание. Обратить внимание – zwrócić uwagę na kogoś. А водителю, похоже, было интересно.',
        'Zwrócić komuś uwagę is to ask someone to stop. To notice someone is zwrócić uwagę na kogoś. The driver clearly wanted to hear the rest.',
      ]
    ),
    tiles(
      [
        'Сын соседей учится играть на скрипке. Слышно, что он только начал.',
        'The neighbours’ son is learning to play the violin. You can hear he’s only just started.',
      ],
      [
        'Syn sąsiadów uczy się grać na skrzypcach. Słychać, że dopiero zaczął.',
        'Syn sąsiadów się uczy grać na skrzypcach. Słychać, że dopiero zaczął.',
        'Syn sąsiadów uczy się na skrzypcach grać. Słychać, że dopiero zaczął.',
      ],
      'skrzypce sąsiedzi zaczęła',
      ['Скрипка по-польски всегда во множественном числе.', 'A violin is always plural in Polish.'],
      [
        'Słychać, że… – слышно, что… На чём играют? – na skrzypcach, na gitarze: местный падеж.',
        'Słychać, że…: you can hear that… Instruments take na plus the locative: grać na skrzypcach, na gitarze.',
      ]
    ),
    gap(
      'Kuba, ___ założyć słuchawki? Słychać, co szef o nas myśli.',
      ['mógłbyś', 'mogłabyś', 'mógłby'],
      0,
      ['Куба – коллега, и вы на ты.', 'Kuba is a colleague, and you’re on first-name terms.'],
      [
        'Мужчине на ты – mógłbyś, женщине – mogłabyś. Mógłby идёт вместе с pan: czy mógłby pan.',
        'To a man you call ty it’s mógłbyś, to a woman mogłabyś. Mógłby needs pan: czy mógłby pan.',
      ]
    ),
    tiles(
      [
        'Извините за шум, мы сверлим всего две дырки в день.',
        'Sorry about the noise, we’re only drilling two holes a day.',
      ],
      [
        'Przepraszamy za hałas, wiercimy tylko dwie dziury dziennie.',
        'Przepraszamy za hałas, wiercimy dziennie tylko dwie dziury.',
        'Przepraszamy za hałas, dziennie wiercimy tylko dwie dziury.',
        'Przepraszamy za hałas, tylko dwie dziury dziennie wiercimy.',
        'Wiercimy tylko dwie dziury dziennie, przepraszamy za hałas.',
        'Wiercimy dziennie tylko dwie dziury, przepraszamy za hałas.',
      ],
      'szum dwa dzień',
      [
        'Соседи шумят не так, как море: у них своё слово.',
        'Neighbours don’t sound like the sea, so they have a word of their own.',
      ],
      [
        'Соседи делают hałas, а szum – это море, листва, чайник. С существительным – przepraszam za, с глаголом – przepraszam, że.',
        'Neighbours make hałas; szum is the sea, leaves or a kettle. Przepraszam za goes with a noun, przepraszam, że with a verb.',
      ]
    ),
    gap(
      'Dziadek ma nowy aparat słuchowy i mówi o wiele ___. Za to wszystko słyszy.',
      ['ciszej', 'cicho', 'cichszy'],
      0,
      [
        'Сравни: как он говорил раньше и как теперь?',
        'Compare how he used to speak and how he speaks now.',
      ],
      [
        'O wiele требует сравнения: o wiele ciszej – намного тише. Cichszy – это какой: cichszy pokój.',
        'O wiele needs a comparison: o wiele ciszej, much more quietly. Cichszy describes a thing: cichszy pokój, a quieter room.',
      ]
    ),
    scene(
      'Dlaczego Teodor źle słyszy?',
      {
        listen:
          'Halo, Karolino? Bardzo słabo cię słychać. Mogłabyś mówić trochę głośniej? Chwileczkę… Mam jeszcze zatyczki w uszach.',
        actor: 'teodor',
      },
      ['Karolina mówi szeptem.', 'Ma coś w uszach.', 'Telefon się zepsuł.'],
      1,
      ['Послушай, что он замечает в конце.', 'Listen to what he notices at the end.'],
      [
        'Słabo cię słychać – тебя плохо слышно. Zatyczki do uszu – беруши: с ними Теодор проспал всю ночь.',
        'Słabo cię słychać: I can barely hear you. Zatyczki do uszu are earplugs, and Teodor slept through the whole night with them.',
      ]
    ),
    tiles(
      [
        'Простите, что вчера было так шумно. Сегодня будет ещё шумнее.',
        'We’re sorry it was so noisy yesterday. Today it’ll be even noisier.',
      ],
      [
        'Przepraszamy, że wczoraj było tak głośno. Dziś będzie jeszcze głośniej.',
        'Przepraszamy, że było wczoraj tak głośno. Dziś będzie jeszcze głośniej.',
        'Przepraszamy, że było tak głośno wczoraj. Dziś będzie jeszcze głośniej.',
        'Przepraszamy, że wczoraj tak głośno było. Dziś będzie jeszcze głośniej.',
        'Przepraszamy, że tak głośno było wczoraj. Dziś będzie jeszcze głośniej.',
        'Przepraszamy, że wczoraj było tak głośno. Dziś jeszcze głośniej będzie.',
        'Przepraszamy, że było wczoraj tak głośno. Dziś jeszcze głośniej będzie.',
        'Przepraszamy, że było tak głośno wczoraj. Dziś jeszcze głośniej będzie.',
        'Przepraszamy, że wczoraj tak głośno było. Dziś jeszcze głośniej będzie.',
        'Przepraszamy, że tak głośno było wczoraj. Dziś jeszcze głośniej będzie.',
        'Przepraszamy, że wczoraj było tak głośno. Jeszcze głośniej będzie dziś.',
        'Przepraszamy, że było wczoraj tak głośno. Jeszcze głośniej będzie dziś.',
        'Przepraszamy, że było tak głośno wczoraj. Jeszcze głośniej będzie dziś.',
        'Przepraszamy, że wczoraj tak głośno było. Jeszcze głośniej będzie dziś.',
        'Przepraszamy, że tak głośno było wczoraj. Jeszcze głośniej będzie dziś.',
      ],
      'głośny była wczorajszy',
      ['Было как? Здесь наречие, как и по-русски.', 'How was it? Polish uses an adverb here.'],
      [
        'Было как? – głośno. Сравнительная степень – głośniej, ещё громче – jeszcze głośniej. К такой записке прилагают пирог.',
        'It was głośno, an adverb, and even louder is jeszcze głośniej. A note like this should come with a cake.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Концерт по заявкам', 'Requests, please'],
  [
    'Каролина читает просьбы, с которыми стесняются постучать в дверь.',
    'Karolina reads out what people are too shy to say at the door.',
  ],
  [
    scene(
      'Dla kogo jest ten program?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina i koncert życzeń. Dziś bez muzyki, bo życzenia mają sąsiedzi.',
          ],
          [
            'karolina',
            'Wstydzicie się zapukać do drzwi? Napiszcie do nas, a ja przeczytam wasze prośby. Oczywiście anonimowo!',
          ],
        ],
      },
      ['Dla miłośników muzyki.', 'Dla nieśmiałych sąsiadów.', 'Dla osób bez dzwonka.'],
      1,
      ['Кому трудно сказать что-то в лицо?', 'Who finds it hard to say things face to face?'],
      [
        'Wstydzić się – стесняться. Koncert życzeń – концерт по заявкам: когда-то слушатели заказывали на радио любимую песню.',
        'Wstydzić się is to be too shy. A koncert życzeń is the classic request show, where listeners used to ask for a song.',
      ]
    ),
    scene(
      'Dlaczego profesor się podpisał?',
      {
        lines: [
          [
            'karolina',
            'List pierwszy. „Szanowny Sąsiedzie z parteru! Czy mógłby Pan odkładać ciężary trochę ciszej? U mnie spadają książki. Z wyrazami szacunku, profesor Żubrowski”.',
          ],
          ['karolina', 'Panie profesorze, to miało być anonimowo!'],
          ['professor', 'Ale list bez podpisu jest bardzo nieuprzejmy!'],
        ],
      },
      ['Chce wystąpić w radiu.', 'Sąsiad go o to poprosił.', 'Uważa, że tak jest grzeczniej.'],
      2,
      [
        'Что профессор думает о письме без подписи?',
        'What does the professor think of an unsigned letter?',
      ],
      [
        'Nieuprzejmy – невежливый. Просьба получилась образцовая, только совсем не анонимная.',
        'Nieuprzejmy means impolite. It’s a model request, but so much for staying anonymous.',
      ]
    ),
    scene(
      'Co Dzejson myśli o swoim głosie?',
      {
        lines: [
          [
            'dzejson',
            'Halo, tu Dzejson! Przepraszam, panie profesorze! Nie wiedziałem, że mnie tam słychać!',
          ],
          ['karolina', 'Dzejson, mógłbyś mówić trochę ciszej? Słychać cię nawet bez telefonu.'],
          ['dzejson', 'Ale ja szepczę!'],
        ],
      },
      ['Że jest bardzo cichy.', 'Że jest za głośny.', 'Że pasuje do radia.'],
      0,
      ['Что он отвечает на просьбу Каролины?', 'What does he say to Karolina’s request?'],
      [
        'Szepczę – шепчу. Так считает только сам Джейсон: słychać cię – тебя слышно и без телефона.',
        'Szepczę: I’m whispering. Only Dzejson believes it. Słychać cię: you can be heard, even without a phone.',
      ]
    ),
    scene(
      'Kto napisał ten list?',
      {
        lines: [
          [
            'karolina',
            'Następna prośba. „Czy sąsiadka z trzeciego piętra mogłaby śpiewać głośniej i częściej?” Podpis: „Na pewno nie Bociana”.',
          ],
          ['bociana', 'Jaki piękny list! Ciekawe, kto go napisał!'],
          ['karolina', 'Nie wiem, Bociano. Ale w kopercie było białe pióro.'],
        ],
      },
      ['Dzejson.', 'Ktoś, kto nie lubi opery.', 'Bociana.'],
      2,
      ['У кого в этом доме белые перья?', 'Who has white feathers in this house?'],
      [
        'Głośniej i częściej – громче и чаще: такое о соседке напишет только она сама. А «точно не Бочана» её и выдало.',
        'Głośniej i częściej, louder and more often: only the singer herself would ask for that. And “definitely not Bociana” gives her away.',
      ]
    ),
    scene(
      'Czego Szarlotka chce się dowiedzieć?',
      {
        lines: [
          [
            'karolina',
            'A teraz krótki list. „Czy sąsiedzi mogliby rozmawiać o moim prezencie trochę głośniej? Przez ścianę słychać tylko połowę”.',
          ],
          ['karolina', 'Szarlotko, przecież ty masz urodziny dopiero latem!'],
          ['szarlotka', 'Wiem! Zostało tylko pół roku!'],
        ],
      },
      ['Co dostanie na urodziny.', 'Kiedy sąsiad ma urodziny.', 'Dlaczego sąsiedzi się kłócą.'],
      0,
      ['О чём говорят соседи за стеной?', 'What are they discussing behind the wall?'],
      [
        'Słychać tylko połowę – слышно только половину. До дня рождения полгода, но Шарлотка, как всегда, спешит.',
        'Słychać tylko połowę: she can hear only half of it. Her birthday is six months away, but Szarlotka is early as ever.',
      ]
    ),
    scene(
      'O co naprawdę prosi pan Rudek?',
      {
        lines: [
          ['karolina', 'Ostatnia koperta, a w środku… pusta kartka. Panie Rudku, to od pana?'],
          ['rudek', 'Tak. Czy mogłaby pani przeczytać to na głos?'],
          ['karolina', 'Ale tu nic nie ma!'],
          ['rudek', 'Właśnie. Proszę czytać powoli.'],
        ],
      },
      ['O nową kartkę.', 'O chwilę ciszy.', 'O głośniejsze czytanie.'],
      1,
      ['Как звучит пустой лист, если читать его вслух?', 'What does a blank page sound like?'],
      [
        'Поляки говорят to nie koncert życzeń – «мало ли чего кому хочется». А вот желание Рудека исполнилось: в эфире тишина.',
        'Poles say to nie koncert życzeń, “you can’t have everything you want”. Rudek can: silence on the radio.',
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
  ['Наконец-то тихо', 'Quiet at last'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      [
        'Извините, что мешаю, но у меня слышно вашу новую дрель.',
        'Sorry to bother you, but I can hear your new drill at my place.',
      ],
      [
        'Przepraszam, że przeszkadzam, ale u mnie słychać pana nową wiertarkę.',
        'Przepraszam, że przeszkadzam, ale słychać u mnie pana nową wiertarkę.',
        'Przepraszam, że przeszkadzam, ale pana nową wiertarkę słychać u mnie.',
        'Przepraszam, że przeszkadzam, ale słychać pana nową wiertarkę u mnie.',
        'Przepraszam, że przeszkadzam, ale u mnie pana nową wiertarkę słychać.',
        'Przepraszam, że przeszkadzam, ale pana nową wiertarkę u mnie słychać.',
      ],
      'wiertarka nowa pan',
      ['Слышно что? И чьё оно?', 'What can you hear, and whose is it?'],
      [
        'Pana wiertarkę – вашу дрель, если сосед – мужчина. Соседке скажут pani wiertarkę. Осталось только попросить.',
        'Pana wiertarkę is “your drill” to a man, pani wiertarkę to a woman. All that’s left is the request.',
      ]
    ),
    scene(
      'Co robi sąsiad, kiedy dzwoni budzik?',
      {
        context:
          'Dzień dobry! Przepraszam, że piszę, ale codziennie o piątej rano słychać u mnie Pana budzik. Dzwoni pół godziny. Ja wstaję od razu. Czy Pan też by mógł? Sąsiadka z dołu',
      },
      ['Od razu wstaje.', 'Dzwoni do sąsiadki.', 'Śpi dalej.'],
      2,
      ['Почему будильник звонит целых полчаса?', 'Why does the alarm ring for a whole half hour?'],
      [
        'Всё на месте: извинение, факт, просьба. Только просит соседка не о тишине, а о том, чтобы и он наконец вставал.',
        'It’s all there: sorry, fact, request. Only she isn’t asking for quiet, she’s asking him to get up as well.',
      ]
    ),
    gap(
      'Jesteśmy na wsi i nie możemy spać. W ogóle nie słychać ___!',
      ['tramwaje', 'tramwajów', 'tramwajom'],
      1,
      ['Перед słychać стоит nie.', 'There’s a nie in front of słychać.'],
      [
        'Słychać tramwaje, но nie słychać tramwajów: при отрицании винительный падеж меняется на родительный. А городским в тишине не спится.',
        'Słychać tramwaje, but nie słychać tramwajów: after nie the accusative turns into the genitive. City people can’t sleep without them.',
      ]
    ),
    tiles(
      [
        'Сосед был очень вежлив: сделал радио потише и начал петь сам.',
        'The neighbour was very polite: he turned the radio down and started singing himself.',
      ],
      [
        'Sąsiad był bardzo uprzejmy: ściszył radio i sam zaczął śpiewać.',
        'Sąsiad był bardzo uprzejmy: ściszył radio i zaczął sam śpiewać.',
        'Sąsiad był bardzo uprzejmy: ściszył radio i zaczął śpiewać sam.',
        'Sąsiad był bardzo uprzejmy: radio ściszył i sam zaczął śpiewać.',
        'Sąsiad był bardzo uprzejmy: radio ściszył i zaczął sam śpiewać.',
        'Sąsiad był bardzo uprzejmy: radio ściszył i zaczął śpiewać sam.',
      ],
      'uprzejmie sama zaczęła',
      ['«Сделал потише» – один глагол.', '“Turned down” is a single verb.'],
      [
        'Ściszył radio – сделал радио потише. Сосед какой? – uprzejmy, вежливый. А тишины он и не обещал.',
        'Ściszył radio: he turned it down. Uprzejmy is polite. He never promised to be quiet.',
      ]
    ),
    translate(
      [
        'Не могли бы вы сделать музыку чуть потише?',
        'Could you turn the music down a bit, please?',
      ],
      [
        'Czy mógłby pan trochę ściszyć muzykę',
        'Czy mogłaby pani trochę ściszyć muzykę',
        'Czy mogliby państwo trochę ściszyć muzykę',
        'Czy mógłby pan ściszyć trochę muzykę',
        'Czy mogłaby pani ściszyć trochę muzykę',
        'Czy mogliby państwo ściszyć trochę muzykę',
        'Czy pan mógłby trochę ściszyć muzykę',
        'Czy pani mogłaby trochę ściszyć muzykę',
        'Czy państwo mogliby trochę ściszyć muzykę',
        'Przepraszam, czy mógłby pan trochę ściszyć muzykę',
        'Przepraszam, czy mogłaby pani trochę ściszyć muzykę',
        'Przepraszam, czy mogliby państwo trochę ściszyć muzykę',
        'Czy mógłby pan trochę ściszyć tę muzykę',
        'Czy mogłaby pani trochę ściszyć tę muzykę',
        'Czy mogliby państwo trochę ściszyć tę muzykę',
        'Czy mógłby pan ściszyć muzykę',
        'Czy mogłaby pani ściszyć muzykę',
        'Czy mogliby państwo ściszyć muzykę',
        'Mógłby pan trochę ściszyć muzykę',
        'Mogłaby pani trochę ściszyć muzykę',
        'Mogliby państwo trochę ściszyć muzykę',
        'Mógłby pan ściszyć trochę muzykę',
        'Mogłaby pani ściszyć trochę muzykę',
        'Mogliby państwo ściszyć trochę muzykę',
        'Mógłby pan ściszyć muzykę',
        'Mogłaby pani ściszyć muzykę',
        'Mogliby państwo ściszyć muzykę',
        'Czy moglibyście trochę ściszyć muzykę',
        'Moglibyście trochę ściszyć muzykę',
        'Moglibyście ściszyć trochę muzykę',
        'Moglibyście ściszyć muzykę',
        'Czy mogłybyście trochę ściszyć muzykę',
        'Mogłybyście trochę ściszyć muzykę',
        'Czy mógłby pan trochę przyciszyć muzykę',
        'Czy mogłaby pani trochę przyciszyć muzykę',
        'Czy mogliby państwo trochę przyciszyć muzykę',
        'Mógłby pan trochę przyciszyć muzykę',
        'Mogłaby pani trochę przyciszyć muzykę',
        'Czy mógłby pan puścić muzykę trochę ciszej',
        'Czy mogłaby pani puścić muzykę trochę ciszej',
        'Czy mogliby państwo puścić muzykę trochę ciszej',
        'Czy mógłby pan zrobić muzykę trochę ciszej',
        'Czy mogłaby pani zrobić muzykę trochę ciszej',
        'Czy mogliby państwo zrobić muzykę trochę ciszej',
        'Czy mógłby pan zrobić trochę ciszej',
        'Czy mogłaby pani zrobić trochę ciszej',
        'Czy mogliby państwo zrobić trochę ciszej',
        'Czy nie mógłby pan trochę ściszyć muzyki',
        'Czy nie mogłaby pani trochę ściszyć muzyki',
        'Czy nie mogliby państwo trochę ściszyć muzyki',
        'Czy może pan trochę ściszyć muzykę',
        'Czy może pani trochę ściszyć muzykę',
        'Czy mogą państwo trochę ściszyć muzykę',
        'Czy mógłbyś trochę ściszyć muzykę',
        'Czy mogłabyś trochę ściszyć muzykę',
        'Mógłbyś trochę ściszyć muzykę',
        'Mogłabyś trochę ściszyć muzykę',
        'Mógłbyś ściszyć muzykę',
        'Mogłabyś ściszyć muzykę',
        'Proszę trochę ściszyć muzykę',
        'Proszę ściszyć muzykę',
      ],
      ['Подойдёт и pan, и pani, и państwo.', 'You can address a pan, a pani or several państwo.'],
      [
        'Czy mógłby pan ściszyć…? – это просьба. Proszę ściszyć тоже верно, но звучит как распоряжение.',
        'Czy mógłby pan ściszyć…? is a request. Proszę ściszyć is correct too, but it sounds like an instruction.',
      ]
    ),
    tiles(
      [
        'За стеной говорят всё тише, вообще ничего не слышно!',
        'They’re talking more and more quietly next door. You can’t hear a thing!',
      ],
      [
        'Za ścianą rozmawiają coraz ciszej, w ogóle nic nie słychać!',
        'Za ścianą rozmawiają coraz ciszej, nic w ogóle nie słychać!',
        'Za ścianą rozmawiają coraz ciszej, nic nie słychać w ogóle!',
        'Za ścianą rozmawiają coraz ciszej, w ogóle nie słychać nic!',
        'Za ścianą rozmawiają coraz ciszej, nie słychać w ogóle nic!',
        'Za ścianą coraz ciszej rozmawiają, w ogóle nic nie słychać!',
        'Za ścianą coraz ciszej rozmawiają, nic w ogóle nie słychać!',
        'Za ścianą coraz ciszej rozmawiają, nic nie słychać w ogóle!',
        'Za ścianą coraz ciszej rozmawiają, w ogóle nie słychać nic!',
        'Za ścianą coraz ciszej rozmawiają, nie słychać w ogóle nic!',
        'Rozmawiają za ścianą coraz ciszej, w ogóle nic nie słychać!',
        'Rozmawiają za ścianą coraz ciszej, nic w ogóle nie słychać!',
        'Rozmawiają za ścianą coraz ciszej, nic nie słychać w ogóle!',
        'Rozmawiają za ścianą coraz ciszej, w ogóle nie słychać nic!',
        'Rozmawiają za ścianą coraz ciszej, nie słychać w ogóle nic!',
        'Coraz ciszej rozmawiają za ścianą, w ogóle nic nie słychać!',
        'Coraz ciszej rozmawiają za ścianą, nic w ogóle nie słychać!',
        'Coraz ciszej rozmawiają za ścianą, nic nie słychać w ogóle!',
        'Coraz ciszej rozmawiają za ścianą, w ogóle nie słychać nic!',
        'Coraz ciszej rozmawiają za ścianą, nie słychać w ogóle nic!',
      ],
      'ściana cisza rozmawiać',
      [
        '«Всё» здесь значит «с каждым разом», а не «всё на свете».',
        '“More and more” is a single word in Polish.',
      ],
      [
        'Coraz + сравнительная степень – «всё …»: coraz ciszej, coraz głośniej. Nic nie słychać: оба отрицания нужны.',
        'Coraz plus a comparative is “more and more”: coraz ciszej, coraz głośniej. Nic nie słychać needs both negatives.',
      ]
    ),
    scene(
      'Co przeszkadza panu Rudkowi u fryzjera?',
      {
        listen:
          'Panie Dzejsonie, nożyczki rozumiem. Suszarkę też rozumiem. Ale czy mógłby pan oddychać trochę ciszej?',
        actor: 'rudek',
      },
      ['Oddech Dzejsona.', 'Hałas suszarki.', 'Dźwięk nożyczek.'],
      0,
      ['Что он говорит после ale?', 'What does he say after ale?'],
      [
        'Nożyczki rozumiem – ножницы я ещё понимаю. Просьба идёт после ale: oddychać ciszej, дышать тише.',
        'Nożyczki rozumiem: the scissors, fair enough. The request comes after ale: oddychać ciszej, to breathe more quietly.',
      ]
    ),
    tiles(
      [
        'Не могли бы вы перестать петь, пока дети не выучили слова?',
        'Could you stop singing before the children learn the words?',
      ],
      [
        'Czy mogłaby pani przestać śpiewać, zanim dzieci nauczą się słów?',
        'Czy mogłaby pani przestać śpiewać, zanim dzieci się nauczą słów?',
        'Czy mogłaby pani przestać śpiewać, zanim się dzieci nauczą słów?',
        'Czy pani mogłaby przestać śpiewać, zanim dzieci nauczą się słów?',
        'Czy pani mogłaby przestać śpiewać, zanim dzieci się nauczą słów?',
        'Czy pani mogłaby przestać śpiewać, zanim się dzieci nauczą słów?',
        'Mogłaby pani przestać śpiewać, zanim dzieci nauczą się słów?',
        'Mogłaby pani przestać śpiewać, zanim dzieci się nauczą słów?',
        'Mogłaby pani przestać śpiewać, zanim się dzieci nauczą słów?',
        'Pani mogłaby przestać śpiewać, zanim dzieci nauczą się słów?',
        'Pani mogłaby przestać śpiewać, zanim dzieci się nauczą słów?',
        'Pani mogłaby przestać śpiewać, zanim się dzieci nauczą słów?',
      ],
      'mógłby słowo nauczyć',
      [
        'Поёт женщина. «Пока не» – одно слово.',
        'The singer is a woman. Mind the word for “before”.',
      ],
      [
        'Zanim – это уже «пока не», ещё одно nie не нужно: zanim się nauczą. Чему учатся, стоит в родительном: nauczyć się słów.',
        'After zanim the verb shows who does it: zanim się nauczą. What you learn is in the genitive: nauczyć się słów.',
      ]
    ),
    write(
      [
        'Пожалуйся соседу вежливо: извинение, факт, просьба.',
        'Complain to your neighbour politely: sorry, fact, request.',
      ],
      'Cześć, Dzejson! Przepraszam, że przeszkadzam, ale u mnie słychać każde uderzenie. Mógłbyś grać trochę ciszej albo zrobić przerwę?',
      'Dzejson, a friendly neighbour, has bought a drum kit and has been playing it for hours. Tell him that it can be heard and politely ask him to play more quietly, take a break or play at another time. An apology at the start is welcome but not required.',
      [
        'Przepraszam, że…, u mnie słychać…, mógłbyś…',
        'Przepraszam, że…, u mnie słychać…, mógłbyś…',
      ],
      [
        'С Джейсоном на ты: mógłbyś. Говори о том, что слышно у тебя, а не о том, какой он шумный.',
        'Dzejson is ty, so it’s mógłbyś. Say what you can hear, not how noisy he is.',
      ],
      [['dzejson', 'Siema! Kupiłem perkusję! Gram już trzecią godzinę. Słychać mnie u ciebie?']]
    ),
    tiles(
      [
        'Соседи перестали шуметь, и слышно, как думает кот.',
        'The neighbours have stopped making noise, and you can hear the cat thinking.',
      ],
      [
        'Sąsiedzi przestali hałasować i słychać, jak myśli kot.',
        'Sąsiedzi przestali hałasować i słychać, jak kot myśli.',
      ],
      'przestały hałasu myśleć',
      ['Шуметь – глагол от hałas.', '“To make noise” is a verb made from hałas.'],
      [
        'Słychać, jak… – слышно, как… После przestać – инфинитив: przestali hałasować. О чём думает кот, лучше не спрашивать.',
        'Słychać, jak…: you can hear … doing something. Przestać takes an infinitive: przestali hałasować. Better not ask what the cat is thinking.',
      ]
    ),
  ]
);

export const unit3: Unit = unit({
  id,
  title: bi('Потише, пожалуйста', 'Keep it down, please'),
  goal: bi(
    'Попроси соседа шуметь меньше и не испорти отношения.',
    'Ask a neighbour to make less noise, and stay on good terms.'
  ),
  expressions: {
    'czy mógłby pan': [
      'mógłby pan',
      'pan mógłby',
      'mogłaby pani',
      'pani mogłaby',
      'mogliby państwo',
      'państwo mogliby',
      'mógłby mi pan',
      'mogłaby mi pani',
      'mógłby nam pan',
      'mogłaby nam pani',
      'mogliby nam państwo',
      'mógłby się pan',
      'mogłaby się pani',
      'pan by mógł',
      'pani by mogła',
      'mógłbyś',
      'mogłabyś',
      'moglibyście',
      'mogłybyście',
    ],
    ściszyć: [
      'ściszyć',
      'ściszę',
      'ściszysz',
      'ściszy',
      'ściszymy',
      'ściszą',
      'ścisz',
      'ściszmy',
      'ściszcie',
      'ściszyłem',
      'ściszyłam',
      'ściszyłeś',
      'ściszyłaś',
      'ściszył',
      'ściszyła',
      'ściszyliśmy',
      'ściszyłyśmy',
      'ściszyli',
      'ściszać',
      'ściszam',
      'ściszaj',
    ],
    ciszej: ['ciszej'],
    słychać: ['słychać'],
    'przepraszam, że': ['przepraszam że', 'przepraszamy że'],
  },
  lessons: [polite, story, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      ['Простите, что столько раз извиняюсь.', 'I’m sorry for apologising so many times.'],
      ['Przepraszam, że tyle razy przepraszam.', 'Przepraszam, że przepraszam tyle razy.'],
      'razu ile przepraszać',
      ['«Столько раз»: сколько их было, один или много?', 'One time or many? Mind the noun.'],
      [
        'Tyle razy – столько раз: после tyle родительный падеж множественного числа. Так извиняется только наш профессор.',
        'Tyle takes the genitive plural: tyle razy. Only our professor apologises for apologising.',
      ]
    ),
    gap(
      'Przepraszam, że ___ dopiero po tygodniu. Nie było słychać telefonu.',
      ['oddzwaniać', 'oddzwaniając', 'oddzwaniam'],
      2,
      [
        'Кто перезванивает? Глагол должен это показать.',
        'Who’s calling back? The verb has to show it.',
      ],
      [
        'После przepraszam, że нужна личная форма: że oddzwaniam. Oddzwaniać – перезванивать, а отговорка так себе.',
        'After przepraszam, że the verb shows the person: że oddzwaniam. Oddzwaniać is to call back. The excuse could be better.',
      ]
    ),
    translate(
      ['Извините, что мешаю.', 'Sorry to bother you.'],
      [
        'Przepraszam, że przeszkadzam',
        'Przepraszam, że panu przeszkadzam',
        'Przepraszam, że pani przeszkadzam',
        'Przepraszam, że państwu przeszkadzam',
        'Przepraszam, że ci przeszkadzam',
        'Przepraszam, że wam przeszkadzam',
        'Przepraszam, jeśli przeszkadzam',
        'Przepraszam, że zawracam głowę',
        'Przepraszam, że zawracam panu głowę',
        'Przepraszam, że zawracam pani głowę',
        'Przepraszam, że niepokoję',
        'Przepraszam, że pana niepokoję',
        'Przepraszam, że panią niepokoję',
        'Bardzo przepraszam, że przeszkadzam',
        'Proszę wybaczyć, że przeszkadzam',
        'Wybacz, że przeszkadzam',
      ],
      ['«Извините, что…» и глагол в форме «я».', 'Sorry “that I’m bothering” you.'],
      [
        'Przepraszam, że przeszkadzam: с этой фразы начинается любой разговор у чужой двери.',
        'Przepraszam, że przeszkadzam opens any conversation at somebody else’s door.',
      ]
    ),
    tiles(
      [
        'Не могли бы вы говорить чуть помедленнее? Я только на первом предложении.',
        'Could you speak a bit more slowly, please? I’m only on the first sentence.',
      ],
      [
        'Czy mogłaby pani mówić trochę wolniej? Jestem dopiero przy pierwszym zdaniu.',
        'Czy pani mogłaby mówić trochę wolniej? Jestem dopiero przy pierwszym zdaniu.',
        'Mogłaby pani mówić trochę wolniej? Jestem dopiero przy pierwszym zdaniu.',
        'Pani mogłaby mówić trochę wolniej? Jestem dopiero przy pierwszym zdaniu.',
        'Czy mogłaby pani trochę wolniej mówić? Jestem dopiero przy pierwszym zdaniu.',
        'Czy pani mogłaby trochę wolniej mówić? Jestem dopiero przy pierwszym zdaniu.',
        'Mogłaby pani trochę wolniej mówić? Jestem dopiero przy pierwszym zdaniu.',
        'Pani mogłaby trochę wolniej mówić? Jestem dopiero przy pierwszym zdaniu.',
        'Czy mogłaby pani mówić trochę wolniej? Dopiero jestem przy pierwszym zdaniu.',
        'Czy pani mogłaby mówić trochę wolniej? Dopiero jestem przy pierwszym zdaniu.',
        'Mogłaby pani mówić trochę wolniej? Dopiero jestem przy pierwszym zdaniu.',
        'Pani mogłaby mówić trochę wolniej? Dopiero jestem przy pierwszym zdaniu.',
        'Czy mogłaby pani trochę wolniej mówić? Dopiero jestem przy pierwszym zdaniu.',
        'Czy pani mogłaby trochę wolniej mówić? Dopiero jestem przy pierwszym zdaniu.',
        'Mogłaby pani trochę wolniej mówić? Dopiero jestem przy pierwszym zdaniu.',
        'Pani mogłaby trochę wolniej mówić? Dopiero jestem przy pierwszym zdaniu.',
      ],
      'mógłby wolny zdanie',
      ['Это женщине из справочной.', 'You’re asking the woman at the information desk.'],
      [
        'Wolno – wolniej, cicho – ciszej, głośno – głośniej. Эту просьбу стоит выучить наизусть.',
        'Wolno – wolniej, cicho – ciszej, głośno – głośniej. This request is worth knowing by heart.',
      ]
    ),
    gap(
      'Dobrze, zaraz ___ telewizor, tylko znajdę pilota. Szukam go od soboty.',
      ['ściszyć', 'ściszyłem', 'ściszę'],
      2,
      [
        'Zaraz – сейчас, через минутку. Какое это время?',
        'Zaraz means in a moment. Which tense is that?',
      ],
      [
        'Zaraz ściszę – сейчас сделаю потише: личная форма совершенного глагола говорит о будущем.',
        'Zaraz ściszę: I’ll turn it down in a moment. The present form of a perfective verb means the future.',
      ]
    ),
    translate(
      ['Сделай музыку потише, я говорю по телефону.', 'Turn the music down, I’m on the phone.'],
      [
        'Ścisz muzykę, rozmawiam przez telefon',
        'Ścisz muzykę, bo rozmawiam przez telefon',
        'Ścisz trochę muzykę, rozmawiam przez telefon',
        'Ścisz trochę muzykę, bo rozmawiam przez telefon',
        'Ścisz tę muzykę, rozmawiam przez telefon',
        'Ścisz tę muzykę, bo rozmawiam przez telefon',
        'Przycisz muzykę, rozmawiam przez telefon',
        'Przycisz muzykę, bo rozmawiam przez telefon',
        'Zrób muzykę ciszej, rozmawiam przez telefon',
        'Zrób muzykę ciszej, bo rozmawiam przez telefon',
        'Zrób ciszej muzykę, rozmawiam przez telefon',
        'Zrób ciszej muzykę, bo rozmawiam przez telefon',
        'Zrób ciszej, rozmawiam przez telefon',
        'Zrób ciszej, bo rozmawiam przez telefon',
        'Możesz ściszyć muzykę? Rozmawiam przez telefon',
        'Ścisz muzykę, gadam przez telefon',
        'Ścisz muzykę, bo gadam przez telefon',
        'Ścisz muzykę, mówię przez telefon',
      ],
      [
        'Дома можно без церемоний: повелительное наклонение.',
        'No ceremony at home: an imperative will do.',
      ],
      [
        'Ścisz – повелительная форма от ściszyć, а «говорю по телефону» – rozmawiam przez telefon. Соседа лучше спросить: czy mógłby pan…?',
        'Ścisz is the imperative of ściszyć, and “I’m on the phone” is rozmawiam przez telefon. With a neighbour, ask: czy mógłby pan…?',
      ]
    ),
    translate(
      ['У меня всё слышно.', 'I can hear everything at my place.'],
      [
        'U mnie wszystko słychać',
        'Wszystko u mnie słychać',
        'U mnie słychać wszystko',
        'Wszystko słychać u mnie',
        'Słychać u mnie wszystko',
        'U mnie w domu wszystko słychać',
        'U mnie w mieszkaniu wszystko słychać',
        'U siebie wszystko słyszę',
        'Wszystko u siebie słyszę',
        'U mnie wszystko słyszę',
        'Słyszę u siebie wszystko',
      ],
      ['Безличное слово: кто слышит, неважно.', 'Use the word that doesn’t say who is listening.'],
      [
        'U mnie wszystko słychać – факт о своей квартире, а не упрёк соседу. Поэтому жалобу начинают с него.',
        'U mnie wszystko słychać is a fact about your own flat, not a reproach. That’s why a complaint starts with it.',
      ]
    ),
    tiles(
      [
        'Джейсон тренируется под тихую музыку. Слышно только, как он считает.',
        'Dzejson works out to quiet music. All you can hear is him counting.',
      ],
      [
        'Dzejson ćwiczy przy cichej muzyce. Słychać tylko, jak liczy.',
        'Dzejson przy cichej muzyce ćwiczy. Słychać tylko, jak liczy.',
        'Dzejson ćwiczy przy cichej muzyce. Tylko słychać, jak liczy.',
        'Dzejson przy cichej muzyce ćwiczy. Tylko słychać, jak liczy.',
      ],
      'muzyka pod liczyć',
      [
        'Осторожно с предлогом: русское «под» здесь обманет.',
        'Mind the preposition: Polish doesn’t use “to” here.',
      ],
      [
        'Przy muzyce – под музыку. Słychać tylko, jak liczy – слышно только, как он считает.',
        'Przy muzyce: to music. Słychać tylko, jak liczy: all you can hear is him counting.',
      ]
    ),
    scene(
      'Na co skarży się Bociana?',
      {
        listen:
          'Proszę państwa, przepraszam, że przerywam koncert. Na sali jest strasznie cicho. Czy mogliby państwo klaskać trochę głośniej?',
        actor: 'bociana',
      },
      ['Na zbyt ciche brawa.', 'Na hałas na sali.', 'Na złą orkiestrę.'],
      0,
      ['Чего ей не хватает? Точно не тишины.', 'What is she missing? It isn’t silence.'],
      [
        'Извинение, факт, просьба: всё по правилам. Только просит Бочана не ciszej, а głośniej.',
        'Sorry, fact, request: all by the book. Only Bociana wants it głośniej, not ciszej.',
      ]
    ),
    tiles(
      [
        'Папа, не мог бы ты храпеть чуть потише? Мы смотрим фильм.',
        'Dad, could you snore a bit more quietly? We’re watching a film.',
      ],
      [
        'Tato, mógłbyś chrapać trochę ciszej? Oglądamy film.',
        'Tato, mógłbyś trochę ciszej chrapać? Oglądamy film.',
        'Mógłbyś chrapać trochę ciszej, tato? Oglądamy film.',
        'Mógłbyś trochę ciszej chrapać, tato? Oglądamy film.',
        'Mógłbyś, tato, chrapać trochę ciszej? Oglądamy film.',
        'Mógłbyś, tato, trochę ciszej chrapać? Oglądamy film.',
        'Tato, mógłbyś chrapać trochę ciszej? Film oglądamy.',
        'Tato, mógłbyś trochę ciszej chrapać? Film oglądamy.',
        'Mógłbyś chrapać trochę ciszej, tato? Film oglądamy.',
        'Mógłbyś trochę ciszej chrapać, tato? Film oglądamy.',
        'Mógłbyś, tato, chrapać trochę ciszej? Film oglądamy.',
        'Mógłbyś, tato, trochę ciszej chrapać? Film oglądamy.',
      ],
      'mógłby chrapał cichy',
      ['Папа – ты, а не pan.', 'Dad is ty, not pan.'],
      [
        'Mógłbyś – «не мог бы ты», женщине – mogłabyś. Chrapać – храпеть, так что надежды на успех немного.',
        'Mógłbyś is “could you” to a man, mogłabyś to a woman. Chrapać is to snore, so don’t expect much.',
      ]
    ),
    sort(
      [
        'Czy mogłaby się pani trochę przesunąć?',
        'Czy mogłaby pani się trochę przesunąć?',
        'Czy mogłaby pani trochę się przesunąć?',
        'Czy pani mogłaby się trochę przesunąć?',
        'Czy pani mogłaby trochę się przesunąć?',
        'Czy mogłaby się pani przesunąć trochę?',
        'Czy mogłaby pani się przesunąć trochę?',
        'Czy mogłaby pani przesunąć się trochę?',
        'Czy pani mogłaby się przesunąć trochę?',
        'Czy pani mogłaby przesunąć się trochę?',
      ],
      ['Się любит стоять поближе к началу.', 'Się likes to stand near the start.'],
      [
        'Przesunąć się – подвинуться, например на скамейке. Się не ждёт своего глагола: czy mogłaby się pani przesunąć.',
        'Przesunąć się is to move over, on a bench for example. Się doesn’t wait for its verb: czy mogłaby się pani przesunąć.',
      ]
    ),
    translate(
      ['Тише, ничего не слышно!', 'Quiet, I can’t hear a thing!'],
      [
        'Ciszej, nic nie słychać',
        'Cicho, nic nie słychać',
        'Cisza, nic nie słychać',
        'Ciszej, nic nie słyszę',
        'Cicho, nic nie słyszę',
        'Cisza, nic nie słyszę',
        'Ciszej, bo nic nie słychać',
        'Cicho, bo nic nie słychać',
        'Ciszej, bo nic nie słyszę',
        'Cicho, bo nic nie słyszę',
        'Ciszej, niczego nie słychać',
        'Cicho, niczego nie słychać',
        'Ciszej, nie słychać nic',
        'Cicho, nie słychać nic',
        'Ciszej, w ogóle nic nie słychać',
        'Cicho, w ogóle nic nie słychać',
        'Ciszej tam, nic nie słychać',
        'Cicho tam, nic nie słychać',
        'Bądź cicho, nic nie słyszę',
        'Bądźcie cicho, nic nie słychać',
        'Bądźcie cicho, nic nie słyszę',
      ],
      ['Сравнительная степень от cicho.', 'The comparative of cicho.'],
      [
        'Ciszej! – потише! Nic nie słychać – ничего не слышно: оба отрицания нужны.',
        'Ciszej! is “keep it down!”. Nic nie słychać needs both negatives.',
      ]
    ),
    scene(
      'Kto będzie dziś hałasować?',
      {
        context:
          'Drodzy Sąsiedzi! Przepraszamy, że dziś będzie głośno. Syn kończy pięć lat i zaprosił całe przedszkole. Zosia i Kuba, mieszkanie numer dziesięć',
      },
      ['Robotnicy z wiertarkami.', 'Dzieci na urodzinach.', 'Goście na weselu.'],
      1,
      ['Сколько лет исполняется сыну?', 'How old is their son going to be?'],
      [
        'Kończy pięć lat – ему исполняется пять. Przedszkole – детский сад, и если он придёт весь, извиниться лучше заранее.',
        'Kończy pięć lat: he’s turning five. Przedszkole is a nursery school, and if all of it is coming, it’s wise to say sorry first.',
      ]
    ),
    tiles(
      [
        'Дети, вы могли бы не бегать по лестнице? Дедушка считает баранов.',
        'Children, could you not run on the stairs, please? Grandad’s counting sheep.',
      ],
      [
        'Dzieci, moglibyście nie biegać po schodach? Dziadek liczy barany.',
        'Dzieci, moglibyście po schodach nie biegać? Dziadek liczy barany.',
        'Moglibyście, dzieci, nie biegać po schodach? Dziadek liczy barany.',
        'Moglibyście nie biegać po schodach, dzieci? Dziadek liczy barany.',
      ],
      'mogliby schody baranów',
      ['Детей несколько, и все на ты.', 'Several children, all of them ty.'],
      [
        'Moglibyście – к нескольким людям на ты, а чужим взрослым – mogliby państwo. Когда не спится, поляки считают баранов: liczyć barany.',
        'Moglibyście is for several people you call ty, mogliby państwo for adults you don’t know. When Poles can’t sleep, they count rams: liczyć barany.',
      ]
    ),
    translate(
      ['Не могли бы вы мне помочь?', 'Could you help me, please?'],
      [
        'Czy mógłby mi pan pomóc',
        'Czy mogłaby mi pani pomóc',
        'Czy mogliby mi państwo pomóc',
        'Czy mógłby pan mi pomóc',
        'Czy mogłaby pani mi pomóc',
        'Czy mogliby państwo mi pomóc',
        'Czy pan mógłby mi pomóc',
        'Czy pani mogłaby mi pomóc',
        'Czy państwo mogliby mi pomóc',
        'Czy mógłby pan pomóc mi',
        'Czy mogłaby pani pomóc mi',
        'Przepraszam, czy mógłby mi pan pomóc',
        'Przepraszam, czy mogłaby mi pani pomóc',
        'Mógłby mi pan pomóc',
        'Mogłaby mi pani pomóc',
        'Mogliby mi państwo pomóc',
        'Mógłby pan mi pomóc',
        'Mogłaby pani mi pomóc',
        'Mogliby państwo mi pomóc',
        'Czy moglibyście mi pomóc',
        'Moglibyście mi pomóc',
        'Czy mogłybyście mi pomóc',
        'Mogłybyście mi pomóc',
        'Czy nie mógłby mi pan pomóc',
        'Czy nie mogłaby mi pani pomóc',
        'Czy nie mogliby mi państwo pomóc',
        'Czy może mi pan pomóc',
        'Czy może mi pani pomóc',
        'Czy mogą mi państwo pomóc',
        'Czy mógłbyś mi pomóc',
        'Czy mogłabyś mi pomóc',
        'Mógłbyś mi pomóc',
        'Mogłabyś mi pomóc',
      ],
      ['Помочь кому? Короткое слово спешит вперёд.', 'Help whom? The short word moves forward.'],
      [
        'Краткое mi часто стоит между глаголом и pan: czy mógłby mi pan pomóc. Женщине: czy mogłaby mi pani pomóc.',
        'The short mi often slips in between the verb and pan: czy mógłby mi pan pomóc. To a woman: czy mogłaby mi pani pomóc.',
      ]
    ),
    write(
      [
        'На этот раз шум от тебя. Извинись и предложи решение.',
        'This time the noise is yours. Say sorry and offer a solution.',
      ],
      'Bardzo przepraszam, panie Rudku! Już ściszam telewizor. Od jutra oglądam w słuchawkach.',
      'Pan Rudek, a neighbour, politely complains that he can hear the TV series the learner is watching. Apologise and offer a solution: turn it down, use headphones or watch at another time.',
      ['Przepraszam… и обещание: już…, od jutra…', 'Przepraszam… and a promise: już…, od jutra…'],
      [
        'Обращение – panie Rudku. Можно добавить nie wiedziałem или nie wiedziałam, że to słychać.',
        'Address him as panie Rudku. You can add nie wiedziałem or nie wiedziałam, że to słychać.',
      ],
      [['rudek', 'Przepraszam, że przeszkadzam. U mnie słychać twój serial. Cały sezon.']]
    ),
    scene(
      'Co teraz zrobi Bociana?',
      {
        context: 'Pan Rudek prosił, żeby śpiewać ciszej. Bociana usłyszała: częściej.',
      },
      ['Będzie śpiewać jeszcze więcej.', 'Będzie śpiewać szeptem.', 'Przestanie śpiewać.'],
      0,
      [
        'Сравни два наречия: рифма есть, а смысл разный.',
        'Compare the two adverbs. They only rhyme.',
      ],
      [
        'Ciszej – тише, częściej – чаще. На слух их легко спутать, особенно если очень хочется петь.',
        'Ciszej is more quietly, częściej is more often. They’re easy to mix up, especially if you love singing.',
      ]
    ),
    tiles(
      ['Вашу собаку слышно на всех этажах.', 'Your dog can be heard on every floor.'],
      [
        'Pana psa słychać na wszystkich piętrach.',
        'Pana psa na wszystkich piętrach słychać.',
        'Na wszystkich piętrach słychać pana psa.',
        'Słychać pana psa na wszystkich piętrach.',
        'Na wszystkich piętrach pana psa słychać.',
        'Słychać na wszystkich piętrach pana psa.',
      ],
      'pies piętra pan',
      ['Хозяин собаки – мужчина. Слышно кого?', 'The owner is a man. And whom can you hear?'],
      [
        'Słychać kogo? – psa, kota, Bocianę: винительный падеж. Pana psa – вашу собаку.',
        'Słychać takes the accusative: pies becomes psa, kot becomes kota. Pana psa is “your dog” to a man.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'writing',
    'professor',
    ['Записка под дверью', 'A note under the door'],
    ['Три вежливых сообщения о шуме.', 'Three polite messages about noise.'],
    [
      write(
        [
          'Сосед сверху каждую ночь в двенадцать двигает мебель. Оставь ему записку.',
          'Every night at midnight the man upstairs moves his furniture. Leave him a note.',
        ],
        'Dzień dobry! Przepraszam, że piszę, ale co noc o północy słychać u mnie, jak Pan przesuwa meble. Czy mógłby Pan robić to trochę wcześniej? Dziękuję i pozdrawiam, mieszkanie numer osiem.',
        'Write a note to the neighbour upstairs, a man who moves his furniture every night at midnight. Politely ask him not to do it so late, and say what can be heard. Two to four sentences are enough.',
        ['Три шага: извинение, факт, просьба.', 'Three steps: sorry, fact, request.'],
        [
          'В записке Pan, Pani и Państwo пишут с большой буквы. А факт słychać u mnie мягче любого упрёка.',
          'In a note Pan, Pani and Państwo take a capital letter. And a fact, słychać u mnie, is softer than any reproach.',
        ]
      ),
      write(
        [
          'Завтра в час у тебя важная встреча онлайн. Ответь Бочане.',
          'You have an important online meeting at one tomorrow. Reply to Bociana.',
        ],
        'Cześć, Bociano! O pierwszej mam ważne spotkanie, a przez okno wszystko słychać. Mogłabyś zacząć godzinę później? O drugiej chętnie posłucham!',
        'Ask Bociana to sing later, somewhere else or more quietly, because the learner has an important online meeting at one tomorrow.',
        [
          'Причина, просьба и что-нибудь приятное.',
          'A reason, a request and something nice at the end.',
        ],
        [
          'С Бочаной на ты: mogłabyś. Обещание послушать потом помогает лучше любой жалобы.',
          'Bociana is ty: mogłabyś. Promising to listen later works better than any complaint.',
        ],
        [
          [
            'bociana',
            'Kochani, jutro o pierwszej ćwiczę na podwórku nową arię! Chyba nikomu to nie przeszkadza?',
          ],
        ]
      ),
      write(
        [
          'Теперь шум от тебя: начинаются уроки саксофона. Напиши соседям объявление.',
          'This time the noise is yours: you’re taking up the saxophone. Write a notice for the neighbours.',
        ],
        'Drodzy Sąsiedzi! Przepraszam, że od poniedziałku będzie u mnie słychać saksofon. Dopiero zaczynam. Gram tylko od piątej do szóstej. Jeśli będzie za głośno, proszę zapukać. Postaram się usłyszeć!',
        'Write a notice for the neighbours: the learner is taking up the saxophone. Apologise for the noise and say when it will be heard.',
        [
          'Drodzy Sąsiedzi! А дальше: извинение, что будет слышно и когда.',
          'Drodzy Sąsiedzi! Then sorry, what they’ll hear, and when.',
        ],
        [
          'В будущем времени – będzie słychać. Если соседи знают часы, терпеть им легче.',
          'The future is będzie słychać. Neighbours put up with a lot when they know the hours.',
        ]
      ),
    ]
  ),
});

/** Translations that topic 1 does not have, or has with another meaning. */
export const words: Words = {
  'ale cisza': ['какая тишина', 'what silence'],
  anonimowo: ['анонимно', 'anonymously'],
  'aparat słuchowy': ['слуховой аппарат', 'a hearing aid'],
  autobusie: ['автобусе', 'a bus'],
  'bez telefonu': ['без телефона', 'without a phone'],
  'będzie głośno': ['будет шумно', 'it’ll be noisy'],
  'białe pióro': ['белое перо', 'a white feather'],
  budzi: ['будит', 'wakes'],
  'było słychać': ['было слышно', 'you could hear'],
  'cała poczekalnia': ['весь зал ожидания', 'the whole waiting room'],
  całą: ['всю', 'all of it'],
  'całą drogę': ['всю дорогу', 'all the way'],
  'całe przedszkole': ['весь детский сад', 'the whole nursery school'],
  'chętnie bym ściszyła': ['я бы с радостью сделала тише', 'I’d love to turn it down'],
  chodzi: ['ходит', 'is walking'],
  'chodzi pan': ['вы ходите', 'you’re walking about'],
  chodzić: ['ходить', 'walk'],
  ciekawe: ['интересно', 'I wonder'],
  ciężary: ['штангу и гири', 'the weights'],
  'cisza nocna': ['ночная тишина (с 22 до 6)', 'quiet hours at night'],
  ciszej: ['тише', 'more quietly'],
  'co szef o nas myśli': ['что шеф о нас думает', 'what the boss thinks of us'],
  'co u pana słychać': [
    'как у вас дела (дословно: что у вас слышно)',
    'how are you (literally: what can you hear at your place)',
  ],
  codziennie: ['каждый день', 'every day'],
  częściej: ['чаще', 'more often'],
  'czy mogliby państwo': ['не могли бы вы (нескольким людям)', 'could you (to several people)'],
  'czy mogłaby': ['не могла бы', 'could'],
  'czy mogłaby pani': ['не могли бы вы (женщине)', 'could you (to a woman)'],
  'czy mógłby pan': ['не могли бы вы (мужчине)', 'could you (to a man)'],
  'czy pan też by mógł': ['не могли бы и вы', 'could you do the same'],
  czytać: ['читать', 'read'],
  'ćwiczę na podwórku': ['репетирую во дворе', 'I’m practising in the yard'],
  decybela: ['децибела', 'decibels'],
  'dla kogo': ['для кого', 'for whom'],
  'do drzwi': ['в дверь', 'on the door'],
  'do kogo': ['кому', 'to whom'],
  'do kuriera': ['курьеру', 'to the courier'],
  'do mnie puka': ['стучит ко мне в дверь', 'knocks at my door'],
  'do nas': ['нам', 'to us'],
  dziecko: ['ребёнок', 'the baby'],
  dziwny: ['странный', 'strange'],
  'dzwoni budzik': ['звонит будильник', 'the alarm rings'],
  'dzwoni pół godziny': ['звонит полчаса', 'it rings for half an hour'],
  głośniej: ['громче', 'louder'],
  głośno: ['громко', 'loudly'],
  gość: ['гость', 'guest'],
  'gram już trzecią godzinę': ['играю уже третий час', 'I’ve been playing for over two hours'],
  hałasować: ['шуметь', 'making noise'],
  'inni pasażerowie': ['другие пассажиры', 'the other passengers'],
  'jaki piękny list': ['какое прекрасное письмо', 'what a beautiful letter'],
  'już nikogo nie ma': ['уже никого нет', 'there’s nobody there any more'],
  klaskać: ['хлопать', 'clap'],
  kołysankę: ['колыбельную', 'a lullaby'],
  'koncert życzeń': ['концерт по заявкам', 'the request show'],
  'kończy pięć lat': ['исполняется пять лет', 'is turning five'],
  kopercie: ['конверте', 'the envelope'],
  'krótki list': ['короткое письмо', 'a short letter'],
  książki: ['книги', 'the books'],
  kupił: ['купил', 'bought'],
  kurier: ['курьер', 'the courier'],
  latem: ['летом', 'in summer'],
  list: ['письмо', 'letter'],
  łyżką: ['ложкой', 'with a spoon'],
  'ma mówić': ['должен говорить', 'should speak'],
  mają: ['есть (у них)', 'have'],
  'masz urodziny': ['у тебя день рождения', 'your birthday is'],
  mogliby: ['могли бы', 'could'],
  mogłaby: ['могла бы', 'could'],
  mogłabyś: ['не могла бы ты', 'could you'],
  'moim zdaniem': ['по-моему', 'in my opinion'],
  mógłbyś: ['не мог бы ты', 'could you'],
  'mówi o wiele': ['говорит намного', 'speaks much'],
  mówimy: ['говорим', 'we say'],
  muzyka: ['музыка', 'the music'],
  muzyką: ['музыкой', 'the music'],
  muzykę: ['музыку', 'the music'],
  muzyki: ['музыки', 'music'],
  myślałam: ['я думала', 'I thought'],
  myślałem: ['я думал', 'I thought'],
  'na głos': ['вслух', 'aloud'],
  'na sali': ['в зале', 'in the hall'],
  'na trzy': ['на счёт три', 'on the count of three'],
  'na wsi': ['в деревне', 'in the country'],
  'nade mną': ['надо мной', 'above me'],
  'najmocniej państwa przepraszam': [
    'приношу вам глубочайшие извинения',
    'I do apologise to you all',
  ],
  napisał: ['написал', 'wrote'],
  napiszcie: ['напишите', 'write'],
  'następna prośba': ['следующая просьба', 'the next request'],
  'nie było słychać telefonu': ['не было слышно телефона', 'you couldn’t hear the phone'],
  'nie możemy spać': ['не можем спать', 'can’t sleep'],
  'nie teraz': ['не сейчас', 'not now'],
  'nie wiedziałem': ['я не знал', 'I didn’t know'],
  'nie zapukał': ['не постучали', 'didn’t you knock'],
  nieuprzejmy: ['невежливое', 'impolite'],
  'nikomu to nie przeszkadza': ['это никому не мешает', 'it doesn’t bother anyone'],
  'nikt nie zwrócił mu uwagi': ['никто не сделал ему замечания', 'nobody asked him to stop'],
  'nową arię': ['новую арию', 'a new aria'],
  nożyczki: ['ножницы', 'the scissors'],
  'o drugiej w nocy': ['в два часа ночи', 'at two in the morning'],
  'o moim prezencie': ['о моём подарке', 'about my present'],
  'o piątej rano': ['в пять утра', 'at five in the morning'],
  'o pierwszej': ['в час дня', 'at one'],
  'o północy': ['в полночь', 'at midnight'],
  'o pralce': ['о стиральной машине', 'about the washing machine'],
  'o swoim głosie': ['о своём голосе', 'about his voice'],
  'od dwudziestej drugiej': ['с 22 часов', 'from 10 p.m.'],
  'od pierwszej w nocy': ['с часу ночи', 'since one in the morning'],
  'od soboty co noc': ['с субботы каждую ночь', 'every night since Saturday'],
  oddychać: ['дышать', 'breathe'],
  odkładać: ['опускать на пол', 'put down'],
  osiemdziesiąt: ['восемьдесят', 'eighty'],
  'ostatnia koperta': ['последний конверт', 'the last envelope'],
  'pan puka': ['вы стучите', 'you knock'],
  'pan rudek': ['пан Рудек', 'Mr Rudek'],
  'pana budzik': ['ваш будильник', 'your alarm clock'],
  'pani bociano': ['пани Бочана', 'Ms Bociana'],
  'pani muzykę': ['вашу музыку', 'your music'],
  perkusję: ['барабанную установку', 'a drum kit'],
  pilota: ['пульт', 'the remote'],
  'po dziewiątej': ['после девяти', 'after nine'],
  'po tygodniu': ['через неделю', 'after a week'],
  podpis: ['подпись', 'signed'],
  podpisu: ['подписи', 'a signature'],
  połowę: ['половину', 'half'],
  'poszło o ciszę nocną': ['поссорились из-за ночной тишины', 'they fell out over quiet hours'],
  powoli: ['медленно', 'slowly'],
  'pół roku': ['полгода', 'six months'],
  profesora: ['профессора', 'the professor'],
  proponuję: ['предлагаю', 'I suggest'],
  prosił: ['просил', 'asked'],
  'proszę państwa': ['дамы и господа', 'ladies and gentlemen'],
  'proszę posłuchać': ['послушайте', 'have a listen'],
  'prośba pana rudka': ['просьба пана Рудека', 'Mr Rudek’s request'],
  prośby: ['просьбы', 'requests'],
  protestuje: ['протестует', 'is protesting'],
  protestujesz: ['протестуешь', 'you’re protesting'],
  protestuję: ['протестую', 'I’m protesting'],
  przeczytać: ['прочитать', 'read'],
  przeczytam: ['прочитаю', 'I’ll read out'],
  'przerywam koncert': ['прерываю концерт', 'I’m interrupting the concert'],
  przestajemy: ['перестаём', 'we stop'],
  przeszkadzam: ['мешаю', 'I’m disturbing you'],
  'przyjąć gościa': ['принять гостя', 'receive a guest'],
  'przyszedł do karoliny': ['пришёл к Каролине', 'came to see Karolina'],
  puka: ['стучит', 'knocks'],
  pukałem: ['я стучал', 'I did knock'],
  pukam: ['стучу', 'I knock'],
  'pusta kartka': ['пустой лист', 'a blank sheet'],
  puszczam: ['включаю', 'I put on'],
  radio: ['радио', 'the radio'],
  'rozmawiał przez telefon': ['разговаривал по телефону', 'was talking on the phone'],
  rzeczywiście: ['действительно', 'indeed'],
  'sąsiadka z dołu': ['соседка снизу', 'your neighbour downstairs'],
  serial: ['сериал', 'series'],
  sezon: ['сезон', 'season'],
  'siedemdziesiąt dwa i pół': ['семьдесят два с половиной', 'seventy-two and a half'],
  'się dowiedzieć': ['узнать', 'to find out'],
  'się podpisał': ['подписался', 'signed his name'],
  'skarży się': ['жалуется', 'is complaining'],
  'skąd wiemy': ['откуда мы знаем', 'how do we know'],
  'słabo cię słychać': ['тебя плохо слышно', 'I can barely hear you'],
  słuchawki: ['наушники', 'headphones'],
  słychać: ['слышно', 'you can hear'],
  słyszałam: ['я слышала', 'I heard'],
  słyszy: ['слышит', 'he hears'],
  spadają: ['падают', 'are falling down'],
  'strefa ciszy': ['зона тишины', 'the quiet zone'],
  sufit: ['потолок', 'ceiling'],
  'szanowny sąsiedzie z parteru': [
    'уважаемый сосед с первого этажа',
    'dear neighbour on the ground floor',
  ],
  szepcze: ['шепчет', 'whispers'],
  szepczę: ['шепчу', 'I’m whispering'],
  'szukam go od soboty': ['ищу его с субботы', 'I’ve been looking for it since Saturday'],
  ściszy: ['сделает тише', 'turns down'],
  ściszyć: ['сделать тише', 'turn down'],
  ściszyliśmy: ['мы сделали тише', 'we turned down'],
  ściszył: ['сделал тише', 'turned down'],
  śpiewasz: ['поёшь', 'you sing'],
  'tak późno': ['так поздно', 'so late'],
  tańczymy: ['танцуем', 'we’re dancing'],
  telewizor: ['телевизор', 'the television'],
  'ten program': ['эта передача', 'this programme'],
  'tę bajkę': ['этот мультик', 'this cartoon'],
  'to brawa': ['это аплодисменты', 'it was applause'],
  'to jest': ['это', 'this is'],
  'to kot': ['это кот', 'it was a cat'],
  'to miało być': ['это должно было быть', 'it was supposed to be'],
  'to od pana': ['это от вас', 'is this from you'],
  trochę: ['немного', 'a bit'],
  'tu nic nie ma': ['здесь ничего нет', 'there’s nothing here'],
  'u fryzjera': ['у парикмахера', 'at the hairdresser’s'],
  'u nas': ['у нас', 'at our place'],
  usłyszała: ['услышала', 'heard'],
  uszach: ['ушах', 'my ears'],
  'w kaloryfer': ['по батарее', 'on the radiator'],
  'w kapciach': ['в тапках', 'in slippers'],
  'w ogóle': ['вообще', 'at all'],
  'w skardze teodora': ['в жалобе Теодора', 'from Teodor’s complaint'],
  'w skarpetkach': ['в носках', 'in our socks'],
  'w sufit': ['в потолок', 'at the ceiling'],
  wasze: ['ваши', 'your'],
  wiertarkę: ['дрель', 'a drill'],
  'właśnie wstałam': ['я только что встала', 'I’ve just got up'],
  'wstydzicie się': ['вы стесняетесь', 'are you too shy'],
  'z trzeciego piętra': ['с четвёртого этажа', 'on the third floor'],
  'z wyrazami szacunku': ['с уважением', 'yours respectfully'],
  'za cicho': ['слишком тихо', 'too quiet'],
  'za głośna': ['слишком громкая', 'too loud'],
  zabawna: ['забавная', 'funny'],
  zabrakło: ['не хватило', 'was missing'],
  zadowolony: ['доволен', 'pleased'],
  założę: ['надену', 'I put on'],
  założyć: ['надеть', 'put on'],
  zaprosił: ['пригласил', 'has invited'],
  zapukać: ['постучать', 'to knock'],
  zasnę: ['засну', 'I’ll fall asleep'],
  zasnęło: ['заснул', 'fell asleep'],
  zaśpiewać: ['спеть', 'sing'],
  zatyczki: ['беруши', 'earplugs'],
  zna: ['знает', 'knows'],
  znajdę: ['найду', 'I’ll find'],
  zosia: ['Зося', 'Zosia'],
  zostało: ['осталось', 'is left'],
  zrobili: ['сделали', 'did'],
  zrobiliśmy: ['мы сделали', 'we did'],
  'źle słyszy': ['плохо слышит', 'can’t hear well'],
  życzenia: ['просьбы, пожелания', 'requests, wishes'],
};
