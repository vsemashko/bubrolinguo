import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  burza: page(
    [
      'Deszcz, wiatr, grzmoty i błyskawice naraz. Lepiej wtedy nie stać pod drzewem.',
      'Дождь, ветер, гром и молния сразу. Под деревом в это время лучше не стоять.',
      'Rain, wind, thunder and lightning all at once. Not the time to stand under a tree.',
    ],
    [
      ['idzie *burza*', 'надвигается гроза', 'a storm is coming'],
      ['boi się *burzy*', 'боится грозы', 'is afraid of thunderstorms'],
      ['zapowiadają *burzę*', 'обещают грозу', 'a storm is forecast'],
      ['schować się przed *burzą*', 'спрятаться от грозы', 'to take shelter from the storm'],
      ['lato pełne *burz*', 'лето, полное гроз', 'a summer full of storms'],
    ],
    [
      [
        '*Burza* przeszła bokiem, ale prąd na wszelki wypadek i tak wyłączyli.',
        'Гроза прошла стороной, но свет на всякий случай всё равно отключили.',
        'The storm passed us by, but they cut the power anyway, just in case.',
      ],
      [
        'W górach *burza* przychodzi szybko, więc na szlak lepiej wyjść rano.',
        'В горах гроза приходит быстро, поэтому на маршрут лучше выходить утром.',
        'In the mountains storms come fast, so it’s better to set off in the morning.',
      ],
      [
        'Nowa fryzura Karoliny wywołała w internecie prawdziwą *burzę*.',
        'Новая причёска Каролины вызвала в интернете настоящую бурю.',
        'Karolina’s new hairstyle caused quite a storm online.',
      ],
    ],
    [
      ['gwałtowna *burza*', 'сильная гроза', 'a violent storm'],
      ['*burza* mózgów', 'мозговой штурм', 'a brainstorm'],
      ['cisza przed *burzą*', 'затишье перед бурей', 'the calm before the storm'],
    ],
    [
      'Burza – обычно гроза, а не буря. Сильный ветер без грома – wichura, буря на море – sztorm. А польское groza – это ужас.',
      'A burza usually comes with thunder. A strong wind alone is wichura, and a storm at sea is sztorm.',
    ]
  ),
  ulewa: page(
    [
      'Bardzo mocny deszcz. Zwykle trwa krótko, ale skarpetki są mokre od razu.',
      'Очень сильный дождь. Обычно он короткий, но носки промокают сразу.',
      'Very heavy rain. It’s usually short, but your socks are wet at once.',
    ],
    [
      ['straszna *ulewa*', 'ужасный ливень', 'a terrible downpour'],
      ['zmoknąć w czasie *ulewy*', 'промокнуть во время ливня', 'to get soaked in a downpour'],
      ['wyjść w taką *ulewę*', 'выйти в такой ливень', 'to go out in such a downpour'],
      [
        'piwnica zalana po *ulewie*',
        'подвал, затопленный после ливня',
        'a cellar flooded after a downpour',
      ],
      ['lipiec pełen *ulew*', 'июль, полный ливней', 'a July full of downpours'],
    ],
    [
      [
        'Przed *ulewą* schowaliśmy się w cukierni i wyszliśmy dopiero po trzecim pączku.',
        'От ливня мы спрятались в кондитерской и вышли только после третьего пончика.',
        'We hid from the downpour in a cake shop and only came out after the third doughnut.',
      ],
      [
        '*Ulewa* trwała dziesięć minut, a woda stoi na ulicy do dziś.',
        'Ливень шёл десять минут, а вода стоит на улице до сих пор.',
        'The downpour lasted ten minutes, and the street is still under water today.',
      ],
      [
        'Po nocnych *ulewach* pociągi do Zakopanego mają godzinę opóźnienia.',
        'После ночных ливней поезда в Закопане опаздывают на час.',
        'After last night’s downpours, trains to Zakopane are running an hour late.',
      ],
    ],
    [
      ['nagła *ulewa*', 'внезапный ливень', 'a sudden downpour'],
      ['przeczekać *ulewę*', 'переждать ливень', 'to wait out a downpour'],
    ],
    [
      'Ulewa – это только вода с неба. Если гремит и сверкает, это уже burza. «Льёт как из ведра» – leje jak z cebra.',
      'An ulewa is just water. Once there’s thunder and lightning, it’s a burza. “It’s pouring” is leje.',
    ]
  ),
  upał: page(
    [
      'Kiedy jest trzydzieści stopni albo więcej, a asfalt klei się do butów.',
      'Когда на улице тридцать градусов и больше, а асфальт липнет к обуви.',
      'When it’s thirty degrees or more and the tarmac sticks to your shoes.',
    ],
    [
      ['straszny *upał*', 'ужасная жара', 'terrible heat'],
      ['dziesięć dni *upału*', 'десять дней жары', 'ten days of heat'],
      ['zmęczony *upałem*', 'уставший от жары', 'worn out by the heat'],
      ['lipcowe *upały*', 'июльская жара', 'the July heat'],
      [
        'podczas *upałów* pij dużo wody',
        'в жару пей побольше воды',
        'drink plenty of water in hot weather',
      ],
    ],
    [
      [
        'W ten *upał* Szarlotka piecze tylko w nocy, a cały blok budzi się głodny.',
        'В эту жару Шарлотка печёт только по ночам, и весь дом просыпается голодным.',
        'In this heat Szarlotka only bakes at night, and the whole block wakes up hungry.',
      ],
      [
        'Mamy piąty dzień *upałów* i w całym mieście nie ma już ani jednego wentylatora.',
        'Пятый день жары, и во всём городе не осталось ни одного вентилятора.',
        'It’s day five of the heatwave, and there isn’t a single fan left in the whole city.',
      ],
      [
        'Nie wychodź z psem w największy *upał*, bo chodnik parzy go w łapy.',
        'Не выходи с собакой в самую жару: тротуар обжигает ей лапы.',
        'Don’t walk the dog in the worst of the heat: the pavement burns its paws.',
      ],
    ],
    [
      ['fala *upałów*', 'волна жары', 'a heatwave'],
      ['nieznośny *upał*', 'невыносимая жара', 'unbearable heat'],
    ],
    [
      'Upał – это о погоде. В душной комнате или у плиты скажут иначе: ale tu gorąco!',
      'Upał is about the weather. In a stuffy room or a hot kitchen people say: ale tu gorąco!',
    ]
  ),
  mróz: page(
    [
      'Temperatura spada poniżej zera, a zimno szczypie w nos.',
      'Температура падает ниже нуля, и холод щиплет за нос.',
      'The temperature drops below zero, and the cold nips your nose.',
    ],
    [
      ['siarczysty *mróz*', 'трескучий мороз', 'a bitter frost'],
      ['pięć stopni *mrozu*', 'пять градусов мороза', 'five degrees below zero'],
      ['stać na *mrozie*', 'стоять на морозе', 'to stand out in the freezing cold'],
      [
        'chronić rośliny przed *mrozem*',
        'беречь растения от мороза',
        'to protect plants from frost',
      ],
      ['pierwsze *mrozy*', 'первые морозы', 'the first frosts'],
    ],
    [
      [
        'Na takim *mrozie* bateria w telefonie wystarcza na jedno „halo”.',
        'На таком морозе батареи в телефоне хватает на одно «алло».',
        'In this cold a phone battery lasts for exactly one “hello”.',
      ],
      [
        '*Mróz* namalował na szybie kwiaty, a profesor próbował je podlać.',
        'Мороз нарисовал на стекле цветы, а профессор пытался их полить.',
        'The frost painted flowers on the window, and the professor tried to water them.',
      ],
      [
        'W nocy ma być *mróz*, więc wieczorem posypaliśmy chodnik solą.',
        'Ночью обещают мороз, поэтому вечером мы посыпали тротуар солью.',
        'They say it’ll freeze tonight, so in the evening we salted the pavement.',
      ],
    ],
    [
      ['silny *mróz*', 'сильный мороз', 'a hard frost'],
      ['*mróz* trzyma', 'мороз держится', 'the frost is holding'],
    ],
    [
      'Белый иней на траве или на стекле машины – это szron. Mróz – сам холод ниже нуля: na dworze jest mróz.',
      'The white stuff on the grass or the windscreen is szron. Mróz is the cold itself, anything below zero.',
    ]
  ),
  mgła: page(
    [
      'Chmura, która zeszła na ziemię i zasłoniła drogę.',
      'Облако, которое спустилось на землю и закрыло дорогу.',
      'A cloud that has come down to the ground and hidden the road.',
    ],
    [
      ['gęsta *mgła*', 'густой туман', 'thick fog'],
      ['jechać we *mgle*', 'ехать в тумане', 'to drive in fog'],
      [
        'lot odwołany z powodu *mgły*',
        'рейс отменён из-за тумана',
        'a flight cancelled because of fog',
      ],
      ['góry za *mgłą*', 'горы за туманом', 'mountains behind the fog'],
      ['jesień pełna *mgieł*', 'осень, полная туманов', 'an autumn full of fogs'],
    ],
    [
      [
        'W tej *mgle* pan Rudek ukłonił się słupowi, a słup nie odpowiedział.',
        'В этом тумане Рудек поклонился столбу, а столб не ответил.',
        'In this fog Rudek bowed to a lamp post, and it didn’t answer.',
      ],
      [
        'We *mgle* jedź wolno i włącz światła przeciwmgielne.',
        'В тумане езжай медленно и включи противотуманные фары.',
        'In fog, drive slowly and put your fog lights on.',
      ],
      [
        'Około dziesiątej *mgła* opadła i okazało się, że stoimy przed własnym domem.',
        'Около десяти туман рассеялся, и оказалось, что мы стоим перед собственным домом.',
        'Around ten the fog lifted, and it turned out we were standing outside our own house.',
      ],
    ],
    [
      ['*mgła* opada', 'туман рассеивается', 'the fog is lifting'],
      ['pamiętać jak przez *mgłę*', 'помнить как в тумане', 'to remember only vaguely'],
    ],
    [
      'В тумане – we mgle: перед этим словом предлог получает лишнее e. А польское tuman – это облако пыли или снега.',
      'In fog is we mgle: before this word the preposition gets an extra e.',
    ]
  ),
  błoto: page(
    [
      'Ziemia po deszczu: mokra, miękka i bardzo przywiązana do butów.',
      'Земля после дождя: мокрая, мягкая и очень любит обувь.',
      'Earth after rain: wet, soft and very fond of shoes.',
    ],
    [
      ['buty całe w *błocie*', 'ботинки все в грязи', 'shoes covered in mud'],
      ['wdepnąć w *błoto*', 'наступить в грязь', 'to step in the mud'],
      ['spodnie ochlapane *błotem*', 'брюки, забрызганные грязью', 'trousers splashed with mud'],
      ['oczyścić rower z *błota*', 'очистить велосипед от грязи', 'to clean the mud off a bike'],
    ],
    [
      [
        'Po koncercie w parku wyciągnęliśmy z *błota* trzy buty, każdy inny.',
        'После концерта в парке мы вытащили из грязи три ботинка, и все разные.',
        'After the concert in the park we pulled three shoes out of the mud, all different.',
      ],
      [
        'Samochód ugrzązł w *błocie* i musieliśmy poprosić rolnika o traktor.',
        'Машина застряла в грязи, и пришлось просить фермера выручить нас трактором.',
        'The car got stuck in the mud, and we had to ask a farmer for his tractor.',
      ],
      [
        'Karolina zaplanowała piknik w białych spodniach, ale *błoto* miało inne plany.',
        'Каролина запланировала пикник в белых брюках, но у грязи были другие планы.',
        'Karolina planned a picnic in white trousers, but the mud had other plans.',
      ],
    ],
    [
      ['*błoto* pośniegowe', 'снежная каша', 'slush'],
      [
        'wyrzucić pieniądze w *błoto*',
        'выбросить деньги на ветер',
        'to throw money down the drain',
      ],
    ],
    [
      'Błoto – не болото: болото по-польски bagno. А грязь в квартире, без земли и дождя, – brud.',
      'Mud is błoto, a bog is bagno, and ordinary dirt in the flat is brud.',
    ]
  ),
  cień: page(
    [
      'Miejsce, gdzie nie dochodzi słońce. Także ciemny kształt, który wszędzie za tobą chodzi.',
      'Место, куда не достаёт солнце. А ещё тёмный силуэт, который ходит за тобой по пятам.',
      'A place the sun doesn’t reach, and also the dark shape that follows you everywhere.',
    ],
    [
      ['usiąść w *cieniu*', 'сесть в тени', 'to sit in the shade'],
      ['szukać *cienia*', 'искать тень', 'to look for some shade'],
      ['długi *cień*', 'длинная тень', 'a long shadow'],
      [
        'kot walczy z własnym *cieniem*',
        'кот воюет с собственной тенью',
        'the cat is fighting its own shadow',
      ],
      ['*cienie* na ścianie', 'тени на стене', 'shadows on the wall'],
    ],
    [
      [
        'To drzewo daje tyle *cienia*, że w lipcu parkuje pod nim pół osiedla.',
        'Это дерево даёт столько тени, что в июле под ним паркуется полрайона.',
        'This tree gives so much shade that half the estate parks under it in July.',
      ],
      [
        'Pan Rudek przestraszył się własnego *cienia* i od razu kazał mu być ciszej.',
        'Рудек испугался собственной тени и тут же велел ей вести себя потише.',
        'Rudek was startled by his own shadow and at once told it to keep the noise down.',
      ],
      [
        'W *cieniu* jest dwadzieścia osiem stopni, a na balkonie można smażyć jajka.',
        'В тени двадцать восемь градусов, а на балконе можно жарить яичницу.',
        'It’s twenty-eight in the shade, and you could fry eggs on the balcony.',
      ],
    ],
    [
      ['rzucać *cień*', 'отбрасывать тень', 'to cast a shadow'],
      ['bez *cienia* wątpliwości', 'без тени сомнения', 'without a shadow of a doubt'],
      ['*cienie* do powiek', 'тени для век', 'eyeshadow'],
    ],
    [
      'В польском тень мужского рода: ten cień, długi cień, nie ma cienia.',
      'Shade and shadow are one word: w cieniu is in the shade, and mój cień is my shadow.',
    ]
  ),
  prognoza: page(
    [
      'Ktoś mówi dziś, co będzie jutro. Najczęściej chodzi o pogodę.',
      'Сегодня говорят, что будет завтра. Чаще всего речь о погоде.',
      'Somebody tells you today what tomorrow will be like. It’s mostly about the weather.',
    ],
    [
      ['sprawdzić *prognozę*', 'посмотреть прогноз', 'to check the forecast'],
      [
        'według *prognozy* będzie padać',
        'по прогнозу будет дождь',
        'according to the forecast, it’s going to rain',
      ],
      ['zgodnie z *prognozą*', 'как и обещал прогноз', 'as forecast'],
      ['co mówią w *prognozie*?', 'что говорят в прогнозе?', 'what does the forecast say?'],
      ['nie wierzyć *prognozom*', 'не верить прогнозам', 'not to trust forecasts'],
    ],
    [
      [
        '*Prognoza* zapowiadała lekki wiatr, a nasz namiot znaleźliśmy w sąsiedniej wsi.',
        'Прогноз обещал лёгкий ветер, а нашу палатку мы нашли в соседней деревне.',
        'The forecast promised a light wind, and we found our tent in the next village.',
      ],
      [
        'Teodor sprawdza trzy *prognozy* i wybiera tę, która najbardziej mu się podoba.',
        'Теодор смотрит три прогноза и выбирает тот, который ему больше нравится.',
        'Teodor checks three forecasts and picks the one he likes best.',
      ],
      [
        'Według *prognoz* ekonomistów ceny mieszkań w tym roku nie spadną.',
        'По прогнозам экономистов, цены на квартиры в этом году не упадут.',
        'Economists forecast that flat prices won’t fall this year.',
      ],
    ],
    [
      ['*prognoza* pogody', 'прогноз погоды', 'the weather forecast'],
      ['*prognoza* długoterminowa', 'долгосрочный прогноз', 'a long-range forecast'],
    ],
    [
      'По прогнозу – według prognozy, а не «po prognozie»: po prognozie значит «после прогноза».',
      '“According to the forecast” is według prognozy. Po prognozie would mean “after the forecast”.',
    ]
  ),
  parasol: page(
    [
      'Rozkłada się go nad głową, kiedy pada. Duży stoi na plaży i chroni przed słońcem.',
      'Его раскрывают над головой, когда идёт дождь. Большой стоит на пляже и защищает от солнца.',
      'You put it up over your head when it rains. A big one stands on the beach and keeps the sun off.',
    ],
    [
      ['otworzyć *parasol*', 'раскрыть зонт', 'to open an umbrella'],
      ['iść pod *parasolem*', 'идти под зонтом', 'to walk under an umbrella'],
      ['wyjść bez *parasola*', 'выйти без зонта', 'to go out without an umbrella'],
      ['zapomnieć o *parasolu*', 'забыть про зонт', 'to forget about the umbrella'],
      ['dwa *parasole*', 'два зонта', 'two umbrellas'],
    ],
    [
      [
        'Wiatr wywrócił mi *parasol* na drugą stronę i teraz mam w ręku miskę na deszcz.',
        'Ветер вывернул мне зонт наизнанку, и теперь у меня в руке миска для дождя.',
        'The wind turned my umbrella inside out, and now I’m holding a bowl for the rain.',
      ],
      [
        'Kiedy biorę *parasol*, świeci słońce. Sąsiedzi proszą, żebym brał go częściej.',
        'Когда я беру зонт, светит солнце. Соседи просят брать его почаще.',
        'Whenever I take an umbrella, the sun shines. The neighbours ask me to do it more often.',
      ],
      [
        'Na tarasie kawiarni pod każdym *parasolem* siedzą już cztery osoby.',
        'На террасе кафе под каждым зонтом уже сидят четыре человека.',
        'On the café terrace there are already four people under every umbrella.',
      ],
    ],
    [
      ['składany *parasol*', 'складной зонт', 'a folding umbrella'],
      ['*parasol* plażowy', 'пляжный зонт', 'a beach umbrella'],
    ],
    [
      'И от дождя, и от солнца – одно слово. Небольшой, чаще женский зонтик называют parasolka.',
      'An English parasol is for the sun, but the Polish one is an umbrella for any weather. A small one is often called parasolka.',
    ]
  ),
  kałuża: page(
    [
      'Woda, która zostaje na ziemi po deszczu. Dorośli ją omijają, a dzieci jej szukają.',
      'Вода, которая остаётся на земле после дождя. Взрослые её обходят, а дети ищут.',
      'Water left on the ground after rain. Grown-ups walk round it, and children look for it.',
    ],
    [
      ['wejść w *kałużę*', 'наступить в лужу', 'to step in a puddle'],
      ['skakać po *kałużach*', 'прыгать по лужам', 'to jump in puddles'],
      ['omijać *kałuże*', 'обходить лужи', 'to walk round puddles'],
      ['pełno *kałuż*', 'полно луж', 'puddles everywhere'],
      ['niebo odbija się w *kałuży*', 'небо отражается в луже', 'the sky is reflected in a puddle'],
    ],
    [
      [
        'Kierowca nie zauważył *kałuży*, a ja nie zauważyłam kierowcy.',
        'Водитель не заметил лужу, а я не заметила водителя.',
        'The driver didn’t notice the puddle, and I didn’t notice the driver.',
      ],
      [
        'Dzejson przeniósł starszą panią przez *kałużę*, chociaż wcale nie szła na drugą stronę.',
        'Джейсон перенёс пожилую даму через лужу, хотя ей совсем не надо было на ту сторону.',
        'Dzejson carried an old lady over the puddle, though she wasn’t crossing at all.',
      ],
      [
        'Spod pralki płynie woda i na podłodze jest już spora *kałuża*.',
        'Из-под стиральной машины течёт вода, и на полу уже приличная лужа.',
        'Water is coming from under the washing machine, and there’s quite a puddle on the floor.',
      ],
    ],
    [
      ['wielka *kałuża*', 'огромная лужа', 'a huge puddle'],
      ['wdepnąć w *kałużę*', 'угодить ногой в лужу', 'to put one’s foot in a puddle'],
    ]
  ),
  komar: page(
    [
      'Mały owad, który w nocy bzyczy nad uchem i gryzie. Nad jeziorem czeka na każdego.',
      'Мелкое насекомое, которое ночью пищит над ухом и кусает. У озера ждёт каждого.',
      'A small insect that whines in your ear at night and bites. By a lake there’s one for everybody.',
    ],
    [
      ['ugryzł mnie *komar*', 'меня укусил комар', 'a mosquito bit me'],
      ['zabić *komara*', 'убить комара', 'to kill a mosquito'],
      ['spray na *komary*', 'спрей от комаров', 'mosquito spray'],
      ['pełno *komarów*', 'полно комаров', 'mosquitoes everywhere'],
      ['walczyć z *komarami*', 'бороться с комарами', 'to fight mosquitoes'],
    ],
    [
      [
        '*Komary* gryzą tylko mnie, a mąż mówi, że tu żadnych nie ma.',
        'Комары кусают только меня, а муж говорит, что их тут вообще нет.',
        'The mosquitoes bite only me, and my husband says there aren’t any here.',
      ],
      [
        'Wieczorem na balkonie siedzimy we dwoje i słuchamy czterdziestu *komarów*.',
        'Вечером мы сидим вдвоём на балконе и слушаем сорок комаров.',
        'In the evening the two of us sit on the balcony and listen to forty mosquitoes.',
      ],
      [
        'Siatka w oknie jest po to, żeby *komary* nie mogły wlecieć. Albo wylecieć.',
        'Сетка на окне нужна, чтобы комары не могли влететь. Или вылететь.',
        'The net in the window is there so that mosquitoes can’t get in. Or out.',
      ],
    ],
    [
      ['ugryzienie *komara*', 'укус комара', 'a mosquito bite'],
      ['plaga *komarów*', 'нашествие комаров', 'a plague of mosquitoes'],
    ],
    [
      'Средство от комаров – na komary: spray na komary, płyn na komary. Точно так же, как syrop na kaszel.',
      'In Poland it’s komar. Moskit is a word for insects from hot countries. And what keeps them away is na komary.',
    ]
  ),
  grzyb: page(
    [
      'Rośnie w lesie, ma nóżkę i kapelusz. Niektóre można jeść, inne tylko podziwiać.',
      'Растёт в лесу, есть ножка и шляпка. Одни можно есть, другими только любоваться.',
      'It grows in the forest and has a stem and a cap. Some you can eat, others you only admire.',
    ],
    [
      ['jadalny *grzyb*', 'съедобный гриб', 'an edible mushroom'],
      ['znaleźć *grzyba*', 'найти гриб', 'to find a mushroom'],
      ['iść na *grzyby*', 'идти за грибами', 'to go mushroom picking'],
      ['zapach *grzybów*', 'запах грибов', 'the smell of mushrooms'],
      ['pierogi z *grzybami*', 'вареники с грибами', 'pierogi with mushrooms'],
    ],
    [
      [
        'Pan Rudek zna świetne miejsce na *grzyby*, ale nikomu go nie pokaże.',
        'Рудек знает отличное грибное место, но никому его не покажет.',
        'Rudek knows a great spot for mushrooms, but he won’t show it to anyone.',
      ],
      [
        'Na Wigilię babcia gotuje zupę z suszonych *grzybów*.',
        'На сочельник бабушка варит суп из сушёных грибов.',
        'For Christmas Eve Grandma makes a soup with dried mushrooms.',
      ],
      [
        'W łazience pojawił się *grzyb*, więc wzywamy fachowca, a nie kucharza.',
        'В ванной появился грибок, поэтому вызываем мастера, а не повара.',
        'There’s mould in the bathroom, so we’re calling a specialist, not a cook.',
      ],
    ],
    [
      ['zbierać *grzyby*', 'собирать грибы', 'to pick mushrooms'],
      ['*grzyb* na ścianie', 'грибок на стене', 'mould on the wall'],
    ],
    [
      'Идти за грибами – iść na grzyby. «Iść za grzybami» звучит так, будто грибы идут впереди.',
      'You go na grzyby: jedziemy na grzyby. The white ones from the shop have a name of their own, pieczarki.',
    ]
  ),
  liść: page(
    [
      'Zielona część drzewa albo kwiatu. Jesienią żółknie, spada i czeka na grabie.',
      'Зелёная часть дерева или цветка. Осенью желтеет, падает и ждёт граблей.',
      'The green part of a tree or a flower. In autumn it turns yellow, falls and waits for a rake.',
    ],
    [
      ['żółty *liść*', 'жёлтый лист', 'a yellow leaf'],
      ['ani jednego *liścia*', 'ни одного листа', 'not a single leaf'],
      ['drzewo bez *liści*', 'дерево без листьев', 'a tree without leaves'],
      ['grabić *liście*', 'сгребать листья', 'to rake leaves'],
      ['chodnik pokryty *liśćmi*', 'тротуар, покрытый листьями', 'a pavement covered with leaves'],
    ],
    [
      [
        'Na moim fikusie został jeden *liść* i bardzo o niego dbam.',
        'На моём фикусе остался один лист, и я очень о нём забочусь.',
        'My rubber plant has one leaf left, and I take great care of it.',
      ],
      [
        'Sąsiad zdmuchuje *liście* na moją stronę, a wiatr uczciwie mu je oddaje.',
        'Сосед сдувает листья на мою сторону, а ветер честно их ему возвращает.',
        'My neighbour blows his leaves onto my side, and the wind, to be fair, gives them back.',
      ],
      [
        'W październiku pociągi zwalniają, bo mokre *liście* na torach są śliskie.',
        'В октябре поезда едут медленнее, потому что мокрые листья на рельсах скользкие.',
        'In October trains slow down, because wet leaves on the tracks are slippery.',
      ],
    ],
    [
      ['*liść* laurowy', 'лавровый лист', 'a bay leaf'],
      ['spadają *liście*', 'падают листья', 'the leaves are falling'],
    ],
    [
      'Лист бумаги – kartka, а list – это письмо. На дереве растёт liść, и мягкий конец здесь важен.',
      'Mind the ending: liść is a leaf, and list is a letter. A sheet of paper is kartka.',
    ]
  ),
  jezioro: page(
    [
      'Duża woda, a dookoła ląd. Na samych Mazurach jest ich ponad dwa tysiące.',
      'Большая вода, а вокруг суша. На одних только Мазурах озёр больше двух тысяч.',
      'A lot of water with land all around. Masuria alone has over two thousand of them.',
    ],
    [
      ['głębokie *jezioro*', 'глубокое озеро', 'a deep lake'],
      ['brzeg *jeziora*', 'берег озера', 'the shore of a lake'],
      ['domek nad *jeziorem*', 'домик у озера', 'a cottage by the lake'],
      ['łódka na *jeziorze*', 'лодка на озере', 'a boat on the lake'],
      ['kraina tysiąca *jezior*', 'край тысячи озёр', 'the land of a thousand lakes'],
    ],
    [
      [
        'Rano *jezioro* było gładkie jak lustro, a potem wskoczył do niego Dzejson.',
        'Утром озеро было гладким, как зеркало, а потом в него прыгнул Джейсон.',
        'In the morning the lake was as smooth as a mirror, and then Dzejson jumped in.',
      ],
      [
        'W sierpniu woda w *jeziorze* jest cieplejsza niż w Bałtyku.',
        'В августе вода в озере теплее, чем в Балтийском море.',
        'In August the water in the lake is warmer than in the Baltic.',
      ],
      [
        'Profesor obszedł całe *jezioro*, szukając mostu na drugi brzeg.',
        'Профессор обошёл всё озеро в поисках моста на другой берег.',
        'The professor walked all the way round the lake looking for a bridge to the other side.',
      ],
    ],
    [
      ['pojechać nad *jezioro*', 'поехать на озеро', 'to go to the lake'],
      ['pływać w *jeziorze*', 'плавать в озере', 'to swim in a lake'],
    ],
    [
      'На озеро – nad jezioro, у озера – nad jeziorem. А na jeziorze – это уже на воде, например в лодке.',
      'To the lake and by the lake both take nad: jadę nad jezioro, jestem nad jeziorem. Na jeziorze is out on the water.',
    ]
  ),
  zmarznąć: page(
    [
      'Być za długo na zimnie i poczuć to w palcach.',
      'Слишком долго пробыть на холоде и почувствовать это пальцами.',
      'To spend too long in the cold and feel it in your fingers.',
    ],
    [
      [
        '*zmarzłam*, wejdźmy do środka',
        'я замёрзла, давай зайдём внутрь',
        'I’m cold, let’s go inside',
      ],
      ['bez szalika *zmarzniesz*', 'без шарфа замёрзнешь', 'you’ll get cold without a scarf'],
      ['*marznę* nawet w lipcu', 'я мёрзну даже в июле', 'I feel cold even in July'],
      ['*marzną* mi ręce', 'у меня мёрзнут руки', 'my hands are cold'],
      ['żeby nie *zmarznąć*', 'чтобы не замёрзнуть', 'so as not to get cold'],
    ],
    [
      [
        'Kibice tak *zmarzli*, że skakali nawet przy stanie zero do zera.',
        'Болельщики так замёрзли, что прыгали даже при счёте ноль – ноль.',
        'The fans were so cold that they kept jumping even with the score at nil–nil.',
      ],
      [
        'Bociana śpiewała w grudniu na rynku i *zmarzło* jej wszystko oprócz głosu.',
        'В декабре Бочана пела на рыночной площади, и у неё замёрзло всё, кроме голоса.',
        'Bociana sang in the market square in December, and only her voice stayed warm.',
      ],
      [
        'Niech pani usiądzie przy kaloryferze, bo widzę, że pani *zmarzła*.',
        'Садитесь поближе к батарее, я же вижу, что вы замёрзли.',
        'Do sit down by the radiator, I can see you’re cold.',
      ],
    ],
    [
      ['*zmarznąć* na kość', 'продрогнуть до костей', 'to be chilled to the bone'],
      ['*zmarznąć* na przystanku', 'замёрзнуть на остановке', 'to get cold at the bus stop'],
    ],
    [
      'О людях – zmarznąć, о реке или трубах – zamarznąć: rzeka zamarzła. И читается rz здесь как два звука, «р» и «з».',
      'People do it with zmarznąć, water and pipes with zamarznąć: rzeka zamarzła. Here rz is two sounds, r and z.',
    ]
  ),
  wiać: page(
    [
      'Robi to wiatr. Najchętniej wtedy, kiedy wracasz od fryzjera.',
      'Этим занимается ветер. Охотнее всего – когда возвращаешься из парикмахерской.',
      'It’s what the wind does, most of all when you’re on your way back from the hairdresser’s.',
    ],
    [
      ['dziś mocno *wieje*', 'сегодня сильно дует', 'it’s very windy today'],
      ['wczoraj *wiało* od morza', 'вчера дуло с моря', 'yesterday the wind blew from the sea'],
      ['zaczyna *wiać*', 'поднимается ветер', 'the wind is getting up'],
      ['*wiał* zimny wiatr', 'дул холодный ветер', 'a cold wind was blowing'],
      [
        'z piwnicy *zawiało* chłodem',
        'из подвала повеяло холодом',
        'a chill came up from the cellar',
      ],
    ],
    [
      [
        'Zamknij balkon, bo *wieje* mi po nogach.',
        'Закрой балкон, а то мне дует по ногам.',
        'Shut the balcony door, there’s a draught round my feet.',
      ],
      [
        'Jutro na Śnieżce ma *wiać* do stu kilometrów na godzinę, więc idziemy na sernik.',
        'Завтра на Снежке обещают ветер до ста километров в час, так что мы идём есть чизкейк.',
        'Tomorrow the wind on Śnieżka will reach a hundred kilometres an hour, so we’re going for cheesecake.',
      ],
      [
        'Kiedy *zawiało*, z głowy profesora spadł kapelusz, a z kapelusza okulary.',
        'Когда налетел ветер, с головы профессора слетела шляпа, а со шляпы – очки.',
        'A gust came, and the hat flew off the professor’s head, and the glasses off the hat.',
      ],
    ],
    [
      ['*wieje* od okna', 'дует от окна', 'there’s a draught from the window'],
      ['*wieje* nudą', 'веет скукой', 'it’s a complete bore'],
    ],
    [
      'Дуть на суп – dmuchać na zupę, а wiać – дело ветра. В разговоре Wiejemy! значит «Бежим отсюда!».',
      'You cool your soup with dmuchać: wiać is for the wind. In slang Wiejemy! means “Let’s get out of here!”',
    ]
  ),
};
