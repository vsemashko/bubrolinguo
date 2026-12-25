import type { Stage } from '../../concert/schema.ts';
import { fact, finale, lesson, missing, next, scene } from '../author.ts';

/**
 * The five episodes of „Dom i sąsiedzi”. The facts, the running jokes and who knows what are in
 * content/course/topic-02.md. A stage stands with the line that changes it.
 */

const flood: Stage = { at: 'flood', on: ['szarlotka'] };
export const pageSeventeen = lesson(
  't02u1l2',
  'story',
  'szarlotka',
  ['Страница семнадцать', 'Page seventeen'],
  [
    'Каролина ещё спит, а из-за стиральной машины льётся вода.',
    'Karolina is still asleep, and water is pouring out from behind the washing machine.',
  ],
  [
    scene(
      'Dlaczego Szarlotka dzwoni do Teodora?',
      {
        lines: [
          [
            'narrator',
            'Poniedziałek, szósta rano. Szarlotka chciała zrobić pranie, zanim wstaną sąsiedzi. Teraz po łazience pływa dywanik.',
            flood,
          ],
          [
            'narrator',
            'Szarlotka dzwoni do Teodora. Teodor siedzi już w pociągu i pije herbatę.',
            { ...flood, far: { at: 'train', on: ['teodor'] } },
          ],
          ['szarlotka', 'Teodorze! Odpadła jakaś rura i zza pralki leje się woda!'],
          [
            'teodor',
            'Spokojnie. Mamy na to instrukcję. Zielony segregator, strona siedemnasta. Leży na pralce.',
          ],
          ['szarlotka', 'Już nie leży! Właśnie przepłynął obok mnie!'],
        ],
      },
      ['Nie może znaleźć dywanika.', 'W łazience leje się woda.', 'Boi się, że Teodor zaśpi.'],
      1,
      ['Что случилось за стиральной машиной?', 'What has happened behind the washing machine?'],
      [
        'Zza pralki leje się woda: отвалилась труба. Коврик уже плавает, и папка тоже.',
        'Zza pralki leje się woda: a pipe has come off. The rug is afloat already, and so is the binder.',
      ]
    ),
    missing(
      [
        ['teodor', 'Nie szkodzi, znam tę stronę na pamięć. Punkt pierwszy. Zanim wyłączysz prąd…'],
        ['szarlotka', 'Wyłączyłam! Ojej, nic nie widzę!'],
      ],
      ['teodor', '…znajdź ___.'],
      ['szczotkę', 'dywanik', 'latarkę'],
      2,
      ['Что нужно, когда света нет?', 'What do you need when there’s no light?'],
      [
        'Zanim – прежде чем. Сначала фонарик, потом выключить ток, а Шарлотка сделала наоборот.',
        'Zanim means before. First the torch, then the power. Szarlotka did it the other way round.',
      ]
    ),
    scene(
      'Dlaczego woda jest już w kuchni?',
      {
        lines: [
          ['teodor', 'Punkt drugi. Zanim otworzysz drzwi…'],
          ['szarlotka', 'Otworzyłam! Wreszcie coś widać!'],
          ['teodor', '…połóż ręczniki na progu.'],
          ['narrator', 'Woda płynie do kuchni. Razem z dywanikiem.'],
        ],
      },
      [
        'Szarlotka za wcześnie otworzyła drzwi.',
        'Ręczniki na progu były za mokre.',
        'Teodor zapomniał zamknąć drzwi.',
      ],
      0,
      [
        'Что надо было сделать до того, как открыть дверь?',
        'What had to be done before opening the door?',
      ],
      [
        'Сначала полотенца, потом дверь. Но Шарлотка опять не дослушала.',
        'Towels first, then the door. But once again Szarlotka didn’t wait for the end of the sentence.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Do łazienki wchodzi zaspana Karolina. Staje po kostki w wodzie.',
          { at: 'flood', on: ['szarlotka', 'karolina'], far: { at: 'train', on: ['teodor'] } },
        ],
        ['karolina', 'Co tu się dzieje?!'],
        ['teodor', 'Karolino, spokojnie. Jesteśmy dopiero przy punkcie drugim.'],
      ],
      'karolina',
      [
        'Szarlotko, włącz pralkę, zanim wstanie słońce!',
        'Szarlotko, zakręć zawór za pralką, zanim zalejemy sąsiadów!',
        'Szarlotko, zrób herbatę, zanim Teodor wróci!',
      ],
      1,
      [
        'Что надо сделать в первую очередь, когда льётся вода?',
        'What’s the first thing to do when water is pouring out?',
      ],
      [
        'Zakręć zawór – перекрой вентиль. Самое важное надо говорить первым, а не девятым.',
        'Zakręć zawór: turn off the valve. The most important thing comes first, not ninth.',
      ]
    ),
    fact(
      'Karolina boi się, że woda zalała sąsiada.',
      [
        [
          'szarlotka',
          'Zakręciłam! Już nie leci!',
          { at: 'puddle', on: ['szarlotka', 'karolina'], far: { at: 'train', on: ['teodor'] } },
        ],
        ['teodor', 'Ale zawór jest dopiero w punkcie dziewiątym…'],
        [
          'narrator',
          'Pociąg wjeżdża do tunelu i Teodor znika. W domu robi się cicho.',
          { at: 'puddle', on: ['szarlotka', 'karolina'] },
        ],
        ['szarlotka', 'Tylko że pokrętło zostało mi w łapie. Co mam z nim zrobić?'],
        ['karolina', 'Nie teraz, Szarlotko! Ktoś puka. A pod nami mieszka pan Rudek!'],
      ],
      true,
      ['Кто живёт pod nami, под ними?', 'Who lives pod nami, below them?'],
      [
        'Вода течёт вниз, а pod nami mieszka pan Rudek. Zalać sąsiada – залить соседа.',
        'Water runs down, and pod nami mieszka pan Rudek. Zalać sąsiada: to flood a neighbour.',
      ]
    ),
    scene(
      'Co się stało w kuchni pana Rudka?',
      {
        lines: [
          [
            'narrator',
            'W drzwiach stoi pan Rudek, sąsiad z dołu. W jednej łapie ma kawę, a w drugiej otwarty parasol.',
            { at: 'puddle', on: ['szarlotka', 'karolina', 'rudek'] },
          ],
          ['rudek', 'Dzień dobry. W mojej kuchni pada.'],
        ],
      },
      ['Pan Rudek rozlał kawę.', 'Ktoś nie zamknął okna.', 'Z sufitu leci woda.'],
      2,
      ['Рудек живёт этажом ниже.', 'Rudek lives one floor below.'],
      [
        'W kuchni pada – так Рудек вежливо сообщает, что его залили. Поэтому и зонт.',
        'W kuchni pada is Rudek’s polite way of saying that he’s been flooded. Hence the umbrella.',
      ]
    ),
    finale(
      [
        ['szarlotka', 'Ojej, panie Rudku! Bardzo przepraszam! Już wycieram!'],
        ['narrator', 'Pan Rudek podaje Karolinie swoją kawę, wyjmuje mały zeszyt i coś zapisuje.'],
        ['karolina', 'Co pan tam pisze?'],
        [
          'rudek',
          'Nic takiego. Proszę się nie spieszyć. Zanim pani skończy, dopiję kawę. Na wszelki wypadek pod parasolem.',
        ],
      ],
      [
        ['zanim', 'прежде чем', 'before'],
        ['rura', 'труба', 'a pipe'],
        ['zawór', 'вентиль', 'a valve'],
        ['pokrętło', 'ручка вентиля', 'a handle on a valve'],
        ['na wszelki wypadek', 'на всякий случай', 'just in case'],
      ]
    ),
  ],
  { once: true }
);

