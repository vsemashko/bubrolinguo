import { bi } from '../../concert/schema.ts';
import type { Words } from '../../concert/words.ts';
import {
  gap,
  group,
  lesson,
  meaning,
  say,
  scene,
  sort,
  tiles,
  translate,
  unit,
  write,
} from '../author.ts';
import type { Unit } from '../course.ts';

const id = 't02u2';

const broken = lesson(
  id + 'l1',
  'words',
  'dzejson',
  ['Что-то сломалось', 'Something’s broken'],
  [
    'Скажи, что перестало работать и что началось вместо этого.',
    'Say what has stopped working and what has started instead.',
  ],
  [
    meaning(
      'Co się stało?',
      { context: 'Cześć, tu Magda! Zepsuł mi się telefon, piszę z komputera siostry.' },
      'zepsuł mi się',
      ['Telefon Magdy nie działa.', 'Magda zepsuła telefon siostry.', 'Magda zgubiła telefon.'],
      0,
      ['Чей это телефон? Подсказывает короткое mi.', 'Whose phone is it? The little mi tells you.'],
      [
        'Zepsuł mi się telefon – у меня сломался телефон. «У меня» здесь – короткое mi, а не u mnie. А zepsułam telefon – это уже признание.',
        'Zepsuł mi się telefon: my phone has broken. Where English has “my”, Polish has the little mi, “to me”. Zepsułam telefon would be a confession.',
      ]
    ),
    tiles(
      ['У меня сломались весы. Наконец-то!', 'My scales have broken. At last!'],
      [
        'Zepsuła mi się waga. Nareszcie!',
        'Waga mi się zepsuła. Nareszcie!',
        'Waga zepsuła mi się. Nareszcie!',
        'Nareszcie zepsuła mi się waga!',
        'Nareszcie waga mi się zepsuła!',
        'Nareszcie waga zepsuła mi się!',
        'Nareszcie mi się waga zepsuła!',
        'Nareszcie mi się zepsuła waga!',
        'Waga nareszcie mi się zepsuła!',
        'Waga mi się nareszcie zepsuła!',
        'Waga nareszcie zepsuła mi się!',
        'Zepsuła mi się nareszcie waga!',
      ],
      'zepsuły zepsuł wadze',
      [
        'По-русски весы – они, а по-польски waga – она.',
        'Scales are plural in English, but a waga is a single thing.',
      ],
      [
        'Глагол согласуется с тем, что сломалось: zepsuł się telefon, zepsuła się waga, zepsuło się radio. Мастера к весам вызывать никто не спешит.',
        'The verb agrees with the thing that broke: zepsuł się telefon, zepsuła się waga, zepsuło się radio. For once, nobody’s rushing to call a repairman.',
      ]
    ),
    meaning(
      'Co się zmieniło, kiedy wyszła na ulicę?',
      {
        context:
          'Wyszłam od znajomych i dopiero na ulicy przestałam kichać. Chyba mam alergię na ich kota.',
      },
      'przestałam',
      ['Zaczęła kichać.', 'Już nie kichała.', 'Kot też zaczął kichać.'],
      1,
      ['Сначала реши, где живёт кот.', 'First work out where the cat lives.'],
      [
        'Przestałam kichać: раньше чихала, а теперь нет. Dopiero na ulicy – только на улице, подальше от кота.',
        'Przestałam kichać: she was sneezing, and then she wasn’t. Dopiero na ulicy: not until she was outside, away from the cat.',
      ]
    ),
    tiles(
      [
        'Интернет перестал работать посреди встречи.',
        'The internet stopped working in the middle of the meeting.',
      ],
      [
        'Internet przestał działać w środku spotkania.',
        'W środku spotkania internet przestał działać.',
        'W środku spotkania przestał działać internet.',
        'Internet w środku spotkania przestał działać.',
        'Internet przestał w środku spotkania działać.',
        'Przestał działać internet w środku spotkania.',
      ],
      'pracować działa spotkanie',
      ['Люди pracują. А что делает интернет?', 'People pracują. What does the internet do?'],
      [
        'Вещь działa, человек pracuje. После przestać стоит инфинитив: przestał działać. А без интернета перестали работать и люди.',
        'Things działają, people pracują. Przestać takes an infinitive: przestał działać. Without the internet, the people stopped working too.',
      ]
    ),
    tiles(
      ['Ночью батарея начала стучать.', 'During the night the radiator started knocking.'],
      [
        'W nocy kaloryfer zaczął stukać.',
        'W nocy zaczął stukać kaloryfer.',
        'W nocy zaczął kaloryfer stukać.',
        'Kaloryfer zaczął w nocy stukać.',
        'Kaloryfer zaczął stukać w nocy.',
        'Kaloryfer w nocy zaczął stukać.',
      ],
      'zaczęła szukać stuka',
      [
        'Глагол согласуется со словом kaloryfer, а не с «батареей».',
        'Which form of “started” goes with a masculine noun?',
      ],
      [
        'Kaloryfer zaczął, lampa zaczęła, radio zaczęło. И осторожно: батарея stuka – стучит, а ты в темноте szukasz – ищешь выключатель.',
        'Kaloryfer zaczął, lampa zaczęła, radio zaczęło. And be careful: the radiator stuka, it knocks, and you szukasz, you look for the light switch.',
      ]
    ),
    meaning(
      'Co trzeba zrobić?',
      { context: 'Zadzwoń po taksówkę, bo nie zdążymy na pociąg!' },
      'zadzwoń po',
      ['Zadzwonić z taksówki.', 'Zadzwonić po podróży.', 'Zamówić taksówkę.'],
      2,
      [
        'Куда звонят, когда опаздывают на поезд?',
        'Who do you ring when you’re about to miss a train?',
      ],
      [
        'Zadzwonić po + винительный падеж – вызвать по телефону: po taksówkę. «После такси» было бы po taksówce.',
        'Zadzwonić po + accusative means ringing to get somebody to come: po taksówkę. “After the taxi” would be po taksówce.',
      ]
    ),
    tiles(
      ['Вызови скорую, этот мужчина упал в обморок!', 'Call an ambulance, this man has fainted!'],
      ['Zadzwoń po karetkę, ten pan zemdlał!', 'Ten pan zemdlał, zadzwoń po karetkę!'],
      'do karetki zemdlała',
      [
        'Скорая должна приехать, а не просто ответить.',
        'The ambulance has to come, not just pick up the phone.',
      ],
      [
        'Zadzwonić do lekarza – поговорить с врачом. Zadzwonić po lekarza – чтобы он приехал.',
        'Zadzwonić do lekarza: to talk to a doctor. Zadzwonić po lekarza: to get a doctor to come.',
      ]
    ),
    gap(
      'Światło na schodach ___ migać jak na dyskotece.',
      ['zaczął', 'zaczęła', 'zaczęło'],
      2,
      ['Посмотри, на что оканчивается światło.', 'Look at the ending of światło.'],
      [
        'Свет – он, а światło – среднего рода, как okno: światło zaczęło migać. Осталось включить музыку.',
        'Światło ends in -o, so it’s neuter, like okno: światło zaczęło migać. All you need now is the music.',
      ]
    ),
    meaning(
      'Co robi gość hotelu?',
      {
        context: 'Dzień dobry, chciałbym zgłosić usterkę. W moim pokoju nie działa klimatyzacja.',
      },
      'zgłosić usterkę',
      ['Mówi, co nie działa.', 'Prosi o inny pokój.', 'Pyta, jak włączyć klimatyzację.'],
      0,
      ['Что он говорит сразу после этой фразы?', 'What does he say right after that phrase?'],
      [
        'Zgłosić usterkę – сообщить о неисправности. Так начинают разговор с гостиницей, хозяином квартиры или провайдером.',
        'Zgłosić usterkę is to report a fault. It’s how you open a call to a hotel, a landlord or an internet provider.',
      ]
    ),
    scene(
      'Co mają teraz zrobić pracownicy?',
      {
        context:
          'Drukarka przestała drukować i zaczęła świecić na czerwono. Proszę jej nie kopać. Usterkę już zgłosiliśmy.',
      },
      ['Zgłosić usterkę.', 'Poczekać na serwis.', 'Kupić nową drukarkę.'],
      1,
      ['Одно из этих дел уже сделано. Какое?', 'One of these has already been done. Which one?'],
      [
        'Usterkę już zgłosiliśmy: о поломке уже сообщили. Остаётся ждать мастера и не пинать принтер.',
        'Usterkę już zgłosiliśmy: the fault has been reported. All that’s left is to wait and not kick the printer.',
      ]
    ),
  ],
  // In a hotel pokój is «номер».
  { glossary: { 'w moim pokoju': bi('в моём номере', 'in my room') } }
);

