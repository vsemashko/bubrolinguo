import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, meaning, scene, tiles, type Draft } from '../../author.ts';

const capital = (text: string) => text[0].toLocaleUpperCase('pl') + text.slice(1);

/**
 * Both halves of a sentence have their natural orders, and any two of them go together. In speech
 * „bo”, „więc” and „a” may be left out between them, and such a sentence is right too.
 */
const halves = (first: string[], second: string[]) =>
  first.flatMap((a) => second.map((b) => capital(a) + ', ' + b + '.'));
/** Two halves, and either of them may come first. */
const either = (first: string[], second: string[]) => [
  ...halves(first, second),
  ...halves(second, first),
];

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Zepsuł mi się: it broke by itself, and somebody is left without it
  [
    easier(
      meaning(
        'Dlaczego goście nie dostaną herbaty?',
        { lines: [['bociana', 'Kochani, zepsuł mi się czajnik! Może być szampan?']] },
        'zepsuł mi się',
        ['Czajnik nie działa.', 'Herbata się skończyła.', 'Goście wolą szampana.'],
        0,
        [
          'Шампанское – это утешение. А что случилось до него?',
          'The champagne is there to cheer them up. What went wrong first?',
        ],
        [
          'Zepsuł mi się – у меня сломался: хозяин чайника спрятан в коротком mi. Без чайника Бочана проживёт, без шампанского – не проверяла.',
          'Zepsuł mi się czajnik: my kettle has broken, and “my” is the little mi. Bociana can live without a kettle. Without champagne? She’s never tried.',
        ]
      )
    ),
    meaning(
      'Czyj prysznic nie działa?',
      {
        context:
          'Sąsiadowi zepsuł się prysznic, więc od tygodnia kąpie się u nas. Dziś przyszedł z gumową kaczką.',
      },
      'sąsiadowi zepsuł się',
      ['Nasz.', 'Sąsiada.', 'Nasz i sąsiada.'],
      1,
      ['Посмотри, где сосед теперь моется.', 'Look at where the neighbour washes these days.'],
      [
        'Sąsiadowi zepsuł się prysznic: хозяин сломанной вещи – в дательном падеже. Наш душ работает, но, судя по уточке, скоро станет общим.',
        'Sąsiadowi zepsuł się prysznic: the owner of the broken thing is in the dative. Ours still works. Judging by the duck, he’s here to stay.',
      ]
    ),
    harder(
      meaning(
        'Co się naprawdę stało z pilotem?',
        {
          lines: [
            ['szarlotka', 'Teodorze, zepsuł mi się pilot! Nikt go nawet nie dotknął!'],
            ['teodor', 'Nikt? To skąd na nim ślady zębów?'],
            ['szarlotka', 'Ojej. Może sam się ugryzł?'],
          ],
        },
        'zepsuł mi się',
        ['Teodor na nim usiadł.', 'Skończyły się baterie.', 'Szarlotka go pogryzła.'],
        2,
        [
          'Вспомни, кто такая Шарлотка. У неё, например, есть хвост.',
          'Remember who Szarlotka is. She’s got a tail, for one thing.',
        ],
        [
          'Zepsuł mi się pilot звучит невинно: он сломался, я ни при чём. Следы зубов говорят другое: pogryzłam pilota, «я погрызла пульт».',
          'Zepsuł mi się pilot sounds innocent: it broke, nothing to do with me. The tooth marks say otherwise: pogryzłam pilota, “I chewed it”.',
        ]
      )
    ),
  ],
  // 2. Zepsuła mi się: the verb agrees with the thing, the owner is in the dative
  [
    easier(
      tiles(
        [
          'У тебя сломалась клавиатура или ты кричишь?',
          'Is your keyboard broken, or are you shouting?',
        ],
        [
          'Zepsuła ci się klawiatura czy krzyczysz?',
          'Klawiatura ci się zepsuła czy krzyczysz?',
          'Klawiatura zepsuła ci się czy krzyczysz?',
          'Krzyczysz czy zepsuła ci się klawiatura?',
          'Krzyczysz czy klawiatura ci się zepsuła?',
          'Krzyczysz czy klawiatura zepsuła ci się?',
          'Krzyczysz czy ci się zepsuła klawiatura?',
          'Krzyczysz czy ci się klawiatura zepsuła?',
        ],
        'zepsuł klawiatury krzyczeć',
        [
          'Тебе пишут ОДНИМИ БОЛЬШИМИ БУКВАМИ. А «у тебя» здесь – всего две буквы.',
          'Somebody’s texting you IN CAPITALS. And “your” is just two letters here.',
        ],
        [
          'Zepsuła ci się klawiatura: «у тебя» – короткое ci, всегда перед się. А большие буквы в переписке и по-польски значат крик.',
          'Zepsuła ci się klawiatura: the owner is the little ci, “to you”, always before się. And CAPITALS mean shouting in Polish too.',
        ]
      )
    ),
    tiles(
      [
        'Я не знаю, с кем разговариваю, потому что у меня сломались очки.',
        'I don’t know who I’m talking to, because my glasses have broken.',
      ],
      [
        ...halves(
          ['nie wiem, z kim rozmawiam', 'z kim rozmawiam, nie wiem'],
          [
            'bo zepsuły mi się okulary',
            'bo okulary mi się zepsuły',
            'bo okulary zepsuły mi się',
            'bo mi się zepsuły okulary',
            'bo mi się okulary zepsuły',
          ]
        ),
        ...either(
          ['nie wiem, z kim rozmawiam'],
          ['zepsuły mi się okulary', 'okulary mi się zepsuły']
        ),
      ],
      'zepsuli okularów kogo',
      [
        'Очки и по-польски во множественном числе. Но это не мужчины.',
        'Glasses are plural in Polish too. But they aren’t men.',
      ],
      [
        'Вещи zepsuły się, а zepsuli – о людях: «они сломали». Пока очки в ремонте, здоровайся вежливо: вдруг это твой экзаменатор.',
        'Things zepsuły się. Zepsuli is for people: “they broke it”. Until your glasses are back, be polite to everyone: it might be your examiner.',
      ]
    ),
    harder(
      tiles(
        [
          'У фотографа посреди свадьбы сломался фотоаппарат, поэтому вторую половину нарисовал свидетель.',
          'The photographer’s camera broke halfway through the wedding, so the best man drew the second half.',
        ],
        [
          ...halves(
            [
              'fotografowi zepsuł się aparat w połowie wesela',
              'fotografowi zepsuł się w połowie wesela aparat',
              'fotografowi się zepsuł aparat w połowie wesela',
              'fotografowi się aparat zepsuł w połowie wesela',
              'fotografowi się w połowie wesela zepsuł aparat',
              'fotografowi aparat zepsuł się w połowie wesela',
              'fotografowi aparat się zepsuł w połowie wesela',
              'fotografowi aparat w połowie wesela się zepsuł',
              'fotografowi w połowie wesela zepsuł się aparat',
              'fotografowi w połowie wesela się zepsuł aparat',
              'fotografowi w połowie wesela aparat zepsuł się',
              'fotografowi w połowie wesela aparat się zepsuł',
              'w połowie wesela fotografowi zepsuł się aparat',
              'w połowie wesela fotografowi się zepsuł aparat',
              'w połowie wesela fotografowi się aparat zepsuł',
              'w połowie wesela fotografowi aparat zepsuł się',
              'w połowie wesela fotografowi aparat się zepsuł',
              'w połowie wesela zepsuł się fotografowi aparat',
              'w połowie wesela zepsuł się aparat fotografowi',
              'w połowie wesela aparat zepsuł się fotografowi',
              'w połowie wesela aparat się zepsuł fotografowi',
              'w połowie wesela aparat się fotografowi zepsuł',
              'w połowie wesela aparat fotografowi się zepsuł',
              'aparat zepsuł się fotografowi w połowie wesela',
              'aparat się zepsuł fotografowi w połowie wesela',
              'aparat się fotografowi zepsuł w połowie wesela',
              'aparat fotografowi zepsuł się w połowie wesela',
              'aparat fotografowi się zepsuł w połowie wesela',
              'aparat w połowie wesela zepsuł się fotografowi',
              'zepsuł się fotografowi aparat w połowie wesela',
              'zepsuł się aparat fotografowi w połowie wesela',
            ],
            [
              'więc drugą połowę narysował świadek',
              'więc świadek narysował drugą połowę',
              'więc drugą połowę świadek narysował',
              'więc świadek drugą połowę narysował',
              'więc narysował drugą połowę świadek',
              'drugą połowę narysował więc świadek',
              'drugą połowę narysował świadek',
              'świadek narysował drugą połowę',
            ]
          ),
          // The wedding may also stand in the second half.
          ...halves(
            [
              'fotografowi zepsuł się aparat w połowie',
              'fotografowi w połowie zepsuł się aparat',
              'w połowie fotografowi zepsuł się aparat',
              'w połowie zepsuł się fotografowi aparat',
            ],
            [
              'więc drugą połowę wesela narysował świadek',
              'więc świadek narysował drugą połowę wesela',
              'więc drugą połowę wesela świadek narysował',
              'drugą połowę wesela narysował więc świadek',
              'drugą połowę wesela narysował świadek',
              'świadek narysował drugą połowę wesela',
            ]
          ),
        ],
        'zepsuła połowa',
        [
          'Чей фотоаппарат? По-польски он сломался «фотографу».',
          'Whose camera? In Polish, it broke “to the photographer”.',
        ],
        [
          'Fotografowi zepsuł się aparat: хозяин сломанной вещи – в дательном падеже. Во второй половине альбома у невесты шесть пальцев.',
          'The owner of the broken thing goes into the dative: fotografowi. In the second half of the album, the bride has six fingers.',
        ]
      )
    ),
  ],
  // 3. Przestać: it was so, and now it is not
  [
    easier(
      meaning(
        'O co Karolina prosi Dzejsona?',
        {
          lines: [
            ['dzejson', 'Trzydzieści jeden, trzydzieści dwa…'],
            ['karolina', 'Przestań liczyć i podaj mi pierogi!'],
          ],
        },
        'przestań',
        ['Żeby liczył od nowa.', 'Żeby już nie liczył.', 'Żeby liczył po cichu.'],
        1,
        [
          'Сразу после «тридцать два» Каролина говорит, что делать со счётом.',
          'Listen to what Karolina says about the counting just after “thirty-two”.',
        ],
        [
          'Przestań liczyć значит «перестань считать». Вместо «тридцать три» Каролина ждёт тарелку вареников.',
          'Przestań liczyć means “stop counting”. Karolina would like a plate of dumplings before he gets to thirty-three.',
        ]
      )
    ),
    meaning(
      'Jak często autor chodzi teraz na zebrania?',
      {
        lines: [
          ['szarlotka', 'Byłeś na wczorajszym zebraniu?'],
          [
            'dzejson',
            'W marcu przestałem chodzić na zebrania. Wczoraj szef podziękował mi za aktywny udział.',
          ],
        ],
      },
      'przestałem',
      ['W ogóle nie chodzi.', 'Chodzi na każde.', 'Chodzi raz w miesiącu.'],
      0,
      [
        'Шеф благодарит, но верить лучше первому предложению.',
        'The boss says thank you, but trust the first sentence.',
      ],
      [
        'Przestałem chodzić: раньше ходил, а с марта ни разу. Похоже, шеф на этих собраниях тоже давно не появлялся.',
        'Przestałem chodzić: he used to go, and since March he hasn’t. It looks as if the boss hasn’t been there either.',
      ]
    ),
    harder(
      meaning(
        'Czego lekarz zabronił Bocianie na tydzień?',
        {
          lines: [
            ['karolina', 'Bociano, odwołujemy sobotni koncert?'],
            [
              'bociana',
              'Kochani, lekarz kazał mi przestać mówić. Na cały tydzień! O śpiewaniu nic nie wspomniał.',
            ],
          ],
        },
        'przestać',
        ['Tylko śpiewania.', 'Śpiewania i mówienia.', 'Tylko mówienia.'],
        2,
        [
          'Какой глагол Бочана ставит после przestać, когда передаёт слова врача?',
          'Which verb follows przestać when Bociana reports the doctor’s words?',
        ],
        [
          'Kazał mi przestać mówić значит «велел мне перестать говорить». Бочана подчёркивает, что врач даже не упомянул пение.',
          'Kazał mi przestać mówić means “he told me to stop talking”. Bociana points out that the doctor never mentioned singing.',
        ]
      )
    ),
  ],
  // 4. Przestać with an infinitive
  [
    easier(
      tiles(
        [
          'Дети перестали кричать. Проверь, что они делают!',
          'The kids have stopped shouting. Check what they’re doing!',
        ],
        [
          'Dzieci przestały krzyczeć. Sprawdź, co robią!',
          'Dzieci krzyczeć przestały. Sprawdź, co robią!',
          'Przestały krzyczeć dzieci. Sprawdź, co robią!',
          'Przestały dzieci krzyczeć. Sprawdź, co robią!',
          'Przestały krzyczeć. Sprawdź, co robią dzieci!',
          'Przestały krzyczeć. Sprawdź, co dzieci robią!',
          'Sprawdź, co robią! Dzieci przestały krzyczeć.',
          'Sprawdź, co dzieci robią! Przestały krzyczeć.',
        ],
        'przestali przestało krzyk',
        [
          'Тишина в детской – плохой знак. Dzieci – это какое «они»?',
          'Silence in the nursery is a bad sign. And which “they” are dzieci?',
        ],
        [
          'Dzieci przestały: о детях – форма на -ły, даже если это три мальчика. А если все трое вдруг замолчали, ищи фломастеры.',
          'Dzieci przestały, with -ły, even if they’re three little boys. And when all three go quiet, find out where the felt-tips are.',
        ]
      )
    ),
    tiles(
      [
        'Машина перестала стучать, как только я включила радио.',
        'The car stopped knocking as soon as I turned the radio on.',
      ],
      [
        ...either(
          [
            'samochód przestał stukać',
            'samochód stukać przestał',
            'przestał stukać samochód',
            'przestał samochód stukać',
          ],
          ['jak tylko włączyłam radio', 'jak tylko radio włączyłam']
        ),
        'Samochód, jak tylko włączyłam radio, przestał stukać.',
      ],
      'przestała stukanie włączyć',
      ['У машины в польском другой род.', 'After “stop”, English uses -ing. And Polish?'],
      [
        'Samochód przestał, а дальше инфинитив: stukać. Стук, конечно, остался, просто радио громче. Самый дешёвый ремонт в мире.',
        'After przestać comes an infinitive: przestał stukać. The knocking’s still there, just quieter than the radio. Cheapest repair ever.',
      ]
    ),
    harder(
      tiles(
        [
          'Когда я перестала ждать автобус и пошла пешком, приехали сразу три.',
          'When I stopped waiting for the bus and set off on foot, three came at once.',
        ],
        [
          ...either(
            [
              'kiedy przestałam czekać na autobus i poszłam pieszo',
              'kiedy przestałam na autobus czekać i poszłam pieszo',
              'kiedy przestałam czekać na autobus i pieszo poszłam',
              'kiedy poszłam pieszo i przestałam czekać na autobus',
            ],
            [
              'przyjechały trzy naraz',
              'trzy przyjechały naraz',
              'trzy naraz przyjechały',
              'przyjechały naraz trzy',
              'naraz przyjechały trzy',
              'naraz trzy przyjechały',
            ]
          ),
          'Przestałam czekać na autobus i kiedy poszłam pieszo, przyjechały trzy naraz.',
          'Przestałam czekać na autobus i kiedy poszłam pieszo, przyjechały naraz trzy.',
        ],
        'przestać autobusu przyjechali',
        [
          'Ждать – это czekać na. А какой падеж стоит после na?',
          'Waiting for something is czekać na. Which case comes after it?',
        ],
        [
          'Ждать автобус – czekać na autobus. Автобусы przyjechały, люди przyjechali. В расписании это называется «каждые десять минут».',
          'Waiting for a bus is czekać na autobus. Buses przyjechały, people przyjechali. The timetable calls this “every ten minutes”.',
        ]
      )
    ),
  ],
  // 5. Zacząć with an infinitive
  [
    easier(
      tiles(
        [
          'Завтра начну экономить, сегодня покупаю туфли.',
          'I’ll start saving tomorrow. Today I’m buying shoes.',
        ],
        either(
          [
            'jutro zacznę oszczędzać',
            'jutro oszczędzać zacznę',
            'zacznę oszczędzać jutro',
            'zacznę jutro oszczędzać',
            'oszczędzać zacznę jutro',
            'oszczędzać jutro zacznę',
          ],
          [
            'dziś kupuję buty',
            'dziś buty kupuję',
            'kupuję dziś buty',
            'kupuję buty dziś',
            'buty kupuję dziś',
            'buty dziś kupuję',
          ]
        ),
        'zaczęłam oszczędzić butów',
        [
          'Экономия – завтра, а туфли – прямо сейчас. Следи за временами.',
          'Saving is for tomorrow, shoes are for now. Mind the tenses.',
        ],
        [
          'Zacznę – «начну», а после zacząć всегда несовершенный вид: oszczędzać, не oszczędzić. Впрочем, туфли со скидкой – это почти экономия.',
          'Zacznę is “I’ll start”, and zacząć always takes the imperfective: oszczędzać, not oszczędzić. Besides, at half price, shoes are practically savings.',
        ]
      )
    ),
    tiles(
      [
        'Я начал говорить по-польски, а официантка ответила по-английски.',
        'I started speaking Polish, and the waitress answered in English.',
      ],
      halves(
        [
          'zacząłem mówić po polsku',
          'zacząłem po polsku mówić',
          'mówić zacząłem po polsku',
          'mówić po polsku zacząłem',
          'po polsku zacząłem mówić',
          'po polsku mówić zacząłem',
        ],
        [
          'a kelnerka odpowiedziała po angielsku',
          'a kelnerka po angielsku odpowiedziała',
          'a odpowiedziała kelnerka po angielsku',
          'a odpowiedziała po angielsku kelnerka',
          'a po angielsku odpowiedziała kelnerka',
          'a po angielsku kelnerka odpowiedziała',
          'kelnerka odpowiedziała po angielsku',
        ]
      ),
      'zacząć polski odpowiedział',
      [
        'Знакомая история? «По-польски» – это два слова.',
        'Sound familiar? “In Polish” is two words in Polish too.',
      ],
      [
        'Zacząłem говорит мужчина, zaczęłam – женщина. А секрет простой: отвечай по-польски и делай вид, что английского не знаешь.',
        'A man says zacząłem, a woman zaczęłam. The trick is to carry on in Polish and look as if you’ve never heard a word of English.',
      ]
    ),
    harder(
      tiles(
        [
          'Давай спрячемся на кухне, пока дядя не начал рассказывать об армии.',
          'Let’s hide in the kitchen before Uncle starts talking about the army.',
        ],
        either(
          ['schowajmy się w kuchni', 'w kuchni się schowajmy', 'w kuchni schowajmy się'],
          [
            'zanim wujek zacznie opowiadać o wojsku',
            'zanim wujek zacznie o wojsku opowiadać',
            'zanim wujek o wojsku zacznie opowiadać',
            'zanim zacznie wujek opowiadać o wojsku',
            'zanim zacznie wujek o wojsku opowiadać',
            'zanim zacznie opowiadać wujek o wojsku',
            'zanim zacznie opowiadać o wojsku wujek',
            'zanim zacznie o wojsku opowiadać wujek',
            'zanim o wojsku zacznie opowiadać wujek',
          ]
        ),
        'zaczął wojsko kuchnię',
        [
          'Вспомни zanim из прошлого раздела: «не» там не нужно.',
          'Remember zanim from the last unit? Uncle hasn’t started yet.',
        ],
        [
          'Zanim zacznie – «пока не начал», а буквально «прежде чем начнёт». Дядя служил один год, а рассказывает об этом уже тридцать.',
          'Zanim zacznie: before he starts, with a future form. Uncle was in the army for a year and has been talking about it for thirty.',
        ]
      )
    ),
  ],
  // 6. Zadzwonić po: to ring so that somebody comes
  [
    easier(
      meaning(
        'Co ma zrobić wnuk?',
        { context: 'Babcia do dziadka: „Telewizor mówi po chińsku! Zadzwoń po wnuka!”' },
        'zadzwoń po',
        ['Nauczyć się chińskiego.', 'Zadzwonić do Chin.', 'Przyjechać i pomóc.'],
        2,
        ['Телевизор сам себя обратно не переключит.', 'The telly won’t switch itself back.'],
        [
          'Zadzwonić po wnuka – чтобы внук приехал, zadzwonić do wnuka – чтобы поболтать. Дедушка, впрочем, уже понимает половину новостей.',
          'Zadzwonić po wnuka: so that he comes. Zadzwonić do wnuka: just for a chat. Grandpa, mind you, already follows half the news.',
        ]
      )
    ),
    meaning(
      'Co myśli mama?',
      { context: 'Mama pisze: „Bartek sam posprzątał swój pokój. Dzwonię po lekarza!”' },
      'dzwonię po',
      ['Bartek jest chory.', 'Bartek zasłużył na prezent.', 'Bartek chce być lekarzem.'],
      0,
      ['Зачем вызывают врача?', 'Why do people call a doctor out?'],
      [
        'Dzwonię po lekarza – вызываю врача. Если подросток сам берётся за пылесос, это тревожный симптом.',
        'Dzwonię po lekarza: I’m calling a doctor out. A teenager who reaches for the vacuum cleaner by himself is a worrying case.',
      ]
    ),
    harder(
      meaning(
        'Co się stało u Szarlotki?',
        {
          listen:
            'Zapowiadają burzę, więc na wszelki wypadek zadzwoniłam po straż pożarną, po karetkę i po pizzę.',
          actor: 'szarlotka',
        },
        'zadzwoniłam po',
        ['Burza zniszczyła jej dach.', 'Na razie nic złego.', 'Pizza jej zaszkodziła.'],
        1,
        ['Гроза уже прошла или её только обещают?', 'Has the storm hit yet?'],
        [
          'Zapowiadają burzę – грозу пока только обещают. Zadzwonić po годится для всех, кто должен приехать, от пожарных до пиццы.',
          'Zapowiadają burzę: a storm’s only been forecast. Zadzwonić po works for anything that has to turn up, from the fire brigade to a pizza.',
        ]
      )
    ),
  ],
  // 7. Zadzwonić po with the accusative
  [
    easier(
      tiles(
        [
          'Вызвать подъёмный кран или сам встанешь?',
          'Shall I call a crane, or will you get up by yourself?',
        ],
        [
          'Zadzwonić po dźwig czy sam wstaniesz?',
          'Zadzwonić po dźwig czy wstaniesz sam?',
          'Po dźwig zadzwonić czy sam wstaniesz?',
          'Po dźwig zadzwonić czy wstaniesz sam?',
          'Sam wstaniesz czy zadzwonić po dźwig?',
          'Sam wstaniesz czy po dźwig zadzwonić?',
          'Wstaniesz sam czy zadzwonić po dźwig?',
          'Wstaniesz sam czy po dźwig zadzwonić?',
        ],
        'dźwigu dźwigiem samo',
        [
          '«Вызвать?» – и по-польски хватит инфинитива.',
          'No need for “shall I”: a bare infinitive will do.',
        ],
        [
          'Zadzwonić? – так коротко предлагают: «позвонить?». Po dźwig – чтобы кран приехал. Но запах блинов обойдётся дешевле.',
          'Zadzwonić? on its own is “shall I call?”. Po dźwig, because the crane has to come. The smell of pancakes works out cheaper, though.',
        ]
      )
    ),
    tiles(
      [
        'Я вызвала слесаря, а пришёл мой первый муж. С ключом.',
        'I called a locksmith, and my first husband turned up. With a key.',
      ],
      [
        ...halves(
          ['zadzwoniłam po ślusarza', 'po ślusarza zadzwoniłam'],
          [
            'a przyszedł mój pierwszy mąż. Z kluczem',
            'a mój pierwszy mąż przyszedł. Z kluczem',
            'a przyszedł z kluczem mój pierwszy mąż',
            'a z kluczem przyszedł mój pierwszy mąż',
            'a mój pierwszy mąż z kluczem przyszedł',
            'przyszedł mój pierwszy mąż. Z kluczem',
            'przyszedł z kluczem mój pierwszy mąż',
          ]
        ),
        ...halves(
          [
            'przyszedł mój pierwszy mąż z kluczem',
            'przyszedł z kluczem mój pierwszy mąż',
            'mój pierwszy mąż przyszedł z kluczem',
          ],
          ['a zadzwoniłam po ślusarza']
        ),
      ],
      'ślusarzowi przyszła klucza',
      [
        'Слесарь нужен у двери, а не на линии. Какой падеж после po?',
        'You want the locksmith at your door, not on the line. Which case follows po?',
      ],
      [
        'Zadzwonić po kogo? – po ślusarza, а ślusarzowi по-польски не звонят. Замок, кстати, давно пора было сменить.',
        'Zadzwonić po takes the accusative: po ślusarza. It really is time to change that lock, by the way.',
      ]
    ),
    harder(
      tiles(
        [
          'Вызовите кого-нибудь, кто умеет читать инструкции, потому что у стола пять ножек.',
          'Call in somebody who can read instructions, because the table’s got five legs.',
        ],
        [
          ...halves(
            [
              'zadzwońcie po kogoś, kto umie czytać instrukcje',
              'zadzwońcie po kogoś, kto umie instrukcje czytać',
              'zadzwońcie po kogoś, kto instrukcje umie czytać',
            ],
            [
              'bo stół ma pięć nóg',
              'bo stół pięć nóg ma',
              'bo pięć nóg ma stół',
              'stół ma pięć nóg',
            ]
          ),
          'Stół ma pięć nóg, zadzwońcie po kogoś, kto umie czytać instrukcje.',
          'Stół ma pięć nóg, zadzwońcie po kogoś, kto umie instrukcje czytać.',
        ],
        'ktoś nogi instrukcji',
        [
          '«Кого-нибудь, кто»: два слова рядом, а падежи у них разные.',
          '“Somebody who”: two words side by side, in two different cases.',
        ],
        [
          'Zadzwońcie po kogo? – po kogoś. А читает он сам, поэтому kto umie. Пятая ножка, скорее всего, от стула.',
          'You call po kogoś, in the accusative, but he does the reading himself, so kto umie. The fifth leg is probably off a chair.',
        ]
      )
    ),
  ],
  // 8. Zaczęła, zaczęły, zaczęło: who or what has started
  [
    easier(
      gap(
        'Kawa ___ działać. Dzień dobry wszystkim!',
        ['zaczął', 'zaczęła', 'zaczęło'],
        1,
        ['Кофе – он. А kawa?', 'Look at the ending: is kawa a he, a she or an it?'],
        [
          'Kawa – «она», поэтому zaczęła. Działać говорят о приборах, о таблетках и, слава богу, о кофе.',
          'Kawa is feminine, so zaczęła. Działać is “to work”, said of machines, pills and, thank goodness, coffee.',
        ]
      )
    ),
    gap(
      'Babcia i ciocia ___ się żegnać godzinę temu i dalej stoją w drzwiach.',
      ['zaczęły', 'zaczęli', 'zaczęła'],
      0,
      [
        'Дядя уже час сидит в машине. Кто стоит в дверях?',
        'Uncle’s been sitting in the car for an hour. So who’s in the doorway?',
      ],
      [
        'Две женщины – zaczęły. Вернётся дядя, и будет zaczęli: хватит одного мужчины. Но закончить прощание он не поможет.',
        'Two women: zaczęły. With Uncle back, it’d be zaczęli: one man changes the form. He can’t make a Polish goodbye any shorter, though.',
      ]
    ),
    harder(
      gap(
        'Kiedy kelner zapytał, kto płaci, pięć osób ___ szukać czegoś pod stołem.',
        ['zaczęły', 'zaczęli', 'zaczęło'],
        2,
        [
          'До четырёх всё просто. А какая форма нужна начиная с пяти?',
          'Up to four, Polish verbs behave. And from five on?',
        ],
        [
          'С пяти начинается средний род: pięć osób zaczęło, но dwie osoby zaczęły. Заплатил тот, кто первым поднял голову.',
          'From five up, the verb turns neuter: pięć osób zaczęło, but dwie osoby zaczęły. The first one to look up paid for everybody.',
        ]
      )
    ),
  ],
  // 9. Zgłosić: to tell those who should put it right
  [
    easier(
      meaning(
        'Po co córka pisze do taty?',
        {
          context: 'Wiadomość od córki: „Tato, chcę zgłosić usterkę. Lodówka jest pusta!”',
        },
        'zgłosić usterkę',
        [
          'Żeby zaprosić go na obiad.',
          'Żeby podziękować za zakupy.',
          'Żeby powiedzieć o problemie.',
        ],
        2,
        [
          'Пустой холодильник и очень официальный тон.',
          'An empty fridge and a very official tone.',
        ],
        [
          'Zgłosić usterkę – сообщить о неисправности: так пишут в сервис или хозяину квартиры. Сервис «Папа» ответил, что магазин за углом.',
          'Zgłosić usterkę is to report a fault, for example to a landlord. The Dad helpline replied that the shop’s just round the corner.',
        ]
      )
    ),
    meaning(
      'Czy ekspres już działa?',
      {
        context:
          'Zgłosiłam usterkę ekspresu do kawy. Serwis przyjechał jeszcze tego samego dnia i powiesił na nim kartkę: „Nie działa”.',
      },
      'zgłosiłam usterkę',
      ['Tak, od tego samego dnia.', 'Nie, ale ma teraz kartkę.', 'Nie, bo nikt nie przyjechał.'],
      1,
      ['Всё решает то, что написано на листке.', 'It all comes down to what the note says.'],
      [
        'Zgłosiłam usterkę – я сообщила о неисправности. Мастера приехали в тот же день, но вместо кофе появилась бумажка.',
        'Zgłosiłam usterkę: I reported a fault. They came the very same day, and all we got out of it was a note. No coffee.',
      ]
    ),
    harder(
      meaning(
        'Co zaskoczyło pasażerów?',
        {
          context:
            'Pasażerowie zgłosili usterkę: pociąg odjechał punktualnie, a oni jeszcze jedli zupę w bufecie.',
        },
        'zgłosili usterkę',
        ['Pociąg ruszył o czasie.', 'Pociąg się zepsuł.', 'W bufecie nie było zupy.'],
        0,
        [
          'На что они рассчитывали, когда заказывали суп?',
          'What were they counting on when they ordered the soup?',
        ],
        [
          'Zgłosić usterkę – сообщить о неисправности. Поезд ушёл вовремя – явная поломка: обычно они успевали съесть и второе.',
          'Zgłosić usterkę is to report a fault. The train left on time, so clearly it was broken. Usually there’s time for a main course too.',
        ]
      )
    ),
  ],
  // 10. All of it together: something has stopped, something else has started
  [
    easier(
      scene(
        'O której teraz ćwiczy Dzejson?',
        {
          lines: [
            ['dzejson', 'Panie Rudku, przestałem ćwiczyć o szóstej rano!'],
            ['rudek', 'Wiem. Zaczął pan o piątej.'],
          ],
        },
        ['O piątej.', 'O szóstej.', 'Już nie ćwiczy.'],
        0,
        [
          'Джейсон называет одно время, Рудек – другое.',
          'Dzejson mentions one time, and Rudek another.',
        ],
        [
          'Przestałem o szóstej, zaczął pan o piątej: тренировка не исчезла, а переехала на час раньше. Рудеку хватило бы и первой половины.',
          'Przestałem o szóstej, zaczął pan o piątej: same training, an hour earlier. Rudek would have been happy with the first half.',
        ]
      )
    ),
    scene(
      'Co się stało, kiedy w wagonie zrobiło się zimno?',
      {
        context:
          'W wagonie przestało działać ogrzewanie i pasażerowie zaczęli ze sobą rozmawiać. Dwie osoby już się zaręczyły.',
      },
      [
        'Pasażerowie zmienili wagon.',
        'Pasażerowie się poznali.',
        'Pasażerowie przestali rozmawiać.',
      ],
      1,
      [
        'Пока было тепло, все смотрели в телефоны.',
        'While it was warm, everyone just stared at their phones.',
      ],
      [
        'Przestało działać, zaczęli rozmawiać: одно закончилось, другое началось. Ещё час без отопления, и будет свадьба.',
        'Przestało działać, zaczęli rozmawiać: one thing stopped, another began. One more hour without heating, and there’ll be a wedding.',
      ]
    ),
    harder(
      scene(
        'Gdzie jest teraz profesor?',
        {
          listen:
            'Dzień dobry, trochę się spóźnię. Winda stanęła, więc zadzwoniliśmy po pomoc i zaczęliśmy grać w brydża. Właśnie przestałem przegrywać.',
          actor: 'professor',
        },
        ['W klubie brydżowym.', 'W gabinecie lekarza.', 'W zepsutej windzie.'],
        2,
        ['Почему профессор опаздывает?', 'Why is he going to be late?'],
        [
          'Winda stanęła, zadzwoniliśmy po pomoc: лифт застрял, помощь ещё едет. Но раз профессор перестал проигрывать, спешить некуда.',
          'Winda stanęła, zadzwoniliśmy po pomoc: the lift’s stuck and help is on its way. But now that he’s stopped losing, there’s no hurry.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'a oni jeszcze jedli': ['а они ещё ели', 'and they were still eating'],
  'aktywny udział': ['активное участие', 'active participation'],
  burzę: ['грозу', 'a storm'],
  byłeś: ['ты был', 'were you there'],
  'chodzi teraz na zebrania': ['ходит теперь на собрания', 'goes to meetings now'],
  'chodzić na zebrania': ['ходить на собрания', 'going to meetings'],
  'co się naprawdę stało': ['что на самом деле случилось', 'what really happened'],
  córka: ['дочь', 'daughter'],
  czajnik: ['чайник', 'the kettle'],
  czegoś: ['что-то', 'something'],
  często: ['часто', 'often'],
  czyj: ['чей', 'whose'],
  'do dziadka': ['дедушке', 'to Grandpa'],
  'do taty': ['папе', 'to her dad'],
  dostaną: ['получат', 'will get'],
  dotknął: ['дотронулся', 'touched'],
  'dwie osoby': ['два человека', 'two people'],
  'dzień dobry wszystkim': ['всем доброе утро', 'good morning, everyone'],
  'dzwonię po lekarza': ['вызываю врача', 'I’m calling a doctor'],
  ekspres: ['кофемашина', 'the coffee machine'],
  'ekspresu do kawy': ['кофемашины', 'the coffee machine'],
  herbaty: ['чая', 'tea'],
  'jeszcze tego samego dnia': ['в тот же день', 'the very same day'],
  kartkę: ['листок, записку', 'a note'],
  kazał: ['велел', 'told'],
  'kąpie się': ['моется', 'has been washing'],
  kelner: ['официант', 'the waiter'],
  'kto płaci': ['кто платит', 'who’s paying'],
  lekarza: ['врача', 'a doctor'],
  liczyć: ['считать', 'to count'],
  'lodówka jest pusta': ['холодильник пустой', 'the fridge is empty'],
  'mówi po chińsku': ['говорит по-китайски', 'is speaking Chinese'],
  'na cały tydzień': ['на целую неделю', 'for a whole week'],
  'na nim': ['на нём', 'on it'],
  'o śpiewaniu': ['о пении', 'about singing'],
  odwołujemy: ['отменяем', 'are we cancelling'],
  ogrzewanie: ['отопление', 'the heating'],
  pasażerowie: ['пассажиры', 'the passengers'],
  pasażerów: ['пассажиров', 'the passengers'],
  pierogi: ['вареники', 'pierogi, Polish dumplings'],
  'po karetkę': ['скорую', 'an ambulance'],
  'po pizzę': ['пиццу', 'a pizza'],
  'pod stołem': ['под столом', 'under the table'],
  'podaj mi': ['передай мне', 'pass me'],
  podziękował: ['поблагодарил', 'thanked'],
  powiesił: ['повесил', 'hung'],
  prysznic: ['душ', 'a shower'],
  'przestać mówić': ['перестать говорить', 'to stop talking'],
  'przestałem chodzić na zebrania': [
    'я перестал ходить на собрания',
    'I stopped going to meetings',
  ],
  'przestałem ćwiczyć': ['я перестал тренироваться', 'I’ve stopped working out'],
  'przestałem przegrywać': ['я перестал проигрывать', 'I’ve stopped losing'],
  'przestało działać': ['перестало работать', 'stopped working'],
  'przestań liczyć': ['перестань считать', 'stop counting'],
  przyjechał: ['приехал', 'came, arrived'],
  'przyszedł z gumową kaczką': ['пришёл с резиновой уточкой', 'came with a rubber duck'],
  'sam posprzątał swój pokój': ['сам убрал свою комнату', 'tidied his room by himself'],
  'sam się ugryzł': ['сам себя укусил', 'bit itself'],
  'sąsiadowi zepsuł się prysznic': ['у соседа сломался душ', 'the neighbour’s shower has broken'],
  serwis: ['сервис, мастера', 'the service team'],
  'się spóźnię': ['опоздаю', 'I’ll be late'],
  'się zaręczyły': ['обручились', 'have got engaged'],
  'się żegnać': ['прощаться', 'to say goodbye'],
  'sobotni koncert': ['субботний концерт', 'Saturday’s concert'],
  stanęła: ['остановилась, застряла', 'has stopped, is stuck'],
  stoją: ['стоят', 'are standing'],
  'straż pożarną': ['пожарных', 'the fire brigade'],
  szampan: ['шампанское', 'champagne'],
  szukać: ['искать', 'to look for'],
  'ślady zębów': ['следы зубов', 'tooth marks'],
  tato: ['папа (обращение)', 'Dad'],
  'u szarlotki': ['у Шарлотки', 'at Szarlotka’s'],
  'w brydża': ['в бридж', 'bridge (the card game)'],
  'w bufecie': ['в буфете', 'in the snack bar'],
  'w drzwiach': ['в дверях', 'in the doorway'],
  'w marcu': ['в марте', 'in March'],
  'w wagonie': ['в вагоне', 'in the carriage'],
  'wiadomość od córki': ['сообщение от дочери', 'a message from his daughter'],
  wnuka: ['внука', 'the grandson'],
  wspomniał: ['упомянул', 'mentioned'],
  'z pilotem': ['с пультом', 'to the remote'],
  'zaczął pan': ['вы начали', 'you’ve started'],
  'zaczęli ze sobą rozmawiać': [
    'начали разговаривать друг с другом',
    'started talking to each other',
  ],
  'zaczęliśmy grać': ['мы начали играть', 'we started playing'],
  'zadzwoniliśmy po pomoc': ['мы вызвали помощь', 'we called for help'],
  'zadzwoniłam po straż pożarną': ['я вызвала пожарных', 'I’ve called the fire brigade'],
  'zadzwoń po wnuka': ['вызови внука', 'get our grandson to come'],
  zapowiadają: ['обещают (о погоде)', 'they’re forecasting'],
  zapytał: ['спросил', 'asked'],
  zaskoczyło: ['удивило', 'surprised'],
  'zepsuł mi się czajnik': ['у меня сломался чайник', 'my kettle has broken'],
  'zepsuł mi się pilot': ['у меня сломался пульт', 'my remote has broken'],
  'zgłosili usterkę': ['сообщили о неисправности', 'reported a fault'],
  'zgłosiłam usterkę ekspresu do kawy': [
    'я сообщила, что сломалась кофемашина',
    'I reported a fault with the coffee machine',
  ],
  'zrobiło się zimno': ['стало холодно', 'it got cold'],
};
