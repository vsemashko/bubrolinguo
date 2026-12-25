import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  święto: page(
    [
      'Wyjątkowy dzień, często wolny od pracy. „Święta” to zwykle Boże Narodzenie albo Wielkanoc.',
      'Особый день, часто выходной. Święta обычно значит Рождество или Пасху.',
      'A special day, often a day off.',
    ],
    [
      ['*święto* narodowe', 'национальный праздник', 'a national holiday'],
      ['wesołych *świąt*!', 'с Рождеством! или с Пасхой!', 'Merry Christmas! or Happy Easter!'],
      ['przed *świętami*', 'перед праздниками', 'before the holidays'],
      [
        'gdzie spędzasz *święta*?',
        'где ты будешь на праздники?',
        'where are you spending the holidays?',
      ],
      ['myśleć o *świętach*', 'думать о праздниках', 'to think about the holidays'],
    ],
    [
      [
        'W *święta* sklepy są zamknięte, więc zróbmy zakupy wcześniej.',
        'В праздники магазины закрыты, так что давайте купим всё заранее.',
        'Shops are closed on public holidays, so let’s do the shopping early.',
      ],
      [
        'Przed *świętami* pan Rudek zamyka się w łazience z gazetą i czeka, aż minie sprzątanie.',
        'Перед праздниками Рудек запирается в ванной с газетой и ждёт, пока кончится уборка.',
        'Before the holidays Rudek locks himself in the bathroom with a newspaper until the cleaning is over.',
      ],
      [
        'W naszej rodzinie urodziny kota to też poważne *święto*.',
        'В нашей семье день рождения кота – тоже серьёзный праздник.',
        'In our family the cat’s birthday is a major occasion too.',
      ],
    ],
    [
      ['*święta* wielkanocne', 'пасхальные праздники', 'the Easter holidays'],
      ['*święto* wolne od pracy', 'нерабочий праздничный день', 'a public holiday'],
    ],
    [
      'Wesołych Świąt! говорят только на Рождество и Пасху. На день рождения или 8 Марта желают иначе: wszystkiego najlepszego!',
      'Wesołych Świąt! is only for Christmas and Easter. For a birthday it’s wszystkiego najlepszego!',
    ]
  ),
  wigilia: page(
    [
      'Dwudziesty czwarty grudnia i uroczysta kolacja tego wieczoru.',
      '24 декабря и праздничный ужин в этот вечер. Мяса на столе по обычаю нет.',
      'The 24th of December and the festive supper that evening, traditionally without meat.',
    ],
    [
      ['*Wigilia* u babci', 'сочельник у бабушки', 'Christmas Eve at granny’s'],
      ['kolacja w *Wigilię*', 'ужин в сочельник', 'supper on Christmas Eve'],
      [
        'goście na *Wigilii*',
        'гости на рождественском ужине',
        'guests at the Christmas Eve supper',
      ],
      ['przed *Wigilią*', 'перед сочельником', 'before Christmas Eve'],
      ['atmosfera *Wigilii*', 'атмосфера сочельника', 'the atmosphere of Christmas Eve'],
    ],
    [
      [
        'W *Wigilię* zostawiamy przy stole jedno wolne miejsce dla niespodziewanego gościa.',
        'В сочельник мы оставляем за столом одно свободное место для нежданного гостя.',
        'On Christmas Eve we leave one free place at the table for an unexpected guest.',
      ],
      [
        'Firmowa *wigilia* jest w czwartek o trzynastej, przynieście coś do jedzenia.',
        'Рождественская встреча на работе в четверг в час дня, принесите что-нибудь из еды.',
        'The office Christmas party is on Thursday at one, so bring some food.',
      ],
      [
        'Od *Wigilii* jem tylko makowiec i nie zamierzam narzekać.',
        'С самого сочельника ем один маковый рулет и жаловаться не собираюсь.',
        'I’ve been living on poppy-seed cake since Christmas Eve and I’m not complaining.',
      ],
    ],
    [
      [
        'siadać do *Wigilii*',
        'садиться за рождественский стол',
        'to sit down to Christmas Eve supper',
      ],
      [
        'spędzać *Wigilię* z rodziną',
        'проводить сочельник с семьёй',
        'to spend Christmas Eve with family',
      ],
    ],
    [
      'Wigilią называют и предрождественский корпоратив или встречу в школе: wigilia firmowa.',
      'A wigilia firmowa is the office Christmas get-together, held before the holidays.',
    ]
  ),
  opłatek: page(
    [
      'Cienki biały płatek, którym dzielimy się w Wigilię przy życzeniach.',
      'Тонкий белый листок из муки и воды: его отламывают друг у друга и желают добра.',
      'A thin white wafer of flour and water that people break and share while exchanging wishes.',
    ],
    [
      ['biały *opłatek*', 'белая облатка', 'a white wafer'],
      ['kawałek *opłatka*', 'кусочек облатки', 'a piece of wafer'],
      ['łamać się *opłatkiem*', 'преломлять облатку', 'to share the wafer'],
      ['kupić *opłatki* w parafii', 'купить облатки в приходе', 'to buy wafers from the parish'],
      ['kartka z *opłatkiem*', 'открытка с облаткой', 'a card with a wafer inside'],
    ],
    [
      [
        'Najpierw dzielimy się *opłatkiem*, a dopiero potem siadamy do stołu.',
        'Сначала мы делимся облаткой и только потом садимся за стол.',
        'First we share the wafer and only then sit down to eat.',
      ],
      [
        'Babcia wysłała nam w kopercie *opłatek*, żebyśmy mieli go za granicą.',
        'Бабушка прислала нам в конверте облатку, чтобы она была у нас и за границей.',
        'Granny sent us a wafer in an envelope so that we’d have one abroad.',
      ],
      [
        'W pracy przy *opłatku* szef życzył wszystkim spokojnych świąt.',
        'На рождественской встрече на работе начальник пожелал всем спокойных праздников.',
        'At the office wafer-sharing the boss wished everyone a peaceful Christmas.',
      ],
    ],
    [
      ['dzielić się *opłatkiem*', 'делиться облаткой', 'to share the wafer'],
      ['spotkanie przy *opłatku*', 'рождественская встреча', 'a Christmas get-together'],
    ],
    [
      'Łamać się и dzielić się требуют творительного без предлога: opłatkiem.',
      'Łamać się and dzielić się take the instrumental with no preposition: opłatkiem.',
    ]
  ),
  choinka: page(
    [
      'Świąteczne drzewko z bombkami i światełkami.',
      'Праздничное дерево с шарами и огоньками, в Польше его ставят к Рождеству.',
      'The festive tree with baubles and lights, put up in Poland for Christmas.',
    ],
    [
      ['żywa *choinka*', 'живая ёлка', 'a real tree'],
      ['ubierać *choinkę*', 'наряжать ёлку', 'to decorate the tree'],
      ['prezenty pod *choinką*', 'подарки под ёлкой', 'presents under the tree'],
      ['lampki na *choince*', 'гирлянда на ёлке', 'lights on the tree'],
      ['sprzedaż *choinek*', 'продажа ёлок', 'Christmas trees for sale'],
    ],
    [
      [
        'Wielu ludzi ubiera *choinkę* dopiero w dzień Wigilii.',
        'Многие наряжают ёлку только в сочельник.',
        'Many people don’t decorate the tree until Christmas Eve.',
      ],
      [
        'Kot Karoliny od tygodnia mieszka na *choince* i nie zamierza płacić czynszu.',
        'Кот Каролины уже неделю живёт на ёлке и платить за жильё не намерен.',
        'Karolina’s cat has been living in the tree for a week and has no plans to pay rent.',
      ],
      [
        'Po świętach *choinkę* można oddać do specjalnego punktu zbiórki.',
        'После праздников ёлку можно сдать в специальный пункт сбора.',
        'After the holidays you can take the tree to a special collection point.',
      ],
    ],
    [
      ['ubrać *choinkę*', 'нарядить ёлку', 'to decorate the tree'],
      ['sztuczna *choinka*', 'искусственная ёлка', 'an artificial tree'],
    ],
    [
      '«Нарядить ёлку» по-польски обычно ubrać choinkę – буквально «одеть».',
      'In Polish you usually “dress” the tree: ubrać choinkę.',
    ]
  ),
  kolęda: page(
    [
      'Pieśń na Boże Narodzenie. Mówi się tak też o wizycie księdza w domu po świętach.',
      'Песня о Рождестве. Так называют и визит священника в дом после праздников.',
      'A song about Christmas. The word also means a priest’s visit to homes after the holidays.',
    ],
    [
      ['piękna *kolęda*', 'красивая рождественская песня', 'a beautiful carol'],
      ['śpiewać *kolędy*', 'петь рождественские песни', 'to sing carols'],
      ['słowa *kolędy*', 'слова песни', 'the words of a carol'],
      ['płyta z *kolędami*', 'диск с рождественскими песнями', 'an album of carols'],
      [
        'ksiądz chodzi po *kolędzie*',
        'священник обходит дома прихожан',
        'the priest is making his Christmas visits',
      ],
    ],
    [
      [
        'W Wigilię śpiewamy *kolędy*, aż najmłodsi zasną.',
        'В сочельник мы поём рождественские песни, пока младшие не уснут.',
        'On Christmas Eve we sing carols until the little ones fall asleep.',
      ],
      [
        'Bociana zaśpiewała jedną *kolędę* tak głośno, że przyłączył się cały blok.',
        'Бочана спела одну рождественскую песню так громко, что подхватил весь дом.',
        'Bociana sang one carol so loudly that the whole building joined in.',
      ],
      [
        'Ksiądz przyjdzie do nas po *kolędzie* w piątek po południu.',
        'Священник придёт к нам с рождественским визитом в пятницу днём.',
        'The priest will make his Christmas visit to us on Friday afternoon.',
      ],
    ],
    [
      [
        'wspólne śpiewanie *kolęd*',
        'совместное пение рождественских песен',
        'singing carols together',
      ],
      [
        'chodzić po *kolędzie*',
        'обходить дома после Рождества',
        'to make the Christmas house calls',
      ],
    ]
  ),
  prezent: page(
    [
      'Coś, co dajesz komuś z okazji albo bez, żeby sprawić radość.',
      'Вещь, которую дарят, чтобы порадовать.',
      'Something you give somebody to please them.',
    ],
    [
      ['trafiony *prezent*', 'удачный подарок', 'just the right present'],
      ['szukać *prezentu*', 'искать подарок', 'to look for a present'],
      ['dostać coś w *prezencie*', 'получить что-то в подарок', 'to get something as a present'],
      ['kłopot z *prezentami*', 'проблема с подарками', 'the trouble with presents'],
      ['lista *prezentów*', 'список подарков', 'a list of presents'],
    ],
    [
      [
        'Co kupimy babci w *prezencie* na urodziny?',
        'Что мы подарим бабушке на день рождения?',
        'What shall we get granny for her birthday?',
      ],
      [
        'Teodor kupuje *prezenty* w marcu i w grudniu już nie pamięta, gdzie je schował.',
        'Теодор покупает подарки в марте, а в декабре уже не помнит, куда их спрятал.',
        'Teodor buys presents in March and by December can’t remember where he hid them.',
      ],
      [
        'Zachowaj paragon, gdyby *prezent* nie pasował.',
        'Сохрани чек на случай, если подарок не подойдёт.',
        'Keep the receipt in case the present doesn’t fit.',
      ],
    ],
    [
      ['*prezent* pod choinkę', 'подарок под ёлку', 'a Christmas present'],
      ['zapakować *prezent*', 'упаковать подарок', 'to wrap a present'],
    ],
    [
      'Ударение на первый слог: PRE-zent. «Подарить» – dać или podarować, а «в подарок» – w prezencie.',
      'The stress is on the first syllable: PRE-zent.',
    ]
  ),
  pisanka: page(
    [
      'Jajko ozdobione na Wielkanoc: malowane, drapane albo oklejane.',
      'Яйцо, украшенное к Пасхе: расписанное, процарапанное или оклеенное.',
      'An egg decorated for Easter: painted, scratched or covered with patterns.',
    ],
    [
      ['kolorowa *pisanka*', 'разноцветное пасхальное яйцо', 'a colourful Easter egg'],
      ['malować *pisanki*', 'расписывать пасхальные яйца', 'to paint Easter eggs'],
      ['włożyć *pisankę* do koszyczka', 'положить яйцо в корзинку', 'to put an egg in the basket'],
      [
        'konkurs na najładniejszą *pisankę*',
        'конкурс на самое красивое яйцо',
        'a contest for the prettiest egg',
      ],
      ['wzory na *pisankach*', 'узоры на яйцах', 'the patterns on the eggs'],
    ],
    [
      [
        'W sobotę przed Wielkanocą niesiemy *pisanki* w koszyczku do kościoła.',
        'В субботу перед Пасхой мы несём расписные яйца в корзинке в костёл.',
        'On the Saturday before Easter we take the painted eggs to church in a little basket.',
      ],
      [
        'Dzejson maluje *pisanki* z taką precyzją, jakby każda miała iść do muzeum.',
        'Джейсон расписывает яйца с такой точностью, будто каждое отправят в музей.',
        'Dzejson paints his eggs with such precision, you’d think each one was bound for a museum.',
      ],
      [
        'Dzieci zrobiły dwadzieścia *pisanek* i pomalowały przy okazji stół.',
        'Дети расписали двадцать яиц, а заодно и стол.',
        'The children painted twenty eggs, and the table while they were at it.',
      ],
    ],
    [
      ['barwniki do *pisanek*', 'красители для пасхальных яиц', 'Easter egg dyes'],
      ['*pisanki* w koszyczku', 'крашеные яйца в корзинке', 'eggs in the Easter basket'],
    ]
  ),
  sylwester: page(
    [
      'Ostatni wieczór roku i zabawa do północy albo dłużej.',
      'Последний вечер года и веселье до полуночи и дальше.',
      'The last evening of the year and the party that goes with it.',
    ],
    [
      ['udany *sylwester*', 'удачная новогодняя ночь', 'a good New Year’s Eve'],
      ['plany na *sylwestra*', 'планы на новогоднюю ночь', 'plans for New Year’s Eve'],
      ['przed *sylwestrem*', 'перед Новым годом', 'before New Year’s Eve'],
      ['po *sylwestrze*', 'после новогодней ночи', 'after New Year’s Eve'],
    ],
    [
      [
        'Co robisz w *sylwestra*?',
        'Что ты делаешь в новогоднюю ночь?',
        'What are you doing on New Year’s Eve?',
      ],
      [
        'W *sylwestra* pociągi bywają pełne, więc kup bilet wcześniej.',
        '31 декабря поезда бывают переполнены, так что купи билет заранее.',
        'Trains can be packed on New Year’s Eve, so buy your ticket early.',
      ],
      [
        'Pan Rudek przywitał *sylwestra* w piżamie i pożegnał go o dziesiątej.',
        'Рудек встретил новогодний вечер в пижаме и распрощался с ним в десять.',
        'Rudek greeted New Year’s Eve in his pyjamas and said goodbye to it at ten.',
      ],
    ],
    [
      [
        'bawić się na *sylwestrze*',
        'веселиться на новогодней вечеринке',
        'to be at a New Year’s Eve party',
      ],
      ['spędzać *sylwestra*', 'проводить новогоднюю ночь', 'to spend New Year’s Eve'],
    ],
    [
      'Sylwester – вечер 31 декабря, а Nowy Rok – 1 января. Проводить его – spędzać sylwestra.',
      'Sylwester is the 31st; Nowy Rok is the 1st of January.',
    ]
  ),
  fajerwerki: page(
    [
      'Kolorowe ognie, które z hukiem strzelają w niebo.',
      'Разноцветные огни, которые с грохотом взлетают в небо.',
      'Coloured lights that shoot into the sky with a bang.',
    ],
    [
      ['kolorowe *fajerwerki*', 'разноцветный фейерверк', 'colourful fireworks'],
      ['pokaz *fajerwerków*', 'праздничный салют', 'a firework display'],
      ['psy boją się *fajerwerków*', 'собаки боятся фейерверков', 'dogs are scared of fireworks'],
      ['miasto bez *fajerwerków*', 'город без фейерверков', 'a town without fireworks'],
      ['niebo rozświetlone *fajerwerkami*', 'небо в огнях фейерверка', 'a sky lit up by fireworks'],
      ['opowiadać o *fajerwerkach*', 'рассказывать о фейерверке', 'to talk about the fireworks'],
    ],
    [
      [
        'O północy z balkonu było widać *fajerwerki* nad całym miastem.',
        'В полночь с балкона был виден фейерверк над всем городом.',
        'At midnight we could see fireworks all over town from the balcony.',
      ],
      [
        'W tym roku zamiast *fajerwerków* na rynku będzie pokaz świateł.',
        'В этом году вместо фейерверка на площади будет световое шоу.',
        'This year there will be a light show on the square instead of fireworks.',
      ],
      [
        'Profesor przegapił *fajerwerki*, bo szukał okularów, żeby je zobaczyć.',
        'Профессор пропустил фейерверк, потому что искал очки, чтобы его увидеть.',
        'The professor missed the fireworks while looking for his glasses to see them.',
      ],
    ],
    [
      ['huk *fajerwerków*', 'грохот фейерверка', 'the bang of fireworks'],
      ['puszczać *fajerwerki*', 'запускать фейерверк', 'to set off fireworks'],
    ],
    [
      'Fajerwerki – во множественном числе и с глаголом во множественном: fajerwerki były piękne.',
      'In Polish fireworks are plural, and so is the verb: fajerwerki były piękne.',
    ]
  ),
  życzenia: page(
    [
      'Dobre słowa mówione albo pisane z okazji święta czy urodzin.',
      'Добрые слова к празднику или дню рождения: что мы желаем человеку.',
      'Kind words for a holiday or birthday: what you wish somebody.',
    ],
    [
      ['serdeczne *życzenia*', 'сердечные поздравления', 'warm wishes'],
      ['najlepsze *życzenia* dla mamy', 'самые лучшие пожелания маме', 'best wishes to your mum'],
      ['kartka z *życzeniami*', 'поздравительная открытка', 'a greetings card'],
      [
        '*życzeniom* nie było końca',
        'поздравлениям не было конца',
        'there was no end to the good wishes',
      ],
      [
        'mnóstwo *życzeń* od znajomych',
        'куча поздравлений от знакомых',
        'lots of good wishes from friends',
      ],
      ['dziękuję za *życzenia*', 'спасибо за поздравления', 'thank you for your wishes'],
    ],
    [
      [
        'Wszystkim w przychodni złożyłam *życzenia* i dostałam termin na marzec.',
        'Я поздравила всех в поликлинике и получила талон на март.',
        'I wished everyone at the clinic well and got an appointment for March.',
      ],
      [
        'Przed świętami wysyłam *życzenia* rodzinie za granicą.',
        'Перед праздниками я рассылаю поздравления родным за границей.',
        'Before the holidays I send greetings to my family abroad.',
      ],
      [
        'W audycji Karolina czyta *życzenia* od słuchaczy dla ich babć.',
        'В своей передаче Каролина читает поздравления, которые слушатели передают бабушкам.',
        'On her show Karolina reads out listeners’ greetings to their grannies.',
      ],
    ],
    [
      ['składać *życzenia*', 'поздравлять', 'to offer one’s good wishes'],
      ['*życzenia* z okazji urodzin', 'поздравления с днём рождения', 'birthday wishes'],
    ],
    [
      'Поздравить кого-то – złożyć komuś życzenia, человек в дательном: babci. По случаю – z okazji и родительный.',
      'To wish somebody a happy birthday or holiday is złożyć komuś życzenia, with the person in the dative.',
    ]
  ),
  imieniny: page(
    [
      'Dzień świętego o twoim imieniu. W Polsce wielu ludzi obchodzi go jak urodziny.',
      'День, который в календаре отмечен твоим именем. Многие в Польше празднуют его как день рождения.',
      'The day your name has in the calendar. Many Poles celebrate it like a birthday.',
    ],
    [
      ['*imieniny* mamy', 'мамины именины', 'mum’s name day'],
      ['zaprosić na *imieniny*', 'пригласить на именины', 'to invite somebody to a name day party'],
      ['kwiaty z okazji *imienin*', 'цветы к именинам', 'flowers for a name day'],
      ['przed *imieninami*', 'перед именинами', 'before the name day'],
      ['spotkać się na *imieninach*', 'встретиться на именинах', 'to meet at a name day party'],
    ],
    [
      [
        'Powiedz mi, kiedy masz *imieniny*.',
        'Скажи мне, когда у тебя именины.',
        'Tell me when your name day is.',
      ],
      [
        'W biurze solenizant przynosi na *imieniny* ciasto, a koledzy – życzenia.',
        'На работе именинник приносит на именины пирог, а коллеги – добрые пожелания.',
        'At work you bring a cake on your name day, and your colleagues bring their good wishes.',
      ],
      [
        'Szarlotka zapomniała o własnych *imieninach* i bardzo się zdziwiła na widok tortu.',
        'Шарлотка забыла о собственных именинах и очень удивилась, увидев торт.',
        'Szarlotka forgot her own name day and was very surprised by the cake.',
      ],
    ],
    [
      ['obchodzić *imieniny*', 'отмечать именины', 'to celebrate a name day'],
      ['iść na *imieniny*', 'идти на именины', 'to go to a name day party'],
    ],
    [
      'Imieniny – только во множественном: te imieniny, udane imieniny, jedne imieniny.',
      'Imieniny is always plural: te imieniny, udane imieniny.',
    ]
  ),
  przebranie: page(
    [
      'Strój, w którym udajesz kogoś innego, na przykład na balu.',
      'Наряд, в котором изображают кого-то другого, например на утреннике.',
      'An outfit that turns you into somebody else, for a party for instance.',
    ],
    [
      ['zabawne *przebranie*', 'смешной костюм', 'a funny costume'],
      ['szukać *przebrania*', 'искать костюм', 'to look for a costume'],
      ['w *przebraniu* kota', 'в костюме кота', 'dressed up as a cat'],
      [
        'nagroda za najlepsze *przebranie*',
        'приз за лучший костюм',
        'a prize for the best costume',
      ],
      ['sklep z *przebraniami*', 'магазин карнавальных костюмов', 'a fancy-dress shop'],
    ],
    [
      [
        'Teodor zrobił *przebranie* robota z kartonów po paczkach.',
        'Теодор сделал костюм робота из коробок от посылок.',
        'Teodor made a robot costume out of parcel boxes.',
      ],
      [
        'Bez *przebrania* na ten bal nie wpuszczają nawet rodziców.',
        'Без костюма на этот праздник не пускают даже родителей.',
        'Without a costume even parents aren’t let into this party.',
      ],
      [
        'Dzejson chodził w *przebraniu* anioła i nikt nie śmiał mu odmówić pierników.',
        'Джейсон ходил в костюме ангела, и никто не смел отказать ему в прянике.',
        'Dzejson went round dressed as an angel, and nobody dared refuse him a gingerbread biscuit.',
      ],
    ],
    [
      ['*przebranie* na bal', 'костюм на праздник', 'a costume for a party'],
      ['chodzić w *przebraniu*', 'ходить ряженым', 'to go about in costume'],
    ],
    [
      'Нарядиться пиратом – przebrać się za pirata, с предлогом za. Обычная одежда – ubranie.',
      'To dress up as a pirate is przebrać się za pirata, with za. Ordinary clothes are ubranie.',
    ]
  ),
  zwyczaj: page(
    [
      'To, co ludzie zwykle robią w danej sytuacji, bo tak się przyjęło.',
      'То, что принято делать в таких случаях. Так же говорят и о личной привычке: mam w zwyczaju.',
      'What people usually do because that is the done thing.',
    ],
    [
      ['stary *zwyczaj*', 'старый обычай', 'an old custom'],
      ['zgodnie ze *zwyczajem*', 'по обычаю', 'according to custom'],
      ['polskie *zwyczaje* świąteczne', 'польские праздничные обычаи', 'Polish holiday customs'],
      [
        'nie mam w *zwyczaju* się spóźniać',
        'не в моих правилах опаздывать',
        'I’m not in the habit of being late',
      ],
      [
        'opowiedz o *zwyczajach* w swoim kraju',
        'расскажи об обычаях в своей стране',
        'tell me about customs in your country',
      ],
    ],
    [
      [
        'W wielu polskich domach jest *zwyczaj*, że buty zdejmuje się w przedpokoju.',
        'Во многих польских домах принято разуваться в прихожей.',
        'In many Polish homes it’s customary to take your shoes off in the hall.',
      ],
      [
        'Pan Rudek przestrzega tylko jednego *zwyczaju*: drzemki po obiedzie.',
        'Рудек соблюдает только один обычай – сон после обеда.',
        'Rudek observes just one custom: the after-lunch nap.',
      ],
      [
        'Każda rodzina ma swoje *zwyczaje* przy wigilijnym stole.',
        'В каждой семье за рождественским столом свои обычаи.',
        'Every family has its own customs at the Christmas Eve table.',
      ],
    ],
    [
      ['*zwyczaj* nakazuje', 'обычай велит', 'custom requires'],
      ['mieć w *zwyczaju*', 'иметь обыкновение', 'to be in the habit of'],
    ]
  ),
  obchodzić: page(
    [
      'Uroczyście pamiętać o jakimś dniu: z tortem, gośćmi albo dniem wolnym.',
      'Отмечать какой-то день: с тортом, гостями или выходным.',
      'To mark a special day, with a cake, guests or time off.',
    ],
    [
      [
        '*obchodzę* urodziny w maju',
        'я отмечаю день рождения в мае',
        'I celebrate my birthday in May',
      ],
      [
        'jak *obchodzicie* święta?',
        'как вы отмечаете праздники?',
        'how do you celebrate the holidays?',
      ],
      ['nie *obchodziliśmy* imienin', 'мы не отмечали именины', 'we didn’t celebrate name days'],
      [
        'jak tu *obchodzą* Wielkanoc?',
        'как здесь празднуют Пасху?',
        'how do they celebrate Easter here?',
      ],
    ],
    [
      [
        'W tym roku nasza przychodnia *obchodzi* dwudziestolecie.',
        'В этом году нашей поликлинике исполняется двадцать лет.',
        'Our clinic is celebrating its twentieth birthday this year.',
      ],
      [
        'W mojej rodzinie *obchodzi* się i urodziny, i imieniny, więc ciasto jest często.',
        'В моей семье отмечают и дни рождения, и именины, так что пирог бывает часто.',
        'My family celebrates both birthdays and name days, so there’s often cake.',
      ],
      [
        'Pan Rudek *obchodzi* urodziny po cichu i gasi światło, gdy ktoś dzwoni do drzwi.',
        'Рудек отмечает день рождения втихую и гасит свет, когда звонят в дверь.',
        'Rudek celebrates his birthday quietly and turns off the light when the doorbell rings.',
      ],
    ],
    [
      ['*obchodzić* urodziny', 'отмечать день рождения', 'to celebrate a birthday'],
      ['hucznie *obchodzić*', 'шумно праздновать', 'to celebrate in style'],
    ],
    [
      'У obchodzić есть и другое значение: nic mnie to nie obchodzi – «мне до этого нет дела».',
      'Obchodzić also means to concern: nic mnie to nie obchodzi is “I don’t care”.',
    ]
  ),
  uroczystość: page(
    [
      'Ważne, oficjalne albo rodzinne wydarzenie, na które ubieramy się elegancko.',
      'Важное событие, официальное или семейное, на которое принято наряжаться.',
      'An important official or family occasion that people dress up for.',
    ],
    [
      ['rodzinna *uroczystość*', 'семейное торжество', 'a family occasion'],
      ['zaproszenie na *uroczystość*', 'приглашение на церемонию', 'an invitation to a ceremony'],
      ['przed *uroczystością*', 'перед церемонией', 'before the ceremony'],
      ['zmęczony po *uroczystościach*', 'уставший после торжеств', 'tired after the celebrations'],
      ['sala na *uroczystości*', 'зал для торжеств', 'a function room'],
      [
        'koniec oficjalnej części *uroczystości*',
        'конец официальной части торжества',
        'the end of the official part',
      ],
    ],
    [
      [
        '*Uroczystość* w szkole zaczyna się o dziesiątej, przyjdź trochę wcześniej.',
        'Торжество в школе начинается в десять, приходи чуть раньше.',
        'The school ceremony starts at ten, so come a little early.',
      ],
      [
        'Na *uroczystości* otwarcia mostu zabrakło tylko nożyczek.',
        'На церемонии открытия моста не хватало только ножниц.',
        'The only thing missing at the bridge’s opening ceremony was the scissors.',
      ],
      [
        'Bociana śpiewa na *uroczystościach* w urzędzie miasta.',
        'Бочана поёт на торжествах в мэрии.',
        'Bociana sings at ceremonies at the town hall.',
      ],
    ],
    [
      ['*uroczystość* wręczenia nagród', 'церемония вручения наград', 'an awards ceremony'],
      ['wziąć udział w *uroczystości*', 'принять участие в церемонии', 'to attend a ceremony'],
    ]
  ),
  cmentarz: page(
    [
      'Miejsce, gdzie są groby. Przychodzi się tam, żeby pamiętać o bliskich.',
      'Место, где находятся могилы. Сюда приходят, чтобы вспомнить близких.',
      'The place where graves are. People come here to remember those they love.',
    ],
    [
      ['stary *cmentarz*', 'старое кладбище', 'an old cemetery'],
      ['brama *cmentarza*', 'ворота кладбища', 'the cemetery gate'],
      ['spacer po *cmentarzu*', 'прогулка по кладбищу', 'a walk through the cemetery'],
      [
        'kwiaciarnia przed *cmentarzem*',
        'цветочный киоск у кладбища',
        'the flower stall outside the cemetery',
      ],
      ['autobusy na *cmentarze*', 'автобусы до кладбищ', 'buses to the cemeteries'],
    ],
    [
      [
        'We Wszystkich Świętych na *cmentarz* kursują dodatkowe autobusy.',
        'В День всех святых до кладбища ходят дополнительные автобусы.',
        'Extra buses run to the cemetery on All Saints’ Day.',
      ],
      [
        'Na *cmentarzu* mama opowiada nam, jaki był dziadek i co lubił.',
        'На кладбище мама рассказывает нам, каким был дедушка и что он любил.',
        'At the cemetery mum tells us what grandad was like and what he loved.',
      ],
      [
        'Ten stary *cmentarz* jest cichy i zielony jak park.',
        'Это старое кладбище тихое и зелёное, как парк.',
        'This old cemetery is as quiet and green as a park.',
      ],
    ],
    [
      ['iść na *cmentarz*', 'идти на кладбище', 'to go to the cemetery'],
      ['*cmentarz* komunalny', 'городское кладбище', 'a municipal cemetery'],
    ],
    [
      'Идти на кладбище – na cmentarz, быть там – na cmentarzu, не w.',
      'It is na: na cmentarz, na cmentarzu.',
    ]
  ),
  znicz: page(
    [
      'Świeca w szklanej osłonie, którą stawia się na grobie na znak pamięci.',
      'Свеча в стакане с крышкой, которую ставят на могилу в знак памяти.',
      'A candle in a glass holder, placed on a grave in remembrance.',
    ],
    [
      ['czerwony *znicz*', 'красная лампада', 'a red grave candle'],
      ['światło *znicza*', 'свет лампады', 'the light of the candle'],
      ['stoisko ze *zniczami*', 'прилавок с лампадами', 'a candle stall'],
      ['kupić dwa *znicze*', 'купить две лампады', 'to buy two grave candles'],
      ['wkłady do *zniczy*', 'сменные свечи для лампад', 'refills for grave candles'],
    ],
    [
      [
        'Po drodze na cmentarz kupimy *znicze* i kwiaty.',
        'По дороге на кладбище мы купим лампады и цветы.',
        'On the way to the cemetery we’ll buy candles and flowers.',
      ],
      [
        'Zapaliliśmy *znicz* także na grobie, o którym nikt już chyba nie pamiętał.',
        'Мы зажгли лампаду и на могиле, о которой, кажется, уже никто не помнил.',
        'We also lit a candle on a grave that seemed to have been forgotten.',
      ],
      [
        'Wiatr zgasił *znicz*, więc wnuczka spokojnie zapaliła go jeszcze raz.',
        'Ветер задул лампаду, и внучка спокойно зажгла её снова.',
        'The wind blew the candle out, and the little girl calmly lit it again.',
      ],
    ],
    [
      ['zapalić *znicz*', 'зажечь лампаду', 'to light a grave candle'],
      ['*znicz* olimpijski', 'олимпийский огонь', 'the Olympic flame'],
    ]
  ),
  niespodzianka: page(
    [
      'Coś miłego, czego ktoś się nie spodziewa.',
      'Что-то приятное, чего человек не ждёт.',
      'Something nice that a person isn’t expecting.',
    ],
    [
      ['miła *niespodzianka*', 'приятный сюрприз', 'a nice surprise'],
      ['mam dla ciebie *niespodziankę*', 'у меня для тебя сюрприз', 'I have a surprise for you'],
      ['lubię *niespodzianki*', 'я люблю сюрпризы', 'I like surprises'],
      ['dzień bez *niespodzianek*', 'день без сюрпризов', 'a day without surprises'],
      [
        'jajko z *niespodzianką*',
        'шоколадное яйцо с сюрпризом',
        'a chocolate egg with a surprise inside',
      ],
    ],
    [
      [
        'Zrobiliśmy mamie *niespodziankę* i posprzątaliśmy całe mieszkanie.',
        'Мы устроили маме сюрприз и убрали всю квартиру.',
        'We surprised mum by cleaning the whole flat.',
      ],
      [
        'W torebce od Szarlotki była *niespodzianka*: jeszcze ciepłe rogaliki.',
        'В пакете от Шарлотки был сюрприз: ещё тёплые рогалики.',
        'There was a surprise in the bag from Szarlotka: rolls that were still warm.',
      ],
      [
        'Teodor nie lubi *niespodzianek*, więc o swoim przyjęciu wie od tygodnia.',
        'Теодор не любит сюрпризов, поэтому о вечеринке в свою честь знает уже неделю.',
        'Teodor doesn’t like surprises, so he has known about his party for a week.',
      ],
    ],
    [
      ['zrobić komuś *niespodziankę*', 'сделать кому-то сюрприз', 'to surprise somebody'],
      ['przyjęcie *niespodzianka*', 'вечеринка-сюрприз', 'a surprise party'],
    ]
  ),
  udekorować: page(
    [
      'Dodać coś ładnego, żeby rzecz albo pokój wyglądały świątecznie.',
      'Добавить что-то красивое, чтобы вещь или комната выглядели празднично.',
      'To add pretty things so that something looks festive.',
    ],
    [
      ['*udekorować* salę', 'украсить зал', 'to decorate the hall'],
      ['*udekorujmy* stół', 'давайте украсим стол', 'let’s decorate the table'],
      [
        '*udekorowała* okno gwiazdkami',
        'она украсила окно звёздочками',
        'she decorated the window with stars',
      ],
      ['*dekoruję* pierniki', 'я украшаю пряники', 'I’m icing the gingerbread'],
      ['już *dekorują* miasto', 'город уже украшают', 'they’re already decorating the town'],
    ],
    [
      [
        'Przed balem musimy *udekorować* salę gimnastyczną balonami.',
        'Перед балом нам надо украсить спортзал шарами.',
        'We have to decorate the gym with balloons before the ball.',
      ],
      [
        'Szarlotka *dekoruje* mazurek orzechami i nie wolno się wtedy do niej odzywać.',
        'Шарлотка украшает пасхальный пирог орехами, и разговаривать с ней в это время нельзя.',
        'Szarlotka is decorating the Easter tart with nuts and mustn’t be spoken to.',
      ],
      [
        'Sąsiedzi *udekorowali* balkon tyloma lampkami, że czytam przy nich w łóżku.',
        'Соседи украсили балкон таким количеством огоньков, что я читаю при них в постели.',
        'The neighbours have put so many lights on their balcony that I read in bed by them.',
      ],
    ],
    [
      ['*udekorować* tort', 'украсить торт', 'to decorate a cake'],
      ['*udekorować* świątecznie', 'празднично украсить', 'to decorate for the holidays'],
    ],
    [
      'Про ёлку чаще говорят ubierać choinkę, а dekorować – про стол, зал, торт, окно.',
      'A tree is usually “dressed”, ubierać choinkę; tables, rooms and cakes are decorated.',
    ]
  ),
  ozdoba: page(
    [
      'Rzecz, która ma tylko ładnie wyglądać, na przykład bombka.',
      'Вещь, нужная для красоты, например ёлочный шар.',
      'A thing that is there just to look nice, such as a bauble.',
    ],
    [
      ['świąteczna *ozdoba*', 'праздничное украшение', 'a festive decoration'],
      ['pudło z *ozdobami*', 'коробка с украшениями', 'a box of decorations'],
      ['robić *ozdoby* z papieru', 'делать украшения из бумаги', 'to make paper decorations'],
      ['stół bez *ozdób*', 'стол без украшений', 'a table without decorations'],
      [
        'powiesić *ozdobę* na drzwiach',
        'повесить украшение на дверь',
        'to hang a decoration on the door',
      ],
    ],
    [
      [
        'Pudło z *ozdobami* stoi w piwnicy za rowerem.',
        'Коробка с ёлочными игрушками стоит в подвале за велосипедом.',
        'The box of decorations is in the cellar behind the bike.',
      ],
      [
        'Młodszy wnuk uważa, że każda *ozdoba*, która wisi nisko, należy do niego.',
        'Младший внук считает, что любое украшение, которое висит низко, принадлежит ему.',
        'My younger grandson believes that any decoration hanging low belongs to him.',
      ],
      [
        'Na kiermaszu kupiłam ręcznie robione *ozdoby* z drewna.',
        'На ярмарке я купила деревянные украшения ручной работы.',
        'At the fair I bought some handmade wooden decorations.',
      ],
    ],
    [
      ['*ozdoby* choinkowe', 'ёлочные игрушки', 'Christmas tree decorations'],
      ['*ozdoba* stołu', 'украшение стола', 'a table decoration'],
    ],
    [
      'Ozdoba – украшение вещи или дома. Кольца и серьги – это biżuteria.',
      'Ozdoba decorates a thing or a room; rings and earrings are biżuteria.',
    ]
  ),
  gospodarz: page(
    [
      'Ten, kto przyjmuje gości u siebie. Kobieta to gospodyni.',
      'Тот, кто принимает гостей у себя. Женщина – gospodyni.',
      'The one who receives guests at home. A woman is a gospodyni.',
    ],
    [
      ['miły *gospodarz*', 'радушный хозяин', 'a kind host'],
      ['podziękować *gospodarzom*', 'поблагодарить хозяев', 'to thank your hosts'],
      ['prezent dla *gospodarza*', 'подарок хозяину', 'a present for the host'],
      ['rozmawiać z *gospodarzem*', 'разговаривать с хозяином', 'to talk to the host'],
      ['znamy *gospodarzy* od lat', 'мы знаем хозяев много лет', 'we’ve known our hosts for years'],
    ],
    [
      [
        '*Gospodarze* powitali nas chlebem, herbatą i kapciami.',
        'Хозяева встретили нас хлебом, чаем и тапочками.',
        'Our hosts welcomed us with bread, tea and slippers.',
      ],
      [
        'Wypada przynieść *gospodarzowi* drobiazg, na przykład ciasto.',
        'Принято принести хозяину что-нибудь небольшое, например пирог.',
        'It’s polite to bring the host a little something, such as a cake.',
      ],
      [
        'Kiedy *gospodarz* zaczyna ziewać, czas szukać płaszcza.',
        'Когда хозяин начинает зевать, пора искать пальто.',
        'When the host starts yawning, it’s time to look for your coat.',
      ],
    ],
    [
      ['*gospodarz* przyjęcia', 'хозяин вечера', 'the party’s host'],
      ['*gospodarz* domu', 'смотритель дома, дворник', 'a building caretaker'],
    ],
    [
      'Хозяин квартиры или собаки – właściciel. А gospodarz – тот, кто принимает гостей, и ещё фермер.',
      'The owner of a flat or a dog is właściciel. A gospodarz is a host, and also a farmer.',
    ]
  ),
};