const flat: Stage = { at: 'flat', on: ['karolina', 'szarlotka'] };
export const radiator = lesson(
  't02u2l2',
  'story',
  'karolina',
  ['Батарея заговорила', 'The radiator that talked'],
  [
    'В квартире холодно, зато батарея разговаривает.',
    'The flat is freezing, but at least the radiator talks.',
  ],
  [
    scene(
      'Jaki problem mają Karolina i Szarlotka?',
      {
        lines: [
          [
            'narrator',
            'Piątek wieczorem. Karolina i Szarlotka siedzą w domu w płaszczach. W mieszkaniu jest czternaście stopni.',
            flat,
          ],
          ['karolina', 'Kaloryfer przestał grzać we wtorek. Dziś jest piątek. Zaraz zamarznę!'],
          ['szarlotka', 'Za to zaczął mówić!'],
          ['karolina', 'Kto zaczął mówić?'],
          ['szarlotka', 'Kaloryfer! Rano powiedział: „Następny, proszę!”'],
        ],
      },
      ['Kaloryfer nie chce mówić.', 'Zgubiły ciepłe płaszcze.', 'W mieszkaniu jest zimno.'],
      2,
      ['Почему дома сидят в пальто?', 'Why are they sitting at home in their coats?'],
      [
        'Przestał grzać – перестал греть. Говорит батарея как раз прекрасно.',
        'Przestał grzać: it stopped heating. Talking is the one thing it does well.',
      ]
    ),
    missing(
      [
        ['karolina', 'Kaloryfery nie mówią. Dzwonię po fachowca!'],
        [
          'narrator',
          'Na dole wisi ogłoszenie: „Złota rączka. Naprawiam wszystko!” Karolina wybiera numer.',
        ],
      ],
      ['karolina', 'Dzień dobry, chciałabym ___ usterkę. Kaloryfer przestał grzać.'],
      ['zgłosić', 'zaprosić', 'pożyczyć'],
      0,
      [
        'Так говорят, когда звонят из-за поломки.',
        'This is what you say when you call about a fault.',
      ],
      [
        'Zgłosić usterkę – сообщить о неисправности. С этих слов начинают звонок мастеру.',
        'Zgłosić usterkę means to report a fault. It’s how you begin a call to a repairman.',
      ]
    ),
    scene(
      'Co znaczy „złota rączka”?',
      {
        lines: [
          [
            'narrator',
            'W telefonie odzywa się Dzejson. Ten sam głos mówi też w kaloryferze.',
            { ...flat, far: { at: 'dzejson', on: ['dzejson'] } },
          ],
          [
            'dzejson',
            'Następny, proszę! To znaczy: dzień dobry! Mam czas najwcześniej za dwa tygodnie.',
          ],
          ['karolina', 'Dzejson?! To ty jesteś złotą rączką? Przecież jesteś fryzjerem!'],
          ['dzejson', 'Rano włosy, wieczorem rury. Umiem naprawić wszystko! Kto, jak nie ja?'],
        ],
      },
      [
        'Ktoś, kto sprzedaje złoto.',
        'Ktoś, kto umie wszystko naprawić.',
        'Ktoś, kto robi piękne fryzury.',
      ],
      1,
      ['Чем Джейсон занят по вечерам?', 'What does Dzejson do in the evenings?'],
      [
        'Złota rączka, «золотая ручка» – мастер на все руки: umie naprawić wszystko.',
        'Złota rączka, a “golden hand”, is a handyman who can fix anything.',
      ]
    ),
    fact(
      'Dzejson myśli, że problem jest w piwnicy.',
      [
        [
          'narrator',
          'Dzejson mieszka za ścianą, a sąsiadki nie muszą czekać. Po minucie stoi już w pokoju i puka w kaloryfer.',
          { ...flat, on: ['karolina', 'szarlotka', 'dzejson'] },
        ],
        [
          'dzejson',
          'Kaloryfer jest w porządku. To na pewno piec w piwnicy. Albo ktoś zakręcił jakiś zawór.',
        ],
        ['szarlotka', 'Ja! Ten za pralką! A potem pokrętło…'],
        ['karolina', 'Nie teraz, Szarlotko! Zaraz zamarznę. Idziemy do piwnicy!'],
      ],
      true,
      ['Где стоит piec, котёл?', 'Where is the piec, the boiler?'],
      [
        'To na pewno piec w piwnicy: батарея в порядке, значит, дело в котле. А Шарлотку опять не дослушали.',
        'To na pewno piec w piwnicy: the radiator is fine, so it must be the boiler. And once again nobody let Szarlotka finish.',
      ]
    ),
    scene(
      'Dlaczego kaloryfery przestały grzać?',
      {
        lines: [
          [
            'narrator',
            'Karolina i Dzejson schodzą na dół. W fotelu obok pieca śpi pan Rudek.',
            { at: 'cellar', on: ['karolina', 'dzejson', 'rudek'] },
          ],
          ['karolina', 'Pan Rudek?! Co pan tu robi?'],
          [
            'rudek',
            'Śpię. W mojej kuchni od poniedziałku kapie z sufitu. A tu jest ciepło, sucho i cicho.',
          ],
          [
            'dzejson',
            'A co pan ma za poduszką? Termostat! Pan go grzeje, a on myśli, że w całym domu jest ciepło!',
          ],
        ],
      },
      [
        'Szarlotka zakręciła zły zawór.',
        'Pan Rudek spał przy termostacie.',
        'W piwnicy było za zimno.',
      ],
      1,
      [
        'Что думает термостат, когда к нему прижалась тёплая спина?',
        'What does a thermostat think with a warm back against it?',
      ],
      [
        'Термостату тепло от Рудека, вот он и решил, что топить не надо.',
        'Rudek keeps the thermostat warm, so it has decided that no heating is needed.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Pan Rudek zapisuje coś w zeszycie i wstaje. Po chwili z rury woła Szarlotka.',
          {
            at: 'cellar',
            on: ['karolina', 'dzejson', 'rudek'],
            far: { at: 'flat', on: ['szarlotka'] },
          },
        ],
        ['szarlotka', 'Kaloryfer zaczął grzać! I słyszę każde wasze słowo!'],
        ['rudek', 'Bardzo się cieszę. Ale w mojej kuchni dalej kapie.'],
      ],
      'dzejson',
      [
        'Spokojna głowa! Jestem fryzjerem, mam sześć suszarek. Zaraz wysuszymy sufit!',
        'Spokojna głowa! Kaloryfer jest zimny, więc sufit też będzie zimny!',
        'Spokojna głowa! W piwnicy nie ma kuchni, więc nic nie kapie!',
      ],
      0,
      [
        'Батареи греют, но у Рудека капает. Чем поможет парикмахер?',
        'The heating is back, but Rudek’s ceiling drips. How can a hairdresser help?',
      ],
      [
        'Капает с потолка, а у парикмахера шесть фенов. Батарея уже тёплая, и капает не в подвале.',
        'The ceiling is wet and a hairdresser has six hairdryers. The radiator is warm again by now.',
      ]
    ),
    finale(
      [
        ['narrator', 'Pan Rudek patrzy na swój fotel. Potem długo patrzy na Dzejsona.'],
        ['rudek', 'Sześć suszarek. A tu było tak cicho.'],
      ],
      [
        ['kaloryfer', 'батарея', 'a radiator'],
        ['piwnica', 'подвал', 'a cellar'],
        ['fachowiec', 'мастер', 'a repairman'],
        ['zgłosić usterkę', 'сообщить о неисправности', 'to report a fault'],
        ['przestać', 'перестать', 'to stop'],
      ]
    ),
  ],
  { once: true }
);

