import type { Words } from '../../../concert/words.ts';
import { easier, gap, harder, scene, tiles, type Draft } from '../../author.ts';

/** Ten rows, one for every place of the lesson: an easier, a similar and a harder exercise. */
export const variants: Draft[][] = [
  // 1. Zanim: before somebody else does something
  [
    easier(
      tiles(
        ['Спрячь гитару, пока папа её не нашёл!', 'Hide the guitar before Dad finds it!'],
        [
          'Schowaj gitarę, zanim tata ją znajdzie!',
          'Schowaj gitarę, zanim ją tata znajdzie!',
          'Schowaj gitarę, zanim znajdzie ją tata!',
          'Schowaj gitarę, zanim ją znajdzie tata!',
          'Schowaj gitarę, zanim tata znajdzie ją!',
          'Zanim tata ją znajdzie, schowaj gitarę!',
          'Zanim ją tata znajdzie, schowaj gitarę!',
          'Zanim znajdzie ją tata, schowaj gitarę!',
          'Zanim ją znajdzie tata, schowaj gitarę!',
          'Gitarę schowaj, zanim tata ją znajdzie!',
          'Gitarę schowaj, zanim ją tata znajdzie!',
          'Gitarę schowaj, zanim znajdzie ją tata!',
          'Gitarę schowaj, zanim ją znajdzie tata!',
          'Zanim tata znajdzie gitarę, schowaj ją!',
          'Zanim tata gitarę znajdzie, schowaj ją!',
          'Zanim gitarę znajdzie tata, schowaj ją!',
          'Zanim znajdzie gitarę tata, schowaj ją!',
          'Schowaj ją, zanim tata znajdzie gitarę!',
        ],
        'nie jej znajduje',
        [
          'Папа её найдёт, он всегда находит. Нужно ли здесь «не»?',
          'Dad only has to find it once.',
        ],
        [
          '«Пока папа не нашёл» – zanim tata znajdzie: без nie и в будущем. Папа знает всего одну песню, зато в ней двадцать куплетов.',
          'Zanim tata znajdzie is in the future, though English says “finds”. Dad only knows one song, but it has twenty verses.',
        ]
      )
    ),
    tiles(
      [
        'Исправь этот слайд, пока никто не заметил, что Краков стоит на море.',
        'Fix this slide before anyone notices that Kraków is on the coast.',
      ],
      [
        'Popraw ten slajd, zanim ktoś zauważy, że Kraków leży nad morzem.',
        'Popraw ten slajd, zanim ktoś zauważy, że nad morzem leży Kraków.',
        'Popraw ten slajd, zanim ktoś zauważy, że Kraków nad morzem leży.',
        'Ten slajd popraw, zanim ktoś zauważy, że Kraków leży nad morzem.',
        'Zanim ktoś zauważy, że Kraków leży nad morzem, popraw ten slajd.',
        'Zanim ktoś zauważy, że nad morzem leży Kraków, popraw ten slajd.',
        'Zanim ktoś zauważy, że Kraków nad morzem leży, popraw ten slajd.',
      ],
      'nikt morze zauważa',
      [
        'Если ошибку увидят, то кто: кто-то или никто?',
        'In Polish, cities like to lie down by the sea.',
      ],
      [
        'Zanim ktoś zauważy: без nikt и без nie. Города по-польски не стоят, а лежат: Kraków leży nad Wisłą. До моря оттуда километров шестьсот.',
        'In Polish a city “lies” somewhere: Kraków leży nad Wisłą, with the instrumental after nad. The sea is about 600 kilometres away.',
      ]
    ),
    harder(
      tiles(
        [
          'Прежде чем войти в кабинет, я нашла в интернете семь болезней, которых у меня нет.',
          'Before I went into the doctor’s room, I’d found seven illnesses online that I don’t have.',
        ],
        [
          'Zanim weszłam do gabinetu, znalazłam w internecie siedem chorób, których nie mam.',
          'Zanim weszłam do gabinetu, w internecie znalazłam siedem chorób, których nie mam.',
          'Zanim weszłam do gabinetu, znalazłam siedem chorób, których nie mam, w internecie.',
          'Zanim weszłam do gabinetu, znalazłam siedem chorób w internecie, których nie mam.',
          'Zanim do gabinetu weszłam, znalazłam w internecie siedem chorób, których nie mam.',
          'Znalazłam w internecie siedem chorób, których nie mam, zanim weszłam do gabinetu.',
          'W internecie znalazłam siedem chorób, których nie mam, zanim weszłam do gabinetu.',
          'Znalazłam siedem chorób w internecie, których nie mam, zanim weszłam do gabinetu.',
          'Znalazłam w internecie, zanim weszłam do gabinetu, siedem chorób, których nie mam.',
          'W internecie, zanim weszłam do gabinetu, znalazłam siedem chorób, których nie mam.',
        ],
        'choroby którą wejść',
        [
          'Siedem и nie mam требуют одного и того же падежа.',
          'Siedem and nie mam both want the same case.',
        ],
        [
          'Siedem chorób, których nie mam: родительный нужен и после siedem, и после отрицания. Восьмую болезнь нашёл врач: ипохондрию.',
          'Siedem takes the genitive, and so does nie mam: siedem chorób, których nie mam. The doctor found number eight: hypochondria.',
        ]
      )
    ),
  ],
  // 2. Zakręcić and odkręcić: off and on
  [
    easier(
      gap(
        'Trawa się pali! Szybko, ___ wodę!',
        ['zakręć', 'odkręć', 'odkryj'],
        1,
        ['Чем тушат пожар?', 'What do you put a fire out with?'],
        [
          'Чтобы потушить траву, воду надо открыть: odkręć. Zakręć – «перекрой», а odkryj – это «открой» для учёных: воду на Марсе, например.',
          'To put out a fire you turn the water on: odkręć. Zakręć turns it off, and odkryj is “discover”, as in water on Mars.',
        ]
      )
    ),
    gap(
      'Sąsiad podlał ogródek, ale zapomniał ___ wodę. Teraz mamy pod oknem jezioro i dwie kaczki.',
      ['zakręcić', 'zakryć', 'odkręcić'],
      0,
      ['Откуда под окном взялось озеро?', 'Where did the lake come from?'],
      [
        'Забыл перекрыть воду – zapomniał zakręcić wodę. Zakryć значит «накрыть», но скатертей такого размера не шьют. Утки уже вьют гнездо.',
        'He forgot to turn the water off: zakręcić. Zakryć is to cover, and nobody has a tablecloth that size. The ducks are already building a nest.',
      ]
    ),
    harder(
      gap(
        'Szarlotka włożyła klucze do lodówki, a mleko do torebki. Jest dziś ___ jak słoik na zimę.',
        ['odkręcona', 'zakryta', 'zakręcona'],
        2,
        [
          'В каком виде банка с вареньем ждёт зимы?',
          'How do you leave a jar of jam that has to last until winter?',
        ],
        [
          'Банки на зиму закручивают: słoik zakręcony. А о человеке zakręcony – «рассеянный, с чудинкой». Молоко просится обратно в холодильник.',
          'Jars for the winter are screwed shut: słoik zakręcony. Said of a person, zakręcony means scatterbrained. The milk would like its place in the fridge back.',
        ]
      )
    ),
  ],
  // 3. Na wszelki wypadek: just in case
  [
    easier(
      tiles(
        ['Запиши мой номер на всякий случай.', 'Write down my number, just in case.'],
        [
          'Zapisz mój numer na wszelki wypadek.',
          'Na wszelki wypadek zapisz mój numer.',
          'Zapisz na wszelki wypadek mój numer.',
          'Mój numer zapisz na wszelki wypadek.',
          'Mój numer na wszelki wypadek zapisz.',
          'Na wszelki wypadek mój numer zapisz.',
        ],
        'wypadku numeru moja',
        [
          'Три слова для «на всякий случай» всегда ходят вместе.',
          'The three words for “just in case” always stick together.',
        ],
        [
          'Na wszelki wypadek не меняется никогда, да и номер лучше не менять. Случаи бывают разные: пожар, потоп, лишний торт.',
          'Numer is masculine, so it’s mój, and na wszelki wypadek never changes. You never know: a fire, a flood, too much cake.',
        ]
      )
    ),
    tiles(
      [
        'На всякий случай я сплю со светом, хотя в привидения не верю.',
        'I sleep with the light on, just in case, though I don’t believe in ghosts.',
      ],
      [
        'Na wszelki wypadek śpię przy świetle, chociaż nie wierzę w duchy.',
        'Na wszelki wypadek śpię przy świetle, chociaż w duchy nie wierzę.',
        'Śpię przy świetle na wszelki wypadek, chociaż nie wierzę w duchy.',
        'Śpię przy świetle na wszelki wypadek, chociaż w duchy nie wierzę.',
        'Śpię na wszelki wypadek przy świetle, chociaż nie wierzę w duchy.',
        'Śpię na wszelki wypadek przy świetle, chociaż w duchy nie wierzę.',
        'Przy świetle śpię na wszelki wypadek, chociaż nie wierzę w duchy.',
        'Przy świetle śpię na wszelki wypadek, chociaż w duchy nie wierzę.',
        'Chociaż nie wierzę w duchy, na wszelki wypadek śpię przy świetle.',
        'Chociaż w duchy nie wierzę, na wszelki wypadek śpię przy świetle.',
        'Chociaż nie wierzę w duchy, śpię przy świetle na wszelki wypadek.',
        'Chociaż w duchy nie wierzę, śpię przy świetle na wszelki wypadek.',
        'Chociaż nie wierzę w duchy, śpię na wszelki wypadek przy świetle.',
        'Chociaż w duchy nie wierzę, śpię na wszelki wypadek przy świetle.',
      ],
      'duchów światłem wszelkie',
      [
        'Вспомни винительный падеж. Привидения в нём живыми не считаются.',
        'Ghosts aren’t people, and their accusative shows it.',
      ],
      [
        'Wierzę w duchy, хотя по-русски «в духов». Спать со светом – spać przy świetle. Самое страшное в этой истории – счёт за электричество.',
        'Spać przy świetle is to sleep with the light on, literally “by the light”. The scariest thing in this flat is the electricity bill.',
      ]
    ),
    harder(
      tiles(
        [
          'На всякий случай мы приехали на пять часов раньше, но, как оказалось, не в тот аэропорт.',
          'Just in case, we arrived five hours early, but at the wrong airport, as it turned out.',
        ],
        [
          'Na wszelki wypadek przyjechaliśmy pięć godzin wcześniej, ale, jak się okazało, na złe lotnisko.',
          'Na wszelki wypadek przyjechaliśmy pięć godzin wcześniej, ale na złe lotnisko, jak się okazało.',
          'Na wszelki wypadek przyjechaliśmy pięć godzin wcześniej, ale na złe, jak się okazało, lotnisko.',
          'Na wszelki wypadek pięć godzin wcześniej przyjechaliśmy, ale, jak się okazało, na złe lotnisko.',
          'Na wszelki wypadek pięć godzin wcześniej przyjechaliśmy, ale na złe lotnisko, jak się okazało.',
          'Na wszelki wypadek pięć godzin wcześniej przyjechaliśmy, ale na złe, jak się okazało, lotnisko.',
          'Przyjechaliśmy na wszelki wypadek pięć godzin wcześniej, ale, jak się okazało, na złe lotnisko.',
          'Przyjechaliśmy na wszelki wypadek pięć godzin wcześniej, ale na złe lotnisko, jak się okazało.',
          'Przyjechaliśmy na wszelki wypadek pięć godzin wcześniej, ale na złe, jak się okazało, lotnisko.',
          'Przyjechaliśmy pięć godzin wcześniej na wszelki wypadek, ale, jak się okazało, na złe lotnisko.',
          'Przyjechaliśmy pięć godzin wcześniej na wszelki wypadek, ale na złe lotnisko, jak się okazało.',
          'Przyjechaliśmy pięć godzin wcześniej na wszelki wypadek, ale na złe, jak się okazało, lotnisko.',
          'Pięć godzin wcześniej przyjechaliśmy na wszelki wypadek, ale, jak się okazało, na złe lotnisko.',
          'Pięć godzin wcześniej przyjechaliśmy na wszelki wypadek, ale na złe lotnisko, jak się okazało.',
          'Pięć godzin wcześniej przyjechaliśmy na wszelki wypadek, ale na złe, jak się okazało, lotnisko.',
        ],
        'zły lotnisku',
        [
          '«Не тот» по-польски – одно слово, и довольно сердитое.',
          '“Bad” and “wrong” are one and the same word here.',
        ],
        [
          '«Не тот аэропорт» – złe lotnisko, дословно «плохой». Lotnisko среднего рода, поэтому złe. Зато все пять часов запаса пригодились.',
          'Zły is both “bad” and “wrong”, and lotnisko is neuter: złe lotnisko. In the end they needed all five of those hours.',
        ]
      )
    ),
  ],
  // 4. Parter and piętro: who is on which floor
  [
    easier(
      scene(
        'Czego pan Rudek nie lubi na parterze?',
        {
          lines: [
            ['szarlotka', 'Może pan woli parter? Tam nie ma schodów.'],
            ['rudek', 'Pierwsze piętro jest idealne. Wyżej są schody, a niżej ludzie.'],
          ],
        },
        ['Schodów.', 'Ludzi.', 'Ciszy.'],
        1,
        ['Parter выше его квартиры или ниже?', 'Is the parter above his flat or below it?'],
        [
          'Pierwsze piętro – это второй этаж, а parter – первый. Значит, parter ниже, а внизу, говорит Рудек, люди. В гости он их не звал.',
          'Pierwsze piętro is the first floor and parter is the ground floor, so that’s where the people are. Rudek hasn’t invited any of them up.',
        ]
      )
    ),
    scene(
      'Jak wychodzą na spacer?',
      {
        lines: [
          ['teodor', 'Bociano, jak ci się mieszka z psem na siódmym piętrze?'],
          [
            'bociana',
            'Nasz pies boi się windy, a mieszkamy na siódmym piętrze. Po roku spacerów on jest w świetnej formie, a ja mam wizytę u ortopedy.',
          ],
        ],
      },
      ['Zjeżdżają windą.', 'Pies wychodzi sam.', 'Schodzą po schodach.'],
      2,
      ['Почему одному из них нужен ортопед?', 'Why does one of them need an orthopaedist?'],
      [
        'Siódme piętro – по-русски восьмой этаж. Пёс боится лифта, поэтому на каждую прогулку приходится спускаться по лестнице. Пёс в отличной форме, а Бочана записалась к ортопеду.',
        'The dog is afraid of the lift, so they take the stairs for every walk. The dog is in great shape and Bociana has an appointment with an orthopaedist.',
      ]
    ),
    harder(
      scene(
        'Gdzie czekał kolega?',
        {
          lines: [
            ['szarlotka', 'Tyle czekania! Które z was się spóźniło?'],
            [
              'bociana',
              'Umówiłam się z kolegą z Ameryki na drugim piętrze. Czekaliśmy na siebie pół godziny, bo dla niego parter to już pierwsze piętro.',
            ],
          ],
        },
        ['Piętro niżej niż ona.', 'Piętro wyżej niż ona.', 'Na parterze, przy wejściu.'],
        0,
        ['Посчитай этажи так, как считает он.', 'Count the floors the way he does.'],
        [
          'По-американски, как и по-русски, parter – уже первый этаж. Значит, его «второй» для поляков – pierwsze piętro, этажом ниже. Встретились они на лестнице.',
          'Americans call the parter the first floor, so his “second floor” is pierwsze piętro to a Pole, one floor down. Poles count the way the British do. The two of them met on the stairs.',
        ]
      )
    ),
  ],
  // 5. Cieknie: it leaks
  [
    easier(
      tiles(
        ['Кофемашина течёт, подставь кружку!', 'The coffee machine’s leaking, put a mug under it!'],
        [
          'Ekspres cieknie, podstaw kubek!',
          'Cieknie ekspres, podstaw kubek!',
          'Ekspres cieknie, kubek podstaw!',
          'Cieknie ekspres, kubek podstaw!',
          'Kubek podstaw, ekspres cieknie!',
          'Kubek podstaw, cieknie ekspres!',
          'Podstaw kubek, ekspres cieknie!',
          'Podstaw kubek, cieknie ekspres!',
        ],
        'ciekną kubka podstawi',
        [
          'Кофемашина и скорый поезд по-польски тёзки.',
          'In Polish a coffee machine shares its name with a fast train.',
        ],
        [
          'Cieknie говорят обо всём, что протекает. А ekspres – это и кофемашина, и скорый поезд. Под поезд кружку лучше не подставлять.',
          'Cieknie is for anything that leaks. An ekspres is both a coffee machine and an express train. Only one of them needs a mug.',
        ]
      )
    ),
    tiles(
      [
        'Из-под машины что-то течёт. Надеюсь, это дождь.',
        'Something’s leaking from under the car. I hope it’s rain.',
      ],
      [
        'Spod samochodu coś cieknie, mam nadzieję, że to deszcz.',
        'Coś cieknie spod samochodu, mam nadzieję, że to deszcz.',
        'Coś spod samochodu cieknie, mam nadzieję, że to deszcz.',
        'Cieknie coś spod samochodu, mam nadzieję, że to deszcz.',
        'Spod samochodu cieknie coś, mam nadzieję, że to deszcz.',
        'Mam nadzieję, że to deszcz, coś cieknie spod samochodu.',
        'Mam nadzieję, że to deszcz, spod samochodu coś cieknie.',
      ],
      'pod deszczu ciekną',
      ['«Из-под» по-польски – одно короткое слово.', '“From under” is one short word in Polish.'],
      [
        'Spod samochodu – «из-под машины», после spod стоит родительный. Синоптик обещал сухой вечер, механик – дорогой.',
        'Spod is “from under” and takes the genitive: spod samochodu. The forecast says dry. The mechanic says expensive.',
      ]
    ),
    harder(
      tiles(
        [
          'Я заметила, что у меня течёт из сумки, только когда кто-то спросил, не кровь ли это.',
          'I only noticed my bag was leaking when someone asked if it was blood.',
        ],
        [
          'Zauważyłam, że cieknie mi z torby, dopiero kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam, że mi cieknie z torby, dopiero kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam, że z torby mi cieknie, dopiero kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam, że mi z torby cieknie, dopiero kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam dopiero, kiedy ktoś zapytał, czy to krew, że cieknie mi z torby.',
          'Zauważyłam dopiero, kiedy ktoś zapytał, czy to krew, że mi cieknie z torby.',
          'Zauważyłam dopiero, kiedy ktoś zapytał, czy to krew, że z torby mi cieknie.',
          'Zauważyłam dopiero, kiedy ktoś zapytał, czy to krew, że mi z torby cieknie.',
          'Zauważyłam dopiero, że cieknie mi z torby, kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam dopiero, że mi cieknie z torby, kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam dopiero, że z torby mi cieknie, kiedy ktoś zapytał, czy to krew.',
          'Zauważyłam dopiero, że mi z torby cieknie, kiedy ktoś zapytał, czy to krew.',
          'Dopiero kiedy ktoś zapytał, czy to krew, zauważyłam, że cieknie mi z torby.',
          'Dopiero kiedy ktoś zapytał, czy to krew, zauważyłam, że mi cieknie z torby.',
          'Dopiero kiedy ktoś zapytał, czy to krew, zauważyłam, że z torby mi cieknie.',
          'Dopiero kiedy ktoś zapytał, czy to krew, zauważyłam, że mi z torby cieknie.',
          'Że cieknie mi z torby, zauważyłam dopiero, kiedy ktoś zapytał, czy to krew.',
          'Że mi cieknie z torby, zauważyłam dopiero, kiedy ktoś zapytał, czy to krew.',
          'Że z torby mi cieknie, zauważyłam dopiero, kiedy ktoś zapytał, czy to krew.',
          'Że mi z torby cieknie, zauważyłam dopiero, kiedy ktoś zapytał, czy to krew.',
        ],
        'torbą krwi ciec',
        [
          'Сумка здесь не подлежащее: из неё течёт. А кому?',
          'It leaks “to me” and “from the bag”, and nobody says what.',
        ],
        [
          'Cieknie mi z torby: подлежащего нет, есть только «мне» и «из сумки». А dopiero kiedy – «только когда». Спокойно, это был томатный сок.',
          'Cieknie mi z torby has no subject, just “to me” and “from the bag”. Dopiero kiedy is “only when”. Relax, it was tomato juice.',
        ]
      )
    ),
  ],
  // 6. The verb after zanim
  [
    easier(
      gap(
        'Łap telefon, zanim ___ do zupy!',
        ['wpaść', 'wpada', 'wpadnie'],
        2,
        ['Телефону хватит и одного раза.', 'For the phone, once will be quite enough.'],
        [
          'Упадёт один раз, поэтому совершенный вид: zanim wpadnie. По-русски «пока не упал», а в польском ни nie, ни инфинитива. В супе телефон не ловит.',
          'One splash, so it’s perfective: zanim wpadnie. English says “before it falls”, but Polish wants neither the present nor an infinitive. Reception is poor in soup.',
        ]
      )
    ),
    gap(
      'Dzejson wrócił z siłowni. Chodźmy na balkon, zanim ___ buty!',
      ['zdejmie', 'zdejmuje', 'zdjąć'],
      0,
      [
        'Разуется он один раз, но запомнится это надолго.',
        'He’ll only do it once, but you’ll remember it.',
      ],
      [
        'Снимет один раз, поэтому совершенный вид: zanim zdejmie. После тренировки счёт идёт на секунды.',
        'Zanim zdejmie: he’ll take them off once, so it’s perfective, even if English says “before he takes them off”. After training, every second counts.',
      ]
    ),
    harder(
      gap(
        'Minęło pół godziny, zanim kelner ___, że jesteśmy gośćmi, a nie meblami.',
        ['zauważyć', 'zauważył', 'zauważy'],
        1,
        [
          'Полчаса уже прошли. А остальное в каком времени?',
          'The half-hour is already over. So what tense is the rest in?',
        ],
        [
          'Minęło pół godziny, zanim zauważył: всё в прошлом, поэтому и после zanim прошедшее время. Чаевые достались вешалке.',
          'Minęło pół godziny, zanim zauważył: it’s all in the past, so zanim takes the past too. The tip went to the coat stand.',
        ]
      )
    ),
  ],
  // 7. Zanim opens the sentence: before you do that
  [
    easier(
      tiles(
        ['Прежде чем уснуть, выключи телевизор.', 'Turn the TV off before you fall asleep.'],
        [
          'Zanim zaśniesz, wyłącz telewizor.',
          'Zanim zaśniesz, telewizor wyłącz.',
          'Wyłącz telewizor, zanim zaśniesz.',
          'Telewizor wyłącz, zanim zaśniesz.',
        ],
        'zasnąć wyłączać telewizora',
        [
          'По-русски «уснуть», но кто именно уснёт?',
          'Who’s going to fall asleep? The verb has to say so.',
        ],
        [
          'Инфинитива после zanim не бывает: zanim zaśniesz. Порядок здесь важен: наоборот ещё ни у кого не получалось.',
          'Zanim zaśniesz: you’ll fall asleep once, so it’s perfective. The order matters here. Nobody has managed it the other way round yet.',
        ]
      )
    ),
    tiles(
      [
        'Прежде чем выбросить чек, примерь ботинки ещё раз.',
        'Try the shoes on again before you throw away the receipt.',
      ],
      [
        'Zanim wyrzucisz paragon, przymierz buty jeszcze raz.',
        'Zanim wyrzucisz paragon, przymierz jeszcze raz buty.',
        'Zanim wyrzucisz paragon, jeszcze raz przymierz buty.',
        'Zanim wyrzucisz paragon, buty przymierz jeszcze raz.',
        'Zanim wyrzucisz paragon, buty jeszcze raz przymierz.',
        'Zanim wyrzucisz paragon, jeszcze raz buty przymierz.',
        'Zanim paragon wyrzucisz, przymierz buty jeszcze raz.',
        'Zanim paragon wyrzucisz, przymierz jeszcze raz buty.',
        'Zanim paragon wyrzucisz, jeszcze raz przymierz buty.',
        'Zanim paragon wyrzucisz, buty przymierz jeszcze raz.',
        'Przymierz buty jeszcze raz, zanim wyrzucisz paragon.',
        'Przymierz jeszcze raz buty, zanim wyrzucisz paragon.',
        'Jeszcze raz przymierz buty, zanim wyrzucisz paragon.',
        'Buty przymierz jeszcze raz, zanim wyrzucisz paragon.',
        'Przymierz buty jeszcze raz, zanim paragon wyrzucisz.',
        'Przymierz jeszcze raz buty, zanim paragon wyrzucisz.',
        'Jeszcze raz przymierz buty, zanim paragon wyrzucisz.',
      ],
      'wyrzucić butów razem',
      [
        'По-русски «выбросить», а в польском глагол покажет, кто выбросит.',
        'You’ll throw it away once, and not just yet.',
      ],
      [
        'Zanim wyrzucisz: выбросишь один раз, поэтому совершенный вид. В магазине ботинки не жмут никогда. Жмут они дома.',
        'Zanim wyrzucisz is perfective: you’ll only throw it away once. Shoes never pinch in the shop. They wait until you’re home.',
      ]
    ),
    harder(
      tiles(
        [
          'Прежде чем написать бывшему, что скучаешь по нему, лучше поспи.',
          'Before you text your ex that you miss him, you’d better get some sleep.',
        ],
        [
          'Zanim napiszesz do byłego, że za nim tęsknisz, lepiej się prześpij.',
          'Zanim napiszesz do byłego, że tęsknisz za nim, lepiej się prześpij.',
          'Zanim do byłego napiszesz, że za nim tęsknisz, lepiej się prześpij.',
          'Zanim do byłego napiszesz, że tęsknisz za nim, lepiej się prześpij.',
          'Zanim napiszesz do byłego, że za nim tęsknisz, prześpij się lepiej.',
          'Zanim napiszesz do byłego, że tęsknisz za nim, prześpij się lepiej.',
          'Zanim napiszesz do byłego, że za nim tęsknisz, lepiej prześpij się.',
          'Zanim napiszesz do byłego, że tęsknisz za nim, lepiej prześpij się.',
          'Zanim do byłego napiszesz, że za nim tęsknisz, prześpij się lepiej.',
          'Zanim do byłego napiszesz, że tęsknisz za nim, prześpij się lepiej.',
          'Zanim do byłego napiszesz, że za nim tęsknisz, lepiej prześpij się.',
          'Zanim do byłego napiszesz, że tęsknisz za nim, lepiej prześpij się.',
          'Lepiej się prześpij, zanim napiszesz do byłego, że za nim tęsknisz.',
          'Lepiej się prześpij, zanim napiszesz do byłego, że tęsknisz za nim.',
          'Lepiej się prześpij, zanim do byłego napiszesz, że za nim tęsknisz.',
          'Lepiej się prześpij, zanim do byłego napiszesz, że tęsknisz za nim.',
          'Prześpij się lepiej, zanim napiszesz do byłego, że za nim tęsknisz.',
          'Prześpij się lepiej, zanim napiszesz do byłego, że tęsknisz za nim.',
          'Lepiej prześpij się, zanim napiszesz do byłego, że za nim tęsknisz.',
          'Lepiej prześpij się, zanim napiszesz do byłego, że tęsknisz za nim.',
        ],
        'przed napisać tęsknić',
        [
          'Здесь нужны оба: zanim в одно слово и za nim в два.',
          'You need both here: zanim in one word and za nim in two.',
        ],
        [
          'Tęsknić za kim? – za nim, в два слова. А zanim – «прежде чем». На слух одно и то же, но утром разница видна лучше.',
          'You miss him: tęsknisz za nim, in two words. Zanim, in one, is “before”. They sound the same at midnight, but the difference is clearer in the morning.',
        ]
      )
    ),
  ],
  // 8. Zalać: to flood, not to pour
  [
    easier(
      gap(
        'Wstawaj, deszcz ___ nam namiot!',
        ['nalał', 'dolał', 'zalał'],
        2,
        [
          'Сколько там воды: на чашку или на целую ванну?',
          'How much water is that: a cupful or a bathful?',
        ],
        [
          'Nalać – «налить», dolać – «долить»: чай, например. А палатку дождь заливает: zalał nam namiot. Зато умыться можно прямо в спальнике.',
          'Nalać is to pour tea and dolać is to top it up. What rain does to a tent is zalać, to flood it. At least you can have a wash without leaving your sleeping bag.',
        ]
      )
    ),
    gap(
      'Woda ___ całą scenę, ale orkiestra gra dalej. W programie i tak jest „Muzyka na wodzie”.',
      ['zalała', 'wylała', 'nalała'],
      0,
      [
        'Вода повсюду, а не в стакане. Какая приставка?',
        'The water is everywhere, not in a glass. Which prefix says that?',
      ],
      [
        'Nalać – в стакан, wylać – из стакана, а сцену вода zalała. «Музыку на воде» Гендель написал для прогулки короля по Темзе, так что всё идёт по программе.',
        'Nalać is to pour into a glass, wylać is to pour out of it, and zalać is to flood. Handel wrote his Water Music for the king’s trip on the Thames, so everything is going to plan.',
      ]
    ),
    harder(
      gap(
        'Krew mnie ___, kiedy ktoś wchodzi w butach na świeżo umytą podłogę.',
        ['wylewa', 'zalewa', 'rozlewa'],
        1,
        [
          'Кровь тут ведёт себя как вода у соседей сверху.',
          'Blood behaves here like water from the flat upstairs.',
        ],
        [
          'Krew mnie zalewa, дословно «кровь меня заливает», – «меня просто бесит». Теперь ясно, зачем в польской прихожей столько тапок.',
          'Krew mnie zalewa, literally “blood is flooding me”, means it makes your blood boil. Now you know why there are so many slippers in a Polish hall.',
        ]
      )
    ),
  ],
  // 9. Zanim zdążę: before there is time
  [
    easier(
      tiles(
        [
          'Автобус уехал прежде, чем я успела выйти.',
          'The bus pulled away before I had time to get off.',
        ],
        [
          'Autobus odjechał, zanim zdążyłam wysiąść.',
          'Odjechał autobus, zanim zdążyłam wysiąść.',
          'Zanim zdążyłam wysiąść, autobus odjechał.',
          'Zanim zdążyłam wysiąść, odjechał autobus.',
          'Autobus, zanim zdążyłam wysiąść, odjechał.',
          'Autobus odjechał, zanim wysiąść zdążyłam.',
        ],
        'zdążyć wysiadać odjeżdża',
        [
          'После zdążyć идёт инфинитив, как и после «успеть».',
          'Zdążyć is “to manage in time”, and an infinitive follows it.',
        ],
        [
          'Zanim zdążyłam wysiąść – «прежде чем я успела выйти». Wysiąść – «выйти» только из транспорта. Зато теперь известно, где конечная.',
          'Zanim zdążyłam wysiąść: before I managed to get off. Wysiąść is only for vehicles. On the bright side, you now know where the terminus is.',
        ]
      )
    ),
    tiles(
      [
        'Не успею я одеть одного ребёнка, как второй уже раздевается.',
        'Before I’ve got one child dressed, the other one’s already undressing.',
      ],
      [
        'Zanim zdążę ubrać jedno dziecko, drugie już się rozbiera.',
        'Zanim zdążę ubrać jedno dziecko, drugie się już rozbiera.',
        'Zanim zdążę ubrać jedno dziecko, drugie już rozbiera się.',
        'Zanim zdążę ubrać jedno dziecko, już drugie się rozbiera.',
        'Zanim zdążę ubrać jedno dziecko, już się drugie rozbiera.',
        'Zanim zdążę ubrać jedno dziecko, już się rozbiera drugie.',
        'Zanim zdążę ubrać jedno dziecko, rozbiera się już drugie.',
        'Zanim zdążę ubrać jedno dziecko, już rozbiera się drugie.',
        'Zanim zdążę jedno dziecko ubrać, drugie już się rozbiera.',
        'Zanim zdążę jedno dziecko ubrać, drugie się już rozbiera.',
        'Zanim jedno dziecko zdążę ubrać, drugie już się rozbiera.',
        'Zanim jedno dziecko zdążę ubrać, drugie się już rozbiera.',
        'Zanim zdążę ubrać jedno, drugie dziecko już się rozbiera.',
        'Zanim zdążę ubrać jedno, drugie dziecko się już rozbiera.',
        'Zanim zdążę jedno ubrać, drugie dziecko już się rozbiera.',
        'Zanim jedno zdążę ubrać, drugie dziecko już się rozbiera.',
        'Zanim zdążę jedno ubrać, drugie dziecko się już rozbiera.',
        'Drugie dziecko już się rozbiera, zanim zdążę ubrać jedno.',
        'Drugie dziecko się już rozbiera, zanim zdążę ubrać jedno.',
        'Drugie już się rozbiera, zanim zdążę ubrać jedno dziecko.',
      ],
      'nie jeden ubierać',
      [
        'Русское «не успею…, как…» в польском обходится без «не».',
        'Look for “I have time to” in a single verb.',
      ],
      [
        'Zanim zdążę ubrać: будущее время и никакого nie. Dziecko среднего рода, поэтому jedno и drugie. Гулять все выйдут к весне.',
        'Zanim zdążę is in the future, though the English isn’t. Dziecko is neuter, so it’s jedno and drugie. They should be out for their walk by spring.',
      ]
    ),
    harder(
      tiles(
        [
          'Прежде чем мы успели купить попкорн и сесть, главный герой был уже мёртв.',
          'Before we’d had time to buy popcorn and sit down, the main character was already dead.',
        ],
        [
          'Zanim zdążyliśmy kupić popcorn i usiąść, główny bohater już nie żył.',
          'Zanim zdążyliśmy kupić popcorn i usiąść, główny bohater nie żył już.',
          'Zanim zdążyliśmy kupić popcorn i usiąść, już główny bohater nie żył.',
          'Zanim zdążyliśmy kupić popcorn i usiąść, bohater główny już nie żył.',
          'Zanim zdążyliśmy kupić popcorn i usiąść, już nie żył główny bohater.',
          'Zanim zdążyliśmy kupić popcorn i usiąść, nie żył już główny bohater.',
          'Zanim zdążyliśmy popcorn kupić i usiąść, główny bohater już nie żył.',
          'Główny bohater już nie żył, zanim zdążyliśmy kupić popcorn i usiąść.',
          'Główny bohater nie żył już, zanim zdążyliśmy kupić popcorn i usiąść.',
        ],
        'zdążyć siedzieć żyć',
        [
          '«Мёртв» по-польски часто говорят через глагол «жить».',
          'Polish says “was dead” with the verb for “to live”.',
        ],
        [
          'Już nie żył, дословно «уже не жил», – так обычно говорят «был мёртв». А в афише обещали комедию.',
          'Już nie żył, literally “no longer lived”, is the usual way to say someone was dead. The poster promised a comedy.',
        ]
      )
    ),
  ],
  // 10. By ear: what comes first
  [
    easier(
      scene(
        'Dlaczego profesor zatrzymuje gościa?',
        { listen: 'Przepraszam, zanim pan wyjdzie… To chyba mój parasol.', actor: 'professor' },
        [
          'Chyba poznaje swój parasol.',
          'Chce pożyczyć gościowi parasol.',
          'Prosi o pożyczenie parasola.',
        ],
        0,
        [
          'Какое слово показывает, насколько профессор уверен в своих словах?',
          'Which word tells you how certain the professor is?',
        ],
        [
          'To chyba mój parasol значит «кажется, это мой зонт». Профессор хочет разобраться до того, как гость уйдёт.',
          'To chyba mój parasol means “I think that’s my umbrella”. The professor wants to check before his guest leaves.',
        ]
      )
    ),
    scene(
      'Dlaczego ludzie płakali?',
      {
        listen:
          'Kochani, publiczność płakała, jeszcze zanim weszłam na scenę! Myślałam, że to ze wzruszenia. Niestety w bufecie ktoś kroił cebulę.',
        actor: 'bociana',
      },
      ['To zasługa Bociany.', 'To była smutna opera.', 'To wina cebuli.'],
      2,
      ['Бочана ещё не вышла, а они уже плачут.', 'Bociana wasn’t even on stage yet.'],
      [
        'Jeszcze zanim weszłam na scenę – «ещё до того, как я вышла на сцену». Петь никто не начинал, зато лук уже резали. Бочана всё равно засчитала это как успех.',
        'Jeszcze zanim weszłam na scenę: before she’d even come on stage. Nobody had sung a note, but somebody had cut an onion. Bociana is counting it as a success anyway.',
      ]
    ),
    harder(
      scene(
        'Jaki błąd popełnił Teodor?',
        {
          listen:
            'Zanim zadzwonisz do drzwi, przeczytaj instrukcję. To tylko cztery strony. Wisi w przedpokoju, obok lustra.',
          actor: 'teodor',
        },
        [
          'Nie powiedział, gdzie wisi instrukcja.',
          'Powiesił instrukcję po złej stronie drzwi.',
          'Kazał czytać instrukcję dopiero po wejściu.',
        ],
        1,
        [
          'Где висит инструкция и где стоит гость?',
          'Where are the instructions, and where’s the guest?',
        ],
        [
          'Прочитать надо, zanim zadzwonisz, то есть ещё на лестнице. А инструкция висит в прихожей. Гость так и стоит под дверью.',
          'You’re supposed to read them zanim zadzwonisz, so while you’re still outside. But they’re hanging inside, in the hall. The guest is still out on the landing.',
        ]
      )
    ),
  ],
];

