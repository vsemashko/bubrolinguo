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
      'Dlaczego Szarlotka nie woła Karoliny?',
      {
        lines: [
          [
            'narrator',
            'Poniedziałek, szósta rano. Szarlotka chciała zrobić pranie, zanim wstaną sąsiedzi. Teraz po łazience pływa dywanik.',
            flood,
          ],
          [
            'narrator',
            'Szarlotka dzwoni do Teodora, który siedzi już w pociągu i pije herbatę.',
            { ...flood, far: { at: 'train', on: ['teodor'] } },
          ],
          [
            'szarlotka',
            'Teodorze, ratunku! Ja tylko włączyłam pralkę i nagle odpadła jakaś rura! Zza pralki leje się woda, a ja nie wiem, co robić! Karoliny nie wołam, bo jeszcze śpi i nie chcę jej budzić!',
          ],
          [
            'teodor',
            'Spokojnie, mamy na to instrukcję, którą napisałem zaraz po przeprowadzce. Zielony segregator, strona siedemnasta. Leży tam, gdzie zawsze, czyli na pralce.',
          ],
          ['szarlotka', 'Już nie leży! Właśnie przepłynął obok mnie!'],
        ],
      },
      ['Karolina jest już w pracy.', 'Chce, żeby się wyspała.', 'Karolina nie zna instrukcji.'],
      1,
      ['Что Каролина делает в шесть утра?', 'What is Karolina doing at six in the morning?'],
      [
        'Nie chcę jej budzić – не хочу её будить. Поэтому Шарлотка звонит Теодору, хотя он уже в поезде.',
        'Nie chcę jej budzić: I don’t want to wake her. So she rings Teodor, although he’s already on a train.',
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
          [
            'teodor',
            '…połóż ręczniki na progu. W przeciwnym razie woda popłynie do kuchni, a kuchnia to już zupełnie inna strona.',
          ],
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
        'W przeciwnym razie – иначе. Сначала полотенца, потом дверь, но Шарлотка опять не дослушала.',
        'W przeciwnym razie means otherwise. Towels first, then the door, but once again Szarlotka didn’t wait for the end of the sentence.',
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
        [
          'teodor',
          'Karolino, spokojnie. Jesteśmy dopiero przy punkcie drugim, ale wszystko idzie zgodnie z planem.',
        ],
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
    scene(
      'Dlaczego zawór jest dopiero w punkcie dziewiątym?',
      {
        lines: [
          [
            'szarlotka',
            'Zakręciłam! Już nie leci!',
            { at: 'puddle', on: ['szarlotka', 'karolina'], far: { at: 'train', on: ['teodor'] } },
          ],
          [
            'teodor',
            'Ale zawór jest dopiero w punkcie dziewiątym! Gdyby był w pierwszym, nikt nie przeczytałby pozostałych ośmiu, a ja pisałem je przez cały weekend. Dlatego najważniejsze rzeczy umieszczam zawsze na końcu.',
          ],
          [
            'narrator',
            'Pociąg wjeżdża do tunelu i Teodor znika. W domu robi się cicho.',
            { at: 'puddle', on: ['szarlotka', 'karolina'] },
          ],
          ['szarlotka', 'Tylko że pokrętło zostało mi w łapie. Co mam z nim zrobić?'],
          ['karolina', 'Nie teraz, Szarlotko! Ktoś puka. A pod nami mieszka pan Rudek!'],
        ],
      },
      [
        'Teodor przypomniał sobie o nim za późno.',
        'Zdaniem Teodora zawór nie jest ważny.',
        'Teodor chce, żeby czytano całą stronę.',
      ],
      2,
      [
        'Что было бы, если бы вентиль стоял в первом пункте?',
        'What would happen if the valve came first?',
      ],
      [
        'Gdyby był w pierwszym, nikt nie przeczytałby pozostałych: будь он в первом, остальные никто бы не прочитал. Теодор прячет главное нарочно.',
        'Gdyby był w pierwszym, nikt nie przeczytałby pozostałych: if it came first, nobody would read the others. Teodor hides the main thing on purpose.',
      ]
    ),
    fact(
      'Karolina żałuje, że nikt jej nie obudził.',
      [
        [
          'narrator',
          'W drzwiach stoi pan Rudek, sąsiad z dołu. W jednej łapie ma kawę, a w drugiej otwarty parasol.',
          { at: 'puddle', on: ['szarlotka', 'karolina', 'rudek'] },
        ],
        ['rudek', 'Dzień dobry. W mojej kuchni pada. Sprawdziłem, na dworze jest sucho.'],
        [
          'karolina',
          'Bardzo pana przepraszam! Gdyby ktoś mnie obudził, zakręciłabym wodę, zanim spadłaby na pana pierwsza kropla. Niestety w tym domu najpierw czyta się instrukcję.',
        ],
      ],
      true,
      [
        'Что сделала бы Каролина, если бы её разбудили?',
        'What would Karolina have done if somebody had woken her?',
      ],
      [
        'Gdyby ktoś mnie obudził, zakręciłabym wodę: она бы сразу перекрыла воду. Но её не разбудили, и теперь у Рудека капает с потолка.',
        'Gdyby ktoś mnie obudził, zakręciłabym wodę: she’d have turned the water off at once. Nobody woke her, and now it’s dripping from Rudek’s ceiling.',
      ],
      true
    ),
    finale(
      [
        [
          'narrator',
          'Karolina i Szarlotka wycierają podłogę. Pan Rudek odstawia kawę, wyjmuje mały zeszyt i coś zapisuje.',
        ],
        ['karolina', 'Co pan tam pisze?'],
        [
          'rudek',
          'Nic takiego. Proszę się nie spieszyć. Zanim panie skończą, dopiję kawę. Na wszelki wypadek pod parasolem.',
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
      'Jak Szarlotka patrzy na tę sytuację?',
      {
        lines: [
          [
            'narrator',
            'Piątek wieczorem. Karolina i Szarlotka siedzą w domu w płaszczach, bo w mieszkaniu jest czternaście stopni.',
            flat,
          ],
          [
            'karolina',
            'Kaloryfer przestał grzać we wtorek, a dziś jest piątek! Śpię w czapce, jem w rękawiczkach, a herbata, którą zrobiłam pięć minut temu, jest już zimna. Zaraz zamarznę!',
          ],
          ['szarlotka', 'Za to kaloryfer zaczął mówić! Dziś rano powiedział: „Następny, proszę!”'],
        ],
      },
      ['Boi się zepsutego kaloryfera.', 'Jest zła na Karolinę.', 'Widzi w niej coś dobrego.'],
      2,
      [
        'Сравни, что говорит о батарее Каролина, а что – Шарлотка.',
        'Compare what Karolina says about the radiator and what Szarlotka says.',
      ],
      [
        'Za to – зато. Батарея не греет, зато разговаривает: Шарлотка и тут нашла хорошую сторону.',
        'Za to means “but at least”. The radiator doesn’t heat, but at least it talks: Szarlotka looks on the bright side.',
      ]
    ),
    missing(
      [
        ['karolina', 'Kaloryfery nie mówią. Dzwonię po fachowca!'],
        [
          'narrator',
          'Na dole wisi ogłoszenie: „Złota rączka. Naprawiam wszystko, nawet to, co jeszcze działa!” Karolina wybiera numer.',
        ],
      ],
      [
        'karolina',
        'Dzień dobry, chciałabym ___ usterkę. Kaloryfer przestał grzać, a mamy środek zimy!',
      ],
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
      'Jak Dzejson tłumaczy, że ma dwa zawody?',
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
          [
            'dzejson',
            'Rano włosy, wieczorem rury! To prawie ten sam zawód: i tu, i tu najważniejsza jest ciepła woda, a klient, który czeka za długo, robi się nerwowy. Umiem naprawić wszystko! Kto, jak nie ja?',
          ],
        ],
      },
      [
        'Jego zdaniem są do siebie podobne.',
        'Fryzjer zarabia jego zdaniem za mało.',
        'Fryzjerem jest tylko dla przyjemności.',
      ],
      0,
      [
        'Что общего у волос и труб, если верить Джейсону?',
        'What do hair and pipes have in common, according to Dzejson?',
      ],
      [
        'Prawie ten sam zawód – почти та же профессия. А złota rączka, «золотая ручка» – мастер на все руки.',
        'Prawie ten sam zawód: almost the same job. And a złota rączka, a “golden hand”, is a handyman who can fix anything.',
      ]
    ),
    fact(
      'Dzejson jest pewien, że nikt nie zakręcił zaworu.',
      [
        [
          'narrator',
          'Dzejson mieszka za ścianą, a sąsiadki nie muszą czekać. Po minucie stoi już w pokoju i puka w kaloryfer.',
          { ...flat, on: ['karolina', 'szarlotka', 'dzejson'] },
        ],
        [
          'dzejson',
          'Kaloryfer jest w porządku. Jeżeli zimno jest w całym domu, to na pewno coś się stało z piecem w piwnicy. Chyba że ktoś zakręcił jakiś zawór.',
        ],
        ['szarlotka', 'Ja! Ten za pralką! A potem pokrętło…'],
        ['karolina', 'Nie teraz, Szarlotko! Zaraz zamarznę. Idziemy do piwnicy!'],
      ],
      false,
      [
        'Что добавляет Джейсон после слов chyba że?',
        'What does Dzejson add after the words chyba że?',
      ],
      [
        'Chyba że ktoś zakręcił zawór – «разве что кто-то перекрыл вентиль». Джейсон это допускает, но Шарлотку опять не дослушали.',
        'Chyba że means unless. Dzejson thinks it’s possible, but once again nobody let Szarlotka finish.',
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
            'Śpię. W poniedziałek w mojej kuchni zaczęło kapać z sufitu i do dziś nie przestało. Tu natomiast jest ciepło, sucho i cicho, dlatego przyniosłem sobie fotel.',
          ],
          [
            'dzejson',
            'A co pan ma za poduszką? Termostat, od którego zależy ogrzewanie całego domu! Pan go grzeje, a on myśli, że wszędzie jest ciepło, i wyłącza piec!',
          ],
        ],
      },
      [
        'Szarlotka zakręciła zły zawór.',
        'Ciepły termostat wyłączył piec.',
        'Pan Rudek zepsuł stary piec.',
      ],
      1,
      [
        'Что думает термостат, когда к нему прижалась тёплая спина?',
        'What does a thermostat think with a warm back against it?',
      ],
      [
        'Рудек греет термостат, тот решает, что тепло везде, и выключает котёл. Сам котёл в порядке.',
        'Rudek keeps the thermostat warm, so it decides that the whole house is warm and switches the boiler off. The boiler itself is fine.',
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
        [
          'rudek',
          'Bardzo się cieszę. W mojej kuchni jednak dalej kapie, a fotel, w którym wreszcie się wyspałem, muszę teraz zanieść na górę.',
        ],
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
          [
            'rudek',
            'Przepraszam, że przeszkadzam. U mnie słychać pani muzykę. Całą. Co gorsza, refren, którego nigdy nie chciałem poznać, znam już na pamięć i nucę go, zamiast spać.',
          ],
          ['karolina', 'Ojej! Dlaczego pan wcześniej nie zapukał?'],
          ['rudek', 'Pukałem. Łyżką w kaloryfer. Trzy razy. Co noc.'],
        ],
      },
      ['Przeszkadza mu muzyka.', 'Szuka swojej łyżki.', 'Uczy się piosenki.'],
      0,
      ['Что слышно у Рудека?', 'What can be heard at Rudek’s?'],
      [
        'U mnie słychać pani muzykę. И не часть, а всю: całą. Припев он выучил поневоле.',
        'U mnie słychać pani muzykę. And not just a part of it: całą. He never wanted to know the chorus by heart.',
      ]
    ),
    missing(
      [['karolina', 'W kaloryfer? Nic nie słyszałam, bo muzyka była za głośna!']],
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
      'Kiedy Bociana przestałaby śpiewać?',
      {
        lines: [
          [
            'karolina',
            'Chętnie, ale puszczam muzykę tylko dlatego, że bez niej słychać Bocianę. Od kilku dni śpiewa po nocach tak smutno, że nie mogę przy tym zasnąć. Proszę posłuchać.',
          ],
          [
            'narrator',
            'Karolina ścisza muzykę i teraz słychać śpiew. Idą piętro wyżej. Drzwi otwiera Bociana, która śpiewa głośno i bardzo smutno.',
            { ...night, on: ['karolina', 'rudek', 'bociana'] },
          ],
          ['karolina', 'Bociano, mogłabyś śpiewać trochę ciszej?'],
          [
            'bociana',
            'Kochana, ja nie śpiewam! Ja protestuję! Od soboty co noc ktoś chodzi nade mną w butach, które stukają jak końskie kopyta! Gdyby chodził w kapciach, spałabym jak dziecko!',
          ],
        ],
      },
      [
        'Gdyby pan Rudek poprosił o bis.',
        'Gdyby Karolina wyłączyła muzykę.',
        'Gdyby sąsiad z góry zdjął buty.',
      ],
      2,
      ['Против чего она протестует?', 'What is she protesting against?'],
      [
        'Gdyby chodził w kapciach, spałabym: ходи он в тапках, она бы спала. Nade mną – надо мной, то есть мешают шаги сверху.',
        'Gdyby chodził w kapciach, spałabym: if he wore slippers, she’d be asleep. Nade mną means above me, so it’s the steps upstairs.',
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
          'Najmocniej państwa przepraszam! Od soboty co noc ktoś do mnie puka, zawsze trzy razy. Wstaję, otwieram, a na schodach nie ma nikogo. Chodzę więc po pokoju i czekam, aż ten nieśmiały gość wróci.',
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
          [
            'professor',
            'Moim zdaniem ten gość puka łyżką, i to w coś metalowego. Do drzwi puka się zupełnie inaczej.',
          ],
          ['narrator', 'Wszyscy powoli patrzą na pana Rudka. Pan Rudek patrzy w sufit.'],
          ['rudek', 'Ładny sufit.'],
          [
            'karolina',
            'Czyli profesor chodzi dlatego, że pan puka, Bociana protestuje dlatego, że profesor chodzi, a ja puszczam muzykę, żeby nie słyszeć Bociany…',
          ],
          ['rudek', '…a ja pukam, bo słyszę pani muzykę. Rozumiem.'],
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
      'Pan Rudek jest wreszcie zadowolony z ciszy.',
      [
        [
          'professor',
          'Proponuję, żebyśmy wszyscy przestali jednocześnie. Jeżeli przestanie tylko jedna osoba, reszta będzie hałasować dalej i jutro znów spotkamy się na schodach. A więc na trzy. Raz, dwa, trzy!',
        ],
        ['narrator', 'W całym domu robi się cicho. Bardzo cicho. Mija pięć minut.'],
        ['bociana', 'Kochani, teraz jest za cicho. W ogóle nie zasnę.'],
        [
          'rudek',
          'Pani Bociano… Cisza, na którą tak długo czekałem, jest jakaś pusta. Czy mogłaby pani zaśpiewać kołysankę? Tylko cicho.',
        ],
      ],
      false,
      [
        'Какой оказалась тишина, которой он так ждал?',
        'He’s been waiting for this silence. What does he think of it now?',
      ],
      [
        'Jakaś pusta – какая-то пустая. Рудек пришёл за тишиной, а просит kołysankę, колыбельную. Правда, тихую: tylko cicho.',
        'Jakaś pusta: somehow empty. Rudek came for silence and asks for a kołysanka, a lullaby. A quiet one, though: tylko cicho.',
      ],
      true
    ),
    finale(
      [
        [
          'narrator',
          'Bociana śpiewa. Po minucie wszyscy śpią na schodach, mimo że jest tam zimno i twardo. Pan Rudek mruczy najgłośniej.',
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
            'Za godzinę przychodzi moja mama, która zauważa każdy okruszek! Wie, że pralka nie działa, bo sama jej o tym powiedziałam. Nie wie jednak, że przez ten miesiąc urosła nam tu góra prania, wyższa ode mnie!',
          ],
          ['szarlotka', 'Właśnie, pralka! Chciałam ci powiedzieć, że…'],
          [
            'karolina',
            'Nie teraz, Szarlotko! Umawialiśmy się, że sprzątamy na zmianę. Czyja teraz kolej?',
          ],
          [
            'narrator',
            'Na ścianie wisi grafik, który ułożył Teodor. W styczniu sprząta on sam, w lutym Karolina, a w marcu Szarlotka.',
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
      'Po co Szarlotka sprzątała w lutym?',
      {
        lines: [
          [
            'szarlotka',
            'Ale ja już posprzątałam! Cztery razy w lutym, chociaż to był twój miesiąc! Zrobiłam to na zapas, żeby w marcu mieć spokój!',
          ],
          [
            'karolina',
            'Łazienki nie można posprzątać na zapas! Kurz, który spadnie jutro, dzisiaj jeszcze nie istnieje.',
          ],
          [
            'szarlotka',
            'Dlaczego? Zupę można ugotować na zapas, mimo że głodna będę dopiero jutro!',
          ],
        ],
      },
      [
        'Żeby mieć wolny marzec.',
        'Żeby zrobić miejsce na zupę.',
        'Żeby Karolina posprzątała jutro.',
      ],
      0,
      [
        'Сейчас март. Зачем было убирать заранее?',
        'It’s March now. What was the point of doing it early?',
      ],
      [
        'Na zapas – впрок, заранее: żeby w marcu mieć spokój. С супом получается, с ванной нет.',
        'Na zapas means ahead of time: żeby w marcu mieć spokój, to be left in peace in March. It works with soup, but not with a bathroom.',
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
          'Ja? Nie, spokojna głowa, wszystko załatwione! Mam dziś za dużo klientów, więc zamieniłem się z Bocianą. Zrobiłem jej fryzurę, nad którą pracowałem trzy godziny, a ona posprząta za mnie.',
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
            'Dzień dobry. Podobno teraz moja kolej. Zamieniłem się z panią Bocianą: ona nie śpiewa przez tydzień, a ja sprzątam za nią. Gdyby obiecała miesiąc, umyłbym też okna.',
          ],
          ['karolina', 'Panie Rudku, nie trzeba! Naprawdę! Sami posprzątamy!'],
          [
            'narrator',
            'Karolina szybko staje przed pralką, która też należy do pana Rudka. Nikt mu jeszcze nie powiedział, że od miesiąca nie działa.',
          ],
        ],
      },
      [
        'Że pan Rudek odkryje prawdę o pralce.',
        'Że pan Rudek nie umie myć okien.',
        'Że Bociana znowu zacznie śpiewać.',
      ],
      0,
      [
        'Чья это стиральная машина и что с ней?',
        'Whose washing machine is it, and what’s wrong with it?',
      ],
      [
        'Машина принадлежит Рудеку: należy do pana Rudka. А что она молчит уже месяц, ему никто не сказал.',
        'The machine is Rudek’s: należy do pana Rudka. And nobody has told him that it hasn’t worked for a month.',
      ]
    ),
    fact(
      'Pan Rudek dalej nie wie, że pralka nie działa.',
      [
        ['rudek', 'Umowa to umowa. A dlaczego pranie leży na pralce, a nie w pralce?'],
        ['szarlotka', 'Bo zawór i pokrętło…'],
        [
          'karolina',
          'Nie teraz, Szarlotko! Bo my… bardzo lubimy prać ręcznie! To uspokaja, a poza tym pralka tylko hałasowałaby panu nad głową. Robimy to właściwie dla pana!',
        ],
        ['rudek', 'Aha. Zapiszę.'],
        [
          'narrator',
          'Pan Rudek pisze coś w małym zeszycie i idzie po wiadro. Wraca po godzinie, bez wiadra. Nikt jeszcze nie zaczął sprzątać.',
        ],
        [
          'rudek',
          'Pani mama pomyliła piętro. Pije u mnie kawę i bardzo ciekawie opowiada, zwłaszcza o rzeczach, o których państwo nie wspominali.',
        ],
      ],
      false,
      [
        'Кто теперь пьёт кофе у Рудека и что она знает?',
        'Who’s having coffee at Rudek’s now, and what does she know?',
      ],
      [
        'Мама знает, что машина не работает, и рассказывает то, о чём Каролина промолчала: o których państwo nie wspominali.',
        'Karolina’s mother knows about the machine, and she’s telling him all that Karolina left out: o których państwo nie wspominali.',
      ]
    ),
    finale(
      [
        ['narrator', 'Karolina robi się czerwona jak burak.'],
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
      'Dlaczego pan Rudek nie chce płacić?',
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
            'Skoro działała, zanim zalali państwo moją kuchnię, to chyba państwo powinni zapłacić. Gdyby w lutym nikt jej nie ruszał, prałaby do dziś, a ja miałbym suchy sufit.',
          ],
          ['szarlotka', 'Przepraszam, ale zawór…'],
          [
            'karolina',
            'Nie teraz, Szarlotko! W umowie, którą podpisaliśmy w styczniu, jest wyraźnie napisane, że za wszystkie naprawy płaci właściciel. Strona piąta. Proszę sprawdzić, jeżeli mi pan nie wierzy.',
          ],
          ['rudek', 'Wierzę. Natomiast za szkody płacą lokatorzy. Strona szósta.'],
        ],
      },
      [
        'Twierdzi, że umowa już nie obowiązuje.',
        'Jego zdaniem winni są lokatorzy.',
        'Mówi, że pralka nie należy do niego.',
      ],
      1,
      [
        'До какого события машина, по словам Рудека, работала?',
        'Until when did the machine work, according to Rudek?',
      ],
      [
        'Gdyby nikt jej nie ruszał, prałaby do dziś: не трогай её никто, она бы до сих пор стирала. А за ущерб, szkody, платят жильцы.',
        'Gdyby nikt jej nie ruszał, prałaby do dziś: if nobody had touched it, it would still be washing. And tenants pay for szkody, damage.',
      ]
    ),
    missing(
      [
        [
          'narrator',
          'Oboje mają rację i nikt nie chce ustąpić. Pan Rudek wyjmuje mały zeszyt i coś zapisuje.',
        ],
      ],
      [
        'karolina',
        'Panie Rudku, może jakoś się ___? Zapłacimy po połowie. Nikt nie będzie wtedy zadowolony, czyli będzie sprawiedliwie.',
      ],
      ['wyprowadzimy', 'przesłyszymy', 'dogadamy'],
      2,
      ['Каролина ищет компромисс.', 'Karolina is looking for a compromise.'],
      [
        'Dogadać się – договориться, найти общий язык. Например, заплатить po połowie, пополам.',
        'Dogadać się means to come to an agreement. For instance, to pay po połowie, half each.',
      ]
    ),
    fact(
      'Profesor mówi, kto powinien zapłacić za naprawę.',
      [
        ['rudek', 'Po połowie. Jedną połowę zapłaci pani, a drugą wezmę z pani kaucji.'],
        [
          'narrator',
          'Do łazienki zagląda profesor, który słyszał całą rozmowę przez kaloryfer.',
          { ...quarrel, on: ['rudek', 'karolina', 'szarlotka', 'professor'] },
        ],
        [
          'professor',
          'Przepraszam, że przeszkadzam. Zanim państwo ustalą, kto powinien zapłacić, chciałbym zapytać o coś, o czym od godziny nikt nawet nie wspomniał. Co właściwie się zepsuło?',
        ],
        [
          'narrator',
          'Karolina patrzy na pana Rudka. Pan Rudek patrzy na Karolinę. Nikt nic nie mówi, bo nikt tego nie sprawdził.',
        ],
      ],
      false,
      ['На чьей стороне профессор?', 'Whose side is the professor on?'],
      [
        'Профессор никого не поддержал: он спросил только, что сломалось. А этого, оказывается, никто не проверил.',
        'The professor doesn’t take sides. He only asks what’s broken, and it turns out that nobody has checked.',
      ]
    ),
    next(
      [
        ['professor', 'Pani Szarlotko, zdaje się, że od dawna chce pani coś powiedzieć. Proszę.'],
        [
          'szarlotka',
          'Nic się nie zepsuło! Rurę, która wtedy odpadła, przykręciłam jeszcze tego samego dnia! Pralka nie działa tylko dlatego, że zawór jest zakręcony i nie płynie do niej woda! A pokrętło noszę w kieszeni, bo do dziś nikt mi nie powiedział, co mam z nim zrobić!',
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
            'Działa! Nikt nie musi płacić! Powinnam była wysłuchać cię już w lutym, Szarlotko. Ale pan, panie Rudku, przez cały miesiąc zapisywał w zeszycie nasze szkody, więc rachunek i tak dostaniemy…',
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
            'Nie. Kaucję oddaje się, kiedy ktoś się wyprowadza, a bez was byłoby tu sucho, cicho i trochę nudno. Skoro zostajecie, to po co wam kaucja? Bo zostajecie, prawda?',
          ],
          ['narrator', 'Karolina pierwszy raz w życiu nie wie, co powiedzieć.'],
        ],
      },
      ['Że powinni się wyprowadzić.', 'Że kaucja była za mała.', 'Że polubił swoich lokatorów.'],
      2,
      ['Впервые он говорит не państwo, а wam.', 'For the first time he says wam, not państwo.'],
      [
        'Bez was byłoby trochę nudno – «без вас было бы скучновато». Раньше он говорил państwo, а теперь просто wy, как своим.',
        'Bez was byłoby trochę nudno: it would be a bit boring without you. No more państwo: Rudek is glad to have them.',
      ]
    ),
    finale(
      [
        ['szarlotka', 'Cicho! Coś kapie!'],
        [
          'narrator',
          'Pan Rudek patrzy na podłogę, pod którą jest jego kuchnia. Powoli wyjmuje zeszyt.',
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