const story = lesson(
  id + 'l2',
  'story',
  'karolina',
  ['Батарея заговорила', 'The radiator that talked'],
  [
    'В квартире холодно, зато батарея разговаривает.',
    'The flat is freezing, but at least the radiator talks.',
  ],
  [
    scene(
      'Jaki problem mają mieszkańcy?',
      {
        lines: [
          ['karolina', 'Teodorze, dlaczego siedzisz w domu w płaszczu?'],
          [
            'teodor',
            'Kaloryfer przestał grzać we wtorek. Dziś jest piątek, a w moim pokoju jest czternaście i pół stopnia.',
          ],
          ['szarlotka', 'Za to zaczął mówić!'],
          ['karolina', 'Kto zaczął mówić?'],
          ['szarlotka', 'Kaloryfer! Rano powiedział: „Następny, proszę!”'],
        ],
      },
      ['Kaloryfer nie chce mówić.', 'W mieszkaniu jest zimno.', 'Teodor zgubił płaszcz.'],
      1,
      ['Почему Теодор сидит дома в пальто?', 'Why is Teodor wearing a coat indoors?'],
      [
        'Kaloryfer przestał grzać – батарея перестала греть. Говорить она как раз начала.',
        'Kaloryfer przestał grzać: the radiator has stopped heating. Talking is what it has started doing.',
      ]
    ),
    // The word in question has no translation until the answer.
    {
      ...scene(
        'Co znaczy „złota rączka”?',
        {
          lines: [
            [
              'karolina',
              'Kaloryfery nie mówią. A pan Rudek od wtorku nie otwiera, więc dzwonię po fachowca. Na dole wisi ogłoszenie: „Złota rączka. Naprawiam wszystko!”',
            ],
            [
              'karolina',
              'Halo? Dzień dobry, chciałabym zgłosić usterkę. Kaloryfer przestał grzać. Kiedy mógłby pan przyjść?',
            ],
            [
              'dzejson',
              'Dzień dobry! Najwcześniej za dwa tygodnie. Dobry fachowiec jest zawsze zajęty.',
            ],
            ['karolina', 'Dziwne. Słyszę pana podwójnie: w telefonie i w kaloryferze.'],
            ['dzejson', 'Karolina?!'],
            ['karolina', 'Dzejson?! To ty jesteś złotą rączką? Przecież jesteś fryzjerem!'],
            ['dzejson', 'Rano włosy, wieczorem rury. Kto, jak nie ja?'],
          ],
        },
        [
          'Ktoś, kto umie wszystko naprawić.',
          'Ktoś, kto sprzedaje złoto.',
          'Ktoś, kto robi piękne fryzury.',
        ],
        0,
        ['Что ещё написано в объявлении?', 'What else does the ad say?'],
        [
          'Złota rączka – мастер на все руки, а причёски – другая работа Джейсона. Не путать с Сонькой Золотой Ручкой: после неё чинить было уже нечего.',
          'A złota rączka, literally a “little golden hand”, is a handyman. Hair is Dzejson’s other job.',
        ]
      ),
      noGloss: ['złota rączka', 'złotą rączką'],
    },
    // Nobody has seen who purrs, so the question is what follows from Dzejson’s words.
    scene(
      'Kto albo co mruczy, jeśli Dzejson ma rację?',
      {
        lines: [
          [
            'dzejson',
            'Kaloryfer jest w porządku. Trzeba sprawdzić piec w piwnicy. Czy ktoś ostatnio zakręcał jakieś zawory?',
          ],
          ['szarlotka', 'Ja! Ten za pralką! A potem pokrętło…'],
          ['karolina', 'Nie teraz, Szarlotko! Zaraz zamarznę. Idziemy do piwnicy!'],
          ['teodor', 'Słyszycie? Piec zaczął mruczeć.'],
          ['dzejson', 'Piece nie mruczą. Mruczą koty.'],
        ],
      },
      ['Piec.', 'Kaloryfer.', 'Kot.'],
      2,
      ['Что Джейсон отвечает Теодору?', 'What does Dzejson say to Teodor?'],
      [
        'Mruczeć – мурлыкать, а котлы, говорит Джейсон, этого не умеют. Значит, в подвале кот. Вопрос только какой.',
        'Mruczeć is “to purr”, and boilers, says Dzejson, don’t do that. So there must be a cat in the cellar. But which one?',
      ]
    ),
    scene(
      'Dlaczego kaloryfery przestały grzać?',
      {
        lines: [
          ['karolina', 'Pan Rudek?! Co pan tu robi? I co pan znowu pisze?'],
          [
            'rudek',
            'Nic takiego. W mojej kuchni od poniedziałku kapie z sufitu, więc śpię tutaj. Ciepło, sucho, cicho.',
          ],
          [
            'dzejson',
            'A co pan ma za poduszką? Termostat! Pan go grzeje, a on myśli, że w całym domu jest ciepło!',
          ],
          ['teodor', 'Kiedy pan zaczął tu spać?'],
          ['rudek', 'We wtorek.'],
          ['teodor', 'A kiedy kaloryfery przestały grzać?'],
          ['rudek', 'Też we wtorek. Rozumiem.'],
        ],
      },
      [
        'Szarlotka zakręciła zły zawór.',
        'Pan Rudek spał przy termostacie.',
        'W piwnicy było za zimno.',
      ],
      1,
      ['Сравни два ответа про вторник.', 'Compare the two answers about Tuesday.'],
      [
        'Во вторник Рудек перебрался спать в подвал и согрел термостат. Тот решил, что тепло во всём доме, и отключил отопление.',
        'On Tuesday Rudek moved to the cellar and kept the thermostat warm. It decided the whole house was warm and switched the heating off.',
      ]
    ),
    scene(
      'Co pan Rudek myśli o suszarkach?',
      {
        lines: [
          ['rudek', 'Ale w mojej kuchni dalej kapie.'],
          [
            'dzejson',
            'Spokojna głowa! Jestem fryzjerem, mam sześć suszarek. Za godzinę sufit będzie suchy!',
          ],
          [
            'karolina',
            'Czyli fryzjer suszy sufit, żeby kaloryfery zaczęły grzać. Nikt mi w to nie uwierzy.',
          ],
          ['rudek', 'Sześć suszarek. A tu było tak cicho.'],
        ],
      },
      [
        'Boi się, że będzie za głośno.',
        'Cieszy się, że będzie ciepło.',
        'Chce kupić jedną dla siebie.',
      ],
      0,
      ['Каким был подвал до фенов?', 'What was the cellar like before the hairdryers?'],
      [
        'A tu było tak cicho: он уже скучает по тишине. Шесть фенов сразу – это почти оркестр.',
        'A tu było tak cicho: he’s already missing the quiet. Six hairdryers at once are nearly an orchestra.',
      ]
    ),
  ],
  // In unit 5 it is the washing machine that purrs: “it’s purring”.
  { once: true, glossary: { mruczy: bi('мурлычет', 'is purring') } }
);

const practice = lesson(
  id + 'l3',
  'mixed',
  'teodor',
  ['Греет или не греет?', 'Is it working or not?'],
  ['Опиши поломку и позови на помощь.', 'Describe the fault and call for help.'],
  [
    tiles(
      [
        'Стол начал шататься. У тебя есть отвёртка?',
        'The table has started wobbling. Have you got a screwdriver?',
      ],
      [
        'Stół zaczął się chwiać. Masz śrubokręt?',
        'Stół się zaczął chwiać. Masz śrubokręt?',
        'Stół zaczął chwiać się. Masz śrubokręt?',
        'Zaczął się chwiać stół. Masz śrubokręt?',
        'Zaczął się stół chwiać. Masz śrubokręt?',
        'Masz śrubokręt? Stół zaczął się chwiać.',
        'Masz śrubokręt? Stół się zaczął chwiać.',
        'Masz śrubokręt? Stół zaczął chwiać się.',
      ],
      'zaczęło chwieje śrubokrętu',
      ['Się не любит стоять последним.', 'Się doesn’t like to come last.'],
      [
        'Chwiać się – шататься. Się охотнее всего стоит перед инфинитивом: zaczął się chwiać. Пока ищут отвёртку, выручит сложенная салфетка.',
        'Chwiać się is “to wobble”. Się is happiest right before the infinitive: zaczął się chwiać. Until the screwdriver turns up, a folded napkin will do.',
      ]
    ),
    gap(
      'W lodówce jest tylko światło. Zadzwonię ___ pizzę.',
      ['do', 'po', 'za'],
      1,
      ['Пицца должна приехать к тебе.', 'You want the pizza to come to you.'],
      [
        'Zadzwonić po pizzę – заказать пиццу на дом. А позвонить в саму пиццерию – zadzwonić do pizzerii.',
        'Zadzwonić po pizzę: to ring for a pizza. The place itself takes do: zadzwonić do pizzerii.',
      ]
    ),
    tiles(
      [
        'Телефон перестал заряжаться, а у меня в нём билет.',
        'My phone has stopped charging, and my ticket’s on it.',
      ],
      [
        'Telefon przestał się ładować, a mam w nim bilet.',
        'Telefon przestał się ładować, a w nim mam bilet.',
        'Telefon przestał się ładować, a bilet mam w nim.',
        'Telefon przestał się ładować, a w nim bilet.',
        'Telefon się przestał ładować, a mam w nim bilet.',
        'Telefon przestał ładować się, a mam w nim bilet.',
        'Przestał się ładować telefon, a mam w nim bilet.',
        'Przestał się telefon ładować, a mam w nim bilet.',
      ],
      'przestała ładuje biletu',
      [
        'Телефон заряжается: в польском глагол тоже возвратный.',
        'In Polish a phone “charges itself”: the verb is reflexive.',
      ],
      [
        'Telefon się ładuje – телефон заряжается. А если его заряжает человек, się не нужно: ładuję telefon. Контролёры слышат эту историю каждый день.',
        'A phone ładuje się, but if you charge it, there’s no się: ładuję telefon. And the ticket is “in” it: w nim. Ticket inspectors hear this one every day.',
      ]
    ),
    scene(
      'Jaki problem zgłasza profesor?',
      {
        listen:
          'Dzień dobry, chciałbym zgłosić awarię. Na naszej ulicy w ogóle nie świecą latarnie. Wczoraj powiedziałem „dobry wieczór” drzewu.',
        actor: 'professor',
      },
      [
        'Na ulicy jest zupełnie ciemno.',
        'Drzewo spadło na ulicę.',
        'Sąsiedzi nie mówią mu „dobry wieczór”.',
      ],
      0,
      ['Почему он поздоровался с деревом?', 'Why did he say good evening to a tree?'],
      [
        'W ogóle nie świecą – совсем не горят. В темноте вежливый профессор принял дерево за соседа.',
        'W ogóle nie świecą: they aren’t working at all. In the dark the polite professor took a tree for a neighbour.',
      ]
    ),
    tiles(
      [
        'Мы сообщили об аварии три дня назад, а горячей воды всё ещё нет.',
        'We reported the breakdown three days ago, and we still have no hot water.',
      ],
      [
        'Zgłosiliśmy awarię trzy dni temu i dalej nie mamy ciepłej wody.',
        'Trzy dni temu zgłosiliśmy awarię i dalej nie mamy ciepłej wody.',
        'Awarię zgłosiliśmy trzy dni temu i dalej nie mamy ciepłej wody.',
        'Zgłosiliśmy trzy dni temu awarię i dalej nie mamy ciepłej wody.',
        'Zgłosiliśmy awarię trzy dni temu i ciepłej wody dalej nie mamy.',
        'Trzy dni temu zgłosiliśmy awarię i ciepłej wody dalej nie mamy.',
        'Awarię zgłosiliśmy trzy dni temu i ciepłej wody dalej nie mamy.',
        'Zgłosiliśmy trzy dni temu awarię i ciepłej wody dalej nie mamy.',
        'Zgłosiliśmy awarię trzy dni temu i dalej ciepłej wody nie mamy.',
        'Trzy dni temu zgłosiliśmy awarię i dalej ciepłej wody nie mamy.',
        'Awarię zgłosiliśmy trzy dni temu i dalej ciepłej wody nie mamy.',
        'Zgłosiliśmy trzy dni temu awarię i dalej ciepłej wody nie mamy.',
        'Zgłosiliśmy awarię trzy dni temu i nie mamy dalej ciepłej wody.',
        'Trzy dni temu zgłosiliśmy awarię i nie mamy dalej ciepłej wody.',
        'Awarię zgłosiliśmy trzy dni temu i nie mamy dalej ciepłej wody.',
        'Zgłosiliśmy trzy dni temu awarię i nie mamy dalej ciepłej wody.',
      ],
      'awarii wodę ciepłą',
      [
        'Нет чего? Падеж тот же, что и в русском.',
        'After nie, the thing you don’t have goes into the genitive.',
      ],
      [
        'Nie mamy ciepłej wody: после отрицания родительный падеж. Горячую воду из крана поляки называют ciepła, «тёплая». На третий день хватило бы и тёплой.',
        'Nie mamy ciepłej wody: negation takes the genitive. Poles call hot tap water ciepła, “warm”. After three days, warm would do nicely.',
      ]
    ),
    gap(
      'Kiedy ___ pić kawę wieczorem, zaczęłam lepiej spać. Nawet w pracy.',
      ['przestałem', 'przestać', 'przestałam'],
      2,
      ['Кто говорит? Подскажет второй глагол.', 'Who’s speaking? The second verb gives it away.'],
      [
        'Говорит женщина: przestałam, zaczęłam. Мужчина сказал бы przestałem, zacząłem – с ą вместо ę.',
        'A woman is speaking: przestałam, zaczęłam. A man would say przestałem, zacząłem, with ą instead of ę.',
      ]
    ),
    tiles(
      [
        'Джейсон начал чинить кран. Теперь нужно вызвать сантехника.',
        'Dzejson started repairing the tap. Now we need to call a plumber.',
      ],
      [
        'Dzejson zaczął naprawiać kran. Teraz trzeba zadzwonić po hydraulika.',
        'Dzejson zaczął naprawiać kran. Trzeba teraz zadzwonić po hydraulika.',
        'Dzejson zaczął naprawiać kran. Trzeba zadzwonić teraz po hydraulika.',
        'Dzejson zaczął naprawiać kran. Teraz trzeba po hydraulika zadzwonić.',
        'Dzejson zaczął naprawiać kran. Teraz po hydraulika trzeba zadzwonić.',
        'Dzejson zaczął naprawiać kran. Po hydraulika trzeba teraz zadzwonić.',
        'Dzejson zaczął kran naprawiać. Teraz trzeba zadzwonić po hydraulika.',
        'Kran zaczął naprawiać Dzejson. Teraz trzeba zadzwonić po hydraulika.',
        'Kran zaczął naprawiać Dzejson. Trzeba teraz zadzwonić po hydraulika.',
      ],
      'naprawić hydraulikowi zaczęła',
      [
        'Начинают делать, а не сделать.',
        'You start doing something, and it takes a while. Which aspect is that?',
      ],
      [
        'После zacząć – только несовершенный вид: naprawiać. А сантехника зовут через po: zadzwonić po hydraulika. До Джейсона кран всего лишь капал.',
        'Zacząć only takes the imperfective: naprawiać. And you ring po hydraulika to get a plumber to come. Before Dzejson, the tap was only dripping.',
      ]
    ),
    sort(
      [
        'Co ci się znowu zepsuło?',
        'Co ci się zepsuło znowu?',
        'Co znowu ci się zepsuło?',
        'Co ci znowu się zepsuło?',
      ],
      [
        'Вспомни вопрос «что с тобой случилось?».',
        'Think of how you ask “What’s happened to you?”.',
      ],
      [
        'Как в вопросе co ci się stało? Краткие ci и się любят стоять рядом, и ci всегда идёт первым.',
        'It’s just like co ci się stało? The short words ci and się like to stand together, and ci always comes first.',
      ]
    ),
    tiles(
      [
        'У меня сломалась молния на куртке, и я не могу её снять.',
        'The zip on my jacket has broken and I can’t take it off.',
      ],
      [
        'Zepsuł mi się zamek w kurtce i nie mogę jej zdjąć.',
        'Zepsuł mi się w kurtce zamek i nie mogę jej zdjąć.',
        'Zamek w kurtce mi się zepsuł i nie mogę jej zdjąć.',
        'Zamek w kurtce zepsuł mi się i nie mogę jej zdjąć.',
        'Zamek mi się zepsuł w kurtce i nie mogę jej zdjąć.',
        'Zamek mi się w kurtce zepsuł i nie mogę jej zdjąć.',
        'Zamek zepsuł mi się w kurtce i nie mogę jej zdjąć.',
        'W kurtce zepsuł mi się zamek i nie mogę jej zdjąć.',
        'W kurtce mi się zepsuł zamek i nie mogę jej zdjąć.',
        'W kurtce mi się zamek zepsuł i nie mogę jej zdjąć.',
        'W kurtce zamek mi się zepsuł i nie mogę jej zdjąć.',
        // English says “my jacket”, and there Polish can do without mi.
        'Zepsuł się zamek w kurtce i nie mogę jej zdjąć.',
        'Zamek w kurtce się zepsuł i nie mogę jej zdjąć.',
        'W kurtce zepsuł się zamek i nie mogę jej zdjąć.',
      ],
      'zepsuła ją kurtkę',
      [
        'Не могу её снять: как меняется «её» после nie?',
        'I can’t take it off: ją or jej after nie?',
      ],
      [
        'После nie – родительный падеж: nie mogę jej zdjąć. А zamek – и замок на двери, и рыцарский замок, и молния. Выбраться непросто из любого.',
        'After nie comes the genitive: nie mogę jej zdjąć. And a zamek can be a lock, a castle or a zip. None of them is easy to get out of.',
      ]
    ),
    scene(
      'O co prosi Teodor?',
      {
        lines: [
          [
            'teodor',
            'Okno w kuchni przestało się zamykać. Zadzwoń po Dzejsona, ale dopiero po ósmej. Teraz strzyże profesora.',
          ],
        ],
      },
      [
        'Żeby zadzwonić do Dzejsona od razu.',
        'Żeby zadzwonić do profesora po ósmej.',
        'Żeby wezwać Dzejsona po ósmej.',
      ],
      2,
      [
        'Здесь два разных po: одно с именем, другое со временем.',
        'There are two kinds of po here, one with a name and one with a time.',
      ],
      [
        'Zadzwoń po Dzejsona – вызови его, po ósmej – после восьми. Wezwać значит то же, что zadzwonić po.',
        'Zadzwoń po Dzejsona: get him to come. Po ósmej: after eight. Wezwać is another word for getting someone to come.',
      ]
    ),
  ]
);