const night: Stage = { at: 'stairs', on: ['karolina', 'rudek'], dark: true };
export const twoInTheMorning = lesson(
  't02u3l2',
  'story',
  'rudek',
  ['Два часа ночи', 'Two in the morning'],
  [
    'Глубокая ночь, а соседи не спят. Кто начал?',
    'It’s the middle of the night, and the neighbours are wide awake. Who started it?',
  ],
  [
    scene(
      'Dlaczego pan Rudek nie śpi?',
      {
        lines: [
          [
            'narrator',
            'Druga w nocy. Pan Rudek puka do Karoliny. Zza drzwi słychać głośną muzykę.',
            night,
          ],
          ['karolina', 'Pan Rudek? O drugiej w nocy?'],
          ['rudek', 'Przepraszam, że przeszkadzam. U mnie słychać pani muzykę. Całą.'],
          ['karolina', 'Ojej! Dlaczego pan wcześniej nie zapukał?'],
          ['rudek', 'Pukałem. Łyżką w kaloryfer. Trzy razy. Co noc.'],
        ],
      },
      ['Przeszkadza mu muzyka.', 'Szuka swojej łyżki.', 'Zepsuł mu się kaloryfer.'],
      0,
      ['Что слышно у Рудека?', 'What can be heard at Rudek’s?'],
      [
        'U mnie słychać pani muzykę. И не часть, а всю: całą.',
        'U mnie słychać pani muzykę. And not just a part of it: całą.',
      ]
    ),
    missing(
      [['karolina', 'W kaloryfer? Nic nie słyszałam!']],
      ['rudek', 'No właśnie. Czy ___ pani trochę ściszyć muzykę?'],
      ['mogłabyś', 'mogłaby', 'mógłby'],
      1,
      ['Рудек обращается к Каролине на pani.', 'Rudek calls Karolina pani.'],
      [
        'Pani требует третьего лица женского рода: czy mogłaby pani. Mogłabyś – на «ты», mógłby – pan.',
        'Pani takes the third person feminine: czy mogłaby pani. Mogłabyś is for ty, mógłby for pan.',
      ]
    ),
    scene(
      'Dlaczego Bociana śpiewa w nocy?',
      {
        lines: [
          ['karolina', 'Chętnie, ale wtedy słychać Bocianę. Proszę posłuchać.'],
          ['narrator', 'Karolina ścisza muzykę. Teraz słychać śpiew.'],
          [
            'narrator',
            'Idą piętro wyżej. Drzwi otwiera Bociana. Śpiewa głośno i bardzo smutno.',
            { ...night, on: ['karolina', 'rudek', 'bociana'] },
          ],
          ['karolina', 'Bociano, mogłabyś śpiewać trochę ciszej?'],
          ['bociana', 'Kochana, ja nie śpiewam! Ja protestuję! Nade mną ktoś chodzi w butach!'],
        ],
      },
      ['Ma jutro ważny koncert.', 'Lubi muzykę Karoliny.', 'Ktoś nad nią głośno chodzi.'],
      2,
      ['Против чего она протестует?', 'What is she protesting against?'],
      [
        'Nade mną – надо мной. Кто-то ходит наверху в ботинках, и она поёт в знак протеста.',
        'Nade mną means above me. Somebody upstairs is walking about in shoes, so she sings in protest.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Idą jeszcze wyżej. Drzwi otwiera profesor. Jest w eleganckich butach.',
          { ...night, on: ['karolina', 'rudek', 'bociana', 'professor'] },
        ],
        [
          'professor',
          'Najmocniej państwa przepraszam! Od soboty co noc ktoś do mnie puka. Zawsze trzy razy.',
        ],
        ['karolina', 'I dlatego zakłada pan buty?'],
      ],
      'professor',
      [
        'Nie mogę przecież śpiewać w kapciach!',
        'Nie mogę przecież przyjąć gościa w kapciach!',
        'Nie mogę przecież spać w takiej ciszy!',
      ],
      1,
      ['Профессор думает, что к нему пришли.', 'The professor thinks he has a visitor.'],
      [
        'Стучат, значит, пришёл гость. А гостя в тапках не встречают: przyjąć gościa w kapciach.',
        'A knock means a guest, and you don’t receive a guest in slippers: przyjąć gościa w kapciach.',
      ]
    ),
    scene(
      'Od czego zaczął się cały hałas?',
      {
        lines: [
          ['professor', 'Moim zdaniem ten gość puka łyżką.'],
          ['narrator', 'Wszyscy powoli patrzą na pana Rudka. Pan Rudek patrzy w sufit.'],
          ['rudek', 'Ładny sufit.'],
          [
            'karolina',
            'Czyli pan puka, profesor chodzi, Bociana protestuje, a ja puszczam muzykę…',
          ],
          ['rudek', '…a ja pukam. Rozumiem.'],
        ],
      },
      [
        'Nie wiadomo. Każdy hałasuje, bo hałasuje ktoś inny.',
        'Od muzyki, bo Karolina ma gości.',
        'Od Bociany, bo śpiewa najgłośniej.',
      ],
      0,
      ['Пройди по кругу: кто кому мешает?', 'Go round the circle: who is disturbing whom?'],
      [
        'Круг замкнулся: стук, шаги, пение, музыка и снова стук. Начала у него нет.',
        'It’s a circle: the knocking, the steps, the singing, the music, and the knocking again.',
      ]
    ),
    fact(
      'Pan Rudek chce, żeby Bociana dalej śpiewała.',
      [
        ['professor', 'Proponuję tak: na trzy wszyscy przestajemy. Raz, dwa, trzy!'],
        ['narrator', 'W całym domu robi się cicho. Bardzo cicho. Mija pięć minut.'],
        ['bociana', 'Kochani, teraz jest za cicho. W ogóle nie zasnę.'],
        ['rudek', 'Pani Bociano… Czy mogłaby pani zaśpiewać kołysankę? Tylko cicho.'],
      ],
      true,
      ['Что такое kołysanka?', 'What is a kołysanka?'],
      [
        'Kołysanka – колыбельная. Рудек пришёл за тишиной, а уходит с песней. Но только тихой: tylko cicho.',
        'A kołysanka is a lullaby. Rudek came for silence and asks for a song. A quiet one, though: tylko cicho.',
      ]
    ),
    finale(
      [
        [
          'narrator',
          'Bociana śpiewa. Po minucie wszyscy śpią na schodach. Pan Rudek mruczy najgłośniej.',
        ],
      ],
      [
        ['słychać', 'слышно', 'can be heard'],
        ['ściszyć', 'сделать тише', 'to turn down'],
        ['pukać', 'стучать', 'to knock'],
        ['kapcie', 'тапки', 'slippers'],
        ['kołysanka', 'колыбельная', 'a lullaby'],
      ]
    ),
  ],
  { once: true }
);

