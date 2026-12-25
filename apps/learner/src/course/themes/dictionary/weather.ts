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
  chmura: page(
    [
      'To biały lub szary kształt na niebie, z którego czasem pada.',
      'Белое облако или тёмная туча: по-польски это одно слово, и дождь идёт именно оттуда.',
      'A white or grey shape in the sky that rain sometimes falls from.',
    ],
    [
      ['ciemne *chmury*', 'тёмные тучи', 'dark clouds'],
      ['niebo bez ani jednej *chmury*', 'небо без единого облачка', 'a sky without a single cloud'],
      [
        'słońce schowało się za *chmurą*',
        'солнце спряталось за тучу',
        'the sun went behind a cloud',
      ],
      ['chodzić z głową w *chmurach*', 'витать в облаках', 'to have one’s head in the clouds'],
      ['*chmura* dymu', 'облако дыма', 'a cloud of smoke'],
    ],
    [
      [
        'Te *chmury* wyglądają na deszczowe, weź lepiej parasol.',
        'Эти тучи похожи на дождевые, возьми-ка зонт.',
        'Those clouds look like rain, better take an umbrella.',
      ],
      [
        'Profesor zapisał notatki w *chmurze* i teraz szuka ich na niebie.',
        'Профессор сохранил заметки в облаке и теперь ищет их на небе.',
        'The professor saved his notes in the cloud and is now looking for them in the sky.',
      ],
      [
        'Na zdjęciu nie widać szczytu, bo cała góra stoi w *chmurach*.',
        'На фото не видно вершины, потому что вся гора в облаках.',
        'You can’t see the peak in the photo because the whole mountain is in the clouds.',
      ],
    ],
    [
      ['*chmury* się zbierają', 'тучи сгущаются', 'the clouds are gathering'],
      ['*chmura* burzowa', 'грозовая туча', 'a storm cloud'],
    ],
    [
      'И «облако», и «туча» обычно chmura. Слово obłok тоже есть, но звучит поэтично.',
      'Polish uses chmura for any cloud. Obłok also exists, but it sounds poetic.',
    ]
  ),
  błyskawica: page(
    [
      'Bardzo jasne światło na niebie w czasie burzy, a po nim słychać grzmot.',
      'Яркая вспышка в грозу. Гром догоняет её через несколько секунд.',
      'The bright flash in a storm, with the thunder following a few seconds later.',
    ],
    [
      ['jasna *błyskawica*', 'яркая молния', 'a bright flash of lightning'],
      ['boję się *błyskawic*', 'я боюсь молний', 'I’m scared of lightning'],
      ['zobaczyć *błyskawicę*', 'увидеть молнию', 'to see a flash of lightning'],
      ['szybko jak *błyskawica*', 'быстро как молния', 'as quick as lightning'],
      ['zdjęcie z *błyskawicą*', 'фотография с молнией', 'a photo with lightning in it'],
    ],
    [
      [
        'W nocy *błyskawice* oświetlały pokój tak, że można było czytać.',
        'Ночью молнии освещали комнату так, что можно было читать.',
        'At night the lightning lit up the room so well you could have read by it.',
      ],
      [
        'Zobaczyliśmy *błyskawicę* i szybko zeszliśmy ze szlaku.',
        'Мы увидели молнию и быстро ушли с маршрута.',
        'We saw lightning and quickly came off the trail.',
      ],
      [
        'Dzejson po siłowni zjada obiad tak szybko, że *błyskawica* mogłaby się od niego uczyć.',
        'Джейсон после спортзала ест так быстро, что молнии есть чему у него поучиться.',
        'After the gym Dzejson eats so fast that lightning could learn a thing or two.',
      ],
    ],
    [
      ['*błyskawica* przecina niebo', 'молния прорезает небо', 'lightning splits the sky'],
      ['w świetle *błyskawicy*', 'при свете молнии', 'by the light of a flash of lightning'],
    ],
    [
      'Молния на куртке – не błyskawica, а zamek błyskawiczny или suwak.',
      'The zip on a jacket isn’t błyskawica: it’s zamek błyskawiczny or suwak.',
    ]
  ),
  tęcza: page(
    [
      'Kolorowy łuk na niebie, kiedy jednocześnie pada i świeci słońce.',
      'Разноцветная дуга, когда дождь и солнце бывают одновременно.',
      'A coloured arch in the sky when it’s raining and sunny at once.',
    ],
    [
      ['*tęcza* nad miastem', 'радуга над городом', 'a rainbow over the city'],
      ['wszystkie kolory *tęczy*', 'все цвета радуги', 'all the colours of the rainbow'],
      ['zrobić zdjęcie *tęczy*', 'сфотографировать радугу', 'to take a photo of a rainbow'],
      ['narysować *tęczę*', 'нарисовать радугу', 'to draw a rainbow'],
      ['dwie *tęcze* naraz', 'две радуги сразу', 'two rainbows at once'],
    ],
    [
      [
        'Spójrz w okno, nad blokami widać *tęczę*!',
        'Посмотри в окно, над домами радуга!',
        'Look out of the window, there’s a rainbow over the blocks of flats!',
      ],
      [
        'Zanim profesor znalazł okulary, po *tęczy* nie zostało ani śladu.',
        'Пока профессор искал очки, от радуги не осталось и следа.',
        'By the time the professor had found his glasses, there was no trace of the rainbow.',
      ],
      [
        'Córka maluje *tęczę* na każdej kartce, a ostatnio też na lodówce.',
        'Дочка рисует радугу на каждом листе, а недавно и на холодильнике.',
        'My daughter paints a rainbow on every sheet of paper, and lately on the fridge too.',
      ],
    ],
    [
      ['*tęcza* na niebie', 'радуга на небе', 'a rainbow in the sky'],
      ['mienić się jak *tęcza*', 'переливаться всеми цветами радуги', 'to shimmer like a rainbow'],
    ]
  ),
  lód: page(
    [
      'Woda, która zamarzła i zrobiła się twarda.',
      'Замёрзшая вода. На ней катаются, а кто не умеет, тот падает.',
      'Water that has frozen hard. People skate on it, and the rest fall over.',
    ],
    [
      ['cienki *lód*', 'тонкий лёд', 'thin ice'],
      ['sok z *lodem*', 'сок со льдом', 'juice with ice'],
      ['poślizgnąć się na *lodzie*', 'поскользнуться на льду', 'to slip on the ice'],
      ['przełamać pierwsze *lody*', 'растопить лёд, снять неловкость', 'to break the ice'],
    ],
    [
      [
        '*Lód* na jeziorze jest jeszcze za cienki, żeby po nim chodzić.',
        'Лёд на озере ещё слишком тонкий, чтобы по нему ходить.',
        'The ice on the lake is still too thin to walk on.',
      ],
      [
        'Poproszę wodę z *lodem* i cytryną.',
        'Воду со льдом и лимоном, пожалуйста.',
        'Water with ice and lemon, please.',
      ],
      [
        'Teodor stanął na *lodzie*, obliczył, że się nie przewróci, i od razu usiadł.',
        'Теодор встал на лёд, подсчитал, что не упадёт, и тут же сел.',
        'Teodor stepped onto the ice, worked out that he wouldn’t fall, and promptly sat down.',
      ],
    ],
    [
      ['*lód* w kostkach', 'лёд кубиками', 'ice cubes'],
      ['zostać na *lodzie*', 'остаться ни с чем', 'to be left high and dry'],
    ],
    [
      '«Льда» – lodu: kostka lodu. А lody во множественном числе – это обычно мороженое: idziemy na lody.',
      'Of ice is lodu. The plural lody usually means ice cream: idziemy na lody.',
    ]
  ),
  odwilż: page(
    [
      'Zimą robi się cieplej i śnieg zaczyna znikać.',
      'Среди зимы теплеет, и снег начинает превращаться в кашу.',
      'A warm spell in winter when the snow starts turning to slush.',
    ],
    [
      ['nagła *odwilż*', 'внезапная оттепель', 'a sudden thaw'],
      ['błoto po *odwilży*', 'грязь после оттепели', 'mud after the thaw'],
      ['czekać na *odwilż*', 'ждать оттепели', 'to wait for a thaw'],
      ['przed *odwilżą*', 'перед оттепелью', 'before the thaw'],
      ['zima z częstymi *odwilżami*', 'зима с частыми оттепелями', 'a winter with frequent thaws'],
    ],
    [
      [
        'Podczas *odwilży* uważaj na sople, mogą spaść z dachu.',
        'В оттепель берегись сосулек, они могут упасть с крыши.',
        'During a thaw watch out for icicles, they can fall off the roof.',
      ],
      [
        'Bałwan nie wierzył w *odwilż*, a teraz leży w trzech kawałkach.',
        'Снеговик не верил в оттепель, а теперь лежит тремя кусками.',
        'The snowman didn’t believe in the thaw, and now he’s lying in three pieces.',
      ],
      [
        'Zapowiadają *odwilż* od czwartku, więc kulig trzeba przełożyć.',
        'С четверга обещают оттепель, так что катание на санях придётся перенести.',
        'A thaw is forecast from Thursday, so the sleigh ride has to be put off.',
      ],
    ],
    [
      ['przychodzi *odwilż*', 'наступает оттепель', 'a thaw sets in'],
      ['zimowa *odwilż*', 'зимняя оттепель', 'a winter thaw'],
    ]
  ),
  susza: page(
    [
      'Długi czas bez deszczu, kiedy ziemia pęka i rośliny nie mają co pić.',
      'Долго нет дождя, земля трескается, и растениям нечего пить.',
      'A long spell without rain, when the ground cracks and plants have nothing to drink.',
    ],
    [
      ['długa *susza*', 'долгая засуха', 'a long drought'],
      ['skutki *suszy*', 'последствия засухи', 'the effects of a drought'],
      ['walczyć z *suszą*', 'бороться с засухой', 'to fight the drought'],
      ['przetrwać *suszę*', 'пережить засуху', 'to get through a drought'],
      ['*susze* i powodzie', 'засухи и наводнения', 'droughts and floods'],
    ],
    [
      [
        'Przez *suszę* warzywa na targu są w tym roku droższe.',
        'Из-за засухи овощи на рынке в этом году дороже.',
        'Because of the drought, vegetables at the market cost more this year.',
      ],
      [
        'W czasie *suszy* gmina prosi, żeby nie podlewać trawników wodą z kranu.',
        'Во время засухи местные власти просят не поливать газоны водой из-под крана.',
        'During a drought the council asks people not to water their lawns with tap water.',
      ],
      [
        'W rzece po *suszy* został piasek, rower i jeden bardzo zdziwiony rak.',
        'После засухи в реке остались песок, велосипед и один очень удивлённый рак.',
        'After the drought the river held some sand, a bicycle and one very surprised crayfish.',
      ],
    ],
    [
      ['groźna *susza*', 'опасная засуха', 'a severe drought'],
      ['*susza* dotyka rolników', 'засуха бьёт по фермерам', 'the drought hits farmers'],
    ]
  ),
  wichura: page(
    [
      'Bardzo silny wiatr, który łamie gałęzie i przewraca kosze.',
      'Очень сильный ветер, от которого ломаются ветки и летают мусорные баки.',
      'A very strong wind that snaps branches and sends bins flying.',
    ],
    [
      ['silna *wichura*', 'сильный ураганный ветер', 'a strong gale'],
      ['szkody po *wichurze*', 'ущерб после урагана', 'gale damage'],
      [
        'nie ma prądu przez *wichurę*',
        'из-за ветра нет света',
        'the power’s out because of the gale',
      ],
      ['przed *wichurą*', 'перед ураганом', 'before the gale'],
      ['sezon jesiennych *wichur*', 'сезон осенних ураганных ветров', 'the season of autumn gales'],
    ],
    [
      [
        'Po *wichurze* drogę do wsi zablokowało przewrócone drzewo.',
        'После урагана дорогу в деревню перегородило поваленное дерево.',
        'After the gale a fallen tree blocked the road to the village.',
      ],
      [
        'Przed *wichurą* schowaj doniczki z balkonu.',
        'Перед сильным ветром убери горшки с балкона.',
        'Bring the flowerpots in off the balcony before the gale.',
      ],
      [
        '*Wichura* wyła tak głośno, że Bociana uznała to za konkurencję.',
        'Ветер выл так громко, что Бочана сочла его конкурентом.',
        'The gale howled so loudly that Bociana took it for competition.',
      ],
    ],
    [
      ['szaleje *wichura*', 'бушует ураганный ветер', 'a gale is raging'],
      ['zerwany przez *wichurę*', 'сорванный ветром', 'torn off by the gale'],
    ]
  ),
  'ochłodzić się': page(
    [
      'Zrobiło się chłodniej. Można też samemu się ochłodzić, na przykład w jeziorze.',
      'Стало прохладнее. Ещё так говорят о человеке, который хочет освежиться.',
      'The weather gets cooler. A person can do it too, for instance by jumping into a lake.',
    ],
    [
      ['ma *się ochłodzić*', 'должно похолодать', 'it’s supposed to get cooler'],
      ['jutro *się ochłodzi*', 'завтра похолодает', 'it’ll be cooler tomorrow'],
      ['powoli *się ochładza*', 'постепенно холодает', 'it’s slowly getting cooler'],
      ['wczoraj *się ochłodziło*', 'вчера похолодало', 'it turned cooler yesterday'],
      ['chodźmy *się ochłodzić*', 'пойдём освежимся', 'let’s go and cool off'],
    ],
    [
      [
        'Od jutra ma *się ochłodzić* o dziesięć stopni.',
        'С завтрашнего дня должно похолодать на десять градусов.',
        'From tomorrow it’s supposed to get ten degrees cooler.',
      ],
      [
        'Żeby *się ochłodzić*, Teodor włożył nogi do miski z wodą i dalej liczył.',
        'Чтобы освежиться, Теодор опустил ноги в таз с водой и продолжил считать.',
        'To cool off, Teodor put his feet in a bowl of water and carried on calculating.',
      ],
      [
        'Kiedy *się ochładza*, na targu od razu pojawiają się wełniane skarpety.',
        'Когда холодает, на рынке тут же появляются шерстяные носки.',
        'When it gets cooler, woollen socks appear at the market straight away.',
      ],
    ],
    [
      ['nagle *się ochłodziło*', 'резко похолодало', 'it suddenly turned cold'],
      ['*ochłodzić się* w cieniu', 'освежиться в тени', 'to cool off in the shade'],
    ],
    [
      '«Холодает» о погоде – ochładza się, без подлежащего. А суп на столе не ochładza się, а stygnie.',
      'Weather ochładza się, but soup going cold on the table stygnie.',
    ]
  ),
  stopień: page(
    [
      'Miara temperatury, a także jeden schodek.',
      'Так называют и деление на градуснике, и одну ступеньку лестницы.',
      'It means a mark on the thermometer and also one stair.',
    ],
    [
      ['jeden *stopień* powyżej zera', 'один градус выше нуля', 'one degree above zero'],
      ['pięć *stopni* mrozu', 'пять градусов мороза', 'five degrees below zero'],
      ['uwaga na *stopień*', 'осторожно, ступенька', 'mind the step'],
      ['potknąć się na *stopniu*', 'споткнуться на ступеньке', 'to trip on a step'],
      ['przy czterdziestu *stopniach*', 'при сорока градусах', 'at forty degrees'],
    ],
    [
      [
        'Wełnę pierz w trzydziestu *stopniach*, bo inaczej sweter się skurczy.',
        'Шерсть стирай при тридцати градусах, иначе свитер сядет.',
        'Wash wool at thirty degrees, or the jumper will shrink.',
      ],
      [
        'Ostatni *stopień* przed drzwiami skrzypi i budzi pana Rudka.',
        'Последняя ступенька перед дверью скрипит и будит Рудека.',
        'The last step before the door creaks and wakes Rudek.',
      ],
      [
        'Rano były dwa *stopnie*, a po południu aż piętnaście.',
        'Утром было два градуса, а после обеда целых пятнадцать.',
        'It was only two degrees in the morning, but a full fifteen by the afternoon.',
      ],
    ],
    [
      ['*stopnie* Celsjusza', 'градусы Цельсия', 'degrees Celsius'],
      ['do pewnego *stopnia*', 'в какой-то степени', 'to some extent'],
      ['w dużym *stopniu*', 'в большой степени', 'to a large extent'],
    ],
    [
      'Один stopień, два, три, четыре stopnie, а с пяти – stopni: pięć stopni, dwadzieścia dwa stopnie.',
      'One stopień, two to four stopnie, five and up stopni: pięć stopni, but dwadzieścia dwa stopnie.',
    ]
  ),
  świt: page(
    [
      'Pora, kiedy noc się kończy i robi się jasno.',
      'Самое начало дня, когда темнота только начинает отступать.',
      'The very start of the day, when the dark is just beginning to lift.',
    ],
    [
      ['wstać o *świcie*', 'встать на рассвете', 'to get up at dawn'],
      ['przed *świtem*', 'до рассвета', 'before dawn'],
      ['czekać do *świtu*', 'ждать до рассвета', 'to wait until dawn'],
      [
        'piękny *świt* nad jeziorem',
        'красивый рассвет над озером',
        'a beautiful dawn over the lake',
      ],
      ['od *świtu* do nocy', 'от зари до ночи', 'from dawn till night'],
    ],
    [
      [
        'Pociąg nad morze mamy przed *świtem*, więc spakuj się dziś.',
        'Поезд на море у нас ещё до рассвета, так что соберись сегодня.',
        'Our train to the seaside leaves before dawn, so pack today.',
      ],
      [
        'O *świcie* śmieciarka gra pod oknem swój codzienny koncert.',
        'На рассвете мусоровоз даёт под окном свой ежедневный концерт.',
        'At dawn the bin lorry gives its daily concert under the window.',
      ],
      [
        'Profesor czytał do *świtu*, a zasnął dopiero na wykładzie, i to własnym.',
        'Профессор читал до рассвета, а уснул только на лекции, причём на собственной.',
        'The professor read till dawn and only fell asleep during a lecture, his own at that.',
      ],
    ],
    [
      ['blady *świt*', 'раннее утро, самая рань', 'the crack of dawn'],
      ['nastaje *świt*', 'наступает рассвет', 'day is breaking'],
    ]
  ),
  zmierzch: page(
    [
      'Pora, kiedy dzień się kończy, ale nie jest jeszcze całkiem ciemno.',
      'Время между днём и ночью, когда уже смеркается, но ещё не темно.',
      'The time when day is ending but it isn’t quite dark yet.',
    ],
    [
      ['zapada *zmierzch*', 'опускаются сумерки', 'dusk is falling'],
      ['wrócić przed *zmierzchem*', 'вернуться до темноты', 'to get back before dark'],
      ['spacer o *zmierzchu*', 'прогулка в сумерках', 'a walk at dusk'],
      ['długie letnie *zmierzchy*', 'долгие летние сумерки', 'long summer twilights'],
    ],
    [
      [
        'W grudniu *zmierzch* zapada już przed czwartą po południu.',
        'В декабре темнеет ещё до четырёх часов дня.',
        'In December dusk falls before four in the afternoon.',
      ],
      [
        'Schodzimy ze szlaku przed *zmierzchem*, bo latarka została w domu.',
        'Спускаемся с маршрута до темноты: фонарик остался дома.',
        'We’re coming off the trail before dark, because the torch is at home.',
      ],
      [
        'O *zmierzchu* komary ogłaszają kolację i podają nas na stół.',
        'В сумерках комары объявляют ужин и подают к столу нас.',
        'At dusk the mosquitoes announce supper and serve us up.',
      ],
    ],
    [
      ['o *zmierzchu*', 'в сумерках', 'at dusk'],
      ['letni *zmierzch*', 'летние сумерки', 'a summer dusk'],
    ],
    [
      'Zmierzch в польском мужского рода и в единственном числе: długi zmierzch.',
      'Zmierzch is masculine and normally singular, unlike the Russian word for it.',
    ]
  ),
  ślisko: page(
    [
      'Tak, że łatwo się poślizgnąć i upaść.',
      'Так бывает, когда ноги сами разъезжаются: лёд, мокрая плитка, свежевымытый пол.',
      'When your feet slide from under you: ice, wet tiles, a freshly washed floor.',
    ],
    [
      ['dziś jest *ślisko*', 'сегодня скользко', 'it’s slippery today'],
      ['uwaga, *ślisko*!', 'осторожно, скользко!', 'careful, it’s slippery!'],
      ['robi się *ślisko*', 'становится скользко', 'it’s getting slippery'],
      ['było *ślisko* na drodze', 'на дороге было скользко', 'the road was slippery'],
    ],
    [
      [
        'Na klatce jest *ślisko*, bo ktoś przed chwilą umył schody.',
        'В подъезде скользко: кто-то только что вымыл лестницу.',
        'The stairwell is slippery because somebody has just washed the stairs.',
      ],
      [
        'Jedź wolniej, zimą na moście bywa *ślisko*, nawet kiedy droga jest sucha.',
        'Езжай медленнее: зимой на мосту бывает скользко, даже когда дорога сухая.',
        'Slow down: in winter a bridge can be slippery even when the road is dry.',
      ],
      [
        'Kiedy jest *ślisko*, pan Rudek nie wychodzi i wreszcie ma powód.',
        'Когда скользко, Рудек не выходит из дома, и наконец-то у него есть причина.',
        'When it’s slippery Rudek stays in, and for once he has a reason.',
      ],
    ],
    [
      ['*ślisko* jak na lodowisku', 'скользко, как на катке', 'as slippery as an ice rink'],
      ['strasznie *ślisko*', 'ужасно скользко', 'terribly slippery'],
    ],
    [
      'Ślisko говорят об обстановке, а о самом предмете – śliski: śliska podłoga, но na podłodze jest ślisko.',
      'Ślisko describes conditions, śliski a thing: śliska podłoga, but na podłodze jest ślisko.',
    ]
  ),
  zmoknąć: page(
    [
      'Zrobić się mokrym, najczęściej od deszczu.',
      'Оказаться мокрым, чаще всего потому, что попал под дождь.',
      'To end up wet, usually because of the rain.',
    ],
    [
      ['nie chcę *zmoknąć*', 'я не хочу промокнуть', 'I don’t want to get wet'],
      ['*zmokłem* do suchej nitki', 'я промок до нитки', 'I got soaked to the skin'],
      ['*mokniemy* na przystanku', 'мы мокнем на остановке', 'we’re getting wet at the bus stop'],
      [
        'pranie *moknie* na balkonie',
        'бельё мокнет на балконе',
        'the washing is getting wet on the balcony',
      ],
      ['bez kaptura *zmokniesz*', 'без капюшона промокнешь', 'you’ll get wet without a hood'],
    ],
    [
      [
        'Biegnij, zdejmij pranie, zanim do reszty *zmoknie*!',
        'Беги сними бельё, пока оно совсем не промокло!',
        'Run and take the washing in before it gets completely soaked!',
      ],
      [
        'Dzejson *zmókł*, ale fryzura ani drgnęła.',
        'Джейсон промок, но причёска даже не шелохнулась.',
        'Dzejson got soaked, but his hairstyle didn’t budge.',
      ],
      [
        'Kibice *mokli* dwie godziny, a potem odwołano mecz.',
        'Болельщики мокли два часа, а потом матч отменили.',
        'The fans got wet for two hours, and then the match was called off.',
      ],
    ],
    [
      ['*zmoknąć* na deszczu', 'промокнуть под дождём', 'to get wet in the rain'],
      ['wyglądać jak *zmokła* kura', 'выглядеть как мокрая курица', 'to look like a drowned rat'],
    ],
    [
      'В прошедшем времени -ną- выпадает: zmókł, zmokła. Буква ó только в мужском роде ед. числа: zmókł, но zmokli.',
      'The past drops -ną-: zmókł, zmokła. The ó appears only in the masculine singular.',
    ]
  ),
  topnieć: page(
    [
      'Lód i śnieg zamieniają się w wodę, kiedy robi się ciepło. Mówi się tak też o pieniądzach.',
      'Снег и лёд превращаются от тепла в воду. Так говорят и о деньгах, которых всё меньше.',
      'Snow and ice turn to water in the warmth. Money can do it too.',
    ],
    [
      ['śnieg *topnieje*', 'снег тает', 'the snow is melting'],
      ['lody *topnieją* na słońcu', 'мороженое тает на солнце', 'ice cream melts in the sun'],
      ['oszczędności szybko *topnieją*', 'сбережения быстро тают', 'savings are melting away'],
      ['cały lód *stopniał*', 'весь лёд растаял', 'all the ice has melted'],
      ['kolejka *stopniała*', 'очередь поредела', 'the queue has dwindled'],
    ],
    [
      [
        'Zanim profesor skończył myśl, jego lody *stopniały*.',
        'Пока профессор заканчивал мысль, его мороженое растаяло.',
        'By the time the professor finished his thought, his ice cream had melted.',
      ],
      [
        'Kiedy w górach *topnieje* śnieg, rzeki robią się groźne.',
        'Когда в горах тает снег, реки становятся опасными.',
        'When the snow melts in the mountains, the rivers turn dangerous.',
      ],
      [
        'Przed świętami moje konto *topnieje* szybciej niż śnieg.',
        'Перед праздниками мой счёт тает быстрее снега.',
        'Before the holidays my bank account melts faster than snow.',
      ],
    ],
    [
      ['*topnieć* w oczach', 'таять на глазах', 'to melt away before your eyes'],
      ['lodowce *topnieją*', 'ледники тают', 'the glaciers are melting'],
    ]
  ),
  zaspa: page(
    [
      'Wysoka góra śniegu, którą usypał wiatr albo pług.',
      'Гора снега, которую намёл ветер или нагрёб плуг.',
      'A deep heap of snow left by the wind or by a snowplough.',
    ],
    [
      ['głęboka *zaspa*', 'глубокий сугроб', 'a deep snowdrift'],
      ['utknąć w *zaspie*', 'застрять в сугробе', 'to get stuck in a snowdrift'],
      ['droga pełna *zasp*', 'дорога в сугробах', 'a road full of drifts'],
      ['przejść przez *zaspę*', 'пройти через сугроб', 'to get through a snowdrift'],
      ['brodzić w *zaspach*', 'пробираться по сугробам', 'to wade through drifts'],
    ],
    [
      [
        'Pod tą *zaspą* stoi gdzieś mój rower.',
        'Где-то под этим сугробом стоит мой велосипед.',
        'Somewhere under that drift is my bike.',
      ],
      [
        'Dzieci wskakują w *zaspy* i za nic nie chcą wracać na obiad.',
        'Дети прыгают в сугробы и ни за что не хотят идти обедать.',
        'The children keep jumping into the drifts and flatly refuse to come in for lunch.',
      ],
      [
        'Teodor zmierzył *zaspę* linijką i dopiero potem wziął łopatę.',
        'Теодор измерил сугроб линейкой и только потом взял лопату.',
        'Teodor measured the drift with a ruler and only then picked up the shovel.',
      ],
    ],
    [
      ['wpaść w *zaspę*', 'угодить в сугроб', 'to land in a snowdrift'],
      ['*zaspy* śniegu', 'снежные сугробы', 'drifts of snow'],
    ]
  ),
  bałwan: page(
    [
      'Figura z trzech śniegowych kul. Tak też niegrzecznie mówi się o głupku.',
      'Фигура из трёх снежных комов. А ещё так грубовато называют бестолкового человека.',
      'A figure made of three balls of snow. It’s also a rude word for a fool.',
    ],
    [
      ['ulepić *bałwana*', 'слепить снеговика', 'to build a snowman'],
      ['nos dla *bałwana*', 'нос для снеговика', 'a nose for the snowman'],
      ['założyć czapkę *bałwanowi*', 'надеть снеговику шапку', 'to put a hat on the snowman'],
      ['stoję tu jak *bałwan*', 'стою тут как истукан', 'I’m standing here like a lemon'],
      ['konkurs *bałwanów*', 'конкурс снеговиков', 'a snowman competition'],
    ],
    [
      [
        'Przed przedszkolem stoi *bałwan* w okularach i z teczką.',
        'Перед детским садом стоит снеговик в очках и с портфелем.',
        'Outside the nursery there’s a snowman with glasses and a briefcase.',
      ],
      [
        'Jeśli śnieg będzie mokry, ulepimy po południu *bałwana*.',
        'Если снег будет мокрый, после обеда слепим снеговика.',
        'If the snow is wet, we’ll build a snowman this afternoon.',
      ],
      [
        'Po odwilży z *bałwana* został garnek, którego szukałam od niedzieli.',
        'После оттепели от снеговика осталась кастрюля, которую я искала с воскресенья.',
        'After the thaw all that was left of the snowman was the pot I’d been hunting for since Sunday.',
      ],
    ],
    [
      ['lepić *bałwana*', 'лепить снеговика', 'to be building a snowman'],
      ['śniegowy *bałwan*', 'снежная баба', 'a snowman made of snow'],
    ],
    [
      'Снежная баба по-польски мужчина: ulepić bałwana. И это же слово значит «болван», так что с обращением осторожнее.',
      'Bałwan is a snowman but also an insult, much like blockhead, so mind how you use it.',
    ]
  ),
  'pora roku': page(
    [
      'Wiosna, lato, jesień albo zima.',
      'Весна, лето, осень или зима: каждая из четырёх.',
      'Spring, summer, autumn or winter: any one of the four.',
    ],
    [
      ['moja ulubiona *pora roku*', 'моё любимое время года', 'my favourite season'],
      ['o tej *porze roku*', 'в это время года', 'at this time of year'],
      ['cztery *pory roku*', 'четыре времени года', 'the four seasons'],
      ['niezależnie od *pory roku*', 'в любое время года', 'whatever the season'],
      ['ubierać się stosownie do *pory roku*', 'одеваться по сезону', 'to dress for the season'],
    ],
    [
      [
        'O tej *porze roku* w Tatrach bywa już śnieg.',
        'В это время года в Татрах уже бывает снег.',
        'At this time of year there can already be snow in the Tatras.',
      ],
      [
        'Która *pora roku* jest najlepsza na zwiedzanie Krakowa?',
        'В какое время года лучше всего смотреть Краков?',
        'Which season is best for seeing Kraków?',
      ],
      [
        'Pan Rudek nie lubi żadnej *pory roku*, ale każdej z innego powodu.',
        'Рудек не любит ни одно время года, но каждое по своей причине.',
        'Rudek dislikes every season, but each for a different reason.',
      ],
    ],
    [
      ['zmiana *pór roku*', 'смена времён года', 'the change of the seasons'],
      ['zimna *pora roku*', 'холодное время года', 'the cold season'],
    ],
    [
      '«Время года» – pora roku, а не czas roku. Czas – это время вообще: nie mam czasu.',
      'A season of the year is pora roku, not czas roku. Czas is time in general: nie mam czasu.',
    ]
  ),
  brzeg: page(
    [
      'Miejsce, gdzie kończy się woda i zaczyna ląd. Także sam koniec stołu czy łóżka.',
      'Место, где кончается вода и начинается суша. А ещё краешек стола или кровати.',
      'Where water ends and land begins. Also the very edge of a table or a bed.',
    ],
    [
      ['na *brzegu* rzeki', 'на берегу реки', 'on the river bank'],
      ['iść *brzegiem* morza', 'идти по берегу моря', 'to walk along the seashore'],
      ['wyjść na *brzeg*', 'выйти на берег', 'to come ashore'],
      ['z dwóch *brzegów*', 'с двух берегов', 'from both banks'],
      ['usiąść na *brzegu* krzesła', 'сесть на краешек стула', 'to sit on the edge of a chair'],
    ],
    [
      [
        'Nie stawiaj szklanki na samym *brzegu* stołu.',
        'Не ставь стакан на самый край стола.',
        'Don’t put the glass right on the edge of the table.',
      ],
      [
        'Nad *brzegiem* morza znaleźliśmy kilka muszelek i jeden klapek.',
        'На берегу моря мы нашли несколько ракушек и один шлёпанец.',
        'On the seashore we found a few shells and one flip-flop.',
      ],
      [
        'Teodor dopłynął do *brzegu*, spojrzał na zegarek i kazał zapisać swój czas.',
        'Теодор доплыл до берега, посмотрел на часы и велел записать время.',
        'Teodor swam to the shore, looked at his watch and asked for his time to be noted.',
      ],
    ],
    [
      ['stromy *brzeg*', 'крутой берег', 'a steep bank'],
      ['nalać po same *brzegi*', 'налить до краёв', 'to fill to the brim'],
    ],
    [
      '«У моря», «у реки» обычно nad morzem, nad rzeką. Na brzegu – на самом берегу или на краю чего-нибудь.',
      'By the sea or river is usually nad morzem, nad rzeką. Na brzegu means on the very shore or edge.',
    ]
  ),
  łąka: page(
    [
      'Duży teren z trawą i kwiatami, bez drzew.',
      'Открытое место с травой и цветами, где нет деревьев.',
      'A wide stretch of grass and flowers without any trees.',
    ],
    [
      ['zielona *łąka*', 'зелёный луг', 'a green meadow'],
      ['piknik na *łące*', 'пикник на лугу', 'a picnic in a meadow'],
      ['kwiaty z *łąki*', 'полевые цветы', 'flowers from the meadow'],
      ['iść przez *łąkę*', 'идти через луг', 'to walk across a meadow'],
      ['pola i *łąki*', 'поля и луга', 'fields and meadows'],
    ],
    [
      [
        'Z balkonu widać *łąkę*, a za nią las i przystanek.',
        'С балкона виден луг, а за ним лес и остановка.',
        'From the balcony you can see a meadow, and beyond it a wood and a bus stop.',
      ],
      [
        'W mieście coraz częściej sieją *łąki* zamiast trawników.',
        'В городе всё чаще вместо газонов сеют луговые травы.',
        'Towns are sowing meadows instead of lawns more and more often.',
      ],
      [
        'Bociana ćwiczyła arię na *łące*, a krowy kulturalnie odeszły dalej.',
        'Бочана репетировала арию на лугу, а коровы вежливо отошли подальше.',
        'Bociana practised an aria in the meadow, and the cows politely moved further off.',
      ],
    ],
    [
      ['kosić *łąkę*', 'косить луг', 'to mow a meadow'],
      ['*łąka* kwietna', 'цветущий луг', 'a wildflower meadow'],
    ]
  ),
  piasek: page(
    [
      'Drobne, sypkie ziarenka, na przykład na plaży.',
      'Мелкие сыпучие зёрнышки, которых полно на пляже.',
      'Tiny loose grains, the stuff beaches are made of.',
    ],
    [
      ['gorący *piasek*', 'горячий песок', 'hot sand'],
      ['zamek z *piasku*', 'замок из песка', 'a sandcastle'],
      ['chodzić boso po *piasku*', 'ходить босиком по песку', 'to walk barefoot on the sand'],
      ['posypać chodnik *piaskiem*', 'посыпать тротуар песком', 'to sand the pavement'],
      ['pustynne *piaski*', 'пески пустыни', 'desert sands'],
    ],
    [
      [
        'Zimą dozorca sypie *piasek* na schody przed blokiem.',
        'Зимой дворник посыпает песком ступеньки у дома.',
        'In winter the caretaker sprinkles sand on the steps of the block.',
      ],
      [
        'Zanim wejdziesz do domu, wytrzep *piasek* z butów.',
        'Прежде чем войти в дом, вытряхни песок из обуви.',
        'Shake the sand out of your shoes before you come indoors.',
      ],
      [
        'Profesor zgubił na plaży klucze i teraz przesiewa *piasek* sitkiem do herbaty.',
        'Профессор потерял на пляже ключи и теперь просеивает песок чайным ситечком.',
        'The professor lost his keys on the beach and is now sifting the sand with a tea strainer.',
      ],
    ],
    [
      ['ziarnko *piasku*', 'песчинка', 'a grain of sand'],
      ['budować na *piasku*', 'строить на песке', 'to build on sand'],
    ],
    [
      'Сахарный песок по-польски просто cukier. Родительный – piasku, не piaska.',
      'The genitive is piasku, not piaska: zamek z piasku. Granulated sugar isn’t piasek, as it is in Russian, just cukier.',
    ]
  ),
  kamień: page(
    [
      'Twardy kawałek skały. Tak nazywa się też biały osad w czajniku.',
      'Твёрдый кусок породы. Так же называют накипь в чайнике.',
      'A hard piece of rock. It’s also the word for limescale in a kettle.',
    ],
    [
      ['ciężki *kamień*', 'тяжёлый камень', 'a heavy stone'],
      ['usiąść na *kamieniu*', 'сесть на камень', 'to sit down on a stone'],
      ['rzucać *kamieniami* do wody', 'бросать камни в воду', 'to throw stones into the water'],
      ['dom z *kamienia*', 'каменный дом', 'a stone house'],
      ['*kamień* w czajniku', 'накипь в чайнике', 'limescale in the kettle'],
    ],
    [
      [
        'Na szlaku uważaj na mokre *kamienie*.',
        'На тропе осторожнее с мокрыми камнями.',
        'Watch out for wet stones on the trail.',
      ],
      [
        'Ocet dobrze usuwa *kamień* z czajnika.',
        'Уксус хорошо убирает накипь из чайника.',
        'Vinegar is good at getting limescale out of a kettle.',
      ],
      [
        'Dzejson przyniósł z ogrodu *kamień*, żeby podeprzeć nim drzwi. Teraz nikt inny ich nie zamknie.',
        'Джейсон принёс из сада камень, чтобы подпирать дверь. Теперь никто другой её не закроет.',
        'Dzejson carried a stone in from the garden to prop the door. Now nobody else can shut it.',
      ],
    ],
    [
      ['*kamień* spadł mi z serca', 'у меня камень с души свалился', 'that’s a weight off my mind'],
      ['*kamień* szlachetny', 'драгоценный камень', 'a precious stone'],
    ],
    [
      'Kamienny – это «каменный», а kamienica – старый многоквартирный дом, хоть он и из кирпича.',
      'Kamienny means made of stone, while a kamienica is an old block of flats, usually brick.',
    ]
  ),
};