const radio = lesson(
  id + 'l4',
  'radio',
  'karolina',
  ['Угадай, что сломалось', 'Guess what’s broken'],
  [
    'Слушатели описывают поломку, Каролина угадывает.',
    'Listeners describe the fault, and Karolina has to guess.',
  ],
  [
    scene(
      'Co robią słuchacze w tym quizie?',
      {
        lines: [
          [
            'karolina',
            'Dzień dobry, tu Karolina. Gramy w „Co się zepsuło?”. Wy opisujecie problem, a ja zgaduję.',
          ],
          [
            'karolina',
            'Pierwsza nagroda: Dzejson przyjdzie i to naprawi. Druga nagroda: Dzejson nie przyjdzie.',
          ],
        ],
      },
      [
        'Opowiadają, co przestało działać.',
        'Naprawiają coś razem z Dzejsonem.',
        'Zgadują, gdzie jest Dzejson.',
      ],
      0,
      ['Что делают слушатели, а что Каролина?', 'Who does what: the listeners and Karolina?'],
      [
        'Wy opisujecie, a ja zgaduję: слушатели описывают поломку, а угадывает Каролина.',
        'Wy opisujecie, a ja zgaduję: the listeners describe the fault, and Karolina does the guessing.',
      ]
    ),
    scene(
      'Co się zepsuło Szarlotce?',
      {
        lines: [
          ['szarlotka', 'Tu Szarlotka! W nocy przestał tykać, a rano w ogóle nie zadzwonił!'],
          ['karolina', 'Ojej, czyli pierwszy raz w życiu się spóźniłaś?'],
          ['szarlotka', 'Tak! Byłam w pracy tylko pół godziny za wcześnie!'],
        ],
      },
      ['Telefon.', 'Dzwonek do drzwi.', 'Budzik.'],
      2,
      ['Что и тикает, и звонит?', 'What both ticks and rings?'],
      [
        'Tykać – тикать. Телефон и дверной звонок тоже звонят, но тикает только будильник.',
        'Tykać is “to tick”. A phone and a doorbell ring too, but only an alarm clock ticks.',
      ]
    ),
    scene(
      'Co skrzypi u profesora?',
      {
        lines: [
          ['professor', 'Dzień dobry, tu Żubrowski. Kiedy wstaję z fotela, coś zaczyna skrzypieć.'],
          ['karolina', 'To proste: stary fotel!'],
          ['professor', 'Też tak myślałem i kupiłem nowy. Niestety to moje kolano.'],
        ],
      },
      ['Jego kolano.', 'Stary fotel.', 'Nowy fotel.'],
      0,
      [
        'Кресло уже новое, а звук остался.',
        'The armchair is a new one now, but the noise is still there.',
      ],
      [
        'Skrzypieć – скрипеть. Кресло он заменил, а скрип остался: niestety to moje kolano. Колени в мебельном не продают.',
        'Skrzypieć is “to creak”. He got a new armchair and kept the creak: niestety to moje kolano. Furniture shops don’t sell knees.',
      ]
    ),
    scene(
      'Co się naprawdę zepsuło?',
      {
        lines: [
          ['bociana', 'Kochani, tragedia! Moje lustro przestało mnie pokazywać!'],
          ['karolina', 'A żarówka nad lustrem świeci?'],
          ['bociana', 'Też przestała. Ale kogo interesuje żarówka?'],
        ],
      },
      ['Lustro.', 'Żarówka.', 'Nic, wszystko działa.'],
      1,
      ['Почему в зеркале ничего не видно?', 'Why can’t she see anything in the mirror?'],
      [
        'Też przestała – «тоже перестала»: лампочка больше не светит. А в темноте и новое зеркало ничего не покажет.',
        'Też przestała: it’s stopped too. The bulb is dead, and in the dark not even a new mirror would help.',
      ]
    ),
    scene(
      'Dlaczego Teodor nie śpi?',
      {
        lines: [
          [
            'teodor',
            'U mnie wszystko działa. Tylko szuflada zaczęła się krzywo zamykać. O dwa milimetry.',
          ],
          ['karolina', 'Dwa milimetry? Przecież nikt tego nie widzi!'],
          ['teodor', 'Ja widzę. Przestałem spać.'],
        ],
      },
      ['Szuflada w nocy skrzypi.', 'Naprawia meble sąsiadów.', 'Ciągle myśli o szufladzie.'],
      2,
      ['Кто видит эти два миллиметра?', 'Who can see those two millimetres?'],
      [
        'Krzywo się zamykać – закрываться криво. Два миллиметра видит только Теодор, зато думает о них всю ночь.',
        'Krzywo się zamykać: not to close straight. Only Teodor can see the two millimetres, so only Teodor lies awake over them.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek wychodzi z domu?',
      {
        lines: [
          ['rudek', 'Rudek. Zepsuło mi się radio.'],
          ['karolina', 'Ojej! To jak pan nas słucha?'],
          ['rudek', 'Nie słucham. Jest cudownie.'],
          ['karolina', 'Gratuluję, wygrał pan pierwszą nagrodę! Dzejson już do pana idzie!'],
          ['rudek', 'To ja wychodzę. Zanim przyjdzie, już mnie nie będzie.'],
        ],
      },
      ['Idzie kupić nowe radio.', 'Woli zepsute radio.', 'Chce odebrać nagrodę.'],
      1,
      ['Как ему живётся без радио?', 'How does he like life without the radio?'],
      [
        'Jest cudownie: тишина ему по душе. Если Джейсон починит радио, она закончится, поэтому Рудек уходит.',
        'Jest cudownie: he’s enjoying the quiet. Once Dzejson repairs the radio, it’s over, so Rudek leaves.',
      ]
    ),
  ],
  { once: true }
);

const review = lesson(
  id + 'l5',
  'review',
  'szarlotka',
  ['Вспоминаем', 'Looking back'],
  ['То, что пора повторить, и твои ошибки.', 'What’s due today, and your mistakes.'],
  []
);

const final = lesson(
  id + 'l6',
  'review',
  'professor',
  ['Снова тепло', 'Warm again'],
  ['Всё из раздела в новых ситуациях.', 'Everything from the unit in new situations.'],
  [
    tiles(
      [
        'Прежде чем вызывать сантехника, перекрой воду.',
        'Before you call a plumber, turn the water off.',
      ],
      [
        'Zanim zadzwonisz po hydraulika, zakręć wodę.',
        'Zanim po hydraulika zadzwonisz, zakręć wodę.',
        'Zakręć wodę, zanim zadzwonisz po hydraulika.',
        'Zakręć wodę, zanim po hydraulika zadzwonisz.',
      ],
      'dzwonić hydraulikowi wody',
      ['После zanim инфинитива не бывает.', 'Zanim never takes an infinitive.'],
      [
        'Zanim + глагол в личной форме: zanim zadzwonisz. Сначала вода, потом телефон.',
        'Zanim takes a verb that shows who: zanim zadzwonisz. Water first, phone second.',
      ]
    ),
    gap(
      'Bartek jedzie dziś autobusem, bo zepsuł ___ się rower.',
      ['go', 'jego', 'mu'],
      2,
      ['Короткая форма, как mi и ci.', 'It’s a short form, like mi and ci.'],
      [
        'Хозяин сломанной вещи стоит в дательном падеже: mi, ci, mu, jej, nam. Zepsuł mu się rower – у него сломался велосипед.',
        'The owner of the broken thing is in the dative: mi, ci, mu, jej, nam. Zepsuł mu się rower: his bike has broken.',
      ]
    ),
    tiles(
      [
        'Никто не сообщил о поломке, потому что каждый думал, что это сделал кто-то другой.',
        'Nobody reported the fault because everyone thought somebody else had done it.',
      ],
      [
        'Nikt nie zgłosił awarii, bo każdy myślał, że zrobił to ktoś inny.',
        'Nikt nie zgłosił awarii, bo każdy myślał, że to zrobił ktoś inny.',
        'Nikt nie zgłosił awarii, bo każdy myślał, że ktoś inny to zrobił.',
        'Nikt nie zgłosił awarii, bo każdy myślał, że to ktoś inny zrobił.',
        'Nikt nie zgłosił awarii, bo każdy myślał, że ktoś inny zrobił to.',
        'Nikt awarii nie zgłosił, bo każdy myślał, że zrobił to ktoś inny.',
        'Nikt awarii nie zgłosił, bo każdy myślał, że to zrobił ktoś inny.',
        'Nikt awarii nie zgłosił, bo każdy myślał, że ktoś inny to zrobił.',
        'Nikt awarii nie zgłosił, bo każdy myślał, że to ktoś inny zrobił.',
        'Nikt awarii nie zgłosił, bo każdy myślał, że ktoś inny zrobił to.',
        'Awarii nikt nie zgłosił, bo każdy myślał, że zrobił to ktoś inny.',
        'Awarii nikt nie zgłosił, bo każdy myślał, że to zrobił ktoś inny.',
        'Awarii nikt nie zgłosił, bo każdy myślał, że ktoś inny to zrobił.',
        'Awarii nikt nie zgłosił, bo każdy myślał, że to ktoś inny zrobił.',
        'Awarii nikt nie zgłosił, bo każdy myślał, że ktoś inny zrobił to.',
      ],
      'awarię wszyscy innego',
      [
        'По-польски сообщают без «о», но nie меняет падеж.',
        'Zgłosić takes an object, and nie changes its case.',
      ],
      [
        'Zgłosić awarię, но nie zgłosił awarii: при отрицании родительный падеж. Поэтому лампочку на лестнице и не меняют годами.',
        'Zgłosić awarię, but nie zgłosił awarii: negation takes the genitive. And that’s why the light on the stairs never gets fixed.',
      ]
    ),
    scene(
      'Za co Szarlotka dostała kwiaty?',
      {
        context:
          'Bociana śpiewała cały dzień. Wieczorem Szarlotka zaczęła klaskać, jak zawsze za wcześnie. Bociana ukłoniła się i przestała śpiewać. Rano Szarlotka dostała kwiaty od wszystkich sąsiadów.',
      },
      ['Za ciszę w domu.', 'Za piękny śpiew.', 'Za punktualność.'],
      0,
      [
        'Что изменилось в доме после аплодисментов?',
        'What changed in the house after the clapping?',
      ],
      [
        'Szarlotka zaczęła klaskać, и Bociana przestała śpiewać. Соседи наконец-то выспались и сказали спасибо цветами.',
        'Szarlotka zaczęła klaskać, and Bociana przestała śpiewać. The neighbours got some sleep at last and said thank you with flowers.',
      ]
    ),
    translate(
      ['Дождь перестал, можем выходить.', 'It’s stopped raining, we can go out.'],
      [
        'Przestało padać, możemy wyjść',
        'Przestało padać, możemy wychodzić',
        'Przestało padać, możemy iść',
        'Przestało padać, więc możemy wyjść',
        'Przestało padać, więc możemy wychodzić',
        'Przestało padać, możemy już wyjść',
        'Przestało padać, możemy już wychodzić',
        'Przestało padać, możemy wyjść na dwór',
        'Przestało padać, możemy wyjść na zewnątrz',
        'Przestało już padać, możemy wyjść',
        'Przestało już padać, możemy wychodzić',
        'Przestało padać, można wyjść',
        'Przestało padać, można wychodzić',
        'Już przestało padać, możemy wyjść',
        'Już przestało padać, możemy wychodzić',
        'Możemy wyjść, przestało padać',
        'Możemy wychodzić, przestało padać',
        'Deszcz przestał padać, możemy wyjść',
        'Deszcz przestał padać, możemy wychodzić',
        'Deszcz przestał padać, więc możemy wyjść',
        'Deszcz ustał, możemy wyjść',
        'Deszcz ustał, możemy wychodzić',
        'Deszcz już nie pada, możemy wyjść',
        'Już nie pada, możemy wyjść',
        'Już nie pada, możemy wychodzić',
        'Już nie pada, możemy iść',
        'Już nie pada, więc możemy wyjść',
        'Nie pada już, możemy wyjść',
        'Możemy wyjść, już nie pada',
      ],
      [
        'О дожде поляки обычно говорят без слова «дождь».',
        'Poles usually talk about rain without the word “rain”.',
      ],
      [
        'Pada – идёт дождь, przestało padać – дождь перестал. Подлежащего нет, поэтому форма на -o.',
        'There’s no subject, so the verb ends in -o: przestało padać. And mind the other “stop”: a bus zatrzymuje się.',
      ]
    ),
    tiles(
      [
        'У нас сломалась машина, успеем разве что к десерту.',
        'Our car’s broken down, we’ll make it for dessert at best.',
      ],
      [
        'Zepsuł nam się samochód, zdążymy najwyżej na deser.',
        'Samochód nam się zepsuł, zdążymy najwyżej na deser.',
        'Zepsuł nam się samochód, najwyżej zdążymy na deser.',
        'Samochód nam się zepsuł, najwyżej zdążymy na deser.',
        'Zepsuł nam się samochód, najwyżej na deser zdążymy.',
        'Samochód nam się zepsuł, najwyżej na deser zdążymy.',
        'Zepsuł nam się samochód, na deser najwyżej zdążymy.',
        'Samochód nam się zepsuł, na deser najwyżej zdążymy.',
        'Zepsuł nam się samochód, zdążymy na deser najwyżej.',
        'Samochód nam się zepsuł, zdążymy na deser najwyżej.',
        'Samochód zepsuł nam się, zdążymy najwyżej na deser.',
        'Nam się zepsuł samochód, zdążymy najwyżej na deser.',
        'Nam się samochód zepsuł, zdążymy najwyżej na deser.',
        'Zepsuł się nam samochód, zdążymy najwyżej na deser.',
        'Zepsuł się nam samochód, najwyżej zdążymy na deser.',
        'Samochód się nam zepsuł, zdążymy najwyżej na deser.',
        'Samochód się nam zepsuł, najwyżej zdążymy na deser.',
        'Samochód zepsuł się nam, zdążymy najwyżej na deser.',
      ],
      'zepsuła nas złamał',
      [
        'Samochód – он, хозяева – короткое слово без предлога.',
        'Samochód is masculine, and the owners are one short word.',
      ],
      [
        'Машина может zepsuć się, а złamać się – это сломаться пополам, как ветка. Zdążyć na deser – успеть к десерту.',
        'A car can zepsuć się, while złamać się is to snap, like a branch. Zdążyć na deser: to be in time for dessert.',
      ]
    ),
    scene(
      'Dlaczego pan Rudek zadzwonił po ślusarza?',
      {
        listen: 'Zadzwoniłem po ślusarza. Klucze były w kurtce. A kurtka w mieszkaniu. Na krześle.',
        actor: 'rudek',
      },
      ['Zgubił kurtkę na ulicy.', 'Nie mógł wejść do mieszkania.', 'Zepsuł mu się zamek w kurtce.'],
      1,
      ['Где были ключи, а где он сам?', 'Where were the keys, and where was he?'],
      [
        'Ключи в куртке, куртка на стуле, а Рудек – на лестнице. Zadzwonić po ślusarza – вызвать слесаря, чтобы открыл дверь.',
        'The keys were in the jacket, the jacket was on the chair, and Rudek was on the stairs. Zadzwonić po ślusarza: to call a locksmith out.',
      ]
    ),
    tiles(
      [
        'Учительница начала говорить шёпотом, и вдруг все перестали разговаривать.',
        'The teacher started speaking in a whisper, and suddenly everyone stopped talking.',
      ],
      [
        'Nauczycielka zaczęła mówić szeptem i nagle wszyscy przestali rozmawiać.',
        'Nauczycielka zaczęła mówić szeptem i wszyscy nagle przestali rozmawiać.',
        'Nauczycielka zaczęła mówić szeptem i wszyscy przestali nagle rozmawiać.',
        'Nauczycielka zaczęła mówić szeptem i nagle przestali rozmawiać wszyscy.',
        'Nauczycielka zaczęła mówić szeptem i nagle przestali wszyscy rozmawiać.',
        'Nauczycielka zaczęła szeptem mówić i nagle wszyscy przestali rozmawiać.',
        'Nauczycielka zaczęła szeptem mówić i wszyscy nagle przestali rozmawiać.',
      ],
      'zaczął przestał szept',
      ['Начала она, а перестали все.', 'She started, and everyone stopped.'],
      [
        'Mówić – говорить, rozmawiać – разговаривать друг с другом. Szeptem – шёпотом, без предлога. Старый учительский приём работает до сих пор.',
        'Mówić is to speak, rozmawiać is to talk to one another. Szeptem is “in a whisper”, without a preposition. An old teachers’ trick, and it still works.',
      ]
    ),
    write(
      [
        'Расскажи, что сломалось, что эта вещь перестала делать и что начала.',
        'Tell him what’s broken, what it has stopped doing and what it has started doing.',
      ],
      'Cześć! Zepsuł mi się piekarnik. Przestał grzać i zaczął dymić. Kiedy możesz przyjść?',
      'Tell Dzejson what has broken, what it has stopped doing and what it has started doing instead. Any thing and any fault will do.',
      ['Zepsuł mi się… Przestał… Zaczął…', 'Zepsuł mi się… Przestał… Zaczął…'],
      [
        'Трёх глаголов хватит для любой поломки, даже если не знаешь названий деталей. Следи за родом: piekarnik przestał, lampa przestała.',
        'Three verbs describe any fault, even if you don’t know what the parts are called. Mind the gender: piekarnik przestał, lampa przestała.',
      ],
      [['dzejson', 'Siema, tu złota rączka! Naprawiam wszystko! Co się zepsuło?']]
    ),
    tiles(
      [
        'Кто вызвал пожарных? Я всего лишь жарю блины!',
        'Who called the fire brigade? I’m only frying pancakes!',
      ],
      [
        'Kto zadzwonił po straż pożarną? Ja tylko smażę naleśniki!',
        'Kto zadzwonił po straż pożarną? Ja tylko naleśniki smażę!',
        'Kto zadzwonił po straż pożarną? Ja smażę tylko naleśniki!',
        'Kto zadzwonił po straż pożarną? Tylko smażę naleśniki!',
        'Kto zadzwonił po straż pożarną? Tylko naleśniki smażę!',
        'Kto zadzwonił po straż pożarną? Smażę tylko naleśniki!',
        'Kto zadzwonił po straż? Ja tylko smażę naleśniki!',
        'Ja tylko smażę naleśniki! Kto zadzwonił po straż pożarną?',
        'Ja tylko naleśniki smażę! Kto zadzwonił po straż pożarną?',
        'Ja smażę tylko naleśniki! Kto zadzwonił po straż pożarną?',
      ],
      'straży pożarna smażyć',
      [
        'Straż – женского рода, хотя оканчивается на согласный.',
        'Straż is feminine, although it ends in a consonant.',
      ],
      [
        'Po + винительный падеж: po straż pożarną. Naleśniki – тонкие блины, их обычно сворачивают с начинкой. Раз уж пожарные приехали, угости и их.',
        'Po + accusative: po straż pożarną. Naleśniki are thin pancakes, usually rolled up with a filling. Now that the firefighters are here, offer them some.',
      ]
    ),
  ],
  // Whose bike it is follows from mu.
  { glossary: { rower: bi('велосипед', 'bike') } }
);

export const unit2: Unit = unit({
  id,
  title: bi('Вызвать мастера', 'Getting it fixed'),
  goal: bi('Вызови мастера и объясни, что сломалось.', 'Get someone in and explain what’s broken.'),
  expressions: {
    'zepsuł mi się': [
      'zepsuć',
      'zepsuje',
      'zepsują',
      'zepsuł',
      'zepsuła',
      'zepsuło',
      'zepsuły',
      'psuć',
      'psuje',
      'psują',
      'psuł',
      'psuła',
    ],
    przestać: [
      'przestać',
      'przestanę',
      'przestaniesz',
      'przestanie',
      'przestaniemy',
      'przestaniecie',
      'przestaną',
      'przestałem',
      'przestałam',
      'przestałeś',
      'przestałaś',
      'przestał',
      'przestała',
      'przestało',
      'przestaliśmy',
      'przestałyśmy',
      'przestali',
      'przestały',
      'przestań',
      'przestańcie',
    ],
    zacząć: [
      'zacząć',
      'zacznę',
      'zaczniesz',
      'zacznie',
      'zaczniemy',
      'zaczniecie',
      'zaczną',
      'zacząłem',
      'zaczęłam',
      'zacząłeś',
      'zaczęłaś',
      'zaczął',
      'zaczęła',
      'zaczęło',
      'zaczęliśmy',
      'zaczęłyśmy',
      'zaczęli',
      'zaczęły',
      'zacznij',
      'zacznijmy',
      'zacznijcie',
    ],
    'zadzwonić po': [
      'zadzwonić po',
      'zadzwoń po',
      'zadzwońmy po',
      'zadzwońcie po',
      'zadzwonię po',
      'zadzwonisz po',
      'zadzwoni po',
      'zadzwonimy po',
      'zadzwoniłem po',
      'zadzwoniłam po',
      'zadzwoniłeś po',
      'zadzwoniłaś po',
      'zadzwonił po',
      'zadzwoniła po',
      'zadzwoniliśmy po',
      'zadzwoniłyśmy po',
      'zadzwonili po',
      'dzwonić po',
      'dzwonię po',
      'dzwonisz po',
      'dzwoni po',
      'dzwonimy po',
    ],
    'zgłosić usterkę': [
      'zgłosić',
      'zgłoszę',
      'zgłosisz',
      'zgłosi',
      'zgłosimy',
      'zgłoszą',
      'zgłosiłem',
      'zgłosiłam',
      'zgłosiłeś',
      'zgłosiłaś',
      'zgłosił',
      'zgłosiła',
      'zgłosiliśmy',
      'zgłosiłyśmy',
      'zgłosili',
      'zgłoś',
      'zgłośmy',
      'zgłoście',
      'zgłaszać',
      'zgłaszam',
    ],
  },
  lessons: [broken, story, practice, radio, review, final],
  reserve: group(id + 'r', [
    tiles(
      [
        'Кран перестал капать, потому что воды нет вообще.',
        'The tap has stopped dripping because there’s no water at all.',
      ],
      [
        'Kran przestał kapać, bo w ogóle nie ma wody.',
        'Kran przestał kapać, bo w ogóle wody nie ma.',
        'Kran przestał kapać, bo wody w ogóle nie ma.',
        'Kran przestał kapać, bo nie ma w ogóle wody.',
        'Kran przestał kapać, bo nie ma wody w ogóle.',
        'Kran przestał kapać, bo wody nie ma w ogóle.',
      ],
      'woda przestało kapie',
      ['Нет чего? И как усилить «нет»?', 'Which case follows nie ma? And how do you say “at all”?'],
      [
        'W ogóle nie ma – вообще нет. После nie ma – родительный падеж: wody. Можно сказать, что ремонт удался.',
        'W ogóle nie ma: there’s none at all. Nie ma takes the genitive: wody. Technically, the tap is fixed.',
      ]
    ),
    translate(
      ['Вызови полицию!', 'Call the police!'],
      [
        'Zadzwoń po policję',
        'Zadzwoń na policję',
        'Dzwoń po policję',
        'Dzwoń na policję',
        'Wezwij policję',
        'Wzywaj policję',
        'Wołaj policję',
        'Wezwijcie policję',
        'Zadzwońcie po policję',
        'Zadzwońcie na policję',
        'Proszę zadzwonić po policję',
        'Proszę zadzwonić na policję',
        'Proszę wezwać policję',
      ],
      ['Звонишь, чтобы они приехали.', 'You ring so that they come.'],
      [
        'Zadzwoń po policję. Говорят и zadzwoń na policję, и совсем коротко: wezwij policję.',
        'Zadzwoń po policję. People also say zadzwoń na policję, or just wezwij policję.',
      ]
    ),
    gap(
      'Drzwi ___ nam się tydzień temu i dalej wchodzimy przez okno.',
      ['zepsuł', 'zepsuła', 'zepsuły'],
      2,
      ['Дверь – она, а drzwi – они.', 'There’s one door, but drzwi is always plural.'],
      [
        'У слова drzwi нет единственного числа: drzwi zepsuły się. Так же ведут себя nożyczki и okulary. Хорошо, если это первый этаж.',
        'Drzwi has no singular: drzwi zepsuły się. Nożyczki and okulary behave the same way. Let’s hope it’s the ground floor.',
      ]
    ),
    tiles(
      [
        'Бартек начал бегать в январе, а в феврале перестал.',
        'Bartek started running in January and stopped in February.',
      ],
      [
        'Bartek zaczął biegać w styczniu, a w lutym przestał.',
        'Bartek zaczął biegać w styczniu, a przestał w lutym.',
        'Bartek w styczniu zaczął biegać, a w lutym przestał.',
        'Bartek w styczniu zaczął biegać, a przestał w lutym.',
        'W styczniu Bartek zaczął biegać, a w lutym przestał.',
        'W styczniu Bartek zaczął biegać, a przestał w lutym.',
        'W styczniu zaczął Bartek biegać, a w lutym przestał.',
        'Bartek zaczął w styczniu biegać, a w lutym przestał.',
        'Bartek zaczął w styczniu biegać, a przestał w lutym.',
      ],
      'styczeń luty zaczęli',
      ['Месяцы стоят в местном падеже.', 'The months are in the locative.'],
      [
        'W styczniu, w lutym. Luty склоняется как прилагательное, поэтому на конце -ym. В марте Бартек продаёт кроссовки, почти новые.',
        'W styczniu, w lutym. Luty declines like an adjective, which is why it ends in -ym. In March, Bartek is selling some trainers, nearly new.',
      ]
    ),
    scene(
      'Która odpowiedź ma sens?',
      { context: 'Dzień dobry, tu hydraulik. To u państwa cieknie kran?' },
      [
        'Tak, przestał grzać we wtorek.',
        'Tak, kiedy mógłby pan przyjść?',
        'Nie, cieknie od samego rana.',
      ],
      1,
      [
        'Проверь, подходит ли продолжение к tak или nie. И к крану.',
        'Check that each answer fits its tak or nie. And a tap.',
      ],
      [
        'Kiedy mógłby pan przyjść? – «Когда вы могли бы прийти?», главный вопрос мастеру. А греют батареи, не краны.',
        'Kiedy mógłby pan przyjść? is “When could you come?”, the question for any repairman. It’s radiators that heat, not taps.',
      ]
    ),
    tiles(
      [
        'Мы сообщили о неисправности, а в ответ получили анкету.',
        'We reported a fault and got a survey in reply.',
      ],
      [
        'Zgłosiliśmy usterkę, a w odpowiedzi dostaliśmy ankietę.',
        'Zgłosiliśmy usterkę, a dostaliśmy w odpowiedzi ankietę.',
        'Zgłosiliśmy usterkę, a dostaliśmy ankietę w odpowiedzi.',
      ],
      'usterka ankieta zgłosić',
      ['Оба глагола требуют винительного падежа.', 'Both verbs take the accusative.'],
      [
        'Zgłosić co? – usterkę, без всякого «о». А довольны ли вы ремонтом, спрашивают ещё до ремонта.',
        'Zgłosić takes an object straight away: usterkę. And they ask how happy you are with the repair before anyone repairs anything.',
      ]
    ),
    translate(
      ['У нас сломался телевизор.', 'Our TV has broken.'],
      [
        'Zepsuł nam się telewizor',
        'Telewizor nam się zepsuł',
        'Zepsuł się nam telewizor',
        'Telewizor się nam zepsuł',
        'Nam się zepsuł telewizor',
        'U nas zepsuł się telewizor',
        'U nas się zepsuł telewizor',
        'Nasz telewizor się zepsuł',
        'Nasz telewizor zepsuł się',
        'Zepsuł się nasz telewizor',
        'Popsuł nam się telewizor',
        'Popsuł się nam telewizor',
        'Telewizor nam się popsuł',
        'Nasz telewizor się popsuł',
        'Nasz telewizor jest zepsuty',
        'Mamy zepsuty telewizor',
      ],
      ['Чей телевизор? Хватит трёх букв.', 'Whose TV? Three letters will do.'],
      [
        'Zepsuł nam się telewizor: хозяева – короткое nam. А u nas – это скорее «у нас дома»: u nas nie działa internet.',
        'Zepsuł nam się telewizor: the owners are the little nam. Nasz telewizor się zepsuł is fine too, just a bit flatter.',
      ]
    ),
    tiles(
      [
        'Мы начали смотреть сериал и перестали ложиться спать.',
        'We started watching a series and stopped going to bed.',
      ],
      'Zaczęliśmy oglądać serial i przestaliśmy chodzić spać.',
      'obejrzeć serialu przestać',
      ['Поляки спать «ходят».', 'Poles “walk” to sleep.'],
      [
        'Chodzić spać – ложиться спать, привычка. Сегодня вечером – iść spać: ещё одна серия, и idę spać.',
        'Chodzić spać is going to bed as a habit. For tonight it’s iść spać: one more episode, and then idę spać.',
      ]
    ),
    gap(
      'Zgubiłam kartę do bankomatu. Gdzie mogę to ___?',
      ['zgłosić', 'zgłoszę', 'zgłosiłam'],
      0,
      ['Что стоит после mogę?', 'What comes after mogę?'],
      [
        'Zgłosić можно не только поломку: ещё потерю карты, кражу и даже хорошую идею.',
        'You can zgłosić more than a fault: a lost card, a theft, even a good idea.',
      ]
    ),
    translate(
      ['Они опаздывают, давайте начнём есть.', 'They’re late, let’s start eating.'],
      [
        'Spóźniają się, zacznijmy jeść',
        'Oni się spóźniają, zacznijmy jeść',
        'Oni spóźniają się, zacznijmy jeść',
        'Spóźniają się, więc zacznijmy jeść',
        'Oni się spóźniają, więc zacznijmy jeść',
        'Spóźniają się, to zacznijmy jeść',
        'Oni się spóźniają, to zacznijmy jeść',
        'Spóźniają się, zacznijmy już jeść',
        'Oni się spóźniają, zacznijmy już jeść',
        'Spóźniają się, zacznijmy jeść bez nich',
        'Oni się spóźniają, zacznijmy jeść bez nich',
        'Zacznijmy jeść, spóźniają się',
        'Zacznijmy jeść, oni się spóźniają',
        'Zacznijmy jeść, bo się spóźniają',
        'Zacznijmy jeść, bo oni się spóźniają',
        'Spóźniają się, zaczynajmy jeść',
        'Oni się spóźniają, zaczynajmy jeść',
        'Spóźniają się, więc zaczynajmy jeść',
        'Spóźniają się, to zaczynajmy jeść',
        'Oni się spóźniają, to zaczynajmy jeść',
        'Spóźniają się, zaczynajmy już jeść',
        'Spóźniają się, zaczynamy jeść',
        'Spóźnią się, zacznijmy jeść',
        'Są spóźnieni, zacznijmy jeść',
        'Oni są spóźnieni, zacznijmy jeść',
      ],
      ['Предлагаем всем вместе: форма на -my.', 'It’s a suggestion to everyone: a form in -my.'],
      [
        'Zacznijmy jeść – давайте начнём есть. У zacząć свои формы: zacznę, zacznie, zacznijmy. Кто опоздал, тот и моет посуду.',
        'Zacznijmy jeść: let’s start eating. Zacząć goes its own way: zacznę, zacznie, zacznijmy. And whoever’s late does the washing-up.',
      ]
    ),
    tiles(
      [
        'Посудомойка всегда ломается перед праздниками.',
        'The dishwasher always breaks down before Christmas.',
      ],
      [
        'Zmywarka zawsze psuje się przed świętami.',
        'Zmywarka zawsze się psuje przed świętami.',
        'Zmywarka psuje się zawsze przed świętami.',
        'Zmywarka psuje się przed świętami zawsze.',
        'Zmywarka się psuje zawsze przed świętami.',
        'Zmywarka się zawsze psuje przed świętami.',
        'Zmywarka zawsze przed świętami się psuje.',
        'Zmywarka zawsze przed świętami psuje się.',
        'Zmywarka przed świętami zawsze się psuje.',
        'Zmywarka przed świętami zawsze psuje się.',
        'Przed świętami zawsze psuje się zmywarka.',
        'Przed świętami zawsze się psuje zmywarka.',
        'Przed świętami zawsze zmywarka się psuje.',
        'Przed świętami zmywarka zawsze się psuje.',
        'Przed świętami zmywarka zawsze psuje się.',
        'Zawsze przed świętami psuje się zmywarka.',
        'Zawsze przed świętami zmywarka się psuje.',
        'Zawsze przed świętami zmywarka psuje się.',
        'Zawsze zmywarka psuje się przed świętami.',
        'Zawsze zmywarka się psuje przed świętami.',
        'Zawsze psuje się zmywarka przed świętami.',
      ],
      'psują zepsuła święta',
      [
        'Это повторяется каждый год. Какой нужен вид?',
        'It happens every year. Which aspect is that?',
      ],
      [
        'Каждый раз – psuje się, несовершенный вид. Один раз – zepsuła się. У посудомойки, похоже, есть календарь.',
        'Every time: psuje się, the imperfective. Just once: zepsuła się. The dishwasher seems to have its own calendar.',
      ]
    ),
    scene(
      'Co się dzieje w piwnicy?',
      {
        listen: 'Słyszysz? Ktoś stuka w piwnicy. Weź latarkę i zadzwoń po Dzejsona.',
        actor: 'karolina',
      },
      ['Ktoś czegoś szuka.', 'Zgasło światło.', 'Ktoś hałasuje.'],
      2,
      ['Послушай глагол: первый звук s или sz?', 'Listen to the verb: does it start with s or sz?'],
      [
        'Ktoś stuka – кто-то стучит. А ktoś szuka значило бы, что там кто-то что-то ищет.',
        'Ktoś stuka: somebody is knocking. Ktoś szuka would mean somebody is looking for something.',
      ]
    ),
    translate(
      ['Соседи уже сообщили о поломке.', 'The neighbours have already reported the fault.'],
      [
        'Sąsiedzi już zgłosili usterkę',
        'Sąsiedzi już zgłosili awarię',
        'Sąsiedzi zgłosili już usterkę',
        'Sąsiedzi zgłosili już awarię',
        'Usterkę już zgłosili sąsiedzi',
        'Awarię już zgłosili sąsiedzi',
        'Usterkę zgłosili już sąsiedzi',
        'Awarię zgłosili już sąsiedzi',
        'Sąsiedzi już zgłosili tę usterkę',
        'Sąsiedzi już zgłosili tę awarię',
        'Sąsiedzi już to zgłosili',
        'Sąsiedzi już poinformowali o usterce',
        'Sąsiedzi już poinformowali o awarii',
      ],
      ['Один глагол и ни одного предлога.', 'One verb and no preposition.'],
      [
        'Zgłosić co? – usterkę, а если всё серьёзно, awarię. Авария на дороге – другое слово: wypadek.',
        'Zgłosić takes an object straight away: usterkę, or awarię if it’s serious.',
      ]
    ),
    tiles(
      [
        'Ребёнок перестал плакать, когда увидел кота.',
        'The baby stopped crying when it saw the cat.',
      ],
      [
        'Dziecko przestało płakać, kiedy zobaczyło kota.',
        'Kiedy dziecko zobaczyło kota, przestało płakać.',
        'Kiedy zobaczyło kota, dziecko przestało płakać.',
        'Dziecko, kiedy zobaczyło kota, przestało płakać.',
      ],
      'przestał zobaczył kotem',
      ['Ребёнок – он, а dziecko – оно.', 'Dziecko is neuter, even when it’s crying.'],
      [
        'Dziecko przestało, dziecko zobaczyło: средний род, хотя по-русски ребёнок – он. А кот, увидев ребёнка, перестал спать.',
        'Dziecko przestało, dziecko zobaczyło: both verbs are neuter, just like the English “it”. The cat, on the other hand, stopped sleeping.',
      ]
    ),
    gap(
      'Wracajmy, za godzinę ___ się ściemniać.',
      ['zaczęło', 'zacznie', 'zacząć'],
      1,
      ['Когда это будет?', 'When will it happen?'],
      [
        'Через час – будущее: zacznie. Ściemnia się – темнеет.',
        'In an hour is the future: zacznie. Ściemnia się: it’s getting dark.',
      ]
    ),
    tiles(
      [
        'Профессор начал говорить в десять, а Рудек через минуту перестал слушать.',
        'The professor started speaking at ten, and Rudek stopped listening a minute later.',
      ],
      [
        'Profesor zaczął mówić o dziesiątej, a Rudek przestał słuchać minutę później.',
        'Profesor zaczął mówić o dziesiątej, a Rudek minutę później przestał słuchać.',
        'Profesor zaczął mówić o dziesiątej, a minutę później Rudek przestał słuchać.',
        'O dziesiątej profesor zaczął mówić, a Rudek przestał słuchać minutę później.',
        'O dziesiątej profesor zaczął mówić, a Rudek minutę później przestał słuchać.',
        'O dziesiątej profesor zaczął mówić, a minutę później Rudek przestał słuchać.',
        'Profesor o dziesiątej zaczął mówić, a Rudek przestał słuchać minutę później.',
        'Profesor o dziesiątej zaczął mówić, a Rudek minutę później przestał słuchać.',
        'Profesor o dziesiątej zaczął mówić, a minutę później Rudek przestał słuchać.',
      ],
      'dziesiąta przestała słucha',
      ['«Через минуту» здесь – «минутой позже».', '“A minute later” has no preposition.'],
      [
        'Minutę później – минутой позже. O dziesiątej – в десять: предлог o и местный падеж. Профессор, кстати, ещё говорит.',
        'Minutę później: a minute later. For the time use o and the locative: o dziesiątej. The professor, by the way, is still speaking.',
      ]
    ),
    translate(
      ['Перестань шутить!', 'Stop joking!'],
      [
        'Przestań żartować',
        'Przestań sobie żartować',
        'Przestań już żartować',
        'Przestań się wygłupiać',
        'Nie żartuj',
        'Skończ żartować',
        'Skończ z tymi żartami',
        'Przestań robić sobie żarty',
        'Przestań sobie robić żarty',
        'Przestań stroić sobie żarty',
      ],
      ['Приказ от przestać – всего два слога.', 'The order from przestać has just two syllables.'],
      [
        'Przestań + инфинитив: przestań żartować. А само по себе przestań! значит «прекрати!» или «да ладно тебе!».',
        'Przestań + infinitive: przestań żartować. On its own, przestań! is “stop it!” or “oh, come on!”.',
      ]
    ),
    sort(
      [
        'Nie mogę przestać się śmiać.',
        'Nie mogę się przestać śmiać.',
        'Nie mogę przestać śmiać się.',
      ],
      ['Начни с отрицания, закончи смехом.', 'Start with the negation and end with the laughter.'],
      [
        'Nie mogę przestać się śmiać – не могу перестать смеяться. Się от śmiać się может стоять и раньше.',
        'Nie mogę przestać się śmiać: I can’t stop laughing. The się of śmiać się may move further forward.',
      ]
    ),
    tiles(
      ['Не волнуйся, мы уже вызвали помощь.', 'Don’t worry, we’ve already called for help.'],
      [
        'Nie martw się, już zadzwoniliśmy po pomoc.',
        'Nie martw się, zadzwoniliśmy już po pomoc.',
        'Nie martw się, po pomoc już zadzwoniliśmy.',
        'Nie martw się, już po pomoc zadzwoniliśmy.',
        'Już zadzwoniliśmy po pomoc, nie martw się.',
        'Zadzwoniliśmy już po pomoc, nie martw się.',
      ],
      'pomocy martwisz zadzwonić',
      [
        'Помощь ещё едет. Какой падеж тогда после po?',
        'Help is on its way. So which case does po take?',
      ],
      [
        'Zadzwonić po pomoc – вызвать помощь: винительный падеж. Po pomocy значило бы «после помощи», а до этого ещё далеко.',
        'Zadzwonić po pomoc: to call for help, in the accusative. Po pomocy would be “after the help”, and we’re not there yet.',
      ]
    ),
  ]),
  extra: lesson(
    id + 'x',
    'speaking',
    'dzejson',
    ['Звонок мастеру', 'Calling the repairman'],
    [
      'Восемь фраз по порядку, как в настоящем звонке.',
      'Eight phrases in order, just like a real call.',
    ],
    [
      say(
        ['Здравствуйте, я хочу сообщить о неисправности.', 'Hello, I’d like to report a fault.'],
        [
          'Dzień dobry, chciałbym zgłosić usterkę',
          'Dzień dobry, chciałabym zgłosić usterkę',
          'Dzień dobry, chcę zgłosić usterkę',
          'Dzień dobry, chciałbym zgłosić awarię',
          'Dzień dobry, chciałabym zgłosić awarię',
          'Dzień dobry, chcę zgłosić awarię',
        ],
        [
          'Вежливое «хочу» – chciałbym или chciałabym.',
          'The polite “I want” is chciałbym or chciałabym.',
        ],
        [
          'Chciałbym говорит мужчина, chciałabym – женщина. Zgłosić usterkę – сообщить о неисправности.',
          'A man says chciałbym, a woman chciałabym. Zgłosić usterkę: to report a fault.',
        ]
      ),
      say(
        ['У меня сломалась батарея.', 'My radiator’s broken.'],
        [
          'Zepsuł mi się kaloryfer',
          'Kaloryfer mi się zepsuł',
          'Zepsuł mi się grzejnik',
          'Grzejnik mi się zepsuł',
          'Popsuł mi się kaloryfer',
          'Kaloryfer mi się popsuł',
          'Mój kaloryfer się zepsuł',
          'Mój kaloryfer jest zepsuty',
          'Mam zepsuty kaloryfer',
          'Zepsuł się kaloryfer',
          'Kaloryfer się zepsuł',
          'Nie działa mi kaloryfer',
          'Kaloryfer mi nie działa',
          'Mój kaloryfer nie działa',
        ],
        [
          'Не bateria: та живёт в фонарике.',
          'Whose radiator is it? Use the little word for “to me”.',
        ],
        [
          'Zepsuł mi się kaloryfer. Мастер в счёте напишет grzejnik, это то же самое.',
          'Zepsuł mi się kaloryfer. The repairman may write grzejnik on the bill, which is the same thing.',
        ]
      ),
      say(
        ['Во вторник она перестала греть.', 'It stopped heating on Tuesday.'],
        [
          'We wtorek przestał grzać',
          'Przestał grzać we wtorek',
          'We wtorek kaloryfer przestał grzać',
          'Kaloryfer przestał grzać we wtorek',
          'We wtorek grzejnik przestał grzać',
          'Grzejnik przestał grzać we wtorek',
          'On przestał grzać we wtorek',
          'We wtorek on przestał grzać',
          'Nie grzeje od wtorku',
          'Od wtorku nie grzeje',
          'Kaloryfer nie grzeje od wtorku',
          'Od wtorku kaloryfer nie grzeje',
        ],
        ['Батарея – она, а kaloryfer – он.', 'It’s still the kaloryfer, so the verb is masculine.'],
        [
          'Przestał grzać – перестал греть. День можно поставить и в начало, и в конец.',
          'Przestał grzać: it stopped giving off heat. The day can come first or last.',
        ]
      ),
      say(
        ['А ночью она начала стучать.', 'And in the night it started knocking.'],
        [
          'A w nocy zaczął stukać',
          'A w nocy kaloryfer zaczął stukać',
          'A w nocy grzejnik zaczął stukać',
          'A w nocy on zaczął stukać',
          'A w nocy zaczął pukać',
          'A nocą zaczął stukać',
          'W nocy zaczął stukać',
          'W nocy kaloryfer zaczął stukać',
          'I w nocy zaczął stukać',
          'A potem w nocy zaczął stukać',
        ],
        [
          'Снова он. И не перепутай «стучать» и «искать».',
          'Still masculine. And don’t mix up knocking and looking for something.',
        ],
        [
          'Трубы и моторы stukają, гости у двери pukają, а тот, кто потерял ключи, szuka.',
          'Pipes and engines stukają, guests at the door pukają, and whoever has lost the keys szuka.',
        ]
      ),
      say(
        ['Когда вы могли бы прийти?', 'When could you come?'],
        [
          'Kiedy mógłby pan przyjść',
          'Kiedy pan mógłby przyjść',
          'Kiedy mógłby pan przyjechać',
          'Kiedy pan mógłby przyjechać',
          'Kiedy mógłby pan do mnie przyjść',
          'Kiedy mógłby pan do mnie przyjechać',
          'Kiedy może pan przyjść',
          'Kiedy pan może przyjść',
          'Kiedy może pan przyjechać',
          'Kiedy pan może przyjechać',
          'Kiedy mogłaby pani przyjść',
          'Kiedy pani mogłaby przyjść',
          'Kiedy mogłaby pani przyjechać',
          'Kiedy może pani przyjść',
          'Kiedy mogliby państwo przyjść',
          'Kiedy mogą państwo przyjść',
        ],
        ['Мастер – мужчина, значит, pan.', 'The repairman is a man, so use pan.'],
        [
          'Kiedy mógłby pan przyjść? – готовая вежливая фраза. Можно и проще: kiedy może pan przyjść?',
          'Kiedy mógłby pan przyjść? is a ready-made polite phrase. A plainer way: kiedy może pan przyjść?',
        ]
      ),
      say(
        ['Мне подходит завтра после пяти.', 'Tomorrow after five works for me.'],
        [
          'Pasuje mi jutro po piątej',
          'Jutro po piątej mi pasuje',
          'Jutro pasuje mi po piątej',
          'Jutro mi pasuje po piątej',
          'Mnie pasuje jutro po piątej',
          'Pasuje mi jutro po siedemnastej',
          'Jutro po siedemnastej mi pasuje',
          'Może być jutro po piątej',
          'Jutro po piątej może być',
          'Może być jutro po siedemnastej',
          'Odpowiada mi jutro po piątej',
          'Jutro po piątej mi odpowiada',
          'Odpowiada mi jutro po siedemnastej',
          'Mogę jutro po piątej',
          'Jutro mogę po piątej',
          'Jutro po piątej mogę',
          'Mogę jutro po siedemnastej',
        ],
        [
          'Это выражение из самого первого раздела курса.',
          'It’s an expression from the very first unit of the course.',
        ],
        [
          'Pasuje mi jutro po piątej. Здесь po – просто «после»: это время, никого не вызываем.',
          'Pasuje mi jutro po piątej. This po is just “after”: it’s a time, nobody is being sent for.',
        ]
      ),
      say(
        ['Я живу на третьем этаже.', 'I live on the second floor.'],
        [
          'Mieszkam na drugim piętrze',
          'Ja mieszkam na drugim piętrze',
          'Mieszkam na drugim',
          // The microphone may write the number as a figure.
          'Mieszkam na 2 piętrze',
          'Mieszkam na II piętrze',
        ],
        [
          'Первый этаж в Польше – parter, и счёт начинается выше.',
          'Count as in Britain: the ground floor is parter.',
        ],
        [
          'Третий этаж – это drugie piętro: parter не считается.',
          'Na drugim piętrze: on the second floor. Podłoga is a floor too, but the kind you wipe.',
        ]
      ),
      say(
        ['Сколько это будет стоить?', 'How much will it cost?'],
        [
          'Ile to będzie kosztować',
          'Ile to będzie kosztowało',
          'Ile będzie to kosztować',
          'Ile będzie to kosztowało',
          'Ile będzie kosztować naprawa',
          'Ile będzie kosztowała naprawa',
          'Ile będzie mnie to kosztować',
          'Ile mnie to będzie kosztować',
          'Ile za to zapłacę',
          'Ile to kosztuje',
        ],
        ['Будущее: будет + глагол о цене.', 'It’s the future: będzie plus the verb for prices.'],
        [
          'Ile to będzie kosztować? или kosztowało? – верно и то и другое. Спрашивать лучше до ремонта.',
          'Ile to będzie kosztować? and kosztowało? are both right. It’s best to ask before the repair.',
        ]
      ),
    ]
  ),
});

/**
 * Words that topic 1 does not have, and those that mean something else here. A verb after przestać
 * or zacząć stands with it, because “stopped” and “to tick” one by one would mislead.
 */
export const words: Words = {
  autobusem: ['на автобусе', 'by bus'],
  bartek: ['Бартек', 'Bartek'],
  'cały dzień': ['весь день', 'all day'],
  chciałabym: ['я бы хотела', 'I’d like'],
  chciałbym: ['я бы хотел', 'I’d like'],
  'cieknie kran': ['течёт кран', 'a tap is leaking'],
  ciepło: ['тепло', 'warm'],
  'co mają teraz zrobić': ['что теперь должны сделать', 'what are they supposed to do now'],
  'co pan ma': ['что это у вас', 'what have you got'],
  'co pan tu robi': ['что вы здесь делаете', 'what are you doing here'],
  'co się dzieje': ['что происходит', 'what’s going on'],
  'co się naprawdę zepsuło': ['что сломалось на самом деле', 'what’s really broken'],
  'co się zepsuło': ['что сломалось', 'what’s broken'],
  'co się zepsuło szarlotce': ['что сломалось у Шарлотки', 'what’s broken at Szarlotka’s'],
  'co się zmieniło': ['что изменилось', 'what changed'],
  'co trzeba zrobić': ['что нужно сделать', 'what needs to be done'],
  'czternaście i pół stopnia': ['четырнадцать с половиной градусов', 'fourteen and a half degrees'],
  'czy ktoś ostatnio zakręcał': ['кто-нибудь недавно закрывал', 'has anyone recently turned off'],
  dobry: ['хороший', 'a good'],
  'dopiero po ósmej': ['только после восьми', 'not until after eight'],
  'dostała kwiaty': ['получила цветы', 'got flowers'],
  'druga nagroda': ['второй приз', 'second prize'],
  drukarka: ['принтер', 'the printer'],
  drzewu: ['дереву', 'to a tree'],
  'dwa milimetry': ['два миллиметра', 'two millimetres'],
  'dzwonię po fachowca': ['вызываю мастера', 'I’m calling a repairman'],
  fachowiec: ['мастер, специалист', 'repairman, skilled worker'],
  fryzjerem: ['парикмахер', 'a hairdresser'],
  'gość hotelu': ['гость отеля', 'the hotel guest'],
  'gramy w': ['играем в', 'we’re playing'],
  gratuluję: ['поздравляю', 'congratulations'],
  hydraulik: ['сантехник', 'the plumber'],
  'i co pan znowu pisze': ['и что вы опять пишете', 'and what are you writing this time'],
  'idziemy do piwnicy': ['идём в подвал', 'we’re going down to the cellar'],
  'jak na dyskotece': ['как на дискотеке', 'like at a disco'],
  'jaki problem zgłasza': ['о какой проблеме сообщает', 'what problem is being reported by'],
  jakieś: ['какие-нибудь', 'any'],
  'jest w porządku': ['в порядке', 'is fine'],
  'już do pana idzie': ['уже идёт к вам', 'is on his way to you'],
  'już mnie nie będzie': ['меня уже не будет', 'I’ll be gone'],
  kaloryfer: ['батарея', 'the radiator'],
  kaloryfery: ['батареи', 'radiators'],
  kapie: ['капает', 'is dripping'],
  'kapie z sufitu': ['капает с потолка', 'the ceiling has been dripping'],
  'kartę do bankomatu': ['банковскую карту', 'my bank card'],
  kichać: ['чихать', 'to sneeze'],
  'kiedy mógłby pan przyjść': ['когда вы могли бы прийти', 'when could you come'],
  klimatyzacja: ['кондиционер', 'the air conditioning'],
  'klucze były': ['ключи были', 'the keys were'],
  'kogo interesuje': ['кого интересует', 'who cares about'],
  koty: ['коты', 'cats'],
  'kto zaczął mówić': ['кто начал говорить', 'who’s started talking'],
  'kto, jak nie ja': ['кто, если не я', 'who else, if not me'],
  'kupiłem nowy': ['купил новое', 'I bought a new one'],
  kurtka: ['куртка', 'the jacket'],
  latarkę: ['фонарик', 'a torch'],
  latarnie: ['фонари', 'the street lights'],
  'lepiej spać': ['лучше спать', 'sleeping better'],
  'ma rację': ['прав', 'is right'],
  magda: ['Магда', 'Magda'],
  'mają mieszkańcy': ['у жильцов', 'do the residents have'],
  'mam alergię na': ['у меня аллергия на', 'I’m allergic to'],
  'mi w to nie uwierzy': ['мне в это не поверит', 'is going to believe me'],
  migać: ['мигать', 'flashing'],
  'moje kolano': ['моё колено', 'my knee'],
  'moje lustro': ['моё зеркало', 'my mirror'],
  mówią: ['говорят', 'talk'],
  mruczą: ['мурлычут', 'purr'],
  'na dole wisi ogłoszenie': ['внизу висит объявление', 'there’s an ad downstairs'],
  'na krześle': ['на стуле', 'on a chair'],
  'na naszej ulicy': ['на нашей улице', 'in our street'],
  'na schodach': ['на лестнице', 'on the stairs'],
  'na ulicy': ['на улице', 'outside, in the street'],
  'nad lustrem': ['над зеркалом', 'above the mirror'],
  'nam się tydzień temu': ['у нас неделю назад', 'on us a week ago'],
  naprawiam: ['чиню', 'I repair'],
  'nic takiego': ['ничего особенного', 'nothing much'],
  'nie działa': ['не работает', 'isn’t working'],
  'nie otwiera': ['не открывает', 'hasn’t opened the door'],
  'nie słucham': ['не слушаю', 'I’m not listening'],
  'nie teraz': ['не сейчас', 'not now'],
  'nie zdążymy na pociąg': ['мы не успеем на поезд', 'we’ll miss the train'],
  'o dwa milimetry': ['на два миллиметра', 'by two millimetres'],
  'o suszarkach': ['о фенах', 'about the hairdryers'],
  'od poniedziałku': ['с понедельника', 'since Monday'],
  'od wszystkich sąsiadów': ['от всех соседей', 'from all the neighbours'],
  'od wtorku': ['со вторника', 'since Tuesday'],
  'on myśli': ['он думает', 'it thinks'],
  opisujecie: ['описываете', 'describe'],
  'pan go grzeje': ['вы его греете', 'you’re keeping it warm'],
  'pan rudek': ['пан Рудек', 'Mr Rudek'],
  'pan zaczął': ['вы начали', 'did you start'],
  'pić kawę wieczorem': ['пить кофе вечером', 'drinking coffee in the evening'],
  piec: ['котёл', 'the boiler'],
  piece: ['котлы', 'boilers'],
  'pierwsza nagroda': ['первый приз', 'first prize'],
  'pierwszą nagrodę': ['первый приз', 'first prize'],
  'pierwszy raz w życiu': ['первый раз в жизни', 'for the first time in your life'],
  podwójnie: ['дважды', 'double'],
  pokrętło: ['ручка вентиля', 'the knob'],
  powiedziałem: ['я сказал', 'I said'],
  'pół godziny za wcześnie': ['на полчаса раньше', 'half an hour early'],
  'proszę jej nie kopać': ['пожалуйста, не пинайте его', 'please don’t kick it'],
  'przestał grzać': ['перестала греть', 'stopped heating'],
  'przestał tykać': ['перестал тикать', 'it stopped ticking'],
  'przestała drukować': ['перестал печатать', 'has stopped printing'],
  'przestała śpiewać': ['перестала петь', 'stopped singing'],
  'przestałam kichać': ['я перестала чихать', 'I stopped sneezing'],
  'przestałem spać': ['я перестал спать', 'I’ve stopped sleeping'],
  'przestało mnie pokazywać': ['перестало меня показывать', 'has stopped showing me'],
  'przestało się zamykać': ['перестало закрываться', 'won’t close any more'],
  'przestały grzać': ['перестали греть', 'stopped heating'],
  'rano powiedział': ['утром она сказала', 'this morning it said'],
  robią: ['делают', 'do'],
  rury: ['трубы', 'pipes'],
  siedzisz: ['сидишь', 'are you sitting'],
  'się spóźniłaś': ['ты опоздала', 'you were late'],
  'się ściemniać': ['темнеть', 'getting dark'],
  skrzypi: ['скрипит', 'is creaking'],
  skrzypieć: ['скрипеть', 'creaking'],
  słuchacze: ['слушатели', 'the listeners'],
  słyszycie: ['слышите', 'can you hear that'],
  słyszysz: ['слышишь', 'can you hear that'],
  'spokojna głowa': ['не волнуйтесь', 'don’t worry'],
  sprawdzić: ['проверить', 'check'],
  'stary fotel': ['старое кресло', 'an old armchair'],
  'strzyże profesora': ['он стрижёт профессора', 'he’s cutting the professor’s hair'],
  stuka: ['стучит', 'is knocking'],
  sucho: ['сухо', 'dry'],
  sufit: ['потолок', 'ceiling'],
  suszarek: ['фенов', 'hairdryers'],
  suszy: ['сушит', 'is drying'],
  szuflada: ['выдвижной ящик', 'a drawer'],
  'śpię tutaj': ['сплю здесь', 'I’m sleeping here'],
  śpiewała: ['пела', 'was singing'],
  światło: ['свет', 'light'],
  świeci: ['горит', 'is on'],
  'tak cicho': ['так тихо', 'so quiet'],
  'ten za pralką': ['тот, за стиральной машиной', 'the one behind the washing machine'],
  termostat: ['термостат', 'the thermostat'],
  'też przestała': ['тоже перестала', 'it’s stopped too'],
  'też tak myślałem': ['я тоже так думал', 'I thought so too'],
  'to ja wychodzę': ['тогда я ухожу', 'then I’m going out'],
  'to jak pan nas słucha': ['как же вы нас слушаете', 'how are you listening to us, then'],
  'to naprawi': ['это починит', 'will fix it'],
  'to proste': ['это просто', 'it’s simple'],
  'to ty jesteś': ['так это ты', 'so you’re'],
  'to u państwa': ['это у вас', 'is it at your place that'],
  'tu spać': ['тут спать', 'sleeping here'],
  'u profesora': ['у профессора', 'at the professor’s'],
  'ukłoniła się': ['поклонилась', 'took a bow'],
  'usterkę już zgłosiliśmy': ['о поломке мы уже сообщили', 'we’ve already reported the fault'],
  'w całym domu': ['во всём доме', 'all over the house'],
  'w kaloryferze': ['в батарее', 'in the radiator'],
  'w kuchni': ['на кухне', 'in the kitchen'],
  'w kurtce': ['в куртке', 'in my jacket'],
  'w mieszkaniu': ['в квартире', 'in the flat'],
  'w moim pokoju': ['в моей комнате', 'in my room'],
  'w mojej kuchni': ['у меня на кухне', 'in my kitchen'],
  'w ogóle nie świecą': ['совсем не горят', 'aren’t working at all'],
  'w ogóle nie zadzwonił': ['вообще не зазвонил', 'didn’t ring at all'],
  'w piwnicy': ['в подвале', 'in the cellar'],
  'w płaszczu': ['в пальто', 'in your coat'],
  'w pracy': ['на работе', 'at work'],
  'w telefonie': ['в телефоне', 'on the phone'],
  'w tym quizie': ['в этой викторине', 'in this quiz'],
  'wchodzimy przez okno': ['входим через окно', 'we get in through the window'],
  widzę: ['вижу', 'I can see'],
  wracajmy: ['давай вернёмся', 'let’s go back'],
  'wychodzi z domu': ['уходит из дома', 'is going out'],
  'wygrał pan': ['вы выиграли', 'you’ve won'],
  'wyszła na ulicę': ['она вышла на улицу', 'she went outside'],
  'wyszłam od znajomych': ['я вышла от знакомых', 'I left my friends’ place'],
  'z fotela': ['с кресла', 'from my armchair'],
  'z komputera siostry': ['с компьютера сестры', 'from my sister’s computer'],
  'za co': ['за что', 'what for'],
  'za dwa tygodnie': ['через две недели', 'in two weeks'],
  'za poduszką': ['за подушкой', 'behind your cushion'],
  'za to zaczął mówić': ['зато начала говорить', 'but it has started talking'],
  'za wcześnie': ['слишком рано', 'too early'],
  'zaczął mruczeć': ['начал мурлыкать', 'has started purring'],
  'zaczęła klaskać': ['начала хлопать', 'started clapping'],
  'zaczęła się krzywo zamykać': ['начал криво закрываться', 'has started closing crookedly'],
  'zaczęła świecić na czerwono': ['начал гореть красным', 'has started glowing red'],
  zaczęłam: ['я начала', 'I started'],
  'zaczęły grzać': ['начали греть', 'start heating'],
  zaczyna: ['начинает', 'starts'],
  zadzwonię: ['позвоню', 'I’ll ring'],
  'zadzwonił po ślusarza': ['вызвал слесаря', 'called a locksmith'],
  'zadzwoniłem po ślusarza': ['я вызвал слесаря', 'I called a locksmith'],
  'zadzwoń po dzejsona': ['вызови Джейсона', 'get Dzejson to come'],
  'zadzwoń po taksówkę': ['вызови такси', 'call a taxi'],
  'zaraz zamarznę': ['я сейчас замёрзну', 'I’m about to freeze'],
  zawory: ['вентили', 'valves'],
  zepsuł: ['сломался', 'broke'],
  'zepsuł mi się telefon': ['у меня сломался телефон', 'my phone has broken'],
  'zepsuło mi się radio': ['у меня сломалось радио', 'my radio has broken'],
  zgaduję: ['угадываю', 'I guess'],
  'zgłosić awarię': ['сообщить о поломке', 'to report a breakdown'],
  'zgłosić usterkę': ['сообщить о неисправности', 'to report a fault'],
  zgubiłam: ['я потеряла', 'I’ve lost'],
  'złota rączka': ['мастер на все руки', 'a handyman'],
  'złotą rączką': ['мастер на все руки', 'a handyman'],
  żarówka: ['лампочка', 'the bulb'],
};