/** Translations of words that are not in words.ts yet. */
export const words: Words = {
  'boi się windy': ['боится лифта', 'is afraid of the lift'],
  'całą scenę': ['всю сцену', 'the whole stage'],
  cebulę: ['лук', 'onions'],
  chodźmy: ['пойдём', 'let’s go'],
  'czekaliśmy na siebie': ['мы ждали друг друга', 'we waited for each other'],
  czekał: ['ждал', 'was waiting'],
  czekania: ['ожидания', 'of waiting'],
  'cztery strony': ['четыре страницы', 'four pages'],
  'dla niego': ['для него', 'for him'],
  'do lodówki': ['в холодильник', 'into the fridge'],
  'do torebki': ['в сумочку', 'into the handbag'],
  'do zupy': ['в суп', 'into the soup'],
  gościa: ['гостя', 'the guest'],
  'gra dalej': ['играет дальше', 'plays on'],
  idealne: ['идеальный', 'ideal'],
  'jak słoik na zimę': ['как банка на зиму', 'like a jar for the winter'],
  'jaki błąd popełnił': ['какую ошибку сделал', 'what mistake was made by'],
  'jesteśmy gośćmi': ['мы гости', 'we’re guests'],
  'jeszcze zanim': ['ещё до того, как', 'even before'],
  jezioro: ['озеро', 'a lake'],
  kelner: ['официант', 'the waiter'],
  kolega: ['приятель', 'the friend'],
  krew: ['кровь', 'blood'],
  kroił: ['резал', 'was chopping'],
  'które z was': ['кто из вас', 'which of you'],
  łap: ['лови', 'catch'],
  meblami: ['мебель', 'furniture'],
  mieszkamy: ['мы живём', 'we live'],
  'minęło pół godziny': ['прошло полчаса', 'half an hour went by'],
  'może pan woli': ['может, вы предпочитаете', 'perhaps you prefer'],
  'muzyka na wodzie': ['«Музыка на воде» Генделя', 'Handel’s Water Music'],
  'na siódmym piętrze': ['на восьмом этаже', 'on the seventh floor'],
  'na spacer': ['на прогулку', 'for a walk'],
  namiot: ['палатку', 'the tent'],
  'nasz pies': ['наш пёс', 'our dog'],
  niżej: ['ниже', 'lower down'],
  'obok lustra': ['рядом с зеркалом', 'next to the mirror'],
  ogródek: ['сад, огород', 'the garden'],
  'pan wyjdzie': ['вы уйдёте', 'you leave'],
  parter: ['первый этаж', 'a ground floor'],
  'parter to już pierwsze piętro': [
    'нижний этаж – это уже первый',
    'the ground floor is already the first floor',
  ],
  'pierwsze piętro': ['второй этаж', 'the first floor'],
  płakali: ['плакали', 'were crying'],
  płakała: ['плакала', 'was crying'],
  'pod oknem': ['под окном', 'under the window'],
  podlał: ['полил', 'watered'],
  'po roku spacerów': ['после года прогулок', 'after a year of walks'],
  'pół godziny': ['полчаса', 'half an hour'],
  przedpokoju: ['прихожей', 'the hall'],
  'są schody': ['лестница', 'there are stairs'],
  'się pali': ['горит', 'is on fire'],
  'się spóźniło': ['опоздал, опоздала', 'was late'],
  'świeżo umytą podłogę': ['только что вымытый пол', 'a freshly washed floor'],
  trawa: ['трава', 'the grass'],
  'u ortopedy': ['у ортопеда', 'with the orthopaedist'],
  'umówiłam się': ['я договорилась встретиться', 'I arranged to meet'],
  'w butach': ['в обуви', 'in shoes'],
  'w programie': ['в программе', 'on the programme'],
  'w świetnej formie': ['в отличной форме', 'in great shape'],
  'weszłam na scenę': ['я вышла на сцену', 'I came on stage'],
  włożyła: ['положила', 'put'],
  wstawaj: ['вставай', 'get up'],
  wychodzą: ['выходят', 'go out'],
  wyżej: ['выше', 'higher up'],
  'z ameryki': ['из Америки', 'from America'],
  'z siłowni': ['из спортзала', 'from the gym'],
  'zadzwonisz do drzwi': ['позвонишь в дверь', 'you ring the doorbell'],
  zapomniał: ['забыл', 'forgot'],
  zatrzymuje: ['останавливает', 'is stopping'],
  'ze wzruszenia': ['от избытка чувств', 'because they were moved'],
};
