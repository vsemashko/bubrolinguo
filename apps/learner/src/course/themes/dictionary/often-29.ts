import type { Entry } from '../../dictionary.ts';
import { page } from './page.ts';

export const entries: Record<string, Entry> = {
  era: page(
    [
      'Długi okres, który czymś się wyróżnia, na przykład era internetu.',
      'Большой период со своими приметами: например, время интернета.',
      'A long period marked by something big, such as the internet.',
    ],
    [
      ['*era* internetu', 'эра интернета', 'the internet era'],
      ['początek nowej *ery*', 'начало новой эры', 'the start of a new era'],
      ['żyjemy w *erze* telefonów', 'мы живём в эпоху телефонов', 'we live in the age of phones'],
      ['przed naszą *erą*', 'до нашей эры', 'BC, before the common era'],
    ],
    [
      [
        'Ten zamek zbudowano na długo przed *erą* pociągów i wycieczek.',
        'Этот замок построили задолго до эпохи поездов и экскурсий.',
        'This castle was built long before the age of trains and guided tours.',
      ],
      [
        'Teodor ogłosił w domu *erę* porządku, która trwała do kolacji.',
        'Теодор объявил дома эру порядка, которая продлилась до ужина.',
        'Teodor declared an era of tidiness at home, and it lasted until supper.',
      ],
      [
        'Papierowe bilety należą już do innej *ery*.',
        'Бумажные билеты уже из другой эпохи.',
        'Paper tickets belong to another era now.',
      ],
    ],
    [
      ['nowa *era*', 'новая эра', 'a new era'],
      ['koniec pewnej *ery*', 'конец эпохи', 'the end of an era'],
    ]
  ),
  kongres: page(
    [
      'Duże spotkanie ludzi z jednej branży, zwykle na kilka dni.',
      'Большая встреча специалистов на несколько дней с докладами.',
      'A big meeting of people from one field, usually lasting several days.',
    ],
    [
      ['*kongres* naukowy', 'научный конгресс', 'a scientific congress'],
      ['uczestnicy *kongresu*', 'участники конгресса', 'the people attending the congress'],
      ['wystąpić na *kongresie*', 'выступить на конгрессе', 'to speak at a congress'],
      ['jeździć na *kongresy*', 'ездить на конгрессы', 'to go to congresses'],
    ],
    [
      [
        'Hotele są pełne, bo w mieście odbywa się *kongres* dentystów.',
        'Гостиницы заняты, потому что в городе проходит съезд стоматологов.',
        'The hotels are full because there’s a dentists’ congress in town.',
      ],
      [
        'Na *kongresie* profesor słuchał wykładu z dużą uwagą, aż poznał, że to jego własny.',
        'На конгрессе профессор внимательно слушал доклад, пока не узнал в нём свой.',
        'At the congress the professor listened closely to a talk until he recognised it as his own.',
      ],
      [
        'Przed *kongresem* trzeba się zapisać przez internet.',
        'Перед конгрессом нужно зарегистрироваться онлайн.',
        'You have to register online before the congress.',
      ],
    ],
    [
      ['zorganizować *kongres*', 'организовать конгресс', 'to organise a congress'],
      ['otwarcie *kongresu*', 'открытие конгресса', 'the opening of the congress'],
    ]
  ),
  godność: page(
    [
      'Szacunek do siebie, który każdy człowiek ma i powinien zachować.',
      'Уважение к себе и своё человеческое достоинство.',
      'The self-respect and worth that every person has.',
    ],
    [
      ['ludzka *godność*', 'человеческое достоинство', 'human dignity'],
      [
        'poczucie własnej *godności*',
        'чувство собственного достоинства',
        'a sense of self-respect',
      ],
      [
        'przyjąć porażkę z *godnością*',
        'принять поражение с достоинством',
        'to take defeat with dignity',
      ],
      ['to uwłacza mojej *godności*', 'это унижает моё достоинство', 'that is beneath my dignity'],
    ],
    [
      [
        'Każdy pacjent ma prawo do szacunku i *godności*.',
        'Каждый пациент имеет право на уважение и достоинство.',
        'Every patient has a right to respect and dignity.',
      ],
      [
        'Karolina przegrała w szachy z dzieckiem i próbuje zachować *godność*.',
        'Каролина проиграла в шахматы ребёнку и пытается сохранить достоинство.',
        'Karolina has lost at chess to a child and is trying to keep her dignity.',
      ],
      [
        'Nie będę biegać za autobusem, mam swoją *godność* i następny za pięć minut.',
        'За автобусом я бегать не буду: у меня есть чувство собственного достоинства, а следующий придёт через пять минут.',
        'I’m not running after the bus: I have my dignity, and there’s another one in five minutes.',
      ],
    ],
    [
      ['z *godnością*', 'с достоинством', 'with dignity'],
      ['szanować czyjąś *godność*', 'уважать чьё-то достоинство', 'to respect somebody’s dignity'],
    ],
    [
      'В официальной речи «Pańska godność?» значит «Как ваша фамилия?», а не вопрос о достоинстве.',
      'In formal speech “Pańska godność?” simply asks for your surname.',
    ]
  ),
  nerwowy: page(
    [
      'Łatwo się denerwuje albo nie może usiedzieć spokojnie.',
      'Тот, кто легко заводится или не находит себе места.',
      'Easily upset, or unable to sit still.',
    ],
    [
      ['*nerwowy* dzień', 'нервный день', 'a stressful day'],
      ['*nerwowa* atmosfera', 'нервная обстановка', 'a tense atmosphere'],
      ['*nerwowym* ruchem', 'нервным движением', 'with a nervous movement'],
      ['układ *nerwowy*', 'нервная система', 'the nervous system'],
    ],
    [
      [
        'Przed świętami wszyscy w sklepie są trochę *nerwowi*.',
        'Перед праздниками все в магазине немного нервные.',
        'Everybody in the shop is a bit on edge before the holidays.',
      ],
      [
        'Nie bądź taki *nerwowy*, pociąg odjeżdża dopiero za godzinę.',
        'Не нервничай ты так, поезд только через час.',
        'Don’t be so jumpy, the train isn’t for another hour.',
      ],
      [
        'Bociana rzuciła *nerwowe* spojrzenie na drzwi: tort powinien być tu od kwadransa.',
        'Бочана бросила нервный взгляд на дверь: торт должны были принести ещё четверть часа назад.',
        'Bociana shot a nervous glance at the door: the cake was due a quarter of an hour ago.',
      ],
    ],
    [
      ['*nerwowy* śmiech', 'нервный смех', 'a nervous laugh'],
      ['*nerwowa* praca', 'нервная работа', 'a stressful job'],
    ],
    [
      '«Я нервничаю» – denerwuję się. Jestem nerwowy значит скорее «я вообще нервный человек».',
      'For “I’m nervous” right now say denerwuję się; jestem nerwowy sounds like your character.',
    ]
  ),
  testować: page(
    [
      'Sprawdzać w praktyce, czy coś działa tak, jak powinno.',
      'Проверять на деле, работает ли вещь как надо.',
      'To try something out to see whether it works as it should.',
    ],
    [
      ['*testujemy* nową aplikację', 'мы тестируем новое приложение', 'we’re testing a new app'],
      ['*przetestuj* to w domu', 'испытай это дома', 'try it out at home'],
      [
        '*testował* rower przez tydzień',
        'он неделю испытывал велосипед',
        'he tested the bike for a week',
      ],
      ['czy ktoś to *przetestował*?', 'это кто-нибудь проверял?', 'has anybody tested this?'],
    ],
    [
      [
        'Przed wakacjami warto *przetestować* namiot w ogródku.',
        'Перед отпуском стоит проверить палатку во дворе.',
        'It’s worth trying out the tent in the garden before the holidays.',
      ],
      [
        'Pan Rudek *przetestował* wszystkie fotele w sklepie. W ostatnim obudził go ochroniarz.',
        'Рудек испробовал все кресла в магазине. В последнем его разбудил охранник.',
        'Rudek tested every armchair in the shop. In the last one a security guard woke him up.',
      ],
      [
        'Mój dwulatek *testuje* dzisiaj moją cierpliwość.',
        'Мой двухлетний сын сегодня испытывает моё терпение.',
        'My two-year-old is testing my patience today.',
      ],
    ],
    [
      ['*testować* na sobie', 'проверять на себе', 'to test on yourself'],
      ['*przetestować* w praktyce', 'проверить на практике', 'to try out in practice'],
    ]
  ),
  olbrzymi: page(
    ['Bardzo, bardzo duży.', 'Очень большой, просто гигантский.', 'Very, very big.'],
    [
      ['*olbrzymi* dom', 'громадный дом', 'an enormous house'],
      ['*olbrzymia* kolejka', 'огромная очередь', 'a huge queue'],
      ['z *olbrzymim* trudem', 'с огромным трудом', 'with enormous difficulty'],
      ['*olbrzymie* pieniądze', 'огромные деньги', 'a huge amount of money'],
    ],
    [
      [
        'Nowy stadion jest *olbrzymi*, łatwo się tam zgubić.',
        'Новый стадион громадный, там легко заблудиться.',
        'The new stadium is enormous, it’s easy to get lost there.',
      ],
      [
        'Szarlotka upiekła *olbrzymią* szarlotkę, a jabłek zostało jeszcze na dwie następne.',
        'Шарлотка испекла гигантский яблочный пирог, а яблок осталось ещё на два таких же.',
        'Szarlotka has baked a giant apple pie, and there are enough apples left for two more.',
      ],
      [
        'Ta zmiana to dla nas *olbrzymia* ulga.',
        'Эта перемена для нас огромное облегчение.',
        'This change is a huge relief to us.',
      ],
    ],
    [
      ['*olbrzymi* sukces', 'огромный успех', 'a huge success'],
      ['*olbrzymia* różnica', 'огромная разница', 'a huge difference'],
    ]
  ),
  mroczny: page(
    [
      'Ciemny i budzący niepokój, jak las w nocy.',
      'Тёмный и тревожный, как лес ночью. И о мрачных историях тоже.',
      'Dark and uneasy, like a forest at night.',
    ],
    [
      ['*mroczny* korytarz', 'тёмный жуткий коридор', 'a gloomy corridor'],
      ['*mroczna* tajemnica', 'мрачная тайна', 'a dark secret'],
      ['w *mrocznym* lesie', 'в мрачном лесу', 'in a dark forest'],
      ['*mroczne* czasy', 'мрачные времена', 'dark times'],
    ],
    [
      [
        'To *mroczna* powieść, nie czytaj jej przed snem.',
        'Это мрачный роман, не читай его перед сном.',
        'It’s a dark novel, don’t read it before bed.',
      ],
      [
        'Profesor odkrył *mroczny* sekret swojej lodówki: jogurt z marca.',
        'Профессор раскрыл мрачную тайну своего холодильника: йогурт от марта.',
        'The professor has uncovered the dark secret of his fridge: a yoghurt from March.',
      ],
      [
        'Zimą o czwartej po południu jest już ciemno i *mroczne* ulice szybko pustoszeją.',
        'Зимой в четыре часа дня уже темно, и мрачные улицы быстро пустеют.',
        'In winter it’s dark by four in the afternoon and the gloomy streets soon empty.',
      ],
    ],
    [
      ['*mroczny* kryminał', 'мрачный детектив', 'a dark crime novel'],
      ['*mroczny* nastrój', 'мрачное настроение', 'a gloomy mood'],
    ]
  ),
  finanse: page(
    [
      'Pieniądze: ile ich jest, skąd są i na co idą. Tylko w liczbie mnogiej.',
      'Всё о деньгах: сколько их, откуда берутся и куда уходят.',
      'Money: how much there is, where it comes from and where it goes.',
    ],
    [
      ['domowe *finanse*', 'семейный бюджет', 'household finances'],
      ['ministerstwo *finansów*', 'министерство финансов', 'the ministry of finance'],
      ['znać się na *finansach*', 'разбираться в финансах', 'to know about finance'],
      ['kłopoty z *finansami*', 'проблемы с деньгами', 'money trouble'],
    ],
    [
      [
        'Raz w miesiącu siadamy razem i sprawdzamy nasze *finanse*.',
        'Раз в месяц мы садимся вместе и проверяем свои финансы.',
        'Once a month we sit down together and go through our finances.',
      ],
      [
        'Karolina robi audycję o *finansach*, więc teraz wszyscy w radiu pożyczają od niej drobne.',
        'Каролина делает передачу о финансах, и теперь всё радио занимает у неё мелочь.',
        'Karolina makes a programme about money, so now everybody at the station borrows small change from her.',
      ],
      [
        'Na nowy samochód nasze *finanse* nie pozwalają.',
        'Новую машину наши финансы не позволяют.',
        'Our finances won’t stretch to a new car.',
      ],
    ],
    [
      ['zarządzać *finansami*', 'управлять финансами', 'to manage finances'],
      ['stan *finansów*', 'состояние финансов', 'the state of the finances'],
    ]
  ),
  odejście: page(
    [
      'To, że ktoś odchodzi: z pracy, z zespołu, z czyjegoś życia.',
      'Когда кто-то уходит: с работы, из команды, из чьей-то жизни.',
      'The fact that somebody leaves a job, a team or a life.',
    ],
    [
      ['*odejście* z pracy', 'уход с работы', 'leaving a job'],
      ['powód *odejścia*', 'причина ухода', 'the reason for leaving'],
      ['po *odejściu* na emeryturę', 'после выхода на пенсию', 'after retiring'],
      ['przed jej *odejściem*', 'до её ухода', 'before she left'],
    ],
    [
      [
        'Pod koniec sezonu trener ogłosił swoje *odejście*.',
        'В конце сезона тренер объявил о своём уходе.',
        'Towards the end of the season the coach announced that he was leaving.',
      ],
      [
        'Dzejson tak przeżył *odejście* ulubionej klientki do konkurencji, że przez cały dzień nikogo nie strzygł.',
        'Джейсон так переживал уход любимой клиентки к конкурентам, что целый день никого не стриг.',
        'Dzejson took it so hard when his favourite client went over to the competition that he cut nobody’s hair all day.',
      ],
      [
        'Czy pana *odejście* z firmy to już pewna sprawa?',
        'Ваш уход из фирмы – это уже точно?',
        'Is it certain now that you are leaving the company?',
      ],
    ],
    [
      ['*odejście* na emeryturę', 'выход на пенсию', 'retirement'],
      ['ogłosić swoje *odejście*', 'объявить о своём уходе', 'to announce you are leaving'],
    ]
  ),
  paszport: page(
    [
      'Książeczka ze zdjęciem, z którą jedzie się za granicę.',
      'Книжечка с фото, с которой ездят за границу.',
      'The booklet with your photo that you travel abroad with.',
    ],
    [
      ['*paszport* biometryczny', 'биометрический паспорт', 'a biometric passport'],
      ['zdjęcie do *paszportu*', 'фото на паспорт', 'a passport photo'],
      ['kontrola *paszportów*', 'паспортный контроль', 'passport control'],
      ['z *paszportem* w ręku', 'с паспортом в руке', 'with your passport in your hand'],
    ],
    [
      [
        'Na nowy *paszport* czeka się zwykle kilka tygodni.',
        'Новый паспорт обычно приходится ждать несколько недель.',
        'A new passport usually takes a few weeks.',
      ],
      [
        'Na zdjęciu w *paszporcie* pan Rudek wygląda dokładnie tak samo jak przed drzemką.',
        'На фото в паспорте Рудек выглядит точно так же, как перед дневным сном.',
        'In his passport photo Rudek looks exactly as he does before a nap.',
      ],
      [
        'Proszę przygotować *paszporty* i bilety.',
        'Приготовьте, пожалуйста, паспорта и билеты.',
        'Please have your passports and tickets ready.',
      ],
    ],
    [
      ['ważny *paszport*', 'действительный паспорт', 'a valid passport'],
      ['wyrobić *paszport*', 'оформить паспорт', 'to get a passport issued'],
    ],
    [
      'Paszport по-польски – только заграничный; обычное удостоверение внутри страны – dowód osobisty.',
      'Paszport is only for travel; the everyday ID card is dowód osobisty.',
    ]
  ),
  rozbić: page(
    [
      'Uderzyć tak, że coś pęka na kawałki. Można też rozbić namiot, czyli go postawić.',
      'Ударить так, чтобы вещь раскололась. А rozbić namiot – поставить палатку.',
      'To hit something so that it breaks. Rozbić namiot means to pitch a tent.',
    ],
    [
      ['*rozbiłam* telefon', 'я разбила телефон', 'I’ve broken my phone'],
      ['*rozbij* dwa jajka', 'разбей два яйца', 'break two eggs'],
      [
        '*rozbijemy* namiot nad jeziorem',
        'мы поставим палатку у озера',
        'we’ll pitch the tent by the lake',
      ],
      ['*rozbił* sobie kolano', 'он разбил себе колено', 'he cut his knee'],
    ],
    [
      [
        'Do ciasta trzeba *rozbić* trzy jajka i dodać szklankę cukru.',
        'Для теста нужно разбить три яйца и добавить стакан сахара.',
        'For the cake you break three eggs and add a glass of sugar.',
      ],
      [
        'Kto *rozbił* słoik z ogórkami, niech teraz pachnie koperkiem sam.',
        'Кто разбил банку с огурцами, тот пусть сам теперь и пахнет укропом.',
        'Whoever smashed the jar of pickles can go around smelling of dill on their own.',
      ],
      [
        'Kolega *rozbił* samochód na parkingu pod sklepem, na szczęście nikomu nic się nie stało.',
        'Приятель разбил машину на парковке у магазина, к счастью, никто не пострадал.',
        'A friend of mine crashed his car in the supermarket car park. Luckily nobody was hurt.',
      ],
    ],
    [
      ['*rozbić* namiot', 'поставить палатку', 'to pitch a tent'],
      ['*rozbić* szybę', 'разбить стекло', 'to break a window pane'],
      ['*rozbić* bank', 'сорвать банк', 'to break the bank'],
    ]
  ),
  powiązanie: page(
    [
      'To, że jedna rzecz ma coś wspólnego z drugą.',
      'Когда одно как-то связано с другим.',
      'The fact that one thing is connected with another.',
    ],
    [
      ['*powiązanie* z firmą', 'связь с фирмой', 'a connection with a company'],
      ['nie ma tu żadnego *powiązania*', 'здесь нет никакой связи', 'there’s no link here'],
      ['mieć rodzinne *powiązania*', 'иметь семейные связи', 'to have family connections'],
      [
        'artykuł o *powiązaniach* dwóch firm',
        'статья о связях двух фирм',
        'an article about the links between two companies',
      ],
      ['szukać *powiązań*', 'искать связи', 'to look for connections'],
    ],
    [
      [
        'Autor pokazuje *powiązanie* między pogodą a naszym nastrojem.',
        'Автор показывает связь между погодой и нашим настроением.',
        'The author shows the connection between the weather and our mood.',
      ],
      [
        'Gazeta pisała o *powiązaniach* urzędnika z tą firmą.',
        'Газета писала о связях чиновника с этой фирмой.',
        'The paper wrote about the official’s connections with that company.',
      ],
      [
        'Teodor nie widzi żadnego *powiązania* między zniknięciem sernika a okruszkami na swoim swetrze.',
        'Теодор не видит никакой связи между исчезновением чизкейка и крошками на своём свитере.',
        'Teodor sees no connection between the missing cheesecake and the crumbs on his jumper.',
      ],
    ],
    [
      ['*powiązania* biznesowe', 'деловые связи', 'business ties'],
      ['*powiązanie* między faktami', 'связь между фактами', 'a link between facts'],
    ]
  ),
  wyskoczyć: page(
    [
      'Szybko skądś wyjść albo wypaść. Potocznie: pójść gdzieś na chwilę.',
      'Резко выпрыгнуть откуда-то. А в разговоре – сбегать куда-то на минутку.',
      'To jump or pop out. In speech: to nip somewhere for a moment.',
    ],
    [
      ['*wyskoczę* po bułki', 'я сбегаю за булочками', 'I’ll nip out for some rolls'],
      ['kot *wyskoczył* z pudełka', 'кот выскочил из коробки', 'the cat jumped out of the box'],
      ['*wyskocz* z nami na kawę', 'пойдём с нами на кофе', 'pop out for a coffee with us'],
      [
        'coś mi *wyskoczyło* na ekranie',
        'у меня что-то всплыло на экране',
        'something has popped up on my screen',
      ],
    ],
    [
      [
        'Piłka potoczyła się na ulicę, a za nią *wyskoczył* mały chłopiec.',
        'Мяч покатился на дорогу, а за ним выскочил маленький мальчик.',
        'The ball rolled into the road and a little boy dashed out after it.',
      ],
      [
        'Profesor chciał tylko *wyskoczyć* po gazetę i wrócił po trzech godzinach z encyklopedią.',
        'Профессор хотел только выскочить за газетой и вернулся через три часа с энциклопедией.',
        'The professor only meant to nip out for a paper and came back three hours later with an encyclopaedia.',
      ],
      [
        'W przerwie *wyskoczymy* na obiad do baru mlecznego.',
        'В перерыв сбегаем пообедать в молочный бар.',
        'In the break we’ll pop out for lunch at the milk bar.',
      ],
    ],
    [
      ['*wyskoczyć* z łóżka', 'вскочить с кровати', 'to leap out of bed'],
      ['*wyskoczyć* na chwilę', 'выскочить на минутку', 'to pop out for a moment'],
    ],
    [
      'Wyskoczyć do sklepu, но po chleb: цель-вещь идёт с po и винительным, а не «za».',
      'To nip out for something is wyskoczyć po plus the accusative, not “za”.',
    ]
  ),
  marny: page(
    [
      'Bardzo słaby, mały albo niewiele wart.',
      'Слабенький, скудный, мало чего стоящий.',
      'Very weak, small or not worth much.',
    ],
    [
      ['*marny* obiad', 'жалкий обед', 'a poor lunch'],
      ['*marna* pensja', 'мизерная зарплата', 'a meagre salary'],
      ['w *marnym* humorze', 'в паршивом настроении', 'in a rotten mood'],
      ['*marne* szanse', 'слабые шансы', 'slim chances'],
    ],
    [
      [
        'W tym roku zbiory śliwek były *marne*.',
        'В этом году урожай слив был никудышный.',
        'The plum harvest was poor this year.',
      ],
      [
        'Jestem *marnym* kucharzem, ale za to świetnie zamawiam pizzę.',
        'Повар из меня никудышный, зато пиццу я заказываю великолепно.',
        'I’m a lousy cook, but I’m brilliant at ordering pizza.',
      ],
      [
        'Internet jest tu tak *marny*, że film obejrzymy chyba w przyszłym tygodniu.',
        'Интернет тут такой жалкий, что фильм мы досмотрим, пожалуй, на следующей неделе.',
        'The internet is so bad here that we’ll probably finish the film next week.',
      ],
    ],
    [
      ['*marne* pocieszenie', 'слабое утешение', 'poor consolation'],
      ['*marny* los', 'незавидная участь', 'a sorry fate'],
    ]
  ),
  komisarz: page(
    [
      'Stopień w policji albo wysoki urzędnik, na przykład w Unii Europejskiej.',
      'Звание в полиции или высокий чиновник, например в Евросоюзе.',
      'A police rank, or a senior official, for instance in the European Union.',
    ],
    [
      ['*komisarz* policji', 'комиссар полиции', 'a police inspector'],
      ['gabinet *komisarza*', 'кабинет комиссара', 'the inspector’s office'],
      ['rozmawiać z *komisarzem*', 'разговаривать с комиссаром', 'to talk to the inspector'],
      ['unijni *komisarze*', 'еврокомиссары', 'EU commissioners'],
    ],
    [
      [
        '*Komisarz* poprosił świadka, żeby opowiedział wszystko od początku.',
        'Комиссар попросил свидетеля рассказать всё с самого начала.',
        'The inspector asked the witness to tell the whole story from the beginning.',
      ],
      [
        'W nowej książce *komisarzowi* pomaga bardzo ciekawska emerytka.',
        'В новой книге комиссару помогает очень любопытная пенсионерка.',
        'In the new book the inspector is helped by a very nosy pensioner.',
      ],
      [
        'O decyzji poinformował w wiadomościach *komisarz* Unii Europejskiej.',
        'О решении сообщил в новостях комиссар Евросоюза.',
        'An EU commissioner announced the decision on the news.',
      ],
    ],
    [
      ['*komisarz* europejski', 'еврокомиссар', 'a European commissioner'],
      ['pan *komisarz*', 'господин комиссар', 'Inspector'],
    ]
  ),
  gust: page(
    [
      'To, co ci się podoba, i umiejętność wybierania ładnych rzeczy.',
      'То, что тебе нравится, и умение выбирать красивое.',
      'What you like, and a sense for choosing nice things.',
    ],
    [
      ['mieć dobry *gust*', 'иметь хороший вкус', 'to have good taste'],
      ['to nie w moim *guście*', 'это не в моём вкусе', 'that’s not my sort of thing'],
      ['rzecz *gustu*', 'дело вкуса', 'a matter of taste'],
      ['różne *gusty*', 'разные вкусы', 'different tastes'],
      ['trafić w czyjś *gust*', 'угодить на чей-то вкус', 'to suit somebody’s taste'],
    ],
    [
      [
        'Trudno znaleźć prezent, który trafi w *gust* teściowej.',
        'Трудно найти подарок, который придётся по вкусу свекрови.',
        'It’s hard to find a present that will be to your mother-in-law’s taste.',
      ],
      [
        'Każdy ma inny *gust*: ona lubi operę, a on ciszę.',
        'У всех разный вкус: она любит оперу, а он тишину.',
        'Everyone has different tastes: she likes opera, and he likes silence.',
      ],
      [
        'Mieszkanie urządzone jest skromnie, ale z *gustem*.',
        'Квартира обставлена скромно, но со вкусом.',
        'The flat is furnished simply but tastefully.',
      ],
    ],
    [
      ['ubierać się z *gustem*', 'одеваться со вкусом', 'to dress tastefully'],
      ['w dobrym *guście*', 'в хорошем вкусе', 'in good taste'],
    ],
    [
      'Эстетический вкус – gust, а вкус еды – smak: ta zupa ma dziwny smak, не «gust».',
      'Gust is taste in things; the taste of food is smak.',
    ]
  ),
  seksowny: page(
    [
      'Bardzo atrakcyjny, taki, który pociąga.',
      'Очень притягательный: о человеке, голосе, одежде.',
      'Very attractive in a physical way.',
    ],
    [
      ['*seksowny* głos', 'соблазнительный голос', 'a sexy voice'],
      ['*seksowna* sukienka', 'сексуальное платье', 'a sexy dress'],
      ['w *seksownym* garniturze', 'в сногсшибательном костюме', 'in a sexy suit'],
      ['jeszcze *seksowniejszy*', 'ещё привлекательнее', 'even sexier'],
    ],
    [
      [
        'Ten aktor uchodzi za najbardziej *seksownego* mężczyznę w kraju.',
        'Этот актёр считается самым сексуальным мужчиной в стране.',
        'That actor is said to be the sexiest man in the country.',
      ],
      [
        'Karolina ma tak *seksowny* głos, że ludzie z przyjemnością słuchają nawet o korkach.',
        'У Каролины такой соблазнительный голос, что люди с удовольствием слушают даже про пробки.',
        'Karolina has such a sexy voice that people even enjoy the traffic news.',
      ],
      [
        'Wełniane skarpety nie są *seksowne*, ale w styczniu nikt nie narzeka.',
        'Шерстяные носки не очень соблазнительны, но в январе никто не жалуется.',
        'Woolly socks aren’t sexy, but in January nobody complains.',
      ],
    ],
    [
      ['*seksowny* uśmiech', 'соблазнительная улыбка', 'a sexy smile'],
      ['*seksowny* wygląd', 'соблазнительная внешность', 'a sexy look'],
    ]
  ),
  pokryć: page(
    [
      'Położyć coś na całej powierzchni albo zapłacić za coś.',
      'Закрыть всю поверхность слоем или оплатить расходы.',
      'To spread over a surface, or to pay for something.',
    ],
    [
      ['*pokryć* koszty', 'покрыть расходы', 'to cover the costs'],
      [
        '*pokryję* ciasto czekoladą',
        'я покрою пирог шоколадом',
        'I’ll cover the cake with chocolate',
      ],
      ['kurz *pokrył* meble', 'пыль покрыла мебель', 'dust covered the furniture'],
      [
        'ubezpieczenie *pokryje* szkodę',
        'страховка покроет ущерб',
        'the insurance will cover the damage',
      ],
    ],
    [
      [
        'Czy ubezpieczenie *pokryje* naprawę zalanego sufitu?',
        'Покроет ли страховка ремонт залитого потолка?',
        'Will the insurance cover the repair to the flooded ceiling?',
      ],
      [
        'Lód *pokrył* chodniki, więc wszyscy dzisiaj chodzą jak pingwiny.',
        'Лёд покрыл тротуары, и все сегодня ходят как пингвины.',
        'Ice has covered the pavements, so everybody is walking like a penguin today.',
      ],
      [
        'Szarlotka *pokryła* tort bitą śmietaną, żeby nikt nie zobaczył, że się przechylił.',
        'Шарлотка покрыла торт взбитыми сливками, чтобы никто не увидел, что он покосился.',
        'Szarlotka covered the cake in whipped cream so that nobody would see it was leaning.',
      ],
    ],
    [
      ['*pokryć* dach', 'покрыть крышу', 'to roof a house'],
      ['*pokryć* wydatki', 'покрыть траты', 'to cover the expenses'],
    ],
    [
      'Покрыть чем-то – творительный без предлога: pokryć tort kremem.',
      '“To cover with” takes the bare instrumental, without z: pokryć tort kremem.',
    ]
  ),
  korporacja: page(
    [
      'Bardzo duża firma, często z oddziałami w wielu krajach.',
      'Очень большая компания, часто с офисами во многих странах.',
      'A very large company, often with offices in many countries.',
    ],
    [
      ['pracować w *korporacji*', 'работать в корпорации', 'to work in a corporation'],
      ['międzynarodowa *korporacja*', 'международная корпорация', 'a multinational corporation'],
      ['zasady panujące w *korporacjach*', 'порядки в корпорациях', 'the way corporations work'],
      ['rzucić *korporację*', 'бросить работу в корпорации', 'to quit corporate life'],
    ],
    [
      [
        'Mój brat odszedł z *korporacji* i otworzył cukiernię.',
        'Мой брат ушёл из корпорации и открыл кондитерскую.',
        'My brother left a corporation and opened a cake shop.',
      ],
      [
        'Ta *korporacja* ma biura w Warszawie i we Wrocławiu.',
        'У этой корпорации офисы в Варшаве и во Вроцлаве.',
        'This corporation has offices in Warsaw and Wrocław.',
      ],
      [
        'W *korporacji* nikt nie mówi „zebranie”, wszyscy mają „meeting”, a potem i tak się nudzą.',
        'В корпорации никто не говорит «собрание», у всех «митинг», а потом всё равно скучно.',
        'In a corporation nobody says “zebranie”, everyone has a “meeting” and gets bored all the same.',
      ],
    ],
    [
      ['kariera w *korporacji*', 'карьера в корпорации', 'a corporate career'],
      ['wielkie *korporacje*', 'крупные корпорации', 'big corporations'],
    ]
  ),
  smaczny: page(
    ['Taki, który dobrze smakuje.', 'Тот, что приятен на вкус.', 'Something that tastes good.'],
    [
      ['*smaczny* obiad', 'вкусный обед', 'a tasty lunch'],
      ['*smaczna* kolacja', 'вкусный ужин', 'a tasty supper'],
      ['życzę *smacznego*', 'приятного аппетита', 'enjoy your meal'],
      ['ten jest jeszcze *smaczniejszy*', 'этот ещё вкуснее', 'this one is even tastier'],
    ],
    [
      [
        'W stołówce podają proste i *smaczne* dania.',
        'В столовой подают простые и вкусные блюда.',
        'The canteen serves simple, tasty food.',
      ],
      [
        'Pomidor z działki jest brzydszy od sklepowego, ale dużo *smaczniejszy*.',
        'Помидор с дачного участка некрасивее магазинного, зато гораздо вкуснее.',
        'A tomato from the allotment is uglier than a shop one but much tastier.',
      ],
      [
        'Pan Rudek mówi, że *smaczna* kawa to taka, którą zrobił ktoś inny.',
        'Рудек говорит, что вкусный кофе – это тот, который сварил кто-то другой.',
        'Rudek says that a tasty coffee is one that somebody else has made.',
      ],
    ],
    [
      ['*Smacznego*!', 'Приятного аппетита!', 'Enjoy your meal!'],
      ['*smaczny* kąsek', 'лакомый кусочек', 'a tasty morsel'],
    ],
    [
      'Перед едой говорят Smacznego!, а не «przyjemnego apetytu».',
      'Before a meal say Smacznego!, one word in the genitive.',
    ]
  ),
  zwolennik: page(
    [
      'Ktoś, kto uważa, że coś jest dobre, i to popiera.',
      'Тот, кто считает что-то хорошим и это поддерживает.',
      'Somebody who thinks something is good and backs it.',
    ],
    [
      ['*zwolennik* zmian', 'сторонник перемен', 'a supporter of change'],
      ['nie jestem *zwolennikiem* diet', 'я не сторонник диет', 'I’m not a fan of diets'],
      ['*zwolennicy* i przeciwnicy', 'сторонники и противники', 'supporters and opponents'],
      [
        'liczba *zwolenników* rośnie',
        'число сторонников растёт',
        'the number of supporters is growing',
      ],
    ],
    [
      [
        'Nowe zasady parkowania mają wielu *zwolenników*, ale nie na naszej ulicy.',
        'У новых правил парковки много сторонников, но не на нашей улице.',
        'The new parking rules have plenty of supporters, but not in our street.',
      ],
      [
        'Profesor jest *zwolennikiem* teorii, że klucze same zmieniają miejsce.',
        'Профессор – сторонник теории, что ключи сами меняют место.',
        'The professor subscribes to the theory that keys move around by themselves.',
      ],
      [
        'Jako *zwolennik* świeżego powietrza otwieram okno, a moja żona zakłada czapkę.',
        'Как сторонник свежего воздуха я открываю окно, а моя жена надевает шапку.',
        'As a believer in fresh air, I open the window, and my wife puts on a woolly hat.',
      ],
    ],
    [
      ['gorący *zwolennik*', 'горячий сторонник', 'a keen supporter'],
      ['*zwolennicy* pomysłu', 'сторонники идеи', 'those in favour of the idea'],
    ],
    [
      'О женщине – zwolenniczka: jestem zwolenniczką spacerów.',
      'A woman is a zwolenniczka: jestem zwolenniczką spacerów.',
    ]
  ),
  zamieszkać: page(
    [
      'Zacząć gdzieś mieszkać.',
      'Начать где-то жить, устроиться там.',
      'To start living somewhere.',
    ],
    [
      ['*zamieszkać* razem', 'съехаться, начать жить вместе', 'to move in together'],
      ['*zamieszkamy* w Gdańsku', 'мы поселимся в Гданьске', 'we’ll settle in Gdańsk'],
      ['*zamieszkał* u kolegi', 'он поселился у приятеля', 'he went to live at a friend’s'],
      ['*zamieszkaj* z nami', 'поселись у нас', 'come and live with us'],
    ],
    [
      [
        'Zawsze chciałam *zamieszkać* w domu z ogrodem.',
        'Мне всегда хотелось поселиться в доме с садом.',
        'I’ve always wanted to live in a house with a garden.',
      ],
      [
        'W naszej piwnicy *zamieszkał* jeż i nie płaci czynszu.',
        'В нашем подвале поселился ёж и не платит за квартиру.',
        'A hedgehog has moved into our cellar and pays no rent.',
      ],
      [
        'Czy po studiach *zamieszkasz* z powrotem z rodzicami?',
        'После учёбы ты вернёшься жить к родителям?',
        'Will you move back in with your parents after university?',
      ],
    ],
    [
      ['*zamieszkać* na stałe', 'поселиться насовсем', 'to settle for good'],
      ['*zamieszkać* pod jednym dachem', 'поселиться под одной крышей', 'to live under one roof'],
    ]
  ),
  słusznie: page(
    [
      'Tak, że ktoś ma rację albo robi to, co trzeba.',
      'Когда кто-то прав или поступает как надо.',
      'In a way that shows somebody is right.',
    ],
    [
      ['*słusznie* mówisz', 'ты верно говоришь', 'you’re quite right'],
      ['i bardzo *słusznie*', 'и совершенно правильно', 'and quite right too'],
      ['jak *słusznie* pan zauważył', 'как вы верно заметили', 'as you rightly pointed out'],
      ['*słusznie* czy nie', 'справедливо или нет', 'rightly or wrongly'],
    ],
    [
      [
        'Klient *słusznie* oddał buty, bo obcas odpadł po jednym dniu.',
        'Клиент правильно сделал, что вернул ботинки: каблук отвалился через день.',
        'The customer was right to return the boots: the heel came off after a day.',
      ],
      [
        '– Zostaję dziś w łóżku. – I *słusznie*, na dworze jest minus dwadzieścia.',
        '– Я сегодня остаюсь в кровати. – И правильно, на улице минус двадцать.',
        '“I’m staying in bed today.” “Quite right, it’s twenty below out there.”',
      ],
      [
        'Teodor *słusznie* przypomniał, że to nasza kolej na klatkę schodową, i nikt mu nie podziękował.',
        'Теодор справедливо напомнил, что наша очередь убирать подъезд, и никто не сказал ему спасибо.',
        'Teodor rightly pointed out that it was our turn to clean the stairwell, and nobody thanked him.',
      ],
    ],
    [
      ['całkiem *słusznie*', 'совершенно справедливо', 'quite rightly'],
      ['*Słusznie*!', 'Верно!', 'Quite right!'],
    ]
  ),
  aktorka: page(
    [
      'Kobieta, która gra role w teatrze albo w filmie.',
      'Женщина, которая играет роли в театре или кино.',
      'A woman who plays parts on stage or on screen.',
    ],
    [
      ['znana *aktorka*', 'известная актриса', 'a well-known actress'],
      ['wywiad z *aktorką*', 'интервью с актрисой', 'an interview with an actress'],
      ['nagroda dla *aktorek*', 'награда актрисам', 'an award for actresses'],
      ['dwie młode *aktorki*', 'две молодые актрисы', 'two young actresses'],
    ],
    [
      [
        'Moja ulubiona *aktorka* gra w tym filmie matkę trojga dzieci.',
        'Моя любимая актриса играет в этом фильме мать троих детей.',
        'My favourite actress plays a mother of three in this film.',
      ],
      [
        'Bociana jest śpiewaczką, ale kiedy prosi o deser, to świetna *aktorka*.',
        'Бочана – певица, но когда просит десерт, актриса она великолепная.',
        'Bociana is a singer, but when she asks for pudding she is a superb actress.',
      ],
      [
        'Po przedstawieniu czekaliśmy na *aktorkę* przy wyjściu z teatru.',
        'После спектакля мы ждали актрису у выхода из театра.',
        'After the play we waited for the actress at the stage door.',
      ],
    ],
    [
      ['*aktorka* teatralna', 'театральная актриса', 'a stage actress'],
      ['rola dla *aktorki*', 'роль для актрисы', 'a part for an actress'],
    ]
  ),
  zatoka: page(
    [
      'Część morza, która wchodzi w ląd. Także miejsce przy jezdni, gdzie staje autobus.',
      'Часть моря, вдающаяся в сушу. А ещё карман у дороги для автобуса.',
      'A part of the sea reaching into the land. Also a lay-by where a bus stops.',
    ],
    [
      ['*Zatoka* Gdańska', 'Гданьский залив', 'the Gulf of Gdańsk'],
      ['nad *zatoką*', 'у залива', 'by the bay'],
      ['pływać po *zatoce*', 'плавать по заливу', 'to sail on the bay'],
      ['spokojne *zatoki*', 'тихие бухты', 'quiet coves'],
    ],
    [
      [
        'Z okna hotelu widać całą *zatokę* i port.',
        'Из окна гостиницы виден весь залив и порт.',
        'From the hotel window you can see the whole bay and the harbour.',
      ],
      [
        'Autobus stoi w *zatoce* i czeka, aż wszyscy znajdą bilety.',
        'Автобус стоит в кармане у остановки и ждёт, пока все найдут билеты.',
        'The bus is waiting in the lay-by until everyone finds their tickets.',
      ],
      [
        'Teodor opłynął kajakiem całą *zatokę*, a potem przez trzy dni nie podniósł widelca.',
        'Теодор обплыл на байдарке весь залив, а потом три дня не мог поднять вилку.',
        'Teodor kayaked all round the bay and then couldn’t lift a fork for three days.',
      ],
    ],
    [
      ['*zatoka* autobusowa', 'автобусный карман', 'a bus bay'],
      ['mała *zatoka*', 'маленькая бухта', 'a small cove'],
    ],
    [
      'Zatoki в медицине – это пазухи носа: chore zatoki – это про гайморит.',
      'Zatoki also means the sinuses, so chore zatoki is sinus trouble.',
    ]
  ),
  rozprawa: page(
    [
      'Spotkanie w sądzie, gdzie rozstrzyga się sprawę. Albo długa praca naukowa.',
      'Заседание суда по делу. Или большой научный труд.',
      'A sitting of a court to decide a case. Or a long scholarly work.',
    ],
    [
      ['*rozprawa* sądowa', 'судебное заседание', 'a court hearing'],
      ['termin *rozprawy*', 'дата заседания', 'the date of the hearing'],
      ['stawić się na *rozprawie*', 'явиться на заседание', 'to appear at the hearing'],
      ['napisać *rozprawę* doktorską', 'написать диссертацию', 'to write a doctoral thesis'],
    ],
    [
      [
        'Świadek nie przyszedł, więc sędzia odroczył *rozprawę*.',
        'Свидетель не пришёл, и судья перенёс заседание.',
        'The witness didn’t turn up, so the judge adjourned the hearing.',
      ],
      [
        'Profesor napisał *rozprawę* o okularach i nie może jej przeczytać bez okularów.',
        'Профессор написал трактат об очках и не может прочитать его без очков.',
        'The professor has written a treatise on spectacles and can’t read it without them.',
      ],
      [
        'Przed *rozprawą* warto porozmawiać z prawnikiem.',
        'Перед заседанием стоит поговорить с юристом.',
        'It’s worth talking to a lawyer before the hearing.',
      ],
    ],
    [
      ['sala *rozpraw*', 'зал суда', 'a courtroom'],
      ['odroczyć *rozprawę*', 'отложить заседание', 'to adjourn a hearing'],
    ],
    [
      'Не «расправа», а заседание суда. Весь судебный процесс целиком – proces.',
      'Rozprawa is one hearing; the whole trial is proces.',
    ]
  ),
  moneta: page(
    [
      'Mały, okrągły pieniądz z metalu.',
      'Маленький круглый металлический денежный знак.',
      'A small round piece of metal money.',
    ],
    [
      ['*moneta* dwuzłotowa', 'монета в два злотых', 'a two-zloty coin'],
      ['wrzuć *monetę*', 'брось монету', 'drop a coin in'],
      ['garść *monet*', 'горсть монет', 'a handful of coins'],
      ['rzucić *monetą*', 'подбросить монету', 'to toss a coin'],
      ['zapłacić *monetami*', 'расплатиться монетами', 'to pay in coins'],
    ],
    [
      [
        'Automat nie przyjmuje tej *monety*, spróbuj inną.',
        'Автомат не принимает эту монету, попробуй другую.',
        'The machine won’t take that coin, try another one.',
      ],
      [
        'O tym, kto zmywa, miał zdecydować rzut *monetą*. Moneta wpadła do zlewu.',
        'Кому мыть посуду, должна была решить монетка. Монетка упала в раковину.',
        'We tossed a coin to see who would wash up. The coin landed in the sink.',
      ],
      [
        'Dziadek zbiera stare *monety* i czyści je w niedzielę.',
        'Дедушка собирает старые монеты и чистит их по воскресеньям.',
        'Grandad collects old coins and cleans them on Sundays.',
      ],
    ],
    [
      [
        'awers i rewers *monety*',
        'лицевая и обратная стороны монеты',
        'the front and back of a coin',
      ],
      ['brać za dobrą *monetę*', 'принимать за чистую монету', 'to take at face value'],
    ]
  ),
  chaos: page(
    [
      'Zupełny brak porządku: wszystko dzieje się naraz i nie wiadomo co.',
      'Полная неразбериха, когда всё происходит разом.',
      'A complete lack of order, everything happening at once.',
    ],
    [
      ['wielki *chaos*', 'полный хаос', 'total chaos'],
      ['opanować *chaos*', 'справиться с неразберихой', 'to get the chaos under control'],
      ['nie lubię *chaosu*', 'не люблю неразбериху', 'I don’t like chaos'],
      ['w tym *chaosie*', 'в этой неразберихе', 'in all this chaos'],
      ['walczyć z *chaosem*', 'бороться с хаосом', 'to fight the chaos'],
    ],
    [
      [
        'Teodor próbuje opanować świąteczny *chaos* za pomocą tabelki.',
        'Теодор пытается одолеть предпраздничный хаос с помощью таблицы.',
        'Teodor is trying to tame the holiday chaos with a spreadsheet.',
      ],
      [
        'W tym *chaosie* zgubiłam klucze i jednego buta.',
        'В этой неразберихе я потеряла ключи и один ботинок.',
        'I lost my keys and one shoe in all the chaos.',
      ],
      [
        'Od poniedziałku w biurze trwa remont i jest tam zupełny *chaos*.',
        'С понедельника в офисе ремонт, и там полный хаос.',
        'The office has been under renovation since Monday and it’s utter chaos.',
      ],
    ],
    [
      ['zapanował *chaos*', 'воцарился хаос', 'chaos broke out'],
      ['*chaos* w głowie', 'сумбур в голове', 'a muddle in your head'],
    ]
  ),
  ciemno: page(
    [
      'Tak, że nic albo prawie nic nie widać, bo brakuje światła.',
      'Когда из-за отсутствия света почти ничего не видно.',
      'When there is so little light that you can hardly see.',
    ],
    [
      ['robi się *ciemno*', 'темнеет', 'it’s getting dark'],
      ['było już *ciemno*', 'было уже темно', 'it was already dark'],
      ['w pokoju jest *ciemno*', 'в комнате темно', 'it’s dark in the room'],
      ['kupić w *ciemno*', 'купить не глядя', 'to buy sight unseen'],
      ['za *ciemno* na czytanie', 'слишком темно, чтобы читать', 'too dark to read'],
    ],
    [
      [
        'Zapal lampę, jest za *ciemno* na krzyżówkę.',
        'Включи лампу, для кроссворда слишком темно.',
        'Switch the lamp on, it’s too dark for a crossword.',
      ],
      [
        'Zimą robi się *ciemno* już przed czwartą.',
        'Зимой темнеет ещё до четырёх.',
        'In winter it gets dark before four.',
      ],
      [
        'Pan Rudek lubi, jak jest *ciemno*: nikt nie widzi, że śpi.',
        'Рудек любит, когда темно: никто не видит, что он спит.',
        'Rudek likes it dark: nobody can see that he’s asleep.',
      ],
    ],
    [
      ['*ciemno* jak w nocy', 'темно как ночью', 'as dark as night'],
      ['*ciemno*, choć oko wykol', 'темно, хоть глаз выколи', 'pitch-dark'],
    ],
    [
      'Оттенки пишутся слитно: ciemnozielony, ciemnoniebieski.',
      'Dark shades are one word: ciemnozielony, ciemnoniebieski.',
    ]
  ),
  asystent: page(
    [
      'Ktoś, kto pomaga w pracy ważniejszej osobie. Także młody pracownik uczelni.',
      'Тот, кто помогает в работе. Ещё так называют младшего преподавателя.',
      'Somebody who helps a senior person at work. Also a junior university lecturer.',
    ],
    [
      ['*asystent* dyrektora', 'помощник директора', 'the director’s assistant'],
      ['szukamy *asystenta*', 'ищем ассистента', 'we’re looking for an assistant'],
      ['porozmawiam z *asystentem*', 'поговорю с помощником', 'I’ll talk to the assistant'],
      ['dwaj *asystenci*', 'два ассистента', 'two assistants'],
      ['wirtualny *asystent*', 'голосовой помощник', 'a virtual assistant'],
    ],
    [
      [
        'Mój *asystent* wyśle panu umowę jeszcze dzisiaj.',
        'Мой помощник отправит вам договор ещё сегодня.',
        'My assistant will send you the contract today.',
      ],
      [
        'Telefoniczny *asystent* trzy razy zapytał, czy chcę z nim dalej rozmawiać. Nie chciałam.',
        'Голосовой помощник трижды спросил, хочу ли я с ним дальше разговаривать. Не хотелось.',
        'The phone assistant asked three times whether I wanted to go on talking to it. I didn’t.',
      ],
      [
        'Dzejson zatrudnił *asystenta*, który podaje mu grzebień z wielką powagą.',
        'Джейсон нанял ассистента, который подаёт ему расчёску с большой важностью.',
        'Dzejson has hired an assistant who hands him the comb with great solemnity.',
      ],
    ],
    [
      ['*asystent* na uczelni', 'ассистент в вузе', 'a junior lecturer'],
      ['*asystent* sędziego', 'помощник судьи', 'a judge’s assistant'],
    ]
  ),
  lalka: page(
    [
      'Zabawka, która wygląda jak mały człowiek.',
      'Игрушка в виде маленького человека.',
      'A toy that looks like a little person.',
    ],
    [
      ['szmaciana *lalka*', 'тряпичная кукла', 'a rag doll'],
      ['domek dla *lalek*', 'кукольный домик', 'a doll’s house'],
      ['bawić się *lalkami*', 'играть в куклы', 'to play with dolls'],
      ['teatr *lalek*', 'кукольный театр', 'a puppet theatre'],
      ['załóż *lalce* czapkę', 'надень кукле шапку', 'give the doll a hat'],
    ],
    [
      [
        'W sobotę idziemy z dziećmi do teatru *lalek*.',
        'В субботу мы идём с детьми в кукольный театр.',
        'On Saturday we’re taking the children to the puppet theatre.',
      ],
      [
        'Córka zrobiła *lalce* nową fryzurę. Włosy już nie odrosną.',
        'Дочка сделала кукле новую причёску. Волосы уже не отрастут.',
        'My daughter gave her doll a new haircut. That hair won’t be growing back.',
      ],
      [
        'Babcia uszyła mi kiedyś *lalkę* ze starej skarpety.',
        'Бабушка когда-то сшила мне куклу из старого носка.',
        'Gran once made me a doll out of an old sock.',
      ],
    ],
    [
      ['*lalka* z porcelany', 'фарфоровая кукла', 'a china doll'],
      ['ubierać *lalkę*', 'одевать куклу', 'to dress a doll'],
    ],
    [
      '«Играть в куклы» – bawić się lalkami, творительный без «в».',
      'Playing with dolls is bawić się lalkami, instrumental, no preposition.',
    ]
  ),
  wstęp: page(
    [
      'Początek tekstu przed właściwą treścią. Albo prawo do wejścia gdzieś.',
      'Начало текста перед основной частью. А ещё право войти куда-то.',
      'The part of a text before the main body. Also the right to enter a place.',
    ],
    [
      ['*wstęp* wolny', 'вход свободный', 'free admission'],
      ['opłata za *wstęp*', 'плата за вход', 'an admission charge'],
      ['we *wstępie*', 'во вступлении', 'in the introduction'],
      ['tytułem *wstępu*', 'в качестве вступления', 'by way of introduction'],
      ['zacząć od *wstępu*', 'начать со вступления', 'to start with an introduction'],
      ['z długim *wstępem*', 'с долгим вступлением', 'with a long introduction'],
    ],
    [
      [
        '*Wstęp* na koncert kosztuje dwadzieścia złotych.',
        'Вход на концерт стоит двадцать злотых.',
        'Admission to the concert is twenty zlotys.',
      ],
      [
        'Po długim *wstępie* prelegent przeszedł wreszcie do „po pierwsze”.',
        'После долгого вступления докладчик наконец дошёл до «во-первых».',
        'After a long introduction the speaker finally got to “firstly”.',
      ],
      [
        'Na zaplecze obcym *wstęp* wzbroniony.',
        'Посторонним вход в подсобку воспрещён.',
        'No unauthorised entry to the back room.',
      ],
    ],
    [
      ['*wstęp* wzbroniony', 'вход воспрещён', 'no entry'],
      ['na *wstępie*', 'для начала', 'to begin with'],
    ]
  ),
  powietrzny: page(
    [
      'Związany z powietrzem albo z lataniem.',
      'Связанный с воздухом или с полётами.',
      'To do with the air or with flying.',
    ],
    [
      ['transport *powietrzny*', 'воздушный транспорт', 'air transport'],
      ['trąba *powietrzna*', 'смерч', 'a whirlwind'],
      ['w przestrzeni *powietrznej*', 'в воздушном пространстве', 'in the airspace'],
      ['siły *powietrzne*', 'военно-воздушные силы', 'the air force'],
    ],
    [
      [
        'Polskie siły *powietrzne* pokażą w sobotę swoje samoloty.',
        'В субботу польские военно-воздушные силы покажут свои самолёты.',
        'The Polish air force will be showing off its planes on Saturday.',
      ],
      [
        'W wiadomościach mówili, że przez nasz region przeszła trąba *powietrzna*.',
        'В новостях сказали, что через наш регион прошёл смерч.',
        'The news said a whirlwind had passed through our region.',
      ],
      [
        'Latawiec syna ćwiczył akrobacje *powietrzne*, dopóki nie spotkał lipy.',
        'Воздушный змей сына отрабатывал воздушную акробатику, пока не встретился с липой.',
        'My son’s kite was practising aerial acrobatics until it met a lime tree.',
      ],
    ],
    [
      ['poduszka *powietrzna*', 'подушка безопасности (в машине)', 'an airbag'],
      ['wysłać drogą *powietrzną*', 'отправить по воздуху', 'to send by air'],
    ],
    [
      'Авиалинии – linie lotnicze, авиабилет – bilet lotniczy. А воздушный шар – просто balon.',
      'Airlines are linie lotnicze and a plane ticket is bilet lotniczy. A balloon is simply balon.',
    ]
  ),
  zarządzanie: page(
    [
      'Kierowanie firmą, ludźmi albo czymś, czego jest mało, na przykład czasem.',
      'Руководство фирмой, людьми или чем-то, чего мало, например временем.',
      'Running a company or people, or making good use of something like time.',
    ],
    [
      ['*zarządzanie* czasem', 'управление временем', 'time management'],
      ['studia z *zarządzania*', 'учёба по менеджменту', 'a degree in management'],
      ['książka o *zarządzaniu*', 'книга об управлении', 'a book about management'],
      ['zająć się *zarządzaniem*', 'заняться управлением', 'to go into management'],
    ],
    [
      [
        'Profesor zapisał się na kurs *zarządzania* czasem i spóźnił się na pierwsze zajęcia.',
        'Профессор записался на курс по управлению временем и опоздал на первое занятие.',
        'The professor signed up for a time management course and was late for the first class.',
      ],
      [
        'Za *zarządzanie* budynkiem płacimy co miesiąc w czynszu.',
        'За управление домом мы платим каждый месяц вместе с квартплатой.',
        'We pay for the management of the building every month as part of the rent.',
      ],
      [
        'Dobre *zarządzanie* polega też na słuchaniu ludzi.',
        'Хорошее управление – это ещё и умение слушать людей.',
        'Good management also means listening to people.',
      ],
    ],
    [
      ['*zarządzanie* projektami', 'управление проектами', 'project management'],
      ['*zarządzanie* zasobami', 'управление ресурсами', 'resource management'],
    ],
    [
      'Чем управлять – творительный: zarządzanie czasem, firmą. «Управлять машиной» – это prowadzić samochód.',
      'What you manage is in the instrumental; driving a car is prowadzić, not zarządzać.',
    ]
  ),
  wyrwać: page(
    [
      'Wyciągnąć coś mocnym szarpnięciem. Wyrwać się: zostawić obowiązki i gdzieś pojechać.',
      'Резким рывком вытащить что-то. А wyrwać się – вырваться куда-то.',
      'To pull something out with a sharp tug. Wyrwać się means to get away.',
    ],
    [
      ['*wyrwać* ząb', 'вырвать зуб', 'to pull out a tooth'],
      ['*wyrwij* tę kartkę', 'вырви этот лист', 'tear that page out'],
      ['*wyrywam* chwasty', 'я выдёргиваю сорняки', 'I’m pulling up weeds'],
      ['*wyrwało* mi się', 'у меня вырвалось', 'it just slipped out'],
      ['nie mogę się *wyrwać* z pracy', 'не могу вырваться с работы', 'I can’t get away from work'],
    ],
    [
      [
        'Dentysta *wyrwał* mi ząb, a ja do końca wizyty nie odezwałam się ani słowem.',
        'Стоматолог вырвал мне зуб, а я до конца приёма не сказала ни слова.',
        'The dentist pulled my tooth and I didn’t say a word for the rest of the visit.',
      ],
      [
        'Może uda nam się w piątek *wyrwać* na weekend za miasto?',
        'Может, нам удастся в пятницу вырваться за город на выходные?',
        'Maybe we can get away out of town for the weekend on Friday?',
      ],
      [
        'Córka *wyrywa* bratu pilota, a brat wyjmuje z niego baterie.',
        'Дочка вырывает у брата пульт, а брат вынимает из него батарейки.',
        'Our daughter snatches the remote from her brother, and he takes the batteries out.',
      ],
    ],
    [
      ['*wyrwać* z korzeniami', 'вырвать с корнем', 'to pull up by the roots'],
      ['*wyrwać* z rąk', 'вырвать из рук', 'to snatch from somebody’s hands'],
    ],
    [
      '«Меня вырвало» по-польски zwymiotowałem, а wyrwało mi się – это «у меня вырвалось» (слово).',
      'Wyrwało mi się is “it slipped out”, not being sick.',
    ]
  ),
  prezentacja: page(
    [
      'Pokazanie czegoś ludziom i opowiedzenie o tym, zwykle ze slajdami.',
      'Когда что-то показывают и рассказывают об этом, обычно со слайдами.',
      'Showing something to people and talking about it, usually with slides.',
    ],
    [
      ['przygotować *prezentację*', 'подготовить презентацию', 'to prepare a presentation'],
      ['slajdy z *prezentacji*', 'слайды из презентации', 'the slides from the presentation'],
      ['po mojej *prezentacji*', 'после моей презентации', 'after my presentation'],
      ['krótkie *prezentacje*', 'короткие презентации', 'short presentations'],
      [
        'zacząć od *prezentacji* firmy',
        'начать с презентации фирмы',
        'to start with a presentation of the company',
      ],
      [
        'spóźnić się z *prezentacją*',
        'опоздать со сдачей презентации',
        'to be late with a presentation',
      ],
    ],
    [
      [
        'Na początku *prezentacji* zgasło światło i wszyscy od razu się obudzili.',
        'В начале презентации погас свет, и все сразу проснулись.',
        'The lights went out at the start of the presentation and everybody woke up at once.',
      ],
      [
        'Czy może mi pani wysłać tę *prezentację* mailem?',
        'Вы не могли бы прислать мне эту презентацию на почту?',
        'Could you email me that presentation?',
      ],
      [
        'Teodor ćwiczy *prezentację* przed lustrem i sam sobie zadaje trudne pytania.',
        'Теодор репетирует презентацию перед зеркалом и сам задаёт себе трудные вопросы.',
        'Teodor rehearses his presentation in front of the mirror and asks himself awkward questions.',
      ],
    ],
    [
      ['*prezentacja* produktu', 'презентация продукта', 'a product presentation'],
      ['wygłosić *prezentację*', 'выступить с презентацией', 'to give a presentation'],
    ]
  ),
  podlegać: page(
    [
      'Mieć kogoś nad sobą w pracy albo być objętym jakimś przepisem.',
      'Быть в чьём-то подчинении или попадать под действие правила.',
      'To have somebody above you at work, or to be covered by a rule.',
    ],
    [
      ['*podlegam* kierownikowi', 'я подчиняюсь начальнику отдела', 'I report to the manager'],
      ['dochód *podlega* opodatkowaniu', 'доход облагается налогом', 'the income is taxable'],
      [
        'towary z promocji też *podlegają* zwrotowi',
        'акционные товары тоже подлежат возврату',
        'sale items can be returned too',
      ],
      [
        'budynek *podlegał* miastu',
        'здание подчинялось городу',
        'the building came under the city',
      ],
    ],
    [
      [
        'Komu pani teraz *podlega*, szefowej czy jej zastępcy?',
        'Кому вы теперь подчиняетесь – начальнице или её заместителю?',
        'Who do you report to now, the boss or her deputy?',
      ],
      [
        'Ta opłata nie *podlega* zwrotowi.',
        'Эта плата не возвращается.',
        'This fee is non-refundable.',
      ],
      [
        'Przepis babci nie *podlega* dyskusji: kminek ma być i koniec.',
        'Бабушкин рецепт обсуждению не подлежит: тмин должен быть, и всё.',
        'Gran’s recipe is not up for discussion: it has to have caraway, full stop.',
      ],
    ],
    [
      ['*podlegać* dyskusji', 'подлежать обсуждению', 'to be open to discussion'],
      ['*podlegać* karze', 'подлежать наказанию', 'to be punishable'],
    ],
    [
      'Один глагол на два русских: podlegam dyrektorowi – подчиняюсь, podlega zwrotowi – подлежит возврату.',
      'One verb, two ideas: podlegam dyrektorowi, I report to the director; podlega zwrotowi, it can be returned. Both take the dative.',
    ]
  ),
  'w międzyczasie': page(
    [
      'W czasie, kiedy trwa coś innego, albo między jedną a drugą rzeczą.',
      'Пока идёт что-то другое, или между двумя делами.',
      'While something else is going on, or between one thing and the next.',
    ],
    [
      ['a *w międzyczasie* zrobię kawę', 'а я пока сварю кофе', 'and meanwhile I’ll make coffee'],
      [
        '*w międzyczasie* dużo się zmieniło',
        'за это время многое изменилось',
        'a lot has changed in the meantime',
      ],
      ['załatwię to *w międzyczasie*', 'сделаю это между делом', 'I’ll fit it in somewhere'],
      [
        '*w międzyczasie* zadzwonił telefon',
        'тем временем зазвонил телефон',
        'meanwhile the phone rang',
      ],
    ],
    [
      [
        'Poczekaj na doktora, a *w międzyczasie* wypełnij ten formularz.',
        'Подожди врача, а пока заполни этот бланк.',
        'Wait for the doctor and fill in this form in the meantime.',
      ],
      [
        'Szukałem okularów pół godziny, a *w międzyczasie* wystygł mi obiad.',
        'Я искал очки полчаса, а тем временем остыл обед.',
        'I spent half an hour looking for my glasses and meanwhile my lunch went cold.',
      ],
      [
        'Bociana ćwiczy arię, a sąsiedzi *w międzyczasie* kupują zatyczki do uszu.',
        'Бочана разучивает арию, а соседи тем временем покупают беруши.',
        'Bociana is practising an aria, and in the meantime the neighbours are buying earplugs.',
      ],
    ],
    [
      ['a *w międzyczasie*', 'а тем временем', 'and meanwhile'],
      ['coś zjeść *w międzyczasie*', 'перекусить между делом', 'to grab a bite in between'],
    ]
  ),
  ziemniak: page(
    [
      'Warzywo rosnące w ziemi, z którego robi się frytki i placki.',
      'Овощ из земли: из него делают пюре, фри и драники.',
      'The vegetable from the ground that chips and pancakes are made of.',
    ],
    [
      ['obrać *ziemniaki*', 'почистить картошку', 'to peel potatoes'],
      ['kilo *ziemniaków*', 'килограмм картошки', 'a kilo of potatoes'],
      ['placki z *ziemniaków*', 'картофельные оладьи', 'potato pancakes'],
      ['zupa z *ziemniakami*', 'суп с картошкой', 'a soup with potatoes'],
      [
        'nałóż mi jeszcze jednego *ziemniaka*',
        'положи мне ещё одну картофелину',
        'give me one more potato',
      ],
    ],
    [
      [
        'Ugotuj *ziemniaki* w osolonej wodzie przez dwadzieścia minut.',
        'Свари картошку в подсоленной воде минут двадцать.',
        'Boil the potatoes in salted water for twenty minutes.',
      ],
      [
        'Worek *ziemniaków* stoi w piwnicy i powoli wypuszcza własne plany.',
        'Мешок картошки стоит в подвале и потихоньку пускает ростки.',
        'The sack of potatoes sits in the cellar, quietly sprouting plans of its own.',
      ],
      [
        'Czy do kotleta mogą być frytki zamiast *ziemniaków*?',
        'Можно к котлете фри вместо картошки?',
        'Could I have chips with the cutlet instead of potatoes?',
      ],
    ],
    [
      ['młode *ziemniaki*', 'молодая картошка', 'new potatoes'],
      ['*ziemniaki* z koperkiem', 'картошка с укропом', 'potatoes with dill'],
    ],
    [
      'Ziemniak мужского рода и считается поштучно: jeden ziemniak, dwa ziemniaki; обычно – во множественном числе.',
      'It is countable: a ziemniak is one potato, so the dish is usually plural.',
    ]
  ),
  bezdomny: page(
    [
      'Człowiek, który nie ma gdzie mieszkać.',
      'Человек, у которого нет жилья. Сейчас мягче говорят osoba w kryzysie bezdomności.',
      'A person with nowhere to live. A gentler phrase is osoba w kryzysie bezdomności.',
    ],
    [
      ['pomagać *bezdomnym*', 'помогать бездомным', 'to help homeless people'],
      [
        'noclegownia dla *bezdomnych*',
        'ночлежка для бездомных',
        'a night shelter for the homeless',
      ],
      ['rozmawiać z *bezdomnym*', 'разговаривать с бездомным', 'to talk to a homeless man'],
      ['spotkać *bezdomnego*', 'встретить бездомного', 'to meet a homeless man'],
      [
        '*bezdomni* z naszej dzielnicy',
        'бездомные нашего района',
        'the homeless people of our district',
      ],
    ],
    [
      [
        'W mroźne noce straż miejska pyta *bezdomnych*, czy chcą jechać do schroniska.',
        'В морозные ночи городская стража спрашивает бездомных, не хотят ли они поехать в приют.',
        'On freezing nights the city wardens ask homeless people whether they want a lift to a shelter.',
      ],
      [
        'Fundacja rozdaje *bezdomnym* ciepłe kurtki i zupę.',
        'Фонд раздаёт бездомным тёплые куртки и суп.',
        'The charity hands out warm jackets and soup to homeless people.',
      ],
      [
        'Ten pan był kiedyś *bezdomny*, a dziś sam pomaga w noclegowni.',
        'Этот человек когда-то был бездомным, а теперь сам помогает в ночлежке.',
        'This man was once homeless and now helps out at the night shelter himself.',
      ],
    ],
    [
      ['schronisko dla *bezdomnych*', 'приют для бездомных', 'a homeless shelter'],
      ['pomoc *bezdomnym*', 'помощь бездомным', 'help for the homeless'],
    ]
  ),
  czapka: page(
    [
      'Miękkie nakrycie głowy, często z pomponem albo z daszkiem.',
      'То, что мягко сидит на голове: шапка или кепка.',
      'Something soft worn on the head, with a bobble or a peak.',
    ],
    [
      ['wełniana *czapka*', 'шерстяная шапка', 'a woolly hat'],
      ['załóż *czapkę*', 'надень шапку', 'put your hat on'],
      ['chodzić bez *czapki*', 'ходить без шапки', 'to go bareheaded'],
      ['*czapka* z daszkiem', 'кепка', 'a baseball cap'],
      ['pudło pełne *czapek*', 'коробка, полная шапок', 'a box full of hats'],
    ],
    [
      [
        'Zdejmij *czapkę*, w kinie nie wieje, a ja nic nie widzę.',
        'Сними шапку: в кино не дует, а мне ничего не видно.',
        'Take your hat off: there’s no wind in the cinema, and I can’t see a thing.',
      ],
      [
        'Zgubiłam w tramwaju już trzecią *czapkę* tej zimy.',
        'Я потеряла в трамвае уже третью шапку за эту зиму.',
        'That’s the third hat I’ve lost on the tram this winter.',
      ],
      [
        'Dzejson nie nosi *czapki*, bo fryzura musi być widoczna.',
        'Джейсон не носит шапку: причёску должно быть видно.',
        'Dzejson never wears a hat because his hairstyle has to be seen.',
      ],
    ],
    [
      ['ciepła *czapka*', 'тёплая шапка', 'a warm hat'],
      ['zdjąć *czapkę*', 'снять шапку', 'to take off your hat'],
    ],
    [
      'Шляпа – kapelusz; czapka – шапка или кепка без полей.',
      'A brimmed hat is kapelusz; czapka is a cap or a woolly hat.',
    ]
  ),
  szyba: page(
    [
      'Płaski kawałek szkła w oknie, drzwiach albo samochodzie.',
      'Плоский лист стекла в окне, двери или машине.',
      'The flat piece of glass in a window, door or car.',
    ],
    [
      ['brudna *szyba*', 'грязное стекло', 'a dirty windowpane'],
      ['wybić *szybę*', 'выбить стекло', 'to smash a window'],
      ['mycie *szyb*', 'мытьё окон', 'window cleaning'],
      ['deszcz bębni o *szyby*', 'дождь стучит по стёклам', 'rain is drumming on the panes'],
      ['przyklejony do *szyby*', 'прилипший к стеклу', 'pressed against the glass'],
    ],
    [
      [
        'Rano muszę zeskrobać lód z *szyby* w samochodzie.',
        'Утром мне надо соскрести лёд со стекла машины.',
        'In the morning I have to scrape the ice off the car window.',
      ],
      [
        'Umyłem *szyby* i oczywiście zaraz zaczęło padać.',
        'Я вымыл окна, и, конечно, сразу пошёл дождь.',
        'I cleaned the windows and of course it started raining straight away.',
      ],
      [
        'Dzieci stały z nosami przy *szybie* cukierni i liczyły ciastka.',
        'Дети стояли, прижав носы к витрине кондитерской, и считали пирожные.',
        'The children stood with their noses against the cake shop window, counting the cakes.',
      ],
    ],
    [
      ['przednia *szyba*', 'лобовое стекло', 'a windscreen'],
      ['*szyba* wystawowa', 'витринное стекло', 'a shop window'],
    ],
    [
      'Стекло как материал – szkło, а вставленное в окно – szyba.',
      'Glass the material is szkło; the pane in a window is szyba.',
    ]
  ),
  zaburzenie: page(
    [
      'Kiedy coś nie działa normalnie: w organizmie albo w jakimś systemie.',
      'Когда что-то идёт не так, как положено: в организме или в системе.',
      'When something isn’t working normally, in the body or in a system.',
    ],
    [
      ['*zaburzenia* snu', 'нарушения сна', 'sleep problems'],
      ['to rzadkie *zaburzenie*', 'это редкое расстройство', 'it’s a rare disorder'],
      ['leczenie *zaburzeń*', 'лечение расстройств', 'the treatment of disorders'],
      [
        'pacjenci z *zaburzeniami* mowy',
        'пациенты с нарушениями речи',
        'patients with speech disorders',
      ],
    ],
    [
      [
        'Lekarka skierowała mnie do specjalisty od *zaburzeń* snu.',
        'Врач направила меня к специалисту по нарушениям сна.',
        'The doctor referred me to a sleep disorder specialist.',
      ],
      [
        'Z *zaburzeniami* rytmu serca idzie się do kardiologa, a nie na forum.',
        'С нарушениями сердечного ритма идут к кардиологу, а не на форум.',
        'With an irregular heartbeat you go to a cardiologist, not to an online forum.',
      ],
      [
        'Psycholożka pomaga dzieciom, które mają *zaburzenia* koncentracji.',
        'Психолог помогает детям с нарушениями внимания.',
        'The psychologist helps children who have trouble concentrating.',
      ],
    ],
    [
      ['*zaburzenia* odżywiania', 'расстройства пищевого поведения', 'eating disorders'],
      ['*zaburzenia* pamięci', 'нарушения памяти', 'memory problems'],
    ]
  ),
  pomnik: page(
    [
      'Rzeźba albo budowla, która przypomina o kimś lub o czymś ważnym.',
      'Скульптура или сооружение в память о ком-то или о чём-то.',
      'A statue or structure that keeps somebody or something in memory.',
    ],
    [
      ['*pomnik* poety', 'памятник поэту', 'a statue of a poet'],
      ['spotkajmy się pod *pomnikiem*', 'встретимся у памятника', 'let’s meet by the monument'],
      ['odsłonięcie *pomnika*', 'открытие памятника', 'the unveiling of a monument'],
      ['stare *pomniki*', 'старые памятники', 'old monuments'],
    ],
    [
      [
        'Przy *pomniku* skręci pani w lewo i tam będzie apteka.',
        'У памятника поверните налево, там будет аптека.',
        'Turn left at the monument and there’s the chemist’s.',
      ],
      [
        'Gołąb na *pomniku* wygląda na bardzo zadowolonego z pracy.',
        'Голубь на памятнике выглядит очень довольным своей работой.',
        'The pigeon on the statue looks very pleased with its job.',
      ],
      [
        'Ten dąb ma czterysta lat i jest *pomnikiem* przyrody.',
        'Этому дубу четыреста лет, он памятник природы.',
        'This oak is four hundred years old and is a listed natural monument.',
      ],
    ],
    [
      ['*pomnik* przyrody', 'памятник природы', 'a protected natural feature'],
      ['postawić *pomnik*', 'поставить памятник', 'to put up a monument'],
    ],
    [
      'Памятник поэту – pomnik poety (родительный), дательный тут не нужен.',
      'A statue to a poet is pomnik poety, in the genitive.',
    ]
  ),
  link: page(
    [
      'Adres w internecie, w który klikasz, żeby coś otworzyć.',
      'Адрес в интернете, по которому щёлкают, чтобы что-то открыть.',
      'An address you click to open something online.',
    ],
    [
      ['kliknij w *link*', 'нажми на ссылку', 'click the link'],
      ['nie otwieraj dziwnych *linków*', 'не открывай странные ссылки', 'don’t open odd links'],
      ['w tym *linku* jest błąd', 'в этой ссылке ошибка', 'there’s a mistake in that link'],
      ['z *linkiem* do nagrania', 'со ссылкой на запись', 'with a link to the recording'],
      ['wszystkie *linki* działają', 'все ссылки работают', 'all the links work'],
    ],
    [
      [
        'Nie klikaj w *link* z SMS-a o niezapłaconej paczce.',
        'Не нажимай на ссылку из эсэмэски о неоплаченной посылке.',
        'Don’t click the link in a text about an unpaid parcel.',
      ],
      [
        'Teodor zapisał *link* w tabelce z linkami do innych tabelek.',
        'Теодор сохранил ссылку в таблице со ссылками на другие таблицы.',
        'Teodor saved the link in a spreadsheet of links to other spreadsheets.',
      ],
      [
        'Ten *link* już nie działa, możesz wysłać jeszcze raz?',
        'Эта ссылка уже не работает, пришлёшь ещё раз?',
        'That link doesn’t work any more, can you send it again?',
      ],
    ],
    [
      ['wysłać *link*', 'отправить ссылку', 'to send a link'],
      ['*link* do strony', 'ссылка на сайт', 'a link to a website'],
    ],
    [
      'Ссылка на что-то – link do и родительный, а не «na».',
      'A link to something is link do, not “na”.',
    ]
  ),
  obowiązywać: page(
    [
      'O przepisie, cenie lub zasadzie: trzeba się do nich stosować.',
      'О правиле, цене или законе: они в силе, и их надо соблюдать.',
      'Of a rule or price: it is in force and must be followed.',
    ],
    [
      ['tu *obowiązuje* zakaz parkowania', 'здесь запрещена парковка', 'parking is forbidden here'],
      [
        'nowe zasady *obowiązują* od maja',
        'новые правила действуют с мая',
        'the new rules apply from May',
      ],
      [
        'ta zniżka *obowiązywała* wczoraj',
        'эта скидка действовала вчера',
        'that discount applied yesterday',
      ],
      [
        'regulamin *obowiązywał* wszystkich',
        'правила распространялись на всех',
        'the rules applied to everyone',
      ],
      [
        'te bilety już nie *obowiązują*',
        'эти билеты больше не действуют',
        'these tickets are no longer valid',
      ],
      [
        'umowa będzie *obowiązywała* rok',
        'договор будет действовать год',
        'the contract will run for a year',
      ],
    ],
    [
      [
        'Na imprezie *obowiązują* kapcie, bo gospodyni dopiero co umyła podłogę.',
        'На вечеринке обязательны тапки: хозяйка только что вымыла пол.',
        'Slippers are compulsory at the party because the hostess has just washed the floor.',
      ],
      [
        'Promocja *obowiązuje* do niedzieli albo do wyczerpania zapasów.',
        'Акция действует до воскресенья или пока есть товар.',
        'The offer is valid until Sunday or while stocks last.',
      ],
      [
        'Umowa *obowiązywała* przez rok i właśnie się skończyła.',
        'Договор действовал год и как раз закончился.',
        'The contract was in force for a year and has just expired.',
      ],
    ],
    [
      ['*obowiązywać* od jutra', 'действовать с завтрашнего дня', 'to apply from tomorrow'],
      ['nadal *obowiązuje*', 'всё ещё действует', 'is still in force'],
    ]
  ),
  równowaga: page(
    [
      'Stan, w którym nic nie przeważa i nic się nie przewraca. Także w życiu.',
      'Когда ничто не перевешивает и не падает. И в жизни тоже.',
      'A state where nothing outweighs the rest and nothing tips over, in life too.',
    ],
    [
      ['utrzymać *równowagę*', 'удержать равновесие', 'to keep your balance'],
      ['brak *równowagi*', 'отсутствие баланса', 'a lack of balance'],
      ['wyprowadzić z *równowagi*', 'вывести из себя', 'to make somebody lose their temper'],
      ['dbać o *równowagę*', 'следить за балансом', 'to look after the balance'],
      ['żyć w *równowadze*', 'жить в гармонии', 'to live a balanced life'],
      [
        'mam problemy z *równowagą*',
        'у меня проблемы с равновесием',
        'I have trouble keeping my balance',
      ],
    ],
    [
      [
        'Trudno o *równowagę* między pracą a życiem, kiedy szef pisze o północy.',
        'Трудно держать баланс между работой и жизнью, когда начальник пишет в полночь.',
        'Work-life balance is hard when the boss writes at midnight.',
      ],
      [
        'Pana Rudka nic tak nie wyprowadza z *równowagi* jak kosiarka o ósmej rano.',
        'Ничто так не выводит Рудека из себя, как газонокосилка в восемь утра.',
        'Nothing gets on Rudek’s nerves like a lawnmower at eight in the morning.',
      ],
      [
        'Dziecko uczy się jeździć na rowerze i powoli łapie *równowagę*.',
        'Ребёнок учится кататься на велосипеде и потихоньку ловит равновесие.',
        'The child is learning to ride a bike and slowly finding its balance.',
      ],
    ],
    [
      ['stracić *równowagę*', 'потерять равновесие', 'to lose your balance'],
      ['*równowaga* psychiczna', 'душевное равновесие', 'peace of mind'],
    ]
  ),
  zaznaczyć: page(
    [
      'Zrobić znak przy czymś, żeby było widać. W rozmowie: wyraźnie coś powiedzieć.',
      'Поставить значок, чтобы было видно. А в разговоре – особо оговорить.',
      'To put a mark by something. In speech: to point something out clearly.',
    ],
    [
      ['*zaznacz* dobrą odpowiedź', 'отметь правильный ответ', 'tick the right answer'],
      ['*zaznaczam* ważne strony', 'я помечаю важные страницы', 'I mark the important pages'],
      [
        '*zaznaczyła*, że nie ma czasu',
        'она оговорила, что у неё нет времени',
        'she made it clear that she had no time',
      ],
      [
        'chcę to wyraźnie *zaznaczyć*',
        'хочу это особо подчеркнуть',
        'I want to make that quite clear',
      ],
    ],
    [
      [
        '*Zaznacz* na mapie, gdzie stoi samochód, bo znowu będziemy szukać do wieczora.',
        'Отметь на карте, где стоит машина, а то опять будем искать до вечера.',
        'Mark on the map where the car is or we’ll be searching till evening again.',
      ],
      [
        'Proszę *zaznaczyć* w formularzu, czy chce pan fakturę.',
        'Отметьте в бланке, нужен ли вам счёт-фактура.',
        'Please indicate on the form whether you want an invoice.',
      ],
      [
        'Teodor *zaznacza* kolorowymi karteczkami nawet rozdziały w instrukcji pralki.',
        'Теодор помечает цветными закладками даже главы в инструкции к стиральной машине.',
        'Teodor uses coloured tabs even for the chapters of the washing machine manual.',
      ],
    ],
    [
      ['*zaznaczyć* krzyżykiem', 'отметить крестиком', 'to mark with a cross'],
      ['*zaznaczyć* na mapie', 'отметить на карте', 'to mark on a map'],
    ]
  ),
  'toczyć się': page(
    [
      'Poruszać się, obracając się jak koło. O rozmowie albo procesie: trwać.',
      'Двигаться, переворачиваясь, как колесо. О беседе или деле: идти своим ходом.',
      'To move by turning like a wheel. Of talks or a trial: to be going on.',
    ],
    [
      ['kamień *toczy się* z góry', 'камень катится с горы', 'a stone is rolling downhill'],
      [
        'rozmowy *toczą się* od rana',
        'переговоры идут с утра',
        'the talks have been going on since morning',
      ],
      ['życie *toczyło się* dalej', 'жизнь шла своим чередом', 'life went on'],
      [
        'akcja *toczy się* w Krakowie',
        'действие происходит в Кракове',
        'the story is set in Kraków',
      ],
    ],
    [
      [
        'Moneta *toczyła się* po podłodze, aż zniknęła pod lodówką.',
        'Монета катилась по полу, пока не исчезла под холодильником.',
        'The coin rolled across the floor until it vanished under the fridge.',
      ],
      [
        'Przy stole *toczy się* dyskusja, czy do sałatki daje się jabłko.',
        'За столом идёт спор, кладут ли в салат яблоко.',
        'A debate is going on at the table about whether apple goes in the salad.',
      ],
      [
        'W sądzie nadal *toczy się* sprawa o płot między działkami.',
        'В суде всё ещё идёт дело о заборе между участками.',
        'The case about the fence between the two plots is still going on in court.',
      ],
    ],
    [
      ['sprawa *toczy się*', 'дело идёт', 'the case is in progress'],
      ['*toczyć się* swoim torem', 'идти своим чередом', 'to take its course'],
    ]
  ),
  tron: page(
    [
      'Ozdobne krzesło króla albo królowej. Także władza królewska.',
      'Парадное кресло короля или королевы. А ещё сама королевская власть.',
      'The grand chair of a king or queen. Also royal power itself.',
    ],
    [
      ['zasiąść na *tronie*', 'взойти на престол', 'to take the throne'],
      ['walka o *tron*', 'борьба за трон', 'a fight for the throne'],
      ['następca *tronu*', 'наследник престола', 'the heir to the throne'],
      ['zrzec się *tronu*', 'отречься от престола', 'to give up the throne'],
      ['za *tronem* stała straż', 'за троном стояла стража', 'guards stood behind the throne'],
    ],
    [
      [
        'W muzeum stoi stary *tron*, ale siadać na nim nie wolno.',
        'В музее стоит старый трон, но садиться на него нельзя.',
        'There’s an old throne in the museum, but you’re not allowed to sit on it.',
      ],
      [
        'Następca *tronu* ma trzy lata i marzy o kierowaniu śmieciarką.',
        'Наследнику престола три года, и он мечтает водить мусоровоз.',
        'The heir to the throne is three and dreams of driving a bin lorry.',
      ],
      [
        'W tym serialu cała rodzina kłóci się o *tron* przez osiem sezonów.',
        'В этом сериале вся семья восемь сезонов ссорится из-за трона.',
        'In that series the whole family quarrels over the throne for eight seasons.',
      ],
    ],
    [
      ['wstąpić na *tron*', 'вступить на престол', 'to ascend the throne'],
      ['stracić *tron*', 'лишиться трона', 'to lose the throne'],
    ]
  ),
  jabłko: page(
    [
      'Okrągły owoc z drzewa w sadzie: czerwony, żółty albo zielony.',
      'Круглый садовый фрукт: красный, жёлтый или зелёный.',
      'The round fruit from an orchard, red, yellow or green.',
    ],
    [
      ['czerwone *jabłko*', 'красное яблоко', 'a red apple'],
      ['sok z *jabłek*', 'яблочный сок', 'apple juice'],
      ['ciasto z *jabłkami*', 'пирог с яблоками', 'an apple cake'],
      ['robak w *jabłku*', 'червяк в яблоке', 'a worm in the apple'],
    ],
    [
      [
        'Zjedz *jabłko* po obiedzie, są z działki dziadka.',
        'Съешь яблоко после обеда, они с дедушкиного участка.',
        'Have an apple after lunch, they’re from Grandad’s allotment.',
      ],
      [
        'W październiku cała piwnica pachnie *jabłkami*.',
        'В октябре весь подвал пахнет яблоками.',
        'In October the whole cellar smells of apples.',
      ],
      [
        'Szarlotka wącha każde *jabłko* na targu, a sprzedawca cierpliwie czeka.',
        'Шарлотка нюхает каждое яблоко на рынке, а продавец терпеливо ждёт.',
        'Szarlotka sniffs every apple at the market while the seller waits patiently.',
      ],
    ],
    [
      ['obrać *jabłko*', 'почистить яблоко', 'to peel an apple'],
      ['kwaśne *jabłka*', 'кислые яблоки', 'sour apples'],
    ],
    [
      'Родительный множественного – jabłek, через e: kilo jabłek.',
      'The genitive plural gets an extra e: kilo jabłek.',
    ]
  ),
  cywilizacja: page(
    [
      'Rozwinięte życie ludzi z miastami, pismem i techniką.',
      'Развитая жизнь людей: города, письменность, техника.',
      'Developed human life, with cities, writing and technology.',
    ],
    [
      ['dawna *cywilizacja*', 'древняя цивилизация', 'an ancient civilisation'],
      ['zdobycze *cywilizacji*', 'блага цивилизации', 'the achievements of civilisation'],
      ['daleko od *cywilizacji*', 'вдали от цивилизации', 'far from civilisation'],
      ['poznawać obce *cywilizacje*', 'изучать чужие цивилизации', 'to study other civilisations'],
      ['stworzyć *cywilizację*', 'создать цивилизацию', 'to create a civilisation'],
    ],
    [
      [
        'Domek w Bieszczadach jest daleko od *cywilizacji* i od zasięgu.',
        'Домик в Бещадах далеко от цивилизации и от сети.',
        'The cabin in the Bieszczady is far from civilisation and from any signal.',
      ],
      [
        'Ciepła woda to moim zdaniem największe osiągnięcie *cywilizacji*.',
        'Горячая вода, по-моему, величайшее достижение цивилизации.',
        'Hot water is in my opinion the greatest achievement of civilisation.',
      ],
      [
        'W filmie kosmici odwiedzają naszą *cywilizację* i utykają w korku.',
        'В фильме инопланетяне навещают нашу цивилизацию и застревают в пробке.',
        'In the film aliens visit our civilisation and get stuck in traffic.',
      ],
    ],
    [
      ['rozwój *cywilizacji*', 'развитие цивилизации', 'the development of civilisation'],
      ['kolebka *cywilizacji*', 'колыбель цивилизации', 'the cradle of civilisation'],
    ]
  ),
  bolesny: page(
    [
      'Taki, który sprawia ból, w ciele albo w sercu.',
      'То, что причиняет боль – телесную или душевную.',
      'Causing pain, to the body or to the heart.',
    ],
    [
      ['*bolesny* zabieg', 'болезненная процедура', 'a painful procedure'],
      ['*bolesna* porażka', 'болезненное поражение', 'a painful defeat'],
      ['*bolesne* wspomnienia', 'тяжёлые воспоминания', 'painful memories'],
      ['*bolesne* rozstanie', 'мучительное расставание', 'a painful break-up'],
    ],
    [
      [
        'Rachunek za ogrzewanie był dla nas *bolesną* niespodzianką.',
        'Счёт за отопление стал для нас неприятным сюрпризом.',
        'The heating bill was a painful surprise for us.',
      ],
      [
        'Czy to badanie jest *bolesne*?',
        'Это обследование болезненное?',
        'Is this examination painful?',
      ],
      [
        'Dla Dzejsona *bolesny* jest widok grzywki obciętej w domu.',
        'Джейсону больно видеть чёлку, подстриженную дома.',
        'The sight of a home-cut fringe is painful for Dzejson.',
      ],
    ],
    [
      ['*bolesny* temat', 'больная тема', 'a sore subject'],
      ['*bolesna* prawda', 'горькая правда', 'a painful truth'],
    ],
    [
      '«Болезненный ребёнок» (часто болеет) – chorowity, а bolesny – причиняющий боль.',
      'A sickly child is chorowity; bolesny is what hurts.',
    ]
  ),
  licencja: page(
    [
      'Oficjalna zgoda, żeby coś robić albo z czegoś korzystać.',
      'Официальное разрешение что-то делать или чем-то пользоваться.',
      'Official permission to do something or to use something.',
    ],
    [
      ['wykupić *licencję*', 'купить лицензию', 'to buy a licence'],
      ['praca bez *licencji*', 'работа без лицензии', 'working without a licence'],
      ['na *licencji* niemieckiej', 'по немецкой лицензии', 'under a German licence'],
      ['*licencje* na programy', 'лицензии на программы', 'software licences'],
      [
        'program z *licencją* na rok',
        'программа с лицензией на год',
        'software with a one-year licence',
      ],
      ['dostać *licencję*', 'получить лицензию', 'to be granted a licence'],
    ],
    [
      [
        'Nasza firma płaci za każdą *licencję* osobno.',
        'Наша фирма платит за каждую лицензию отдельно.',
        'Our company pays for each licence separately.',
      ],
      [
        'Teodor przeczytał całą *licencję*, zanim kliknął „akceptuję”. Trwało to do środy.',
        'Теодор прочитал всю лицензию, прежде чем нажать «принимаю». Читал до среды.',
        'Teodor read the whole licence before clicking “accept”. It took him until Wednesday.',
      ],
      [
        'Sędzia stracił *licencję* i nie może prowadzić meczów.',
        'Судья лишился лицензии и не может судить матчи.',
        'The referee has lost his licence and can’t officiate at matches.',
      ],
    ],
    [
      ['*licencja* pilota', 'лицензия пилота', 'a pilot’s licence'],
      ['cofnąć *licencję*', 'отозвать лицензию', 'to revoke a licence'],
    ],
    [
      'Не путай с licencjat – это степень бакалавра. А водительские права – prawo jazdy.',
      'Don’t mix it up with licencjat, a bachelor’s degree. And a driving licence is prawo jazdy.',
    ]
  ),
  laptop: page(
    [
      'Komputer, który można złożyć i zabrać ze sobą.',
      'Компьютер, который складывается и носится с собой.',
      'A computer you can fold up and carry around.',
    ],
    [
      ['nowy *laptop*', 'новый ноутбук', 'a new laptop'],
      ['ładowarka do *laptopa*', 'зарядка для ноутбука', 'a laptop charger'],
      ['pracować na *laptopie*', 'работать на ноутбуке', 'to work on a laptop'],
      ['siedzieć przed *laptopem*', 'сидеть за ноутбуком', 'to sit at a laptop'],
    ],
    [
      [
        'Mój *laptop* się zawiesił i nie mogę zapisać pliku.',
        'Мой ноутбук завис, и я не могу сохранить файл.',
        'My laptop has frozen and I can’t save the file.',
      ],
      [
        'Czy mogę podłączyć *laptopa* do tego ekranu?',
        'Можно подключить ноутбук к этому экрану?',
        'Can I connect my laptop to this screen?',
      ],
      [
        'Karolina zamknęła *laptop* i udaje, że nie widzi maili.',
        'Каролина закрыла ноутбук и делает вид, что не видит писем.',
        'Karolina has shut her laptop and is pretending not to see the emails.',
      ],
    ],
    [
      ['włączyć *laptopa*', 'включить ноутбук', 'to switch on a laptop'],
      ['torba na *laptopa*', 'сумка для ноутбука', 'a laptop bag'],
    ],
    [
      'В разговоре винительный обычно laptopa (kupić laptopa), хотя laptop тоже правильно.',
      'In speech the accusative is usually laptopa, though laptop is also correct.',
    ]
  ),
  siódmy: page(
    [
      'Ten, który jest po szóstym.',
      'Тот, что идёт после шестого.',
      'The one that comes after the sixth.',
    ],
    [
      ['*siódmy* lipca', 'седьмое июля', 'the seventh of July'],
      ['*siódma* rano', 'семь утра', 'seven in the morning'],
      ['o *siódmej*', 'в семь часов', 'at seven o’clock'],
      ['na *siódmym* piętrze', 'на восьмом этаже', 'on the seventh floor'],
      ['w *siódmym* niebie', 'на седьмом небе', 'on cloud nine'],
    ],
    [
      [
        'Budzik dzwoni o *siódmej*, a ja odpowiadam mu o ósmej.',
        'Будильник звонит в семь, а я отвечаю ему в восемь.',
        'The alarm goes off at seven and I answer it at eight.',
      ],
      [
        'Mieszkamy na *siódmym* piętrze i winda jest dla nas jak członek rodziny.',
        'Мы живём на восьмом этаже, и лифт нам как родной.',
        'We live on the seventh floor and the lift is like one of the family.',
      ],
      [
        'Wizytę mam wyznaczoną na *siódmego* marca.',
        'Приём мне назначен на седьмое марта.',
        'My appointment is on the seventh of March.',
      ],
    ],
    [
      ['*siódma* klasa', 'седьмой класс', 'the seventh grade'],
      ['*siódme* poty', 'семь потов', 'blood, sweat and tears'],
    ],
    [
      '«В семь часов» – o siódmej, «к семи» – na siódmą: часы считают порядковыми числительными.',
      'Clock time takes an ordinal: o siódmej, at seven; na siódmą, by seven.',
    ]
  ),
  wstępny: page(
    [
      'Na początek, jeszcze nie ostateczny.',
      'Первый, черновой, ещё не окончательный.',
      'For a start, not yet final.',
    ],
    [
      ['*wstępny* termin', 'предварительный срок', 'a provisional date'],
      ['*wstępna* rozmowa', 'предварительный разговор', 'a first talk'],
      ['*wstępne* wyniki', 'предварительные результаты', 'preliminary results'],
      ['po *wstępnych* badaniach', 'после первичных обследований', 'after initial tests'],
    ],
    [
      [
        '*Wstępne* wyniki wyborów będą znane w nocy.',
        'Предварительные результаты выборов станут известны ночью.',
        'The preliminary election results will be known during the night.',
      ],
      [
        'Po *wstępnej* rozmowie telefonicznej zaprosili mnie na spotkanie.',
        'После первого разговора по телефону меня пригласили на встречу.',
        'After an initial phone call they invited me to a meeting.',
      ],
      [
        'Szarlotka zrobiła *wstępną* wersję tortu i zjadła dowody.',
        'Шарлотка сделала пробный вариант торта и съела улики.',
        'Szarlotka made a trial version of the cake and ate the evidence.',
      ],
    ],
    [
      ['egzamin *wstępny*', 'вступительный экзамен', 'an entrance exam'],
      ['*wstępna* zgoda', 'предварительное согласие', 'provisional consent'],
    ],
    [
      'Предварительный договор, например о покупке квартиры, – umowa przedwstępna.',
      'The preliminary contract signed before buying a flat is umowa przedwstępna, with przed-.',
    ]
  ),
  obsługiwać: page(
    [
      'Pomagać klientom w sklepie czy lokalu. Także: umieć używać jakiegoś urządzenia.',
      'Заниматься клиентами. А ещё уметь обращаться с техникой.',
      'To attend to customers. Also to know how to work a machine.',
    ],
    [
      ['*obsługuję* klientów', 'я обслуживаю клиентов', 'I serve customers'],
      ['kto państwa *obsługuje*?', 'кто вас обслуживает?', 'who is serving you?'],
      ['*obsłużyła* nas miła pani', 'нас обслужила приятная женщина', 'a nice lady served us'],
      ['łatwo się to *obsługuje*', 'этим легко пользоваться', 'it’s easy to operate'],
      ['zaraz panią *obsłużę*', 'сейчас я вас обслужу', 'I’ll be with you in a moment'],
    ],
    [
      ['Czy ktoś już pana *obsługuje*?', 'Вас уже обслуживают?', 'Are you being served, sir?'],
      [
        'W banku *obsłużyli* mnie w pięć minut i nie wiedziałam, co zrobić z resztą dnia.',
        'В банке меня обслужили за пять минут, и я не знала, что делать с остатком дня.',
        'The bank served me in five minutes and I didn’t know what to do with the rest of the day.',
      ],
      [
        'Profesor *obsługuje* ekspres do kawy z instrukcją w ręku i z kolegą obok.',
        'Профессор включает кофемашину с инструкцией в руках и с коллегой под боком.',
        'The professor operates the coffee machine with the manual in his hand and a colleague beside him.',
      ],
    ],
    [
      ['*obsługiwać* klientów', 'обслуживать клиентов', 'to serve customers'],
      ['*obsługiwać* urządzenie', 'управлять устройством', 'to operate a device'],
    ]
  ),
  radiowy: page(
    ['Związany z radiem.', 'Связанный с радио.', 'To do with the radio.'],
    [
      ['program *radiowy*', 'радиопрограмма', 'a radio programme'],
      ['stacja *radiowa*', 'радиостанция', 'a radio station'],
      ['w studiu *radiowym*', 'в радиостудии', 'in the radio studio'],
      ['słuchowiska *radiowe*', 'радиоспектакли', 'radio plays'],
    ],
    [
      [
        'Ta piosenka to *radiowy* przebój tego lata.',
        'Эта песня – радиохит этого лета.',
        'This song is the big radio hit of the summer.',
      ],
      [
        'W samochodzie nie mogę złapać mojej ulubionej stacji *radiowej*.',
        'В машине не могу поймать свою любимую радиостанцию.',
        'I can’t pick up my favourite radio station in the car.',
      ],
      [
        'Babcia czeka na *radiowe* słuchowisko i wtedy nie odbiera telefonu.',
        'Бабушка ждёт радиоспектакль и в это время не берёт трубку.',
        'Gran waits for the radio play and doesn’t answer the phone while it’s on.',
      ],
    ],
    [
      ['fale *radiowe*', 'радиоволны', 'radio waves'],
      ['audycja *radiowa*', 'радиопередача', 'a radio broadcast'],
    ]
  ),
  dieta: page(
    [
      'Sposób odżywiania. W pracy diety to pieniądze na jedzenie w delegacji.',
      'Режим питания. А diety на работе – суточные в командировке.',
      'A way of eating. Diety at work is money for meals on a business trip.',
    ],
    [
      ['zdrowa *dieta*', 'здоровое питание', 'a healthy diet'],
      ['być na *diecie*', 'сидеть на диете', 'to be on a diet'],
      ['rozliczyć *diety*', 'отчитаться за суточные', 'to claim the daily allowance'],
      ['owoce w *diecie*', 'фрукты в рационе', 'fruit in the diet'],
      ['skończyć z *dietą*', 'покончить с диетой', 'to give up the diet'],
    ],
    [
      [
        'W naszej *diecie* jest za mało warzyw.',
        'В нашем рационе мало овощей.',
        'There aren’t enough vegetables in our diet.',
      ],
      [
        'Za wyjazd do Poznania dostaniesz *dietę* i zwrot za bilet.',
        'За поездку в Познань получишь суточные и деньги за билет.',
        'For the trip to Poznań you’ll get a daily allowance and your fare back.',
      ],
      [
        'Teodor przeszedł na *dietę* i waży teraz wszystko, nawet listek sałaty.',
        'Теодор сел на диету и теперь взвешивает всё, даже листик салата.',
        'Teodor has gone on a diet and now weighs everything, even a lettuce leaf.',
      ],
    ],
    [
      ['przejść na *dietę*', 'сесть на диету', 'to go on a diet'],
      ['*dieta* bezglutenowa', 'безглютеновая диета', 'a gluten-free diet'],
    ],
    [
      '«Сидеть на диете» – być na diecie, без глагола «сидеть».',
      'Being on a diet is być na diecie, going on one is przejść na dietę.',
    ]
  ),
  pyszny: page(
    [
      'Bardzo smaczny. O człowieku po staremu: zadowolony z siebie i wyniosły.',
      'Очень-очень вкусный. В старых книгах о человеке – заносчивый.',
      'Really tasty. In old books said of a person, it means haughty.',
    ],
    [
      ['*pyszny* obiad', 'объедение, а не обед', 'a delicious lunch'],
      ['*pyszna* zupa', 'великолепный суп', 'a delicious soup'],
      ['*pyszne* lody', 'вкуснейшее мороженое', 'lovely ice cream'],
      [
        'poczęstować *pysznym* ciastem',
        'угостить вкуснейшим пирогом',
        'to treat somebody to a delicious cake',
      ],
    ],
    [
      [
        'Dziękuję za kolację, wszystko było *pyszne*.',
        'Спасибо за ужин, всё было очень вкусно.',
        'Thank you for supper, everything was delicious.',
      ],
      [
        'W tej budce przy dworcu robią *pyszne* zapiekanki.',
        'В киоске у вокзала делают очень вкусные запеканки – горячие багеты с грибами и сыром.',
        'That kiosk by the station does delicious zapiekanki.',
      ],
      [
        'Dzejson ugotował *pyszną* zupę i od godziny czeka na oklaski.',
        'Джейсон сварил великолепный суп и уже час ждёт аплодисментов.',
        'Dzejson has made a delicious soup and has been waiting an hour for applause.',
      ],
    ],
    [
      ['*pyszny* deser', 'вкуснейший десерт', 'a delicious dessert'],
      ['po prostu *pyszne*', 'просто объедение', 'simply delicious'],
    ],
    [
      '«Пышный» по-польски – puszysty (пирог) или bujny (волосы), а pyszny – это вкусный.',
      'Pyszny already means “very tasty”, so Poles say po prostu pyszne rather than bardzo pyszne.',
    ]
  ),
  ciąć: page(
    [
      'Dzielić coś ostrym narzędziem. O kosztach: mocno je zmniejszać.',
      'Разделять острым инструментом. Ещё о расходах: урезать их.',
      'To divide with something sharp. Of costs: to slash them.',
    ],
    [
      ['*tnę* papier', 'я режу бумагу', 'I’m cutting paper'],
      ['*potnij* to na kawałki', 'разрежь это на куски', 'cut it into pieces'],
      ['*pociął* deskę piłą', 'он распилил доску пилой', 'he sawed up the board'],
      ['firma *tnie* koszty', 'фирма урезает расходы', 'the company is cutting costs'],
      ['dzieci *cięły* wstążki', 'дети резали ленточки', 'the children were cutting ribbons'],
    ],
    [
      [
        'Najpierw *potnij* karton, bo cały nie wejdzie do pojemnika.',
        'Сначала разрежь коробку, целиком она в контейнер не влезет.',
        'Cut the box up first, it won’t go into the bin whole.',
      ],
      [
        'Komary *tną* dziś wieczorem jak szalone.',
        'Комары сегодня вечером кусают как бешеные.',
        'The mosquitoes are biting like mad this evening.',
      ],
      [
        'Teodor *pociął* starą koszulę na ścierki i wszystkie równo złożył.',
        'Теодор разрезал старую рубашку на тряпки и все ровно сложил.',
        'Teodor cut an old shirt into cleaning cloths and folded them all neatly.',
      ],
    ],
    [
      ['*ciąć* koszty', 'урезать расходы', 'to cut costs'],
      ['*ciąć* na paski', 'резать на полоски', 'to cut into strips'],
    ],
    [
      'Основы меняются: ciąć – tnę, tniesz, а в прошедшем ciął, cięła.',
      'The stem changes: ciąć, but tnę, tniesz, and in the past ciął, cięła.',
    ]
  ),
  dolny: page(
    [
      'Ten, który jest niżej, na dole.',
      'Тот, что находится ниже, внизу.',
      'The one that is lower down.',
    ],
    [
      ['*dolny* pokład', 'нижняя палуба', 'the lower deck'],
      ['*dolna* szuflada', 'нижний ящик', 'the bottom drawer'],
      ['w *dolnym* rogu', 'в нижнем углу', 'in the bottom corner'],
      ['*dolne* piętra', 'нижние этажи', 'the lower floors'],
    ],
    [
      [
        'Proszę się podpisać w *dolnej* części strony.',
        'Распишитесь, пожалуйста, внизу страницы.',
        'Please sign at the bottom of the page.',
      ],
      [
        'Wrocław to stolica *Dolnego* Śląska.',
        'Вроцлав – столица Нижней Силезии.',
        'Wrocław is the capital of Lower Silesia.',
      ],
      [
        'Kot otworzył *dolną* szufladę i urządził sobie sypialnię w szalikach.',
        'Кот открыл нижний ящик и устроил себе спальню в шарфах.',
        'The cat opened the bottom drawer and made itself a bedroom among the scarves.',
      ],
    ],
    [
      ['*dolna* warga', 'нижняя губа', 'the lower lip'],
      ['*dolna* granica', 'нижний предел', 'the lower limit'],
    ]
  ),
  obrót: page(
    [
      'Jeden pełny ruch wokół własnej osi. W firmie: pieniądze ze sprzedaży.',
      'Один поворот вокруг оси. А в бизнесе – выручка от продаж.',
      'One turn round an axis. In business: the money from sales.',
    ],
    [
      [
        '*obrót* o sto osiemdziesiąt stopni',
        'поворот на сто восемьдесят градусов',
        'a turn of 180 degrees',
      ],
      ['roczne *obroty* firmy', 'годовой оборот фирмы', 'the company’s annual turnover'],
      ['sprawa przybrała zły *obrót*', 'дело приняло плохой оборот', 'things took a bad turn'],
      ['silnik na niskich *obrotach*', 'мотор на низких оборотах', 'an engine at low revs'],
      ['podatek od *obrotu*', 'налог с оборота', 'a turnover tax'],
    ],
    [
      [
        'Nasze *obroty* wzrosły w tym roku o dziesięć procent.',
        'Наш оборот вырос в этом году на десять процентов.',
        'Our turnover has grown by ten per cent this year.',
      ],
      [
        'Zrób dwa *obroty* kluczem, inaczej drzwi się nie zamkną.',
        'Поверни ключ на два оборота, иначе дверь не закроется.',
        'Give the key two turns or the door won’t lock.',
      ],
      [
        'W poniedziałek rano pracuję na wolnych *obrotach*.',
        'В понедельник утром я работаю на малых оборотах.',
        'On Monday mornings I’m running at half speed.',
      ],
    ],
    [
      ['*obrót* spraw', 'поворот событий', 'a turn of events'],
      ['na pełnych *obrotach*', 'на полных оборотах', 'at full speed'],
    ]
  ),
  pomocny: page(
    [
      'Taki, który chętnie pomaga albo się do czegoś przydaje.',
      'Тот, кто охотно помогает, или то, что помогает в деле.',
      'Willing to help, or useful for something.',
    ],
    [
      ['*pomocny* sąsiad', 'отзывчивый сосед', 'a helpful neighbour'],
      ['*pomocna* dłoń', 'рука помощи', 'a helping hand'],
      ['*pomocne* wskazówki', 'полезные советы', 'helpful tips'],
      [
        'okazał się bardzo *pomocnym* kolegą',
        'он оказался очень отзывчивым коллегой',
        'he proved a very helpful colleague',
      ],
    ],
    [
      [
        'Ta aplikacja jest bardzo *pomocna* przy nauce słówek.',
        'Это приложение очень помогает учить слова.',
        'This app is very helpful for learning words.',
      ],
      [
        'Teodor jest tak *pomocny*, że wszyscy chowają przed nim meble do skręcenia.',
        'Теодор такой услужливый, что все прячут от него несобранную мебель.',
        'Teodor is so helpful that people hide their flat-pack furniture from him.',
      ],
      ['Czy mogę być w czymś *pomocny*?', 'Могу я чем-нибудь помочь?', 'Can I be of any help?'],
    ],
    [
      ['podać *pomocną* dłoń', 'протянуть руку помощи', 'to lend a helping hand'],
      ['*pomocna* informacja', 'полезная информация', 'helpful information'],
    ]
  ),
  ciuch: page(
    [
      'Potocznie: ubranie. Ciucholand to sklep z używaną odzieżą.',
      'Разговорное «одежда, шмотки». Ciucholand – это секонд-хенд.',
      'An informal word for clothing. A ciucholand is a second-hand shop.',
    ],
    [
      ['modne *ciuchy*', 'модные шмотки', 'trendy clothes'],
      ['torba *ciuchów*', 'сумка шмоток', 'a bag of clothes'],
      ['w sportowych *ciuchach*', 'в спортивной одежде', 'in sports gear'],
      ['fajny *ciuch*', 'классная вещица', 'a nice piece'],
    ],
    [
      [
        'Te *ciuchy* po starszej siostrze są jak nowe.',
        'Эти вещи после старшей сестры как новые.',
        'These clothes handed down from my older sister are as good as new.',
      ],
      [
        'Po pracy od razu przebieram się w domowe *ciuchy*.',
        'После работы я сразу переодеваюсь в домашнее.',
        'After work I change straight into my home clothes.',
      ],
      [
        'Dzejson przymierzył dziesięć *ciuchów* i kupił opaskę na włosy.',
        'Джейсон перемерил десять шмоток и купил повязку для волос.',
        'Dzejson tried on ten things and bought a headband.',
      ],
    ],
    [
      ['sklep z *ciuchami*', 'магазин одежды', 'a clothes shop'],
      ['używane *ciuchy*', 'поношенные вещи', 'second-hand clothes'],
    ],
    [
      'Слово разговорное: в примерочной говорят ubrania или rzeczy, в письме – odzież.',
      'It is colloquial; in writing use odzież or ubrania.',
    ]
  ),
  stado: page(
    [
      'Grupa zwierząt jednego gatunku, która trzyma się razem.',
      'Группа животных, которые держатся вместе.',
      'A group of animals of one kind that stay together.',
    ],
    [
      ['*stado* owiec', 'отара овец', 'a flock of sheep'],
      ['wrócić do *stada*', 'вернуться в стадо', 'to return to the herd'],
      [
        'każda owca w *stadzie* ma numer',
        'у каждой овцы в стаде есть номер',
        'every sheep in the flock has a number',
      ],
      ['wielkie *stada* ptaków', 'огромные стаи птиц', 'huge flocks of birds'],
      ['kilka *stad* żubrów', 'несколько стад зубров', 'several herds of bison'],
    ],
    [
      [
        'Jesienią nad miastem przelatują *stada* dzikich gęsi.',
        'Осенью над городом пролетают стаи диких гусей.',
        'In autumn flocks of wild geese fly over the town.',
      ],
      [
        'Kierowca czekał, aż *stado* krów przejdzie przez drogę.',
        'Водитель ждал, пока стадо коров перейдёт дорогу.',
        'The driver waited for the herd of cows to cross the road.',
      ],
      [
        'Przed przerwą na obiad nasz dział rusza do stołówki całym *stadem*.',
        'Перед обедом наш отдел всем стадом двигается в столовую.',
        'At lunchtime our department heads for the canteen as one herd.',
      ],
    ],
    [
      ['całym *stadem*', 'всем стадом', 'all together, like a herd'],
      ['*stado* saren', 'стадо косуль', 'a herd of roe deer'],
    ],
    [
      'Stado – и стадо, и стая птиц. Но стая волков – wataha, а рой пчёл – rój.',
      'One word covers herds and flocks, but wolves make a wataha and bees a rój.',
    ]
  ),
  publiczność: page(
    [
      'Ludzie, którzy przyszli coś oglądać albo słuchać.',
      'Люди, пришедшие смотреть или слушать.',
      'The people who have come to watch or listen.',
    ],
    [
      ['młoda *publiczność*', 'молодая публика', 'a young audience'],
      ['brawa od *publiczności*', 'аплодисменты публики', 'applause from the audience'],
      ['śpiewać przed *publicznością*', 'петь перед публикой', 'to sing in front of an audience'],
      ['porwać *publiczność*', 'захватить зал', 'to carry the audience away'],
    ],
    [
      [
        'Aktor zapytał *publiczność*, czy ktoś widział jego kapelusz.',
        'Актёр спросил у зрителей, не видел ли кто его шляпу.',
        'The actor asked the audience whether anybody had seen his hat.',
      ],
      [
        'Na meczu dzieci *publiczność* składała się z babć i jednego psa.',
        'На детском матче публика состояла из бабушек и одной собаки.',
        'At the children’s match the audience consisted of grandmothers and one dog.',
      ],
      [
        'Wstęp dla *publiczności* jest od dwunastej.',
        'Вход для публики с двенадцати.',
        'The public are admitted from twelve.',
      ],
    ],
    [
      ['nagroda *publiczności*', 'приз зрительских симпатий', 'the audience award'],
      ['szeroka *publiczność*', 'широкая публика', 'the general public'],
    ]
  ),
  znaczny: page(
    [
      'Duży na tyle, że to widać i ma znaczenie.',
      'Достаточно большой, чтобы быть заметным и важным.',
      'Big enough to be noticed and to matter.',
    ],
    [
      ['*znaczny* wzrost cen', 'заметный рост цен', 'a considerable rise in prices'],
      ['*znaczna* poprawa', 'значительное улучшение', 'a marked improvement'],
      ['w *znacznym* stopniu', 'в значительной мере', 'to a considerable extent'],
      ['*znaczne* koszty', 'немалые расходы', 'considerable costs'],
    ],
    [
      [
        '*Znaczna* większość mieszkańców chce nowego placu zabaw.',
        'Значительное большинство жильцов хочет новую детскую площадку.',
        'A large majority of residents want a new playground.',
      ],
      [
        'Po wymianie okien mamy *znaczne* oszczędności na ogrzewaniu.',
        'После замены окон мы заметно экономим на отоплении.',
        'We’ve been saving a considerable amount on heating since we replaced the windows.',
      ],
      [
        'Profesor ma w biurku *znaczny* zapas herbaty i ani jednej łyżeczki.',
        'У профессора в столе изрядный запас чая и ни одной ложечки.',
        'The professor has a considerable stock of tea in his desk and not a single spoon.',
      ],
    ],
    [
      ['w *znacznej* mierze', 'в значительной мере', 'largely'],
      ['*znaczna* suma', 'значительная сумма', 'a substantial sum'],
    ]
  ),
  legalny: page(
    ['Taki, na który prawo pozwala.', 'Такой, который разрешён законом.', 'Allowed by the law.'],
    [
      ['*legalny* pobyt', 'легальное пребывание', 'a legal stay'],
      ['*legalna* praca', 'официальная работа', 'legal work'],
      ['z *legalnego* źródła', 'из законного источника', 'from a legal source'],
      ['w *legalny* sposób', 'законным способом', 'in a legal way'],
    ],
    [
      [
        'Ten film obejrzysz w *legalnym* serwisie za kilka złotych.',
        'Этот фильм можно посмотреть на легальном сервисе за несколько злотых.',
        'You can watch this film on a legal service for a few zlotys.',
      ],
      [
        'Czy takie nagrywanie rozmów jest *legalne*?',
        'Такая запись разговоров законна?',
        'Is recording calls like that legal?',
      ],
      [
        'Teodor kupuje tylko *legalne* programy i trzyma paragony w kolejności alfabetycznej.',
        'Теодор покупает только лицензионные программы и хранит чеки по алфавиту.',
        'Teodor buys only legal software and keeps the receipts in alphabetical order.',
      ],
    ],
    [
      ['w pełni *legalny*', 'вполне законный', 'entirely legal'],
      ['*legalne* zatrudnienie', 'официальное трудоустройство', 'legal employment'],
    ]
  ),
  dystans: page(
    [
      'Odległość do przebycia. Także chłodny, spokojny stosunek do kogoś lub czegoś.',
      'Расстояние, которое надо преодолеть. А ещё отстранённое отношение.',
      'A distance to cover. Also a cool, detached attitude.',
    ],
    [
      ['długi *dystans*', 'длинная дистанция', 'a long distance'],
      ['biegać na krótkich *dystansach*', 'бегать на короткие дистанции', 'to run short distances'],
      [
        'trzymać kogoś na *dystans*',
        'держать кого-то на расстоянии',
        'to keep somebody at arm’s length',
      ],
      ['nabrać *dystansu*', 'взглянуть со стороны', 'to get some perspective'],
      [
        'podejść do czegoś z *dystansem*',
        'отнестись к чему-то спокойно',
        'to take a detached view of something',
      ],
    ],
    [
      [
        'Na autostradzie trzeba zachować *dystans* do auta z przodu.',
        'На автостраде нужно держать дистанцию до машины впереди.',
        'On the motorway you must keep your distance from the car in front.',
      ],
      [
        'Przebiegliśmy ten *dystans* w godzinę, z czego pół godziny zajęło nam sznurowanie butów.',
        'Мы пробежали эту дистанцию за час, из них полчаса завязывали шнурки.',
        'We ran the distance in an hour, half of which went on tying our laces.',
      ],
      [
        'Po urlopie patrzę na kłopoty w pracy z *dystansem*.',
        'После отпуска я смотрю на рабочие проблемы спокойнее, со стороны.',
        'After a holiday I can see the problems at work with some detachment.',
      ],
    ],
    [
      ['mieć *dystans* do siebie', 'уметь посмеяться над собой', 'to be able to laugh at yourself'],
      ['zachować *dystans*', 'соблюдать дистанцию', 'to keep your distance'],
    ]
  ),
  cios: page(
    [
      'Mocne uderzenie. Także bardzo zła wiadomość, która boli.',
      'Сильный удар. А ещё тяжёлая новость, которая бьёт по человеку.',
      'A hard hit. Also a piece of news that hits you hard.',
    ],
    [
      ['zadać *cios*', 'нанести удар', 'to deal a blow'],
      ['unikać *ciosów*', 'уклоняться от ударов', 'to dodge punches'],
      ['po tym *ciosie*', 'после этого удара', 'after that blow'],
      ['seria *ciosów*', 'серия ударов', 'a flurry of punches'],
      ['odpowiedzieć *ciosem*', 'ответить ударом', 'to hit back'],
    ],
    [
      [
        'Odwołanie wyjazdu było dla dzieci prawdziwym *ciosem*.',
        'Отмена поездки стала для детей настоящим ударом.',
        'Cancelling the trip was a real blow to the children.',
      ],
      [
        'Na treningu ćwiczymy *ciosy* na worku, nie na kolegach.',
        'На тренировке мы отрабатываем удары на груше, а не на товарищах.',
        'At training we practise punches on the bag, not on each other.',
      ],
      [
        'Podwyżka czynszu to *cios* dla naszego budżetu.',
        'Повышение квартплаты – удар по нашему бюджету.',
        'The rent rise is a blow to our budget.',
      ],
    ],
    [
      ['*cios* poniżej pasa', 'удар ниже пояса', 'a blow below the belt'],
      ['ciężki *cios*', 'тяжёлый удар', 'a heavy blow'],
    ]
  ),
  winić: page(
    [
      'Uważać, że coś złego stało się przez kogoś.',
      'Считать кого-то виноватым в плохом.',
      'To think that something bad is somebody’s fault.',
    ],
    [
      ['nie *wiń* siebie', 'не вини себя', 'don’t blame yourself'],
      ['*winią* za to pogodę', 'за это винят погоду', 'they blame the weather for it'],
      ['nikogo nie *winię*', 'я никого не виню', 'I don’t blame anybody'],
      ['długo *winiła* brata', 'она долго винила брата', 'she blamed her brother for a long time'],
    ],
    [
      [
        'Trener nie *winił* bramkarza za przegrany mecz.',
        'Тренер не винил вратаря в проигрыше.',
        'The coach didn’t blame the goalkeeper for losing the match.',
      ],
      [
        'Zanim zaczniesz *winić* drukarkę, sprawdź, czy jest w niej papier.',
        'Прежде чем винить принтер, проверь, есть ли в нём бумага.',
        'Before you start blaming the printer, check that it has paper in it.',
      ],
      [
        'Pan Rudek *wini* za swoje niewyspanie wszystkich, którzy chodzą w butach.',
        'Рудек винит в своём недосыпе всех, кто ходит в обуви.',
        'Rudek blames his lack of sleep on everyone who wears shoes.',
      ],
    ],
    [
      ['*winić* za wszystko', 'винить во всём', 'to blame for everything'],
      ['trudno go *winić*', 'трудно его винить', 'you can hardly blame him'],
    ],
    [
      'Винить в чём-то – winić za и винительный: za spóźnienie, а не «w».',
      'To blame for is winić za plus the accusative.',
    ]
  ),
  ceremonia: page(
    [
      'Uroczyste wydarzenie, które ma swój porządek.',
      'Торжественное событие с заведённым порядком.',
      'A formal event that follows a set order.',
    ],
    [
      ['*ceremonia* ślubna', 'церемония бракосочетания', 'a wedding ceremony'],
      ['podczas *ceremonii*', 'во время церемонии', 'during the ceremony'],
      ['przed *ceremonią*', 'перед церемонией', 'before the ceremony'],
      ['poprowadzić *ceremonię*', 'провести церемонию', 'to conduct a ceremony'],
    ],
    [
      [
        'Podczas *ceremonii* komuś w trzecim rzędzie głośno zadzwonił telefon.',
        'Во время церемонии у кого-то в третьем ряду громко зазвонил телефон.',
        'During the ceremony somebody’s phone rang loudly in the third row.',
      ],
      [
        '*Ceremonię* otwarcia igrzysk oglądaliśmy całą rodziną.',
        'Церемонию открытия игр мы смотрели всей семьёй.',
        'The whole family watched the opening ceremony of the games.',
      ],
      [
        'Nie rób *ceremonii*, siadaj i jedz.',
        'Не разводи церемонии, садись и ешь.',
        'Don’t stand on ceremony, sit down and eat.',
      ],
    ],
    [
      ['*ceremonia* otwarcia', 'церемония открытия', 'the opening ceremony'],
      ['robić *ceremonie*', 'разводить церемонии', 'to make a fuss'],
    ]
  ),
  obsesja: page(
    [
      'Myśl albo zajęcie, od którego ktoś nie może się oderwać.',
      'Мысль или занятие, от которого человек не может отвязаться.',
      'A thought or habit somebody can’t let go of.',
    ],
    [
      ['to już *obsesja*', 'это уже одержимость', 'that’s an obsession by now'],
      ['popaść w *obsesję*', 'помешаться на чём-то', 'to become obsessed'],
      ['walczyć z *obsesją*', 'бороться с навязчивой идеей', 'to fight an obsession'],
      ['nasze małe *obsesje*', 'наши маленькие пунктики', 'our little obsessions'],
    ],
    [
      [
        'Od kiedy mam działkę, sprawdzanie pomidorów stało się moją *obsesją*.',
        'С тех пор как у меня есть участок, проверка помидоров стала моей навязчивой идеей.',
        'Since I got the allotment, checking on the tomatoes has become my obsession.',
      ],
      [
        'Profesor ma *obsesję* na punkcie przecinków i poprawia je nawet w menu.',
        'У профессора пунктик на запятых, он исправляет их даже в меню.',
        'The professor is obsessed with commas and corrects them even on menus.',
      ],
      [
        'Dbanie o zdrowie jest dobre, ale nie warto robić z tego *obsesji*.',
        'Заботиться о здоровье хорошо, но не стоит доводить это до одержимости.',
        'Looking after your health is good, but don’t turn it into an obsession.',
      ],
    ],
    [
      [
        '*obsesja* na punkcie czystości',
        'помешательство на чистоте',
        'an obsession with cleanliness',
      ],
      ['mieć *obsesję*', 'быть помешанным', 'to be obsessed'],
    ],
    [
      'Быть помешанным на чём-то – mieć obsesję na punkcie czegoś, с родительным: na punkcie czystości.',
      'An obsession “with” something is obsesja na punkcie plus the genitive: na punkcie czystości.',
    ]
  ),
  zlecenie: page(
    [
      'Praca, którą ktoś ci zamawia. Umowa zlecenie to nie to samo co umowa o pracę.',
      'Работа, которую тебе заказывают. Umowa zlecenie – договор оказания услуг, не трудовой.',
      'A piece of work somebody orders from you. Umowa zlecenie is a civil contract, not an employment one.',
    ],
    [
      ['nowe *zlecenie*', 'новый заказ', 'a new job'],
      [
        'umowa o dzieło albo *zlecenie*',
        'договор подряда или оказания услуг',
        'a contract for a specific work or for services',
      ],
      ['brakuje mi *zleceń*', 'мне не хватает заказов', 'I’m short of work'],
      ['*zlecenia* dla fachowców', 'заказы для мастеров', 'jobs for tradespeople'],
      ['pracować na *zleceniu*', 'работать по договору услуг', 'to work on a casual contract'],
    ],
    [
      [
        'Fotograf ma w czerwcu tyle *zleceń* na wesela, że śpi w samochodzie.',
        'У фотографа в июне столько заказов на свадьбы, что он спит в машине.',
        'The photographer has so many wedding bookings in June that he sleeps in his car.',
      ],
      [
        'Studentka pracuje w kawiarni na umowie *zleceniu*.',
        'Студентка работает в кафе по договору услуг.',
        'The student works in a café on a casual contract.',
      ],
      [
        'Przyjęliśmy *zlecenie* i zaczniemy w przyszłym tygodniu.',
        'Мы приняли заказ и начнём на следующей неделе.',
        'We’ve taken the job and will start next week.',
      ],
    ],
    [
      ['przyjąć *zlecenie*', 'взять заказ', 'to take on a job'],
      ['na *zlecenie* firmy', 'по заказу фирмы', 'commissioned by a company'],
    ],
    [
      'Не путай с zalecenie – это рекомендация, например врача.',
      'Don’t mix it up with zalecenie, a recommendation, for instance from a doctor.',
    ]
  ),
  żądanie: page(
    [
      'Stanowcze powiedzenie, że czegoś chcesz i musisz to dostać.',
      'Когда человек твёрдо говорит, что чего-то хочет и должен получить.',
      'A firm statement that you want something and must have it.',
    ],
    [
      ['spełnić *żądanie*', 'выполнить требование', 'to meet a demand'],
      ['lista *żądań*', 'список требований', 'a list of demands'],
      ['urlop na *żądanie*', 'отгул по требованию', 'leave on demand'],
      ['zgodzić się na *żądania*', 'согласиться на требования', 'to agree to the demands'],
      ['wystąpić z *żądaniem*', 'выдвинуть требование', 'to put forward a demand'],
    ],
    [
      [
        'Kto ma umowę o pracę, może w roku wziąć cztery dni urlopu na *żądanie*.',
        'По трудовому договору можно взять в год четыре дня отпуска по требованию.',
        'With an employment contract you can take four days of leave on demand a year.',
      ],
      [
        'Pracownicy przedstawili szefowi swoje *żądania*: podwyżka i działający ekspres.',
        'Сотрудники изложили начальнику свои требования: прибавка и работающая кофемашина.',
        'The staff presented their demands to the boss: a rise and a coffee machine that works.',
      ],
      [
        'Na *żądanie* kontrolera trzeba pokazać bilet.',
        'По требованию контролёра нужно предъявить билет.',
        'You have to show your ticket when the inspector asks for it.',
      ],
    ],
    [
      ['na *żądanie*', 'по требованию', 'on request'],
      ['stanowcze *żądanie*', 'категорическое требование', 'a firm demand'],
    ],
    [
      'Вежливая просьба – prośba; żądanie звучит жёстко, почти как ультиматум.',
      'A polite request is prośba; żądanie sounds like an ultimatum.',
    ]
  ),
};