const bathroom: Stage = { at: 'bathroom', on: ['karolina', 'szarlotka'] };
export const whoseTurn = lesson(
  't02u4l2',
  'story',
  'karolina',
  ['Чужая ванная', 'Someone else’s bathroom'],
  [
    'Убрать ванную обещали все. Кто же её уберёт?',
    'Everyone has promised to clean the bathroom. So who will?',
  ],
  [
    scene(
      'Kto według grafiku teraz sprząta?',
      {
        lines: [
          [
            'narrator',
            'Sobota w marcu. Karolina i Szarlotka stoją w łazience i patrzą na wielki bałagan.',
            bathroom,
          ],
          [
            'karolina',
            'Za godzinę przychodzi moja mama. Wie, że pralka nie działa. Ale nie wie, że mamy tu górę prania!',
          ],
          ['szarlotka', 'Właśnie, pralka! Chciałam ci powiedzieć, że…'],
          [
            'karolina',
            'Nie teraz, Szarlotko! Umawialiśmy się, że sprzątamy na zmianę. Czyja teraz kolej?',
          ],
          [
            'narrator',
            'Na ścianie wisi grafik Teodora. W styczniu sprząta Teodor, w lutym Karolina, a w marcu Szarlotka.',
          ],
        ],
      },
      ['Karolina.', 'Teodor.', 'Szarlotka.'],
      2,
      [
        'Какой сейчас месяц? Это было в первом предложении.',
        'Which month is it? The first sentence says so.',
      ],
      [
        'Сейчас март, а в марте убирает Шарлотка. Значит, её очередь: jej kolej.',
        'It’s March, and March is Szarlotka’s month. So it’s her turn: jej kolej.',
      ]
    ),
    scene(
      'Co znaczy „na zapas”?',
      {
        lines: [
          ['szarlotka', 'Ale ja już posprzątałam! Cztery razy w lutym! Na zapas!'],
          ['karolina', 'Łazienki nie można posprzątać na zapas!'],
          ['szarlotka', 'Dlaczego? Zupę można ugotować na zapas!'],
        ],
      },
      ['Wcześniej, niż trzeba.', 'Bardzo dokładnie.', 'W ostatniej chwili.'],
      0,
      ['Сейчас март. А когда она убирала?', 'It’s March now. When did she do the cleaning?'],
      [
        'Na zapas – впрок, заранее. С супом получается, с ванной нет.',
        'Na zapas means ahead of time, for later. It works with soup, but not with a bathroom.',
      ]
    ),
    missing(
      [['karolina', 'Łazienka to nie zupa. Weź mop, proszę.']],
      [
        'szarlotka',
        'Nie mogę, bo to już nie moja kolej! ___ się z Dzejsonem. Upiekłam mu ciasto, a on posprząta za mnie.',
      ],
      ['Pokłóciłam', 'Zamieniłam', 'Pożegnałam'],
      1,
      [
        'Шарлотка испекла пирог не просто так. Что она получит за него?',
        'Szarlotka didn’t bake that cake for nothing. What does she get for it?',
      ],
      [
        'Zamienić się z kimś – поменяться с кем-то. Теперь он уберёт za mnie, вместо меня.',
        'Zamienić się z kimś means to swap with somebody. Now he’ll clean za mnie, in my place.',
      ]
    ),
    next(
      [
        [
          'narrator',
          'Dzejson usłyszał swoje imię w kaloryferze. Już stoi w drzwiach.',
          { ...bathroom, on: ['karolina', 'szarlotka', 'dzejson'] },
        ],
        ['karolina', 'Dzejson, dobrze, że jesteś! Podobno dziś ty sprzątasz naszą łazienkę.'],
        [
          'dzejson',
          'Ja? Nie, ja zamieniłem się z Bocianą. Zrobiłem jej fryzurę, a ona posprząta za mnie.',
        ],
        ['karolina', 'Ale Bociana tu nie mieszka!'],
      ],
      'dzejson',
      ['Ja też śpiewam w operze.', 'Ja też mam dziś kolej.', 'Ja też nie.'],
      2,
      ['А сам Джейсон живёт в этой квартире?', 'And does Dzejson live in this flat himself?'],
      [
        'Ja też nie – «я тоже нет»: он тоже здесь не живёт. И всё-таки ванная досталась ему.',
        'Ja też nie means “neither do I”: he doesn’t live here either, and yet he got the bathroom.',
      ]
    ),
    scene(
      'Czego boi się Karolina?',
      {
        lines: [
          [
            'narrator',
            'Ktoś puka. W drzwiach stoi pan Rudek, właściciel mieszkania. Ma w łapie mop.',
            { ...bathroom, on: ['karolina', 'szarlotka', 'dzejson', 'rudek'] },
          ],
          [
            'rudek',
            'Dzień dobry. Podobno teraz moja kolej. Zamieniłem się z panią Bocianą. Ona nie śpiewa przez tydzień, a ja sprzątam za nią.',
          ],
          ['karolina', 'Panie Rudku, nie trzeba! Naprawdę! Sami posprzątamy!'],
          [
            'narrator',
            'Karolina szybko staje przed pralką. Pralka też należy do pana Rudka, a on jeszcze nie wie, że jest zepsuta.',
          ],
        ],
      },
      [
        'Że pan Rudek zobaczy zepsutą pralkę.',
        'Że pan Rudek nie umie sprzątać.',
        'Że Bociana znowu zacznie śpiewać.',
      ],
      0,
      [
        'Чья это стиральная машина и что с ней?',
        'Whose washing machine is it, and what’s wrong with it?',
      ],
      [
        'Машина принадлежит Рудеку: należy do pana Rudka. И о поломке он пока не знает.',
        'The machine is Rudek’s: należy do pana Rudka. And nobody has told him that it’s not working.',
      ]
    ),
    fact(
      'Pan Rudek dalej nie wie, że pralka jest zepsuta.',
      [
        ['rudek', 'Umowa to umowa. A dlaczego pranie leży na pralce, a nie w pralce?'],
        ['szarlotka', 'Bo zawór i pokrętło…'],
        ['karolina', 'Nie teraz, Szarlotko! Bo my… bardzo lubimy prać ręcznie!'],
        ['rudek', 'Aha. Zapiszę.'],
        [
          'narrator',
          'Pan Rudek pisze coś w małym zeszycie i idzie po wiadro. Wraca po godzinie, bez wiadra. Nikt jeszcze nie zaczął sprzątać.',
        ],
        ['rudek', 'Pani mama pomyliła piętro. Pije u mnie kawę i bardzo ciekawie opowiada.'],
      ],
      false,
      [
        'Что знает мама Каролины? Это было в самом начале.',
        'What does Karolina’s mother know? It was said at the beginning.',
      ],
      [
        'Мама знает, что машина сломана: Wie, że pralka nie działa. А за кофе она рассказывает всё.',
        'Her mother knows that the machine is broken: Wie, że pralka nie działa. And over a coffee she tells it all.',
      ]
    ),
    finale(
      [
        ['narrator', 'Karolina robi się czerwona jak skarpetka w pralce.'],
        ['rudek', 'Porozmawiamy jutro. O mojej pralce.'],
      ],
      [
        ['na zmianę', 'по очереди', 'taking turns'],
        ['czyja kolej?', 'чья очередь?', 'whose turn is it?'],
        ['zamienić się', 'поменяться', 'to swap'],
        ['na zapas', 'впрок', 'ahead of time'],
        ['podobno', 'говорят, вроде бы', 'apparently'],
      ]
    ),
  ],
  { once: true }
);

