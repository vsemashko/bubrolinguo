import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  kelner: page(
    [
      'Człowiek, który w restauracji przyjmuje zamówienia i nosi jedzenie.',
      'Тот, кто в ресторане принимает заказы и носит еду.',
      'The person who takes your order and brings your food in a restaurant.',
    ],
    [
      ['miły *kelner*', 'приветливый официант', 'a friendly waiter'],
      ['zawołać *kelnera*', 'подозвать официанта', 'to call the waiter over'],
      ['podziękuj *kelnerowi*', 'поблагодари официанта', 'thank the waiter'],
      ['rozmowa z *kelnerem*', 'разговор с официантом', 'a chat with the waiter'],
      ['*kelnerzy* mają przerwę', 'у официантов перерыв', 'the waiters are on a break'],
    ],
    [
      [
        'W wakacje pracowałam jako kelnerka, a mój brat jako *kelner*.',
        'Летом я работала официанткой, а мой брат официантом.',
        'In the summer I worked as a waitress and my brother as a waiter.',
      ],
      [
        '*Kelner* niósł cztery talerze naraz, a my przestaliśmy oddychać.',
        'Официант нёс четыре тарелки разом, а мы перестали дышать.',
        'The waiter was carrying four plates at once, and we stopped breathing.',
      ],
      [
        'Poprosisz *kelnera* o rachunek?',
        'Попросишь у официанта счёт?',
        'Will you ask the waiter for the bill?',
      ],
    ],
    [
      ['*kelner* przyjmuje zamówienie', 'официант принимает заказ', 'the waiter takes the order'],
      ['napiwek dla *kelnera*', 'чаевые официанту', 'a tip for the waiter'],
    ],
    [
      'В Польше не кричат «Kelner!». Ловят взгляд и говорят przepraszam, proszę pana или proszę pani.',
      'Don’t call out “Kelner!”. Catch the waiter’s eye and say przepraszam.',
    ]
  ),
  kucharz: page(
    [
      'Człowiek, którego pracą jest gotowanie.',
      'Человек, для которого готовить – работа.',
      'A person whose job is cooking.',
    ],
    [
      ['szef kuchni to też *kucharz*', 'шеф-повар тоже повар', 'a head chef is a cook too'],
      ['pomocnik *kucharza*', 'помощник повара', 'a cook’s assistant'],
      ['zapytaj *kucharza*', 'спроси у повара', 'ask the cook'],
      ['brawa dla *kucharzy*', 'аплодисменты поварам', 'applause for the cooks'],
      [
        'między *kucharzem* a kelnerem',
        'между поваром и официантом',
        'between the cook and the waiter',
      ],
    ],
    [
      [
        'Mój tata jest słabym *kucharzem*, ale robi świetną jajecznicę.',
        'Мой папа неважный повар, зато яичницу делает отличную.',
        'My dad is a poor cook, but he makes great scrambled eggs.',
      ],
      [
        'Proszę przekazać *kucharzowi*, że zupa była doskonała.',
        'Передайте, пожалуйста, повару, что суп был превосходный.',
        'Please tell the cook the soup was excellent.',
      ],
      [
        'Dwóch *kucharzy* kłóciło się o to, czy do bigosu dodaje się kminek, i obiad się spóźnił.',
        'Два повара спорили, кладут ли в бигос тмин, и обед опоздал.',
        'Two cooks argued about whether caraway goes into bigos, and dinner was late.',
      ],
    ],
    [
      ['dobry *kucharz*', 'хороший повар', 'a good cook'],
      ['zatrudnić *kucharza*', 'нанять повара', 'to hire a cook'],
    ]
  ),
  danie: page(
    [
      'Coś przygotowanego do jedzenia, na przykład zupa albo pierogi.',
      'Приготовленная еда: например суп или вареники.',
      'Something prepared to be eaten, such as soup or dumplings.',
    ],
    [
      ['drugie *danie*', 'второе блюдо', 'the main course'],
      ['lista *dań*', 'список блюд', 'a list of dishes'],
      ['talerz z gorącym *daniem*', 'тарелка с горячим блюдом', 'a plate with a hot dish'],
      ['trzy *dania*', 'три блюда', 'three dishes'],
      ['tablica z *daniami* dnia', 'доска с блюдами дня', 'a board with the dishes of the day'],
    ],
    [
      [
        'Moje ulubione *danie* to pierogi z jagodami.',
        'Моё любимое блюдо – вареники с черникой.',
        'My favourite dish is blueberry dumplings.',
      ],
      [
        'Teodor wybiera *dania* z karty jeszcze w domu, żeby nie tracić czasu.',
        'Теодор выбирает блюда из меню ещё дома, чтобы не терять времени.',
        'Teodor picks his dishes from the menu at home, so as not to waste time.',
      ],
      [
        'Tego *dania* dziś nie mamy, ale polecam naleśniki.',
        'Этого блюда сегодня нет, но советую блинчики.',
        'We haven’t got that dish today, but I can recommend the pancakes.',
      ],
    ],
    [
      ['*danie* dnia', 'блюдо дня', 'the dish of the day'],
      ['podać *danie*', 'подать блюдо', 'to serve a dish'],
    ],
    [
      'Большое плоское «блюдо», на котором подают, – półmisek. Danie – это сама еда.',
      'Danie is the food. The big serving plate is półmisek.',
    ]
  ),
  przystawka: page(
    [
      'Mała rzecz do jedzenia na sam początek, przed zupą lub daniem głównym.',
      'Небольшое блюдо в самом начале, до супа или горячего.',
      'A small dish at the very start, before the soup or main course.',
    ],
    [
      ['zimna *przystawka*', 'холодная закуска', 'a cold starter'],
      ['talerz *przystawek*', 'тарелка с закусками', 'a plate of starters'],
      ['chleb do *przystawki*', 'хлеб к закуске', 'bread with the starter'],
      ['weź *przystawkę*', 'возьми закуску', 'have a starter'],
      ['zacząć od *przystawki*', 'начать с закуски', 'to begin with a starter'],
    ],
    [
      [
        'Po trzech *przystawkach* Dzejson zapytał, kiedy zacznie się obiad.',
        'После трёх закусок Джейсон спросил, когда начнётся обед.',
        'After three starters Dzejson asked when dinner would begin.',
      ],
      [
        'Na *przystawkę* polecam tatara z pstrąga.',
        'На закуску советую тартар из форели.',
        'For a starter I recommend the trout tartare.',
      ],
      [
        'Zamówmy jedną *przystawkę* na spółkę.',
        'Давайте возьмём одну закуску на двоих.',
        'Let’s order one starter to share.',
      ],
    ],
    [
      ['na *przystawkę*', 'на закуску', 'as a starter'],
      ['gorąca *przystawka*', 'горячая закуска', 'a hot starter'],
    ]
  ),
  deser: page(
    [
      'Coś słodkiego na koniec posiłku.',
      'Что-нибудь сладкое в конце еды.',
      'Something sweet at the end of a meal.',
    ],
    [
      ['*deser* dnia', 'десерт дня', 'the dessert of the day'],
      ['nie jem *deseru*', 'я не ем десерт', 'I’m not having dessert'],
      ['kawa z *deserem*', 'кофе с десертом', 'coffee with dessert'],
      ['o *deserze* ani słowa', 'о десерте ни слова', 'not a word about dessert'],
      ['karta *deserów*', 'меню десертов', 'the dessert menu'],
    ],
    [
      [
        'Czy *deser* jest w cenie zestawu?',
        'Десерт входит в стоимость комплекса?',
        'Is dessert included in the set price?',
      ],
      [
        'Pan Rudek mówi, że nie chce *deseru*, po czym wyjada połowę cudzego.',
        'Рудек говорит, что не хочет десерта, а потом съедает половину чужого.',
        'Rudek says he doesn’t want dessert and then eats half of somebody else’s.',
      ],
      [
        'Na *deser* były truskawki ze śmietanką.',
        'На десерт была клубника со сливками.',
        'There were strawberries and cream for dessert.',
      ],
    ],
    [
      ['na *deser*', 'на десерт', 'for dessert'],
      ['lekki *deser*', 'лёгкий десерт', 'a light dessert'],
    ]
  ),
  zamówić: page(
    [
      'Powiedzieć, co chcesz dostać i za co potem zapłacisz.',
      'Сказать, что ты хочешь получить и потом оплатить.',
      'To say what you want to get and will pay for.',
    ],
    [
      ['*zamów* mi herbatę', 'закажи мне чай', 'order me a tea'],
      ['*zamówiłam* stolik', 'я забронировала столик', 'I’ve booked a table'],
      ['co *zamawiasz*?', 'что будешь заказывать?', 'what are you having?'],
      ['*zamówią* taksówkę', 'они вызовут такси', 'they’ll order a taxi'],
      ['czy ktoś już *zamawiał*?', 'кто-нибудь уже заказывал?', 'has anyone ordered yet?'],
    ],
    [
      [
        'Chciałbym *zamówić* stolik dla czterech osób na sobotę.',
        'Можно заказать столик на четверых на субботу?',
        'I’d like to book a table for four for Saturday.',
      ],
      [
        'Karolina *zamawia* zawsze to samo i zawsze długo się zastanawia.',
        'Каролина всегда заказывает одно и то же и всегда долго думает.',
        'Karolina always orders the same thing and always takes ages to decide.',
      ],
      [
        '*Zamówiliśmy* godzinę temu, a na razie widzieliśmy tylko sól.',
        'Мы заказали час назад, а пока видели только соль.',
        'We ordered an hour ago and so far have only seen the salt.',
      ],
    ],
    [
      ['*zamówić* przez aplikację', 'заказать через приложение', 'to order through an app'],
      ['*zamawiać* na wynos', 'заказывать навынос', 'to order takeaway'],
    ],
    [
      'Забронировать столик – zarezerwować stolik, но часто говорят и zamówić stolik.',
      'To book a table is zarezerwować stolik, and people also say zamówić stolik.',
    ]
  ),
  obsługa: page(
    [
      'Ludzie, którzy pomagają klientom, albo to, jak to robią.',
      'Те, кто обслуживает гостей, и то, как они это делают.',
      'The people who serve customers, or the way they do it.',
    ],
    [
      ['szybka *obsługa*', 'быстрое обслуживание', 'quick service'],
      ['poproś kogoś z *obsługi*', 'позови кого-нибудь из персонала', 'ask a member of staff'],
      ['podziękuj *obsłudze*', 'поблагодари персонал', 'thank the staff'],
      ['chwalą tu *obsługę*', 'здесь хвалят обслуживание', 'people praise the service here'],
      ['hotel z dobrą *obsługą*', 'отель с хорошим сервисом', 'a hotel with good service'],
    ],
    [
      [
        'Czy *obsługa* jest wliczona w cenę?',
        'Обслуживание включено в цену?',
        'Is service included in the price?',
      ],
      [
        'W sprawie zgubionego szalika proszę pytać *obsługę*.',
        'По поводу потерянного шарфа обращайтесь к персоналу.',
        'For a lost scarf, please ask the staff.',
      ],
      [
        '*Obsługa* biegała tak szybko, że nikt nie zdążył poprosić o wodę.',
        'Персонал носился так быстро, что никто не успел попросить воды.',
        'The staff rushed about so fast that nobody managed to ask for water.',
      ],
    ],
    [
      ['miła *obsługa*', 'приветливый персонал', 'friendly staff'],
      ['*obsługa* klienta', 'работа с клиентами', 'customer service'],
    ]
  ),
  porcja: page(
    [
      'Tyle jedzenia, ile dostaje jedna osoba.',
      'Столько еды, сколько получает один человек.',
      'The amount of food one person gets.',
    ],
    [
      ['duża *porcja*', 'большая порция', 'a big portion'],
      ['pół *porcji*', 'полпорции', 'half a portion'],
      ['*porcję* frytek poproszę', 'порцию картошки фри, пожалуйста', 'a portion of chips, please'],
      ['z podwójną *porcją* sera', 'с двойной порцией сыра', 'with a double helping of cheese'],
      ['dwie *porcje* dla dzieci', 'две детские порции', 'two children’s portions'],
    ],
    [
      [
        'Czy można zamówić małą *porcję*?',
        'Можно заказать маленькую порцию?',
        'Could I order a small portion?',
      ],
      [
        'Dzejson zamawia dwie *porcje* i mówi, że jedna jest dla mięśni.',
        'Джейсон берёт две порции и говорит, что одна – для мышц.',
        'Dzejson orders two portions and says one is for the muscles.',
      ],
      [
        'Tej zupy zostały już tylko trzy *porcje*.',
        'Этого супа осталось всего три порции.',
        'There are only three portions of this soup left.',
      ],
    ],
    [
      ['*porcja* lodów', 'порция мороженого', 'a helping of ice cream'],
      ['porządna *porcja*', 'солидная порция', 'a generous helping'],
    ]
  ),
  napój: page(
    [
      'Wszystko, co się pije: woda, sok, herbata.',
      'Всё, что пьют: вода, сок, чай.',
      'Anything you drink: water, juice, tea.',
    ],
    [
      ['zimny *napój*', 'холодный напиток', 'a cold drink'],
      ['karta *napojów*', 'меню напитков', 'the drinks menu'],
      ['butelka z *napojem*', 'бутылка с напитком', 'a bottle with a drink in it'],
      ['*napoje* są w lodówce', 'напитки в холодильнике', 'the drinks are in the fridge'],
      ['kubek po *napoju*', 'стаканчик из-под напитка', 'an empty drink cup'],
    ],
    [
      [
        'Jaki *napój* podać do obiadu?',
        'Какой напиток подать к обеду?',
        'What would you like to drink with your meal?',
      ],
      [
        'W upał warto mieć przy sobie coś do picia, najlepiej wodę, nie słodki *napój*.',
        'В жару стоит иметь с собой питьё: лучше воду, а не сладкий напиток.',
        'In hot weather take something to drink, ideally water rather than a sweet drink.',
      ],
      [
        'Przed występem Bociana pije tylko ciepłe *napoje*, nawet w środku lipca.',
        'Перед выступлением Бочана пьёт только тёплые напитки, даже в середине июля.',
        'Before a performance Bociana has only warm drinks, even in the middle of July.',
      ],
    ],
    [
      ['gorące *napoje*', 'горячие напитки', 'hot drinks'],
      ['*napój* gazowany', 'газированный напиток', 'a fizzy drink'],
    ],
    [
      'Napój – напиток, а чаевые – napiwek. Похоже, но официанту дают второе.',
      'Napój is a drink, napiwek is a tip.',
    ]
  ),
  kieliszek: page(
    [
      'Małe szklane naczynie na nóżce, zwykle do wina.',
      'Небольшой стеклянный сосуд на ножке, обычно для вина.',
      'A small glass on a stem, usually for wine.',
    ],
    [
      ['pusty *kieliszek*', 'пустой бокал', 'an empty glass'],
      ['nóżka od *kieliszka*', 'ножка бокала', 'the stem of a glass'],
      ['stuknij w *kieliszek*', 'постучи по бокалу', 'tap the glass'],
      ['z *kieliszkiem* w ręku', 'с бокалом в руке', 'with a glass in hand'],
      ['umyj *kieliszki*', 'помой бокалы', 'wash the glasses'],
    ],
    [
      [
        'Podasz mi *kieliszki* z górnej półki?',
        'Подашь бокалы с верхней полки?',
        'Could you pass me the glasses from the top shelf?',
      ],
      [
        'Teodor ustawił *kieliszki* w takim równym rzędzie, że nikt nie śmiał żadnego wziąć.',
        'Теодор выстроил бокалы таким ровным рядом, что никто не решался взять хоть один.',
        'Teodor lined the glasses up so straight that nobody dared take one.',
      ],
      [
        'Sok też można nalać do *kieliszka*, od razu robi się święto.',
        'Сок тоже можно налить в бокал, и сразу получается праздник.',
        'Juice can go in a wine glass too, and it instantly feels like a party.',
      ],
    ],
    [
      ['*kieliszek* wina', 'бокал вина', 'a glass of wine'],
      ['*kieliszek* do szampana', 'бокал для шампанского', 'a champagne glass'],
    ],
    [
      'И бокал, и рюмка по-польски – kieliszek: kieliszek wina, kieliszek likieru.',
      'Kieliszek covers both a wine glass and a shot glass.',
    ]
  ),
  filiżanka: page(
    [
      'Małe naczynie z uszkiem na kawę lub herbatę, często ze spodkiem.',
      'Небольшая посуда с ручкой для кофе или чая, часто с блюдцем.',
      'A small cup with a handle for coffee or tea, often with a saucer.',
    ],
    [
      ['*filiżanka* herbaty', 'чашка чая', 'a cup of tea'],
      ['uszko od *filiżanki*', 'ручка чашки', 'the handle of a cup'],
      ['wypiję *filiżankę* kawy', 'выпью чашку кофе', 'I’ll have a cup of coffee'],
      ['plama pod *filiżanką*', 'пятно под чашкой', 'a stain under the cup'],
      ['komplet *filiżanek*', 'набор чашек', 'a set of cups'],
    ],
    [
      ['Może jeszcze *filiżankę* herbaty?', 'Может, ещё чашечку чая?', 'Another cup of tea?'],
      [
        'Karolina zbiera *filiżanki* z targu staroci i żadne dwie nie pasują do siebie.',
        'Каролина собирает чашки с блошиного рынка, и ни одна не похожа на другую.',
        'Karolina collects cups from the flea market, and no two of them match.',
      ],
      [
        'Ta *filiżanka* jest pęknięta, weź inną.',
        'Эта чашка треснула, возьми другую.',
        'This cup is cracked, take another one.',
      ],
    ],
    [
      ['*filiżanka* ze spodkiem', 'чашка с блюдцем', 'a cup and saucer'],
      ['napić się z *filiżanki*', 'выпить из чашки', 'to drink from a cup'],
    ],
    [
      'Кружка – kubek, а filiżanka меньше, изящнее и обычно идёт с блюдцем (spodek).',
      'A mug is kubek; filiżanka is the smaller, finer cup.',
    ]
  ),
  talerz: page(
    [
      'Płaskie albo głębokie naczynie, z którego się je.',
      'Посуда, из которой едят: плоская или глубокая.',
      'The flat or deep dish you eat from.',
    ],
    [
      ['głęboki *talerz*', 'глубокая тарелка', 'a soup plate'],
      ['brzeg *talerza*', 'край тарелки', 'the edge of a plate'],
      ['połóż na *talerzu*', 'положи на тарелку', 'put it on the plate'],
      ['stos *talerzy*', 'стопка тарелок', 'a pile of plates'],
      ['z *talerzem* w ręku', 'с тарелкой в руках', 'holding a plate'],
    ],
    [
      [
        'Potrzebujemy jeszcze dwóch *talerzy*, bo przyjdą sąsiedzi.',
        'Нужны ещё две тарелки: придут соседи.',
        'We need two more plates, the neighbours are coming.',
      ],
      [
        'Nie zostawiaj *talerza* na biurku, bo jutro będzie tam mieszkał.',
        'Не оставляй тарелку на столе, а то завтра она там поселится.',
        'Don’t leave your plate on the desk, or by tomorrow it will have moved in.',
      ],
      [
        'Na moim *talerzu* został ostatni pieróg i nikt nie ma prawa go ruszyć.',
        'У меня на тарелке остался последний вареник, и трогать его никто не имеет права.',
        'There’s one last dumpling on my plate, and nobody is allowed to touch it.',
      ],
    ],
    [
      ['płytki *talerz*', 'мелкая тарелка', 'a dinner plate'],
      ['zmywać *talerze*', 'мыть тарелки', 'to wash the plates'],
    ],
    [
      'Тарелка женского рода, а talerz – мужского: ten talerz, czysty talerz.',
      'Talerz is masculine: ten talerz, czysty talerz.',
    ]
  ),
  serwetka: page(
    [
      'Kawałek papieru lub materiału do wycierania ust i rąk przy jedzeniu.',
      'Бумажный или тканевый квадратик, чтобы вытирать рот и руки за едой.',
      'A piece of paper or cloth for wiping your mouth and hands at the table.',
    ],
    [
      ['papierowa *serwetka*', 'бумажная салфетка', 'a paper napkin'],
      ['poproszę jeszcze *serwetki*', 'ещё салфетки, пожалуйста', 'some more napkins, please'],
      ['napisz na *serwetce*', 'напиши на салфетке', 'write it on a napkin'],
      ['paczka *serwetek*', 'пачка салфеток', 'a pack of napkins'],
      ['stół z białymi *serwetkami*', 'стол с белыми салфетками', 'a table with white napkins'],
    ],
    [
      [
        'Połóż *serwetki* obok talerzy, po lewej stronie.',
        'Положи салфетки рядом с тарелками, слева.',
        'Put the napkins beside the plates, on the left.',
      ],
      [
        'Bociana złożyła *serwetkę* w łabędzia i czekała na brawa.',
        'Бочана сложила из салфетки лебедя и подождала аплодисментов.',
        'Bociana folded her napkin into a swan and waited for applause.',
      ],
      [
        'Sok się rozlał, podaj szybko *serwetki*.',
        'Сок разлился, давай скорее салфетки.',
        'The juice has spilt, pass the napkins, quick.',
      ],
    ],
    [
      ['materiałowa *serwetka*', 'тканевая салфетка', 'a cloth napkin'],
      ['wytrzeć usta *serwetką*', 'вытереть рот салфеткой', 'to wipe your mouth with a napkin'],
    ],
    [
      'Влажные салфетки по-польски – chusteczki nawilżane, не serwetki.',
      'Wet wipes are chusteczki nawilżane, not serwetki.',
    ]
  ),
  polecić: page(
    [
      'Powiedzieć komuś, że coś jest dobre i warto to wziąć.',
      'Сказать, что что-то хорошее и это стоит взять.',
      'To tell somebody that something is good and worth taking.',
    ],
    [
      ['co pan *poleca*?', 'что вы посоветуете?', 'what do you recommend?'],
      ['*polecam* sernik', 'советую чизкейк', 'I recommend the cheesecake'],
      [
        '*poleciła* mi tę kawiarnię',
        'она посоветовала мне это кафе',
        'she recommended this café to me',
      ],
      ['*poleć* nam coś', 'посоветуй нам что-нибудь', 'recommend us something'],
      [
        'chętnie coś *polecimy*',
        'с удовольствием что-нибудь посоветуем',
        'we’ll gladly recommend something',
      ],
    ],
    [
      [
        'Kelner *polecił* nam żurek i miał rację.',
        'Официант посоветовал нам жур и оказался прав.',
        'The waiter recommended the sour rye soup, and was right.',
      ],
      [
        '*Polecisz* mi jakieś miejsce na rodzinny obiad?',
        'Посоветуешь какое-нибудь место для семейного обеда?',
        'Can you recommend a place for a family lunch?',
      ],
      [
        'Teodor *poleca* tylko to, co sam zjadł co najmniej trzy razy.',
        'Теодор советует только то, что сам съел не меньше трёх раз.',
        'Teodor recommends only what he has eaten at least three times.',
      ],
    ],
    [
      ['*polecić* komuś danie', 'посоветовать кому-то блюдо', 'to recommend a dish to someone'],
      ['gorąco *polecam*', 'очень рекомендую', 'I highly recommend it'],
    ],
    [
      'Polecę значит и «порекомендую» (polecić), и «полечу» (polecieć). Спасает контекст.',
      'Polecę can mean “I’ll recommend” or “I’ll fly”. Only context tells.',
    ]
  ),
  'na wynos': page(
    [
      'Jedzenie lub picie, które zabierasz ze sobą z lokalu.',
      'Еда или напиток, которые забирают с собой.',
      'Food or drink you take away with you.',
    ],
    [
      ['kawa *na wynos*', 'кофе с собой', 'a takeaway coffee'],
      ['czy można *na wynos*?', 'можно с собой?', 'can I have it to take away?'],
      ['pierogi tylko *na wynos*', 'вареники только навынос', 'dumplings for takeaway only'],
      ['okienko z daniami *na wynos*', 'окошко с едой навынос', 'a takeaway window'],
    ],
    [
      [
        'Dwie zupy *na wynos* poproszę, z łyżkami.',
        'Два супа с собой, пожалуйста, и с ложками.',
        'Two soups to take away, please, with spoons.',
      ],
      [
        'Czy za opakowanie *na wynos* trzeba dopłacić?',
        'Нужно ли доплачивать за упаковку с собой?',
        'Is there an extra charge for takeaway packaging?',
      ],
      [
        'Pan Rudek bierze obiad *na wynos*, żeby nikt nie mówił do niego przy jedzeniu.',
        'Рудек берёт обед с собой, чтобы никто не разговаривал с ним за едой.',
        'Rudek gets his lunch to take away so that nobody talks to him while he eats.',
      ],
    ],
    [
      ['wziąć *na wynos*', 'взять с собой', 'to take away'],
      ['sprzedaż *na wynos*', 'торговля навынос', 'takeaway sales'],
    ]
  ),
  'na miejscu': page(
    [
      'Nie zabierasz jedzenia, tylko siadasz i jesz w lokalu. Także: tam, gdzie trzeba.',
      'Есть прямо в заведении. А ещё – на месте, там, где нужно.',
      'Eating it there, not taking it away. It also means on the spot.',
    ],
    [
      ['*na miejscu* czy na wynos?', 'здесь или с собой?', 'eat in or take away?'],
      ['zjemy *na miejscu*', 'поедим здесь', 'we’ll eat in'],
      ['opłata *na miejscu*', 'оплата на месте', 'payment on the spot'],
      ['będę *na miejscu* o piątej', 'буду на месте в пять', 'I’ll be there at five'],
    ],
    [
      [
        'Wypiję kawę *na miejscu*, w filiżance, jeśli można.',
        'Выпью кофе здесь, в чашке, если можно.',
        'I’ll have my coffee here, in a cup, if I may.',
      ],
      [
        'Ciasto pieczemy *na miejscu*, stąd ten zapach na całą ulicę.',
        'Пироги мы печём сами, на месте, отсюда и запах на всю улицу.',
        'We bake our cakes on the premises, hence the smell all down the street.',
      ],
      [
        'Bilety można kupić przez internet albo *na miejscu*.',
        'Билеты можно купить в интернете или на месте.',
        'You can buy tickets online or at the venue.',
      ],
    ],
    [
      ['jeść *na miejscu*', 'есть в заведении', 'to eat in'],
      ['być *na miejscu*', 'быть на месте', 'to be there'],
    ],
    [
      '«На твоём месте» – na twoim miejscu. Без притяжательного na miejscu – это «здесь, на месте».',
      'Na twoim miejscu means “if I were you”. Plain na miejscu is “on the spot”.',
    ]
  ),
  osobno: page(
    [
      'Nie razem: każdy sam albo każda rzecz sama.',
      'Не вместе: каждый сам по себе или каждая вещь отдельно.',
      'Not together: each person or thing on its own.',
    ],
    [
      ['płacimy *osobno*', 'платим раздельно', 'we’re paying separately'],
      ['sos podać *osobno*', 'соус подать отдельно', 'serve the sauce on the side'],
      ['mieszkają *osobno*', 'живут раздельно', 'they live apart'],
      ['białe rzeczy pierz *osobno*', 'белое стирай отдельно', 'wash the whites separately'],
    ],
    [
      [
        'Czy mogę prosić o dwa rachunki? Płacimy *osobno*.',
        'Можно два счёта? Мы платим раздельно.',
        'Could we have two bills? We’re paying separately.',
      ],
      [
        'Teodor je wszystko *osobno* i pilnuje, żeby groszek nie dotknął ziemniaków.',
        'Теодор ест всё по отдельности и следит, чтобы горошек не касался картошки.',
        'Teodor eats everything separately and makes sure the peas don’t touch the potatoes.',
      ],
      [
        'Kwiaty i ciasto zapakowaliśmy *osobno*.',
        'Цветы и пирог мы упаковали отдельно.',
        'We packed the flowers and the cake separately.',
      ],
    ],
    [
      ['każdy *osobno*', 'каждый по отдельности', 'each one separately'],
      ['płatne *osobno*', 'оплачивается отдельно', 'charged extra'],
    ],
    [
      '«Особенно» – szczególnie или zwłaszcza, а osobno – это «отдельно».',
      'Osobno is separately; especially is szczególnie or zwłaszcza.',
    ]
  ),
  wegetariański: page(
    ['Bez mięsa i bez ryb.', 'Без мяса и без рыбы.', 'With no meat and no fish.'],
    [
      ['*wegetariański* obiad', 'вегетарианский обед', 'a vegetarian lunch'],
      ['kuchnia *wegetariańska*', 'вегетарианская кухня', 'vegetarian cooking'],
      [
        'zupa na *wegetariańskim* bulionie',
        'суп на овощном бульоне',
        'soup made with vegetable stock',
      ],
      ['dużo *wegetariańskich* dań', 'много вегетарианских блюд', 'lots of vegetarian dishes'],
    ],
    [
      [
        'W naszej stołówce codziennie jest jedno danie *wegetariańskie*.',
        'В нашей столовой каждый день есть одно вегетарианское блюдо.',
        'Our canteen has one vegetarian dish every day.',
      ],
      [
        'Na kolację przyjdą wegetarianie, więc zrobię *wegetariańską* lazanię.',
        'На ужин придут вегетарианцы, так что сделаю лазанью без мяса.',
        'Vegetarians are coming to dinner, so I’ll make a vegetarian lasagne.',
      ],
      [
        'Przed lotem można zamówić posiłek *wegetariański*.',
        'Перед полётом можно заказать вегетарианское питание.',
        'You can pre-order a vegetarian meal for the flight.',
      ],
    ],
    [
      ['dieta *wegetariańska*', 'вегетарианская диета', 'a vegetarian diet'],
      ['restauracja *wegetariańska*', 'вегетарианский ресторан', 'a vegetarian restaurant'],
    ]
  ),
  pikantny: page(
    [
      'O jedzeniu z ostrymi przyprawami, które czuć na języku.',
      'О еде со жгучими специями, от которых горит язык.',
      'Food with hot spices that you feel on your tongue.',
    ],
    [
      ['*pikantny* sos', 'острый соус', 'a hot sauce'],
      ['*pikantna* kiełbasa', 'острая колбаса', 'a spicy sausage'],
      [
        'skrzydełka w *pikantnej* panierce',
        'крылышки в острой панировке',
        'wings in a spicy coating',
      ],
      ['nie lubię *pikantnych* potraw', 'не люблю острых блюд', 'I don’t like spicy food'],
    ],
    [
      [
        'Czy to danie jest bardzo *pikantne*?',
        'Это блюдо очень острое?',
        'Is this dish very spicy?',
      ],
      [
        'Poproszę *pikantniejszy* sos, ten smakuje jak woda po pomidorach.',
        'Можно соус поострее? Этот на вкус как вода от помидоров.',
        'A spicier sauce, please, this one tastes like tomato water.',
      ],
      [
        'Karolina opowiedziała na antenie *pikantny* szczegół o dyrektorze: je zupę widelcem.',
        'Каролина рассказала в эфире пикантную подробность о директоре: он ест суп вилкой.',
        'Karolina revealed a juicy detail about the director on air: he eats soup with a fork.',
      ],
    ],
    [
      ['*pikantne* przyprawy', 'острые специи', 'hot spices'],
      ['lekko *pikantny*', 'слегка острый', 'mildly spicy'],
    ]
  ),
  nakryć: page(
    [
      'Ustawić na stole naczynia i sztućce przed jedzeniem.',
      'Расставить на столе посуду и приборы перед едой.',
      'To put plates and cutlery on the table before a meal.',
    ],
    [
      ['*nakryj* do stołu', 'накрой на стол', 'lay the table'],
      ['*nakryliśmy* w ogrodzie', 'мы накрыли стол в саду', 'we set the table in the garden'],
      ['kto dziś *nakrywa*?', 'кто сегодня накрывает на стол?', 'who’s laying the table today?'],
      ['już *nakryłam* stół', 'я уже накрыла на стол', 'I’ve already laid the table'],
    ],
    [
      [
        'Ja *nakryję*, a ty dokończ sałatkę.',
        'Я накрою на стол, а ты доделай салат.',
        'I’ll lay the table, you finish the salad.',
      ],
      [
        'Profesor *nakrył* dla dwunastu osób, bo tyle miał talerzy.',
        'Профессор накрыл на двенадцать человек, потому что столько у него было тарелок.',
        'The professor laid the table for twelve because that’s how many plates he had.',
      ],
      [
        '*Nakrywamy* do stołu piętnaście minut przed kolacją.',
        'Мы накрываем на стол за пятнадцать минут до ужина.',
        'We lay the table fifteen minutes before supper.',
      ],
    ],
    [
      ['*nakryć* do stołu', 'накрыть на стол', 'to lay the table'],
      ['*nakrywać* obrusem', 'накрывать скатертью', 'to cover with a tablecloth'],
    ],
    [
      'Накрыть на стол – nakryć do stołu (или nakryć stół): предлог do, а не na.',
      'To lay the table is nakryć do stołu, with do, not na.',
    ]
  ),
  podać: page(
    [
      'Dać komuś coś do ręki albo postawić przed gościem jedzenie.',
      'Дать что-то в руки или поставить перед гостем еду.',
      'To hand something to somebody, or to put food in front of a guest.',
    ],
    [
      ['*podaj* mi chleb', 'передай мне хлеб', 'pass me the bread'],
      ['*podamy* obiad o drugiej', 'обед подадим в два', 'we’ll serve lunch at two'],
      ['kto *podawał* kawę?', 'кто разносил кофе?', 'who was serving the coffee?'],
      ['*podał* jej rękę', 'он подал ей руку', 'he gave her his hand'],
      ['*podaje* się go na zimno', 'его подают холодным', 'it is served cold'],
    ],
    [
      [
        'Kelnerka *podała* nam zupę w chlebie.',
        'Официантка подала нам суп в хлебе.',
        'The waitress served us soup in a bread bowl.',
      ],
      [
        'Jaki numer telefonu mam *podać* przy zamówieniu?',
        'Какой номер телефона назвать при заказе?',
        'What phone number should I give with the order?',
      ],
      [
        'Szarlotka *podaje* szarlotkę z lodami i udaje, że to przypadek.',
        'Шарлотка подаёт яблочный пирог с мороженым и делает вид, что так вышло случайно.',
        'Szarlotka serves apple pie with ice cream and pretends it just happened.',
      ],
    ],
    [
      ['*podać* do stołu', 'подать на стол', 'to serve at the table'],
      ['*podać* rękę', 'подать руку', 'to shake or give a hand'],
    ],
    [
      '«Подать заявление» – это złożyć wniosek, а не podać. За столом же podać – «передать».',
      'To submit an application is złożyć wniosek. At the table podać means to pass.',
    ]
  ),
  gość: page(
    [
      'Ktoś, kto przychodzi w odwiedziny albo do restauracji czy hotelu.',
      'Тот, кто пришёл в гости, в ресторан или в отель.',
      'Someone visiting your home, a restaurant or a hotel.',
    ],
    [
      ['miły *gość*', 'приятный гость', 'a pleasant guest'],
      ['pokój dla *gości*', 'гостевая комната', 'a guest room'],
      ['podaj *gościom* herbatę', 'подай гостям чай', 'serve the guests some tea'],
      ['porozmawiaj z *gośćmi*', 'поговори с гостями', 'talk to the guests'],
      ['płaszcz *gościa*', 'пальто гостя', 'a guest’s coat'],
    ],
    [
      [
        'W sobotę mamy *gości*, więc trzeba posprzątać.',
        'В субботу у нас гости, так что надо убраться.',
        'We’re having guests on Saturday, so we need to tidy up.',
      ],
      [
        'Toaleta jest tylko dla *gości* lokalu.',
        'Туалет только для посетителей заведения.',
        'The toilet is for customers only.',
      ],
      [
        '*Goście* zachwycali się ciastem, więc Szarlotka skromnie przyznała im rację.',
        'Гости восхищались пирогом, и Шарлотка скромно с ними согласилась.',
        'The guests raved about the cake, and Szarlotka modestly agreed with them.',
      ],
    ],
    [
      ['zaprosić *gości*', 'пригласить гостей', 'to invite guests'],
      ['nieoczekiwany *gość*', 'неожиданный гость', 'an unexpected guest'],
    ],
    [
      'В разговорной речи gość – это ещё и «тип, чувак»: jakiś gość pytał o drogę.',
      'In everyday speech gość also means a bloke: jakiś gość.',
    ]
  ),
};