const quarrel: Stage = { at: 'bathroom', on: ['rudek', 'karolina', 'szarlotka'] };
export const notebook = lesson(
  't02u5l2',
  'story',
  'rudek',
  ['Тетрадь Рудека', 'Rudek’s notebook'],
  [
    'Стиральная машина молчит. Кто за неё заплатит?',
    'The washing machine is silent. Who’s going to pay for it?',
  ],
  [
    scene(
      'O co się spierają?',
      {
        lines: [
          [
            'narrator',
            'Niedziela. Pan Rudek, Karolina i Szarlotka stoją w łazience po kolana w białym praniu. Pralka pana Rudka milczy od miesiąca.',
            quarrel,
          ],
          ['karolina', 'Skoro pralka jest pana, to chyba pan powinien zapłacić za naprawę.'],
          [
            'rudek',
            'Skoro działała, zanim zalali państwo moją kuchnię, to chyba państwo powinni zapłacić.',
          ],
          ['szarlotka', 'Przepraszam, ale zawór…'],
          [
            'karolina',
            'Nie teraz, Szarlotko! W umowie jest napisane, że za naprawy płaci właściciel. Strona piąta.',
          ],
          ['rudek', 'A za szkody płacą lokatorzy. Strona szósta.'],
        ],
      },
      [
        'O to, kto powinien zrobić pranie.',
        'O to, kto powinien zapłacić za naprawę.',
        'O to, kto napisał tę umowę.',
      ],
      1,
      ['Какой глагол повторяют оба?', 'Which verb do they both repeat?'],
      [
        'Оба говорят zapłacić. Каролина ссылается на пятую страницу договора, а Рудек – на шестую.',
        'They both say zapłacić. She quotes page five of the contract, and he quotes page six.',
      ]
    ),
    missing(
      [
        [
          'narrator',
          'Oboje mają rację i nikt nie chce ustąpić. Pan Rudek wyjmuje mały zeszyt i coś zapisuje.',
        ],
      ],
      ['karolina', 'Panie Rudku, może jakoś się ___? Zapłacimy po połowie.'],
      ['wyprowadzimy', 'przesłyszymy', 'dogadamy'],
      2,
      ['Каролина ищет компромисс.', 'Karolina is looking for a compromise.'],
      [
        'Dogadać się – договориться, найти общий язык. Например, заплатить po połowie, пополам.',
        'Dogadać się means to come to an agreement. For instance, to pay po połowie, half each.',
      ]
    ),
    fact(
      'Karolina i pan Rudek wiedzą, co się zepsuło w pralce.',
      [
        ['rudek', 'Po połowie. Jedną połowę zapłaci pani, a drugą wezmę z pani kaucji.'],
        [
          'narrator',
          'Do łazienki zagląda profesor. Słyszał całą rozmowę przez kaloryfer.',
          { ...quarrel, on: ['rudek', 'karolina', 'szarlotka', 'professor'] },
        ],
        ['professor', 'Przepraszam, że przeszkadzam. A co właściwie się zepsuło?'],
        [
          'narrator',
          'Karolina patrzy na pana Rudka. Pan Rudek patrzy na Karolinę. Nikt nic nie mówi.',
        ],
      ],
      false,
      ['Что они ответили профессору?', 'What did they tell the professor?'],
      [
        'Nikt nic nie mówi: спорили о деньгах, а что сломалось, никто не проверил.',
        'Nikt nic nie mówi: they argued about money, but nobody had checked what was broken.',
      ]
    ),
    next(
      [
        ['professor', 'Pani Szarlotko, chciała pani coś powiedzieć. Proszę.'],
        [
          'szarlotka',
          'Nic się nie zepsuło! Rurę dawno przykręciłam! Tylko zawór jest zakręcony, a pokrętło mam w kieszeni!',
        ],
        ['karolina', 'Szarlotko! Dlaczego nic nie mówiłaś?!'],
      ],
      'szarlotka',
      [
        'Mówiłam! Przez cały miesiąc! A ty zawsze: „Nie teraz, Szarlotko!”',
        'Bo nie wiedziałam, gdzie jest to pokrętło!',
        'Bo pralka działa i wszyscy o tym wiedzą!',
      ],
      0,
      [
        'Вспомни, что Каролина отвечала ей каждый раз.',
        'Think of what Karolina told her every time.',
      ],
      [
        'Она пыталась рассказать целый месяц и каждый раз слышала Nie teraz. А ручка у неё в кармане.',
        'She tried for a whole month, and each time she was told Nie teraz. And the handle is in her pocket.',
      ]
    ),
    scene(
      'Czym był „śnieg” w łazience?',
      {
        lines: [
          ['professor', 'Ciekawy dom. Wszystko słychać, a nikt nie słucha.'],
          [
            'narrator',
            'Szarlotka wyjmuje z kieszeni pokrętło i odkręca zawór. Pralka zaczyna mruczeć jak pan Rudek po obiedzie.',
          ],
          [
            'karolina',
            'Działa! Nikt nie musi płacić! Tylko że pan przez cały miesiąc zapisywał w zeszycie nasze szkody…',
          ],
          [
            'rudek',
            'Jakie szkody? Zapisywałem pogodę. „Poniedziałek: w kuchni deszcz. Piątek: w piwnicy lato. Sobota: w łazience śnieg”.',
          ],
        ],
      },
      ['Zimną wodą.', 'Białym praniem.', 'Proszkiem do prania.'],
      1,
      ['По колено в чём стоит Рудек?', 'What is Rudek standing in up to his knees?'],
      [
        'Po kolana w białym praniu: белая гора белья. А ущерба в тетради не было вовсе.',
        'Po kolana w białym praniu: a white mountain of laundry. There was no damage in the notebook at all.',
      ]
    ),
    scene(
      'Co pan Rudek naprawdę chce powiedzieć?',
      {
        lines: [
          ['karolina', 'To znaczy, że odda nam pan kaucję?'],
          [
            'rudek',
            'Nie. Kaucję oddaje się, kiedy ktoś się wyprowadza. Skoro zostajecie, to po co wam kaucja? Bo zostajecie, prawda?',
          ],
          ['narrator', 'Karolina pierwszy raz w życiu nie wie, co powiedzieć.'],
        ],
      },
      ['Chce, żeby się wyprowadzili.', 'Kaucja była za mała.', 'Cieszy się, że zostają.'],
      2,
      ['Впервые он говорит не państwo, а wam.', 'For the first time he says wam, not państwo.'],
      [
        'Skoro zostajecie – раз вы остаётесь. Раньше он говорил państwo, а теперь просто wy, как своим.',
        'Skoro zostajecie: since you’re staying. No more państwo: Rudek is glad to have them.',
      ]
    ),
    finale(
      [
        ['szarlotka', 'Cicho! Coś kapie!'],
        [
          'narrator',
          'Pan Rudek patrzy na podłogę. Pod nią jest jego kuchnia. Powoli wyjmuje zeszyt.',
        ],
        ['rudek', 'Zapiszę. „Niedziela: słonecznie. W kuchni możliwe opady”.'],
      ],
      [
        ['skoro', 'раз, поскольку', 'since'],
        ['dogadać się', 'договориться', 'to come to an agreement'],
        ['po połowie', 'пополам', 'half each'],
        ['lokator', 'жилец', 'a tenant'],
        ['kaucja', 'залог', 'a deposit'],
      ]
    ),
  ],
  { once: true }
);
